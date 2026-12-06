// CF 預覽圖第 2、3 張（1200x800，3:2）。第 1 張沿用各商品現有的 preview.jpg。
// 用法：node scripts/cf_previews.cjs out/upload/cf
// 圖上只放商品名與內容說明，不放價格、授權條款或外部連結（CF 規定）。
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = process.cwd();
const outDir = path.resolve(process.argv[2] || 'out/upload/cf');
const f = p => 'file://' + path.join(ROOT, p);
const ls = (d, re) => fs.readdirSync(path.join(ROOT, d)).filter(x => re.test(x)).sort().map(x => path.join(d, x));
const KITS = {
  valentine: { name: 'Valentine', accent: '#D94B5C', ink: '#7a2a3d', bg: '#fff4e6', hero: 'v05a-bird' },
  spring: { name: 'Spring Floral', accent: '#6E9A6B', ink: '#3f5a46', bg: '#fff8ec', hero: 's04a-bee' },
  stpatrick: { name: "St. Patrick's", accent: '#3E8E5B', ink: '#2f5e3f', bg: '#fff6e0', hero: 'p05b-hat' },
  easter: { name: 'Easter', accent: '#9B7FC7', ink: '#5B4A5E', bg: '#fff8ec', hero: 'e03a-chick' },
};
const FONT = `<link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=Nunito:wght@700;800&display=swap" rel="stylesheet">`;
const css = k => `*{box-sizing:border-box;margin:0}body{width:1200px;height:800px;overflow:hidden;background:${k.bg};font-family:Nunito,sans-serif;color:${k.ink};position:relative}
h1{font-family:Fraunces,serif;font-weight:700;font-size:54px;line-height:1.05}.sub{font-size:24px;font-weight:800;color:${k.accent};margin-top:10px}
.brand{position:absolute;bottom:18px;right:28px;font-family:Fraunces,serif;font-size:20px;letter-spacing:3px;opacity:.75}`;

function pages(kk, k) {
  const pat = ls(`out/kits/${kk}`, /^\d\d-.*\.jpg$/);
  const clip = ls(`out/clipart/${kk}/clipart`, /\.png$/);
  const col = ls(`out/coloring/${kk}`, /-coloring-\d\d\.png$/);
  const tile = (p, s) => `background:url('${f(p)}') 0 0/${s} repeat`;
  return [
    [`${kk}-patterns`, 2, `<div style="padding:40px 50px 0"><h1>All 10 ${k.name} Papers</h1><div class="sub">seamless · 3600×3600 px · 300 DPI JPG</div></div>
      <div style="position:absolute;left:50px;right:50px;top:200px;display:grid;grid-template-columns:repeat(5,1fr);gap:18px">${pat.map(p => `<div style="height:260px;border-radius:14px;${tile(p, '100%')};box-shadow:0 6px 18px rgba(0,0,0,.12)"></div>`).join('')}</div><div class="brand">LARK &amp; TULIP</div>`],
    [`${kk}-patterns`, 3, `<div style="position:absolute;inset:0;${tile(pat[1], '30%')};opacity:.22"></div>
      <div style="position:absolute;left:90px;top:120px;width:520px;height:520px;border-radius:16px;${tile(pat[0], '55%')};box-shadow:0 26px 50px rgba(0,0,0,.25)">
      <div style="position:absolute;left:225px;top:0;bottom:0;width:70px;background:${k.accent}"></div><div style="position:absolute;top:225px;left:0;right:0;height:70px;background:${k.accent}"></div></div>
      <div style="position:absolute;left:680px;top:230px;width:440px"><h1>Wrap, Craft &amp; Create</h1><div class="sub" style="font-size:26px;line-height:1.5">gift wrap · scrapbook pages<br>cards · planners · backgrounds</div></div><div class="brand">LARK &amp; TULIP</div>`],
    [`${kk}-clipart`, 2, `<div style="padding:36px 50px 0"><h1>${clip.length} ${k.name} Elements</h1><div class="sub">transparent PNG + SVG</div></div>
      <div style="position:absolute;left:50px;right:50px;top:170px;display:grid;grid-template-columns:repeat(${clip.length > 12 ? 8 : 6},1fr);gap:14px">${clip.map(p => `<div style="background:#fff;border-radius:16px;height:${clip.length > 12 ? 170 : 260}px;display:flex;align-items:center;justify-content:center"><img src="${f(p)}" style="width:82%;height:82%;object-fit:contain"></div>`).join('')}</div><div class="brand">LARK &amp; TULIP</div>`],
    [`${kk}-clipart`, 3, `<div style="position:absolute;inset:0;${tile(pat[0], '25%')};opacity:.18"></div>
      <img src="${f(`out/clipart/${kk}/stickers-letter.png`)}" style="position:absolute;left:110px;top:60px;height:680px;transform:rotate(-4deg);box-shadow:0 24px 50px rgba(0,0,0,.25);border-radius:6px">
      <div style="position:absolute;left:700px;top:250px;width:440px"><h1>Printable Sticker Sheet</h1><div class="sub" style="font-size:26px">US Letter · print &amp; cut at home</div></div><div class="brand">LARK &amp; TULIP</div>`],
    [`${kk}-coloring`, 2, `<div style="padding:30px 50px 0"><h1>10 ${k.name} Coloring Pages</h1><div class="sub">US Letter · PDF + PNG · bold &amp; easy lines</div></div>
      <div style="position:absolute;left:60px;right:60px;top:170px;display:grid;grid-template-columns:repeat(5,1fr);gap:22px">${col.map(p => `<img src="${f(p)}" style="width:100%;box-shadow:0 6px 16px rgba(0,0,0,.14)">`).join('')}</div><div class="brand">LARK &amp; TULIP</div>`],
    [`${kk}-coloring`, 3, `<div style="position:absolute;left:60px;top:90px;width:700px;height:620px;display:grid;grid-template-columns:1fr 1fr;gap:20px">
      <div style="background:#fff;border-radius:20px;display:flex;align-items:center;justify-content:center"><img src="${f(`out/lineart-png/${kk}/${k.hero}.png`)}" style="width:90%"></div>
      <div style="background:#fff;border-radius:20px;display:flex;align-items:center;justify-content:center"><img src="${f(`out/png3000/${kk}/${k.hero}.png`)}" style="width:90%"></div></div>
      <div style="position:absolute;left:60px;top:40px;width:700px;text-align:center;font-size:28px;font-weight:800;color:${k.accent}">before → after</div>
      <div style="position:absolute;left:810px;top:270px;width:340px"><h1>Print. Color. Smile.</h1><div class="sub" style="font-size:26px">for toddlers &amp; young kids</div></div><div class="brand">LARK &amp; TULIP</div>`],
  ];
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  const only = process.argv[3];
  let n = 0;
  for (const [kk, k] of Object.entries(KITS)) {
    if (only && only !== kk) continue;
    for (const [prod, idx, body] of pages(kk, k)) {
      const dir = path.join(outDir, prod); fs.mkdirSync(dir, { recursive: true });
      const tmp = path.join(dir, '_tmp.html');
      fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8">${FONT}<style>${css(k)}</style></head><body>${body}</body></html>`);
      await page.goto('file://' + tmp, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(dir, `preview-${idx}.jpg`), type: 'jpeg', quality: 88 });
      fs.unlinkSync(tmp); n++;
    }
  }
  await browser.close();
  console.log(`cf_previews: ${n} 張 → ${outDir}`);
})();
