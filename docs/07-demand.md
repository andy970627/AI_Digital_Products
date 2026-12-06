# 市場驗證

## 為什麼延伸到剪貼畫和著色頁（2026-12-06）
CF 的訂閱收入依「下載數 × 點數」分配。點數：Patterns 1、Illustrations／Graphics（剪貼畫）2、Coloring Pages 2、Laser Cutting 4、3D SVG 7。
- 來源：CF 設計師文件 2025-07（https://cdn.creativefabrica.com/2025/07/16/Designer-Documentation-07_2025.pdf）、設計師條款 V1.5（2026-03-13）
- 同一組圖案做成剪貼畫或著色頁，每次下載的價值是數位紙的 2 倍，而且幾乎不用多花時間（腳本 `clipart.py`、`lineart.py`、`coloring.py`）。
- 杯套、雷射切割暫不做（使用者 12/6 決定）。

## 上架前：零預算查需求（每個方向查一次，結果填下表）
CF 和 Etsy 擋自動抓取，要用瀏覽器手動查，約 15 分鐘：
1. **Etsy 搜尋建議**：在搜尋框打關鍵字，不按 Enter，記下前 5 個建議詞；這些是真實搜尋詞，也可以拿來當標題用字。
2. **CF 結果數**：在 CF 搜尋同一個詞，記下結果數，再看前 10 個商品的收藏數（愛心）。
3. **判讀**：結果很多、收藏也多，代表需求大但競爭也大，要靠細分主題切入；結果少、收藏多，代表機會；兩者都少，代表沒需求，先不做。

| 關鍵字 | Etsy 建議前 5 | CF 結果數 | CF 前 10 收藏中位數 | 判讀 | 查詢日 |
|---|---|---|---|---|---|
| valentine digital paper | | | | | |
| valentine clipart | | | | | |
| valentine coloring pages | | | | | |
| spring floral clipart | | | | | |
| spring coloring pages | | | | | |
| bee clipart | | | | | |
| shamrock digital paper | | | | | |
| st patricks clipart | | | | | |
| easter coloring pages | | | | | |
| easter egg pattern | | | | | |

## 上架後：4 週比較（記在 `tracking/listings.csv`）
- 欄位：`product_type`（patterns／clipart／coloring）、`points`、`views`、`favorites`、`downloads`、`check_date`。每週一抄一次 CF 後台數字。
- **判斷規則**（上架滿 4 週）：
  - 以「每件每週下載數 × 點數」比較三種類型，最高的類型加碼（下一個節日先做這種）。
  - 一種類型 4 週零下載、收藏也少於 3 個，就停做這種。
  - 原本的停損照舊：50 個不同設計全部零銷售就換利基。
- Pinterest 也看：每張圖釘的曝光、儲存、外連點擊；點擊多但 CF 沒下載，代表商品頁或價格有問題，不是沒需求。
