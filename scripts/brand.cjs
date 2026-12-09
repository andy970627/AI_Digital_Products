// 讀 brand.json，提供出圖腳本共用的字型、CSS 變數、店名標記與字型檢查。
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const B = JSON.parse(fs.readFileSync(path.join(__dirname, 'brand.json'), 'utf8'));

// 本機字型，不依賴網路
const fontCss = () => Object.values(B.fonts).map(f =>
  `@font-face{font-family:"${f.family}";src:url("file://${path.join(ROOT, f.file)}") format("truetype");font-weight:100 900}`).join('');

// 每組的顏色＋共用的圓角、陰影，寫成 CSS 變數
const vars = k => `:root{--accent:${k.accent};--ink:${k.ink};--bg:${k.bg};--paper:${B.neutral.paper};` +
  Object.entries(B.radius).map(([n, v]) => `--r-${n}:${v}px;`).join('') +
  Object.entries(B.shadow).map(([n, v]) => `--sh-${n}:${v};`).join('') + '}';

// 店名標記：一律放在底色膠囊上，壓在圖上也看得清楚
const brandCss = (size, place) => `.brand{position:absolute;${place};background:var(--bg);color:var(--ink);font-family:"${B.fonts.display.family}",serif;font-weight:700;font-size:${size}px;letter-spacing:${Math.round(size / 7)}px;padding:${Math.round(size * .3)}px ${Math.round(size * .8)}px;border-radius:var(--r-pill);white-space:nowrap}`;
const brand = `<div class="brand">${B.name.replace('&', '&amp;')}</div>`;

// 字型沒載入就報錯停止，不讓瀏覽器默默換成預設字體
async function assertFonts(page) {
  const fams = Object.values(B.fonts).map(f => `${f.weight} 40px "${f.family}"`);
  const ok = await page.evaluate(async list => {
    const r = await Promise.all(list.map(s => document.fonts.load(s)));
    return r.map(x => x.length > 0 && x.every(f => f.status === 'loaded'));
  }, fams);
  if (!ok.every(Boolean)) throw new Error(`字型沒載入：${fams.filter((_, i) => !ok[i]).join('、')}`);
}

module.exports = { B, ROOT, kits: B.kits, fontCss, vars, brandCss, brand, assertFonts };
