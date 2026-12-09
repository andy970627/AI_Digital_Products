# 字型

| 檔案 | 字型 | 用途 | 授權 |
|---|---|---|---|
| `Fraunces-VF.ttf` | Fraunces（可變字型） | 標題、店名 | SIL Open Font License 1.1（`OFL-Fraunces.txt`） |
| `Nunito-VF.ttf` | Nunito（可變字型） | 副標、標籤 | SIL Open Font License 1.1（`OFL-Nunito.txt`） |

- 來源：Google Fonts 官方 repo（github.com/google/fonts 的 `ofl/fraunces`、`ofl/nunito`），2026-12-09 下載，只改了檔名（原檔名含方括號，不方便寫成網址）。
- OFL 允許商用、可以內嵌在圖片裡，也可以連同授權檔一起再散布；字型檔不能單獨販售。
- 出圖腳本從這裡讀字型，不依賴網路；字型沒載入時腳本會直接報錯停止（`scripts/brand.cjs` 的 `assertFonts`）。
