#!/usr/bin/env python3
"""數位紙／無縫圖樣產線（只用 Pillow + numpy）。

子指令：
  extract  圖案表（白底）→ 一個個去背的圖案 PNG
  tile     圖案 PNG → 真正無縫的方形圖樣（預設 3600 px、300 DPI JPG）
  check    圖樣 → 接縫檢查圖（平移半格 + 2x2 拼接）
  preview  多張圖樣 → CF 用 3:2 預覽圖（1200x800）

範例：
  python3 scripts/pattern.py extract raw/sheet.png out/motifs/
  python3 scripts/pattern.py tile out/motifs/ out/kit1/p01.jpg --bg "#fbe9ec" --seed 1
  python3 scripts/pattern.py check out/kit1/p01.jpg out/kit1/p01_check.jpg
  python3 scripts/pattern.py preview out/kit1/p0*.jpg out/kit1/preview.jpg
"""
import argparse
import math
import random
import sys
from pathlib import Path

import numpy as np
from PIL import Image

DPI = (300, 300)


# ---------- extract ----------
def remove_white(img, threshold=235, soft=20):
    """把接近白色的背景變透明；threshold 以上全透明，往下 soft 級內漸變。"""
    rgb = np.asarray(img.convert("RGB")).astype(np.float32)
    lightness = rgb.min(axis=2)  # 三色都很亮才算白
    alpha = np.clip((threshold - lightness) / soft, 0, 1) * 255
    out = np.dstack([rgb, alpha]).astype(np.uint8)
    return Image.fromarray(out, "RGBA")


def label_components(mask):
    """回傳每個連通區的 (x0, y0, x1, y1)；mask 為 bool 陣列（已縮小）。"""
    h, w = mask.shape
    seen = np.zeros_like(mask, dtype=bool)
    boxes = []
    for y in range(h):
        for x in range(w):
            if mask[y, x] and not seen[y, x]:
                stack = [(y, x)]
                seen[y, x] = True
                x0 = x1 = x
                y0 = y1 = y
                while stack:
                    cy, cx = stack.pop()
                    x0, x1 = min(x0, cx), max(x1, cx)
                    y0, y1 = min(y0, cy), max(y1, cy)
                    for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                        if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not seen[ny, nx]:
                            seen[ny, nx] = True
                            stack.append((ny, nx))
                boxes.append((x0, y0, x1 + 1, y1 + 1))
    return boxes


def cmd_extract(args):
    img = Image.open(args.sheet)
    rgba = remove_white(img, args.threshold)
    scale = args.scale
    small = rgba.resize((max(1, rgba.width // scale), max(1, rgba.height // scale)))
    mask = np.asarray(small)[:, :, 3] > 40
    # 稍微膨脹，讓同一個圖案的碎片連在一起
    for _ in range(args.grow):
        m = mask.copy()
        m[1:, :] |= mask[:-1, :]
        m[:-1, :] |= mask[1:, :]
        m[:, 1:] |= mask[:, :-1]
        m[:, :-1] |= mask[:, 1:]
        mask = m
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    min_px = args.min_size
    n = 0
    for (x0, y0, x1, y1) in label_components(mask):
        box = (max(0, x0 * scale - scale), max(0, y0 * scale - scale),
               min(rgba.width, x1 * scale + scale), min(rgba.height, y1 * scale + scale))
        if box[2] - box[0] < min_px or box[3] - box[1] < min_px:
            continue
        piece = rgba.crop(box)
        bbox = piece.getbbox()
        if bbox:
            piece = piece.crop(bbox)
        n += 1
        piece.save(out_dir / f"{Path(args.sheet).stem}_{n:02d}.png")
    print(f"extract: {n} 個圖案 → {out_dir}")


# ---------- tile ----------
def load_motifs(src):
    paths = sorted(Path(src).glob("*.png")) if Path(src).is_dir() else [Path(src)]
    motifs = [Image.open(p).convert("RGBA") for p in paths]
    motifs = [m.crop(m.getchannel("A").getbbox()) for m in motifs]  # 裁掉四周透明空白
    if not motifs:
        sys.exit(f"找不到圖案 PNG：{src}")
    return motifs


def paste_wrapped(canvas, motif, x, y):
    """貼在 (x, y)，超出邊界的部分從對邊繞回來，保證無縫。"""
    size = canvas.width
    for dx in (-size, 0, size):
        for dy in (-size, 0, size):
            px, py = x + dx, y + dy
            _paste_clip(canvas, motif, px, py)


def _paste_clip(canvas, motif, px, py):
    """把圖案在 (px, py) 疊上去，只保留落在畫布內的部分。"""
    x0, y0 = max(0, px), max(0, py)
    x1, y1 = min(canvas.width, px + motif.width), min(canvas.height, py + motif.height)
    if x1 <= x0 or y1 <= y0:
        return
    cropped = motif.crop((x0 - px, y0 - py, x1 - px, y1 - py))
    canvas.alpha_composite(cropped, (x0, y0))


def toroidal_dist(a, b, size):
    dx = abs(a[0] - b[0]); dy = abs(a[1] - b[1])
    return math.hypot(min(dx, size - dx), min(dy, size - dy))


def cmd_tile(args):
    rng = random.Random(args.seed)
    motifs = load_motifs(args.motifs)
    size = args.size
    canvas = Image.new("RGBA", (size, size), args.bg)
    target = size * args.motif_ratio  # 圖案長邊目標
    cap = int(target * 1.2)
    motifs = [mm.resize((max(1, int(mm.width * cap / max(mm.size))), max(1, int(mm.height * cap / max(mm.size)))), Image.LANCZOS) if max(mm.size) > cap else mm for mm in motifs]
    placed = []
    tries = 0
    # 佔位圖：用縮小的遮罩檢查圖案實際形狀有沒有疊到（含 --gap 間距），邊界一樣從對邊繞回
    q = 6
    grid = size // q
    occ = np.zeros((grid, grid), dtype=bool)
    gap = max(0, int(round(args.gap / q)))
    while len(placed) < args.count and tries < args.count * 150:
        tries += 1
        m = rng.choice(motifs)
        scale = target * rng.uniform(0.7, 1.15) / max(m.size)
        w, h = max(1, int(m.width * scale)), max(1, int(m.height * scale))
        cx, cy = rng.uniform(0, size), rng.uniform(0, size)
        radius = max(w, h) * 0.5
        if args.spacing and any(toroidal_dist((cx, cy), (px, py), size) < (radius + pr) * args.spacing for px, py, pr in placed):
            continue
        angle = rng.uniform(-args.rotate, args.rotate) if args.rotate else 0
        # 先用縮小版判斷有沒有疊到，通過了才做全尺寸縮放
        small = m.resize((max(1, w // q), max(1, h // q)), Image.BILINEAR)
        if angle:
            small = small.rotate(angle, resample=Image.BILINEAR, expand=True)
        rw, rh = small.width * q, small.height * q
        x0, y0 = int(cx - rw / 2), int(cy - rh / 2)
        mask = np.asarray(small.getchannel("A")) > 20
        if gap:
            mask = np.pad(mask, gap)
            for _ in range(gap):
                mask = mask | np.roll(mask, 1, 0) | np.roll(mask, -1, 0) | np.roll(mask, 1, 1) | np.roll(mask, -1, 1)
        rows = (y0 // q - gap + np.arange(mask.shape[0])) % grid
        cols = (x0 // q - gap + np.arange(mask.shape[1])) % grid
        if (occ[np.ix_(rows, cols)] & mask).any():
            continue
        occ[np.ix_(rows, cols)] |= mask
        piece = m.resize((w, h), Image.LANCZOS)
        if angle:
            piece = piece.rotate(angle, resample=Image.BICUBIC, expand=True)
        paste_wrapped(canvas, piece, int(cx - piece.width / 2), int(cy - piece.height / 2))
        placed.append((cx, cy, radius))
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    canvas.convert("RGB").save(out, quality=95, dpi=DPI)
    print(f"tile: 放了 {len(placed)} 個圖案 → {out}（{size}px, 300 DPI）")


# ---------- check ----------
def cmd_check(args):
    tile = Image.open(args.tile).convert("RGB")
    s = args.view
    small = tile.resize((s, s), Image.LANCZOS)
    arr = np.asarray(small)
    rolled = Image.fromarray(np.roll(np.roll(arr, s // 2, axis=0), s // 2, axis=1))
    sheet = Image.new("RGB", (s * 3 + 20, s * 2), "white")
    for i in range(2):
        for j in range(2):
            sheet.paste(small, (j * s, i * s))
    sheet.paste(rolled.resize((s, s)), (s * 2 + 20, s // 2))
    sheet.save(args.out, quality=90)
    print(f"check: 左邊 2x2 拼接、右邊平移半格（接縫若存在會出現在正中央十字）→ {args.out}")


# ---------- preview ----------
def cmd_preview(args):
    tiles = [Image.open(p).convert("RGB") for p in args.tiles[:6]]
    W, H = 1200, 800
    cols, rows = 3, 2
    cell = W // cols
    sheet = Image.new("RGB", (W, H), "white")
    for i, t in enumerate(tiles):
        sheet.paste(t.resize((cell, cell), Image.LANCZOS), ((i % cols) * cell, (i // cols) * cell))
    sheet.save(args.out, quality=92)
    print(f"preview: {len(tiles)} 張 → {args.out}（1200x800）")


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)

    e = sub.add_parser("extract"); e.add_argument("sheet"); e.add_argument("out_dir")
    e.add_argument("--threshold", type=int, default=235)
    e.add_argument("--scale", type=int, default=4, help="切割時縮小倍數（越大越快）")
    e.add_argument("--grow", type=int, default=3, help="膨脹次數，讓碎片連在一起")
    e.add_argument("--min-size", type=int, default=40)
    e.set_defaults(func=cmd_extract)

    t = sub.add_parser("tile"); t.add_argument("motifs"); t.add_argument("out")
    t.add_argument("--size", type=int, default=3600)
    t.add_argument("--bg", default="#ffffff")
    t.add_argument("--count", type=int, default=40)
    t.add_argument("--motif-ratio", type=float, default=0.12, help="圖案長邊佔圖寬比例")
    t.add_argument("--spacing", type=float, default=0.0, help="圓形粗篩，越大越疏；0＝不用，只看實際形狀")
    t.add_argument("--gap", type=int, default=50, help="圖案之間最少留幾 px（3600 px 畫布）")
    t.add_argument("--rotate", type=float, default=20)
    t.add_argument("--seed", type=int, default=0)
    t.set_defaults(func=cmd_tile)

    c = sub.add_parser("check"); c.add_argument("tile"); c.add_argument("out")
    c.add_argument("--view", type=int, default=600)
    c.set_defaults(func=cmd_check)

    v = sub.add_parser("preview"); v.add_argument("tiles", nargs="+"); v.add_argument("out")
    v.set_defaults(func=cmd_preview)

    args = p.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
