// CF 預覽圖 3 張（1200x800，3:2）：1 封面（搜尋結果縮圖）、2 內容全覽、3 應用情境。
// 用法：node scripts/cf_previews.cjs out/upload/cf [只跑某組]
// 圖上只放商品名與內容說明，不放價格、授權條款或外部連結（CF 規定）。設計變數從 scripts/brand.json 來。
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const { B, kits, fontCss, vars, brandCss, brand, assertFonts } = require('./brand.cjs');

const ROOT = process.cwd();
const outDir = path.resolve(process.argv[2] || 'out/upload/cf');
const f = p => 'file://' + path.join(ROOT, p);
const ls = (d, re) => fs.readdirSync(path.join(ROOT, d)).filter(x => re.test(x)).sort().map(x => path.join(d, x));
const T = B.type.cf;
const D = B.fonts.display.family, N = B.fonts.body.family;
const css = k => `${vars(k)}*{box-sizing:border-box;margin:0}body{width:1200px;height:800px;overflow:hidden;background:var(--bg);font-family:"${N}",sans-serif;font-weight:800;color:var(--ink);position:relative}
h1{font-family:"${D}",serif;font-weight:700;font-size:${T.h1}px;line-height:1.05}.cover{font-size:${T.cover}px;letter-spacing:-1px}
.sub{font-size:${T.sub}px;color:var(--accent);margin-top:12px;line-height:1.45}
.chips{display:flex;gap:10px;margin-top:22px;flex-wrap:wrap}.chip{background:var(--paper);border:3px solid var(--accent);border-radius:var(--r-pill);padding:7px 18px;font-size:${T.chip}px}
${brandCss(T.brand, 'bottom:18px;right:24px')}`;

// 封面：左欄文字（商品名夠大，縮成搜尋結果縮圖也讀得到），右邊放商品本身
const coverText = (k, label, sub, chips) => `<div style="position:absolute;left:56px;top:0;bottom:0;width:440px;display:flex;flex-direction:column;justify-content:center">
  <h1 class="cover">${k.name}<br>${label}</h1><div class="sub">${sub}</div><div class="chips">${chips.map(c => `<span class="chip">${c}</span>`).join('')}</div></div>`;

function pages(kk, k) {
  const pat = ls(`out/kits/${kk}`, /^\d\d-.*\.jpg$/);
  const clip = ls(`out/clipart/${kk}/clipart`, /\.png$/);
  const col = ls(`out/coloring/${kk}`, /-coloring-\d\d\.png$/);
  const tile = (p, s) => `background:url('${f(p)}') 0 0/${s} repeat`;
  return [
    [`${kk}-patterns`, 1, `${coverText(k, 'Digital Paper', '10 seamless designs', ['300 DPI', '12×12 in'])}
      <div style="position:absolute;left:530px;top:0;right:0;bottom:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));gap:8px;padding:8px 8px 8px 0">${pat.slice(0, 6).map(p => `<div style="border-radius:var(--r-sm);${tile(p, '90%')}"></div>`).join('')}</div>`],
    [`${kk}-patterns`, 2, `<div style="padding:40px 50px 0"><h1>All 10 ${k.name} Papers</h1><div class="sub">seamless · 3600×3600 px · 300 DPI JPG</div></div>
      <div style="position:absolute;left:50px;right:50px;top:200px;display:grid;grid-template-columns:repeat(5,1fr);gap:18px">${pat.map(p => `<div style="height:260px;border-radius:var(--r-md);${tile(p, '100%')};box-shadow:var(--sh-1)"></div>`).join('')}</div>`],
    [`${kk}-patterns`, 3, `<div style="position:absolute;inset:0;${tile(pat[1], '30%')};opacity:.22"></div>
      <div style="position:absolute;left:90px;top:120px;width:520px;height:520px;border-radius:var(--r-md);${tile(pat[0], '55%')};box-shadow:var(--sh-3)">
      <div style="position:absolute;left:225px;top:0;bottom:0;width:70px;background:var(--accent)"></div><div style="position:absolute;top:225px;left:0;right:0;height:70px;background:var(--accent)"></div></div>
      <div style="position:absolute;left:680px;top:230px;width:440px"><h1>Wrap, Craft &amp; Create</h1><div class="sub">gift wrap · scrapbook pages<br>cards · planners · backgrounds</div></div>`],
    [`${kk}-clipart`, 1, `${coverText(k, 'Clipart Bundle', `${clip.length} elements + sticker sheet`, ['PNG', 'SVG'])}
      <div style="position:absolute;left:540px;top:40px;right:40px;bottom:40px;background:var(--paper);border-radius:var(--r-lg);box-shadow:var(--sh-1);display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));padding:24px">${clip.slice(0, 9).map(p => `<div style="display:flex;align-items:center;justify-content:center;min-height:0;min-width:0"><img src="${f(p)}" style="width:84%;height:84%;object-fit:contain"></div>`).join('')}</div>`],
    [`${kk}-clipart`, 2, `<div style="padding:36px 50px 0"><h1>${clip.length} ${k.name} Elements</h1><div class="sub">transparent PNG + SVG</div></div>
      <div style="position:absolute;left:50px;right:50px;top:170px;display:grid;grid-template-columns:repeat(${clip.length > 12 ? 8 : 6},1fr);gap:14px">${clip.map(p => `<div style="background:var(--paper);border-radius:var(--r-md);height:${clip.length > 12 ? 170 : 260}px;display:flex;align-items:center;justify-content:center"><img src="${f(p)}" style="width:82%;height:82%;object-fit:contain"></div>`).join('')}</div>`],
    [`${kk}-clipart`, 3, `<div style="position:absolute;inset:0;${tile(pat[0], '25%')};opacity:.18"></div>
      <img src="${f(`out/clipart/${kk}/stickers-letter.png`)}" style="position:absolute;left:110px;top:60px;height:680px;transform:rotate(-4deg);box-shadow:var(--sh-3);border-radius:var(--r-sm)">
      <div style="position:absolute;left:700px;top:250px;width:440px"><h1>Printable Sticker Sheet</h1><div class="sub">US Letter · print &amp; cut at home</div></div>`],
    [`${kk}-coloring`, 1, `${coverText(k, 'Coloring Pages', '10 printable pages for kids', ['PDF + PNG', 'US Letter'])}
      <img src="${f(col[0])}" style="position:absolute;left:560px;top:90px;width:390px;transform:rotate(-6deg);box-shadow:var(--sh-2)">
      <img src="${f(col[6])}" style="position:absolute;left:770px;top:120px;width:390px;transform:rotate(5deg);box-shadow:var(--sh-2)">`],
    [`${kk}-coloring`, 2, `<div style="padding:30px 50px 0"><h1>10 ${k.name} Coloring Pages</h1><div class="sub">US Letter · PDF + PNG · bold &amp; easy lines</div></div>
      <div style="position:absolute;left:60px;right:60px;top:170px;display:grid;grid-template-columns:repeat(5,1fr);gap:22px">${col.map(p => `<img src="${f(p)}" style="width:100%;box-shadow:var(--sh-1)">`).join('')}</div>`],
    [`${kk}-coloring`, 3, `<div style="position:absolute;left:60px;top:90px;width:700px;height:620px;display:grid;grid-template-columns:1fr 1fr;gap:20px">
      <div style="background:var(--paper);border-radius:var(--r-md);display:flex;align-items:center;justify-content:center"><img src="${f(`out/lineart-png/${kk}/${k.hero}.png`)}" style="width:90%"></div>
      <div style="background:var(--paper);border-radius:var(--r-md);display:flex;align-items:center;justify-content:center"><img src="${f(`out/png3000/${kk}/${k.hero}.png`)}" style="width:90%"></div></div>
      <div class="sub" style="position:absolute;left:60px;top:40px;width:700px;text-align:center;margin:0">before → after</div>
      <div style="position:absolute;left:810px;top:270px;width:340px"><h1>Print. Color. Smile.</h1><div class="sub">for toddlers &amp; young kids</div></div>`],
  ];
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  const only = process.argv[3];
  let n = 0;
  for (const [kk, k] of Object.entries(kits)) {
    if (only && only !== kk) continue;
    for (const [prod, idx, body] of pages(kk, k)) {
      const dir = path.join(outDir, prod); fs.mkdirSync(dir, { recursive: true });
      const tmp = path.join(dir, '_tmp.html');
      fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8"><style>${fontCss()}${css(k)}</style></head><body>${body}${brand}</body></html>`);
      await page.goto('file://' + tmp, { waitUntil: 'load' });
      await assertFonts(page);
      await page.screenshot({ path: path.join(dir, `preview-${idx}.jpg`), type: 'jpeg', quality: 88 });
      fs.unlinkSync(tmp); n++;
    }
  }
  await browser.close();
  console.log(`cf_previews: ${n} 張 → ${outDir}`);
})();
