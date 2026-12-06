"""把彩色 SVG 圖案轉成著色用線稿 SVG：填色改白、加黑色描邊；深色小細節（眼睛）保留實心黑。
用法：python3 scripts/lineart.py motifs/valentine out/lineart-svg/valentine [描邊寬度=4]
"""
import re
import sys
from pathlib import Path

INK = "#1a1a1a"


def lum(hexcolor):
    h = hexcolor.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def convert_tag(tag, width):
    if tag.startswith("<svg") or tag.startswith("</") or tag.startswith("<!--"):
        return tag
    name = re.match(r"<(\w+)", tag)
    if not name or name.group(1) not in ("path", "circle", "ellipse", "rect", "g", "polygon"):
        return tag
    fill = re.search(r'fill="([^"]+)"', tag)
    stroke = re.search(r'stroke="([^"]+)"', tag)
    t = tag
    if fill and fill.group(1) == "none":
        # 本來就是線條（莖、輪廓）：改成墨色，保留原寬度
        if stroke:
            t = t.replace(stroke.group(0), f'stroke="{INK}"')
        return t
    if fill and fill.group(1).startswith("#") and lum(fill.group(1)) < 0.2:
        # 深色小細節：實心黑
        t = t.replace(fill.group(0), f'fill="{INK}"')
        if stroke:
            t = t.replace(stroke.group(0), f'stroke="{INK}"')
        return t
    if fill:
        t = t.replace(fill.group(0), 'fill="#ffffff"')
    if stroke:
        t = t.replace(stroke.group(0), f'stroke="{INK}"')
    elif fill or name.group(1) != "g":
        t = t.replace(f"<{name.group(1)}", f'<{name.group(1)} stroke="{INK}" stroke-width="{width}" stroke-linejoin="round"', 1)
    return t


def main():
    src, dst = Path(sys.argv[1]), Path(sys.argv[2])
    width = sys.argv[3] if len(sys.argv) > 3 else "4"
    dst.mkdir(parents=True, exist_ok=True)
    for f in sorted(src.glob("*.svg")):
        s = f.read_text()
        s = re.sub(r"<[^>]+>", lambda m: convert_tag(m.group(0), width), s)
        # 淺色描邊（原本的裝飾線）一律改墨色
        s = re.sub(r'stroke="#(?!1a1a1a)[0-9A-Fa-f]{3,6}"', f'stroke="{INK}"', s)
        (dst / f.name).write_text(s)
    print(f"lineart: {len(list(src.glob('*.svg')))} 個 → {dst}")


if __name__ == "__main__":
    main()
