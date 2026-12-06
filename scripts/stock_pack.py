"""Adobe Stock 上架包：每組挑 5 張圖樣改短檔名，產生官方格式的 metadata CSV，並自我檢查。
用法：python3 scripts/stock_pack.py out/upload/adobe-stock
CSV 規格（Adobe 官方 CSV requirements，2026-06-11 版）：欄位 Filename,Title,Keywords,Category,Releases；
檔名 ≤30 字元、標題 ≤70 字元且不含逗號、關鍵字 ≤50 個、UTF-8。Category 8 = Graphic Resources。
生成式 AI 勾選框不在 CSV 裡，上傳後要在網頁上手動勾。
"""
import csv
import shutil
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from listings import KITS, STOCK_COMMON  # noqa: E402

CATEGORY = 8


def rows():
    for key, k in KITS.items():
        for name, color in k["stock_picks"].items():
            fn = f"lt-{key}-{name}.jpg"
            size = "Ditsy " if "tiny" in name else ("Large " if "big" in name else "")
            title = f"{size}{k['stock_subject']} seamless pattern on {color}"
            kw = [w.strip() for w in (k["stock_kw"] + ", " + color + ", " + STOCK_COMMON).split(",") if w.strip()]
            kw = list(dict.fromkeys(kw))[:50]
            yield Path(f"out/kits/{key}/{name}.jpg"), fn, title, kw


def main():
    out = Path(sys.argv[1] if len(sys.argv) > 1 else "out/upload/adobe-stock")
    out.mkdir(parents=True, exist_ok=True)
    errs, n = [], 0
    with open(out / "adobe-stock-metadata.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Filename", "Title", "Keywords", "Category", "Releases"])
        for src, fn, title, kw in rows():
            if not src.exists():
                errs.append(f"缺檔 {src}")
                continue
            shutil.copy2(src, out / fn)
            if len(fn) > 30: errs.append(f"檔名太長 {fn}")
            if len(title) > 70 or "," in title: errs.append(f"標題不合規 {title}")
            if len(kw) > 50: errs.append(f"關鍵字太多 {fn}")
            w.writerow([fn, title, ", ".join(kw), CATEGORY, ""])
            n += 1
    print(f"stock_pack: {n} 張 → {out}")
    for e in errs:
        print("錯誤：", e)
    sys.exit(1 if errs else 0)


if __name__ == "__main__":
    main()
