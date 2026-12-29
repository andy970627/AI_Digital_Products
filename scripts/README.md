# 產線腳本

`pattern.py` 只用 Pillow 和 numpy，不需要 GPU。

| 步驟 | 指令 | 產出 |
|---|---|---|
| SVG 轉 PNG | `node scripts/render_svg.cjs motifs/valentine out/motifs/valentine 1200` | 透明背景 PNG（用內建 Playwright） |
| 切圖案（ChatGPT 白底圖才需要） | `python3 scripts/pattern.py extract raw/v01.png out/motifs/` | 一個個去背的圖案 PNG |
| 拼無縫圖 | `python3 scripts/pattern.py tile out/motifs/ out/kit1/p01.jpg --bg "#fbe9ec" --seed 1` | 3600 px、300 DPI JPG |
| 接縫檢查 | `python3 scripts/pattern.py check out/kit1/p01.jpg out/kit1/p01_check.jpg` | 2x2 拼接＋平移半格 |
| 整組重做 | `bash scripts/kits.sh [組名]` | `out/kits/<組名>` 各 10 張＋預覽圖（valentine、spring、stpatrick、easter） |
| 剪貼畫＋貼紙 | `python3 scripts/clipart.py valentine motifs/valentine out/png3000/valentine out/clipart/valentine`（先用 render_svg 出 3000 px） | PNG、SVG、貼紙頁、預覽 |
| 著色線稿 | `python3 scripts/lineart.py motifs/valentine out/lineart-svg/valentine 4` → render_svg 2400 px | 黑線白底 SVG／PNG |
| 著色頁 | `python3 scripts/coloring.py valentine out/lineart-png/valentine out/coloring/valentine` | 10 頁 PNG＋PDF＋預覽 |
| Pinterest 圖釘 | `node scripts/pins.cjs out/pins` | 每商品 3 張 1000×1500 |
| Adobe Stock 包 | `python3 scripts/stock_pack.py out/upload/adobe-stock` | 每組 5 張改短檔名＋官方格式 CSV（自動檢查欄位上限） |
| CF 包 | `node scripts/cf_previews.cjs out/upload/cf` → `python3 scripts/cf_pack.py out/upload/cf` | 每件：下載檔 zip、3 張 1200×800 預覽、listing.txt |
| 預覽圖 | `python3 scripts/pattern.py preview out/kit1/p0*.jpg out/kit1/preview.jpg` | CF 用 1200x800 |

- 拼圖時圖案超出邊界的部分會從對邊繞回來，所以一定無縫。
- 圖案用實際形狀檢查重疊，彼此至少留 `--gap` px（預設 50），邊界一樣繞回對邊；一張約 30 秒。
- 調疏密用 `--count`、`--gap`；調圖案大小用 `--motif-ratio`；換色用 `--bg`；換排法用 `--seed`。
- `tile` 讀圖案時會自動裁掉四周透明空白。
- `raw/`、`out/` 不進 git，成品放雲端硬碟。
- 2026-12-06 用 15 個 SVG 圖案做 6 張樣品：邊緣色差 0.32～0.76，圖內相鄰像素差 0.38～0.53，接縫檢查圖目視看不到接縫。
- 2026-12-06 用測試圖驗證：邊緣色差 0.4～0.75，和圖內相鄰像素差（約 0.47）相同，看不出接縫。

設計變數（顏色、字型、店名標記）集中在 `brand.json`／`brand.cjs`，規則見 `docs/10-visual-system.md`。
