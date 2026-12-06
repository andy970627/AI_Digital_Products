"""剪貼畫＋貼紙套組。
用法：python3 scripts/clipart.py <kit名> <svg資料夾> <3000px透明PNG資料夾> <輸出資料夾>
（先用 node scripts/render_svg.cjs motifs/<kit> out/png3000/<kit> 3000 產生 PNG）
產出：clipart/*.png（裁邊、300 DPI）、svg/*.svg、stickers-letter.png（8.5x11 吋可列印貼紙頁）、preview.jpg（1200x800）
"""
import shutil
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

DPI = (300, 300)


def trim(im):
    return im.crop(im.getchannel("A").getbbox())


def sticker(im, border=40, line=4):
    """加白色外框（模擬貼紙切割線）與一圈淡灰線。"""
    pad = border + line + 4
    base = Image.new("RGBA", (im.width + pad * 2, im.height + pad * 2), (0, 0, 0, 0))
    base.alpha_composite(im, (pad, pad))
    a = base.getchannel("A").point(lambda v: 255 if v > 20 else 0)
    outer = a.filter(ImageFilter.MaxFilter(border * 2 + 1)).filter(ImageFilter.GaussianBlur(2)).point(lambda v: 255 if v > 128 else 0)
    ring = outer.filter(ImageFilter.MaxFilter(line * 2 + 1))
    out = Image.new("RGBA", base.size, (0, 0, 0, 0))
    out.paste((210, 200, 205, 255), (0, 0), ring)
    out.paste((255, 255, 255, 255), (0, 0), outer)
    out.alpha_composite(base)
    return trim(out)


def sticker_sheet(pngs, w=2550, h=3300, margin=150):
    sheet = Image.new("RGBA", (w, h), (255, 255, 255, 255))
    cols = 4
    rows = (len(pngs) + cols - 1) // cols
    cw, ch = (w - 2 * margin) // cols, (h - 2 * margin) // rows
    for i, p in enumerate(pngs):
        m = Image.open(p).convert("RGBA")
        m.thumbnail((900, 900), Image.LANCZOS)
        s = sticker(m)
        s.thumbnail((cw - 60, ch - 60), Image.LANCZOS)
        x = margin + (i % cols) * cw + (cw - s.width) // 2
        y = margin + (i // cols) * ch + (ch - s.height) // 2
        sheet.alpha_composite(s, (x, y))
    return sheet.convert("RGB")


def preview(pngs, bg=(255, 250, 246)):
    W, H = 1200, 800
    img = Image.new("RGB", (W, H), bg)
    cols = 5
    rows = (len(pngs) + cols - 1) // cols
    cw, ch = W // cols, H // rows
    for i, p in enumerate(pngs):
        m = Image.open(p).convert("RGBA")
        m.thumbnail((int(cw * 0.78), int(ch * 0.78)), Image.LANCZOS)
        img.paste(m, ((i % cols) * cw + (cw - m.width) // 2, (i // cols) * ch + (ch - m.height) // 2), m)
    return img


def main():
    kit, svg_dir, png_dir, out = sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3]), Path(sys.argv[4])
    (out / "clipart").mkdir(parents=True, exist_ok=True)
    (out / "svg").mkdir(parents=True, exist_ok=True)
    pngs = []
    for p in sorted(png_dir.glob("*.png")):
        im = trim(Image.open(p).convert("RGBA"))
        dst = out / "clipart" / f"{kit}-{p.stem}.png"
        im.save(dst, dpi=DPI)
        pngs.append(dst)
    for s in sorted(svg_dir.glob("*.svg")):
        shutil.copy(s, out / "svg" / f"{kit}-{s.name}")
    sticker_sheet(pngs).save(out / "stickers-letter.png", dpi=DPI)
    preview(pngs).save(out / "preview.jpg", quality=92)
    print(f"clipart: {len(pngs)} 個 PNG＋SVG、貼紙頁、預覽圖 → {out}")


if __name__ == "__main__":
    main()
