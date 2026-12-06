# 產線腳本

`pattern.py` 只用 Pillow 和 numpy，不需要 GPU。

| 步驟 | 指令 | 產出 |
|---|---|---|
| 切圖案 | `python3 scripts/pattern.py extract raw/v01.png out/motifs/` | 一個個去背的圖案 PNG |
| 拼無縫圖 | `python3 scripts/pattern.py tile out/motifs/ out/kit1/p01.jpg --bg "#fbe9ec" --seed 1` | 3600 px、300 DPI JPG |
| 接縫檢查 | `python3 scripts/pattern.py check out/kit1/p01.jpg out/kit1/p01_check.jpg` | 2x2 拼接＋平移半格 |
| 預覽圖 | `python3 scripts/pattern.py preview out/kit1/p0*.jpg out/kit1/preview.jpg` | CF 用 1200x800 |

- 拼圖時圖案超出邊界的部分會從對邊繞回來，所以一定無縫。
- 調疏密用 `--count`、`--spacing`；調圖案大小用 `--motif-ratio`；換色用 `--bg`；換排法用 `--seed`。
- `raw/`、`out/` 不進 git，成品放雲端硬碟。
- 2026-12-06 用測試圖驗證：邊緣色差 0.4～0.75，和圖內相鄰像素差（約 0.47）相同，看不出接縫。
