# 視覺系統（2026-12-29）

所有給買家看的圖（CF 預覽、Pinterest 圖釘）都從同一組設計變數產生，改一處就全部跟著變。

## 設計變數在哪
- `scripts/brand.json`：店名、字型、圓角、陰影、字級，以及四組節日的顏色（accent 主色、ink 文字色、bg 底色）和主圖案。
- `scripts/brand.cjs`：把 brand.json 轉成 CSS 變數（`--accent`、`--ink`、`--bg`、`--paper`、`--r-*`、`--sh-*`），提供店名標記和 `assertFonts`。
- 字型放在 `assets/fonts/`（Fraunces 標題、Nunito 內文，都是 OFL 授權），不從網路抓。

## 規則
1. **字型載不到就報錯**：`assertFonts` 檢查兩個字型都載入，否則中止，不會默默換成系統字型。
2. **每張圖都有店名標記**：底色膠囊、ink 色字。圖釘放底部置中，CF 預覽放右下角。
3. **CF 封面（preview-1）**：左側寫「節日＋商品類型」、一行副標、數量標籤；右側放實際內容（圖樣 2×3 拼貼、剪貼畫 3×3 面板、著色頁兩頁扇形）。不寫價格、授權條款或連結。
4. **對比**：內文用 ink 對 bg（≥ 6.9:1）；accent 對 bg 只有 3～3.8:1，只用在大字和色塊，不用在小字。
5. **新增節日組**：在 brand.json 的 `kits` 加一組（name、accent、ink、bg、hero），再跑 pins.cjs 和 cf_previews.cjs。

## 範本
| 輸出 | 指令 | 尺寸 |
|---|---|---|
| 圖釘 | `node scripts/pins.cjs out/pins` | 1000×1500，9 種版型 |
| CF 預覽 | `node scripts/cf_previews.cjs out/upload/cf` | 1200×800，每件 3 張 |

pattern.py、clipart.py、coloring.py 自己產生的 preview.jpg 只當內部總覽用，不上架。
