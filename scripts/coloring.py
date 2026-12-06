"""著色頁：線稿 PNG 排成 US Letter（8.5x11 吋、300 DPI）頁面，輸出 PNG＋一份多頁 PDF＋CF 預覽圖。
用法：python3 scripts/coloring.py <kit> <線稿PNG資料夾> <輸出資料夾>
頁面：前 6 頁＝一個大主角＋四角小點綴；後 4 頁＝2x2 四格。
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

W, H, M = 2550, 3300, 170
DPI = (300, 300)
LAYOUT = {
    "valentine": {
        "hero": ["v01b-heart-dots", "v02a-tulip", "v02b-rose", "v03a-envelope", "v04a-cupcake", "v05a-bird"],
        "corner": ["v06a-sparkle", "v06b-mini-hearts", "v06c-sprig", "v01a-heart-solid"],
        "grid": [["v01c-heart-outline", "v03b-bow", "v02c-flower", "v04b-macaron"],
                 ["v05b-bird-heart", "v01a-heart-solid", "v02a-tulip", "v06a-sparkle"],
                 ["v04a-cupcake", "v03a-envelope", "v02b-rose", "v01b-heart-dots"],
                 ["v03b-bow", "v05a-bird", "v06c-sprig", "v01c-heart-outline"]],
    },
    "spring": {
        "hero": ["s01a-daisy", "s01c-poppy", "s02a-blossom", "s04a-bee", "s04b-butterfly", "s05a-bouquet"],
        "corner": ["s06a-dots", "s06b-bud", "s03a-leaf", "s02b-branch"],
        "grid": [["s01b-bellflower", "s03b-eucalyptus", "s02b-branch", "s06b-bud"],
                 ["s04a-bee", "s01a-daisy", "s04b-butterfly", "s02a-blossom"],
                 ["s05a-bouquet", "s03a-leaf", "s01c-poppy", "s01b-bellflower"],
                 ["s02a-blossom", "s04b-butterfly", "s03b-eucalyptus", "s01a-daisy"]],
    },
    "stpatrick": {
        "hero": ["p01a-shamrock-solid", "p02a-clover-four", "p03a-rainbow", "p04b-pot", "p05b-hat", "p05a-horseshoe"],
        "corner": ["p06b-sparkle", "p06c-minis", "p01c-shamrock-outline", "p04a-coins"],
        "grid": [["p01b-shamrock-dots", "p06a-bow", "p04a-coins", "p02a-clover-four"],
                 ["p05b-hat", "p03a-rainbow", "p01a-shamrock-solid", "p06b-sparkle"],
                 ["p04b-pot", "p05a-horseshoe", "p06a-bow", "p01c-shamrock-outline"],
                 ["p02a-clover-four", "p04a-coins", "p03a-rainbow", "p01b-shamrock-dots"]],
    },
    "easter": {
        "hero": ["e02b-bunny-face", "e03a-chick", "e05a-basket", "e02a-bunny", "e01a-egg-stripes", "e04a-carrot"],
        "corner": ["e06b-confetti", "e04b-daisy", "e06a-sprig", "e01b-egg-dots"],
        "grid": [["e01a-egg-stripes", "e01b-egg-dots", "e01c-egg-wave", "e04b-daisy"],
                 ["e02b-bunny-face", "e04a-carrot", "e03a-chick", "e05b-tulip"],
                 ["e05a-basket", "e02a-bunny", "e04b-daisy", "e01c-egg-wave"],
                 ["e03a-chick", "e05b-tulip", "e01b-egg-dots", "e02b-bunny-face"]],
    },
}


def load(d, name, box):
    m = Image.open(d / f"{name}.png").convert("RGBA")
    m = m.crop(m.getchannel("A").getbbox())
    m.thumbnail(box, Image.LANCZOS)
    return m


def place(page, m, cx, cy):
    page.paste(m, (int(cx - m.width / 2), int(cy - m.height / 2)), m)


def make_pages(kit, d):
    cfg = LAYOUT[kit]
    pages = []
    for i, hero in enumerate(cfg["hero"]):
        p = Image.new("RGB", (W, H), "white")
        place(p, load(d, hero, (W - 2 * M - 300, H - 2 * M - 900)), W / 2, H / 2)
        corners = [(M + 260, M + 260), (W - M - 260, M + 260), (M + 260, H - M - 260), (W - M - 260, H - M - 260)]
        for j, (cx, cy) in enumerate(corners):
            place(p, load(d, cfg["corner"][(i + j) % 4], (420, 420)), cx, cy)
        pages.append(p)
    for row in cfg["grid"]:
        p = Image.new("RGB", (W, H), "white")
        cw, ch = (W - 2 * M) / 2, (H - 2 * M) / 2
        for j, name in enumerate(row):
            place(p, load(d, name, (int(cw - 160), int(ch - 160))), M + cw * (j % 2 + 0.5), M + ch * (j // 2 + 0.5))
        pages.append(p)
    return pages


def preview(pages):
    img = Image.new("RGB", (1200, 800), (246, 240, 236))
    for k, idx in enumerate([0, 3, 6]):
        t = pages[idx].copy()
        t.thumbnail((330, 430), Image.LANCZOS)
        x, y = 60 + k * 370, 185
        sh = Image.new("RGBA", (t.width + 30, t.height + 30), (0, 0, 0, 0))
        ImageDraw.Draw(sh).rectangle((15, 15, t.width + 15, t.height + 15), fill=(0, 0, 0, 70))
        sh = sh.filter(ImageFilter.GaussianBlur(8))
        img.paste(sh, (x - 5, y - 5), sh)
        img.paste(t, (x, y))
    return img


def main():
    kit, d, out = sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3])
    out.mkdir(parents=True, exist_ok=True)
    pages = make_pages(kit, d)
    for i, p in enumerate(pages, 1):
        p.save(out / f"{kit}-coloring-{i:02d}.png", dpi=DPI)
    pages[0].save(out / f"{kit}-coloring-pages.pdf", save_all=True, append_images=pages[1:], resolution=300)
    preview(pages).save(out / "preview.jpg", quality=92)
    print(f"coloring: {len(pages)} 頁＋PDF＋預覽 → {out}")


if __name__ == "__main__":
    main()
