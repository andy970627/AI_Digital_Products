# AI 數位商品

把 AI 生成的素材放到國外市集賣，市集會自己帶買家來。這是副業三專案之一；預算分配和跨專案的決定回總部對話討論。

## 現況（2026-12-06）

| 項目 | 狀態 |
|---|---|
| 利基 | 季節數位紙／無縫圖樣：情人節 → 聖派翠克節、復活節 → 春季花卉 |
| 主力市集 | Creative Fabrica（CF）。Design Bundles 不收新賣家，不做 |
| 圖庫 | 先上 Adobe Stock、Freepik；之後加 Dreamstime、123RF |
| 印刷商品 | 作品集送出後再試 Zazzle；TeePublic 等有合適的設計再上 |
| 產圖 | Claude 手寫 SVG 圖案為主（`motifs/`，不花錢）；ChatGPT 付費版是備案；Vercel AI Gateway 只用每月免費額度，不買點數 |
| 店名 | Lark & Tulip（12/6 選定；商標初查見 `docs/05-brand.md`） |
| 進度 | 12 個商品已做好（12/6）：情人節、春季、聖派翠克節、復活節各一組數位紙、剪貼畫＋貼紙、著色頁；Pinterest 圖釘 36 張。下一步：上 Adobe Stock 和 Behance → 申請 CF → 開 Pinterest |
| 驗證 | 上架前查需求、上架後 4 週比較三種商品（`docs/07-demand.md`） |
| 收款 | PayPal 為主、Payoneer 備援；台灣帳戶收不收得到，等 CF 第一筆撥款實測 |

## 規則（每件都要守）

1. 一律標示 AI 生成，或放進平台的 AI 分類。
2. 提示詞、標題、標籤不放藝術家、品牌、角色名稱。
3. 上架前用 USPTO 和 TMview 查標題和標籤用字，結果記進 `tracking/listings.csv`。
4. 不上這些平台：Etsy、Shutterstock、Canva、Envato、Alamy、PromptBase。
5. 登入平台用使用者自己的 Chrome，帳號密碼由使用者自己輸入。
6. 要花錢的事（付費工具、Payoneer 年費等）先回總部對話核准。
7. 這個 repo 是公開的：不放本名、email、各平台帳號 ID（含末兩碼）、收款帳戶、雲端硬碟和信件連結；收入只記金額。

## 停損

上架 50 件仍然零銷售，就換利基。

- 「件」＝不同的設計：同一張圖上多個平台只算 1 件；CF 一組 10 張算 10 件。
- 計數看 `tracking/listings.csv`。

## 目錄

| 路徑 | 內容 |
|---|---|
| `docs/01-payouts.md` | 各平台付款到台灣的方式 |
| `docs/02-paypal-test.md` | PayPal 小額測試步驟與紀錄 |
| `docs/03-niche.md` | 利基比較與決定 |
| `docs/04-listing-checklist.md` | 上架前檢查清單 |
| `docs/05-brand.md` | 店名與商標查詢紀錄 |
| `docs/07-demand.md` | 市場驗證方法與判斷規則 |
| `docs/08-pinterest.md` | Pinterest 開帳號、看板、圖釘文案 |
| `tracking/listings.csv` | 上架追蹤與停損計數 |
| `motifs/` | Claude 手寫的 SVG 圖案原始檔（向量） |
| `prompts/chatgpt-motifs.md` | ChatGPT 產圖案的提示詞（備案） |
| `scripts/` | SVG 轉 PNG、切圖案、拼無縫圖、接縫檢查、預覽圖的腳本 |
