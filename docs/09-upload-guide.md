# 上架指南（照順序做，帳密自己輸入）

上架包在雲端硬碟「成品／上架包」（不放公開 repo）。重產：`python3 scripts/stock_pack.py`、`node scripts/cf_previews.cjs out/upload/cf`、`python3 scripts/cf_pack.py out/upload/cf`。

## 第一週：Adobe Stock＋Behance（約 50 分鐘）→ 申請 CF

### 1. Adobe Stock（約 30 分鐘）
1. 下載 `adobe-stock-valentine.zip` 等 4 包和 `adobe-stock-metadata.csv`，解壓。
2. 登入 Adobe Stock Contributor → Upload，把 20 張 JPG 拖進去，等處理完。
3. 在「To submit」頁按 **Upload CSV**，選 `adobe-stock-metadata.csv`。標題、關鍵字、類別（8 = Graphic Resources）會自動填好；檔名對不上的那張會不填，回來告訴我。
4. 全選 → 檔案類型選 **Illustration** → 勾 **Created using generative AI tools**（CSV 沒有這欄，一定要手動勾）。
5. 送審。審核通常要幾天到幾週，被退的回報給我（附退件原因）。

CSV 依 Adobe 官方規格產生並自動檢查：Filename ≤30 字元、Title ≤70 字元且無逗號、Keywords ≤50 個、UTF-8。

### 2. Behance 作品集（約 20 分鐘）
1. 用同一個 Adobe ID 登入 Behance，名稱 Lark & Tulip。
2. 建一個專案「Seasonal Patterns, Clipart & Coloring Pages」，圖片用上架包裡各商品的 `preview-1`～`preview-3`（4 組各挑 3～4 張）。
3. About 寫上 CF 帳號 ID 末兩碼（CF 申請規定）；這個數字不要寫進 repo。
4. 專案說明加一句 `Created with AI assistance.`

### 3. 申請 CF 設計師
- 申請表的作品連結填 Behance 專案網址（Adobe Stock 審過的話也一起填）。
- 被退要等 2 個月才能再申請，所以 Behance 放好、Adobe Stock 至少送審後再申請。

## CF 核准後：每件約 5 分鐘，共 12 件
每個 `cf-<組>-<類型>.zip` 解壓後有：
- `lark-and-tulip-….zip`：上傳到 CF 當下載檔
- `preview-1.jpg`～`preview-3.jpg`：1200×800（CF 規定 3:2），照 1→3 的順序傳，1 是封面
- `listing.txt`：標題、說明、標籤，直接複製

類別（選單名稱以 CF 後台為準）：patterns → Graphics › Patterns；clipart → Graphics › Illustrations；coloring → Coloring Pages。都要標 AI 或放 AI 類別。

建議順序（照節日倒數）：情人節 3 件 → 聖派翠克節 3 件 → 復活節 3 件 → 春季 3 件。每上架一件，在 `tracking/listings.csv` 記一列（或回報給我記）。

## 上架後
- Pinterest 圖釘照 `docs/08-pinterest.md` 連到各商品頁。
- 滿 4 週照 `docs/07-demand.md` 比較三種商品。
