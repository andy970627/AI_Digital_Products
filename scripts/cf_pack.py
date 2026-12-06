"""CF 上架包：每件商品一個資料夾＝下載檔 zip＋3 張 1200x800 預覽圖＋listing.txt。
用法：先 node scripts/cf_previews.cjs out/upload/cf（產生預覽圖 2、3），再 python3 scripts/cf_pack.py out/upload/cf
圖樣的下載檔用 JPG 品質 90 重新存一份（還是太大就降到 85、80）（3600 px、300 DPI 不變），讓每包小於雲端硬碟連接器的上限。
"""
import io
import shutil
import sys
import zipfile
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from listings import products  # noqa: E402

LIMIT = 7_000_000


def download_zip(kit, kind, dest, q=90):
    with zipfile.ZipFile(dest, "w", zipfile.ZIP_DEFLATED) as z:
        if kind == "patterns":
            for p in sorted(Path(f"out/kits/{kit}").glob("[0-9][0-9]-*.jpg")):
                buf = io.BytesIO()
                Image.open(p).save(buf, "JPEG", quality=q, dpi=(300, 300))
                z.writestr(f"{kit}-{p.name}", buf.getvalue())
        elif kind == "clipart":
            base = Path(f"out/clipart/{kit}")
            for p in sorted((base / "clipart").glob("*.png")) + sorted((base / "svg").glob("*.svg")):
                z.write(p, f"{p.parent.name}/{p.name}")
            z.write(base / "stickers-letter.png", f"{kit}-sticker-sheet-letter.png")
        else:
            base = Path(f"out/coloring/{kit}")
            for p in sorted(base.glob("*-coloring-*.png")) + sorted(base.glob("*.pdf")):
                z.write(p, p.name)


def main():
    out = Path(sys.argv[1] if len(sys.argv) > 1 else "out/upload/cf")
    first = {"patterns": "out/kits/{k}/preview.jpg", "clipart": "out/clipart/{k}/preview.jpg", "coloring": "out/coloring/{k}/preview.jpg"}
    errs = []
    for folder, kind, title, desc, tags in products():
        kit = folder.split("-")[0]
        d = out / folder
        d.mkdir(parents=True, exist_ok=True)
        shutil.copy2(first[kind].format(k=kit), d / "preview-1.jpg")
        (d / "listing.txt").write_text(f"TITLE\n{title}\n\nDESCRIPTION\n{desc}\n\nTAGS\n{tags}\n\nAI：上架時勾選或選 AI 類別（本商品以 AI 協助製作）\n", encoding="utf-8")
        for i in (1, 2, 3):
            p = d / f"preview-{i}.jpg"
            if not p.exists() or Image.open(p).size != (1200, 800):
                errs.append(f"{folder} preview-{i} 缺或尺寸不對")
        pack = out.parent / "cf-zips" / f"cf-{folder}.zip"
        pack.parent.mkdir(parents=True, exist_ok=True)
        for q in ((90, 85, 80) if kind == "patterns" else (90,)):
            download_zip(kit, kind, d / f"lark-and-tulip-{folder}.zip", q)
            with zipfile.ZipFile(pack, "w", zipfile.ZIP_STORED) as z:
                for p in sorted(d.iterdir()):
                    z.write(p, f"{folder}/{p.name}")
            size = pack.stat().st_size
            if size <= LIMIT:
                break
        print(f"{folder}: {size/1e6:.1f} MB")
        if size > LIMIT:
            errs.append(f"{folder} 包 {size/1e6:.1f} MB 超過上限")
    for e in errs:
        print("錯誤：", e)
    sys.exit(1 if errs else 0)


if __name__ == "__main__":
    main()
