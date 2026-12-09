// Pinterest 直式圖釘（1000x1500）。用法：node scripts/pins.cjs out/pins [只跑某組，如 easter]
// 讀 out/kits、out/clipart、out/coloring 的成品，每個商品做 3 張：A 標題＋主視覺、B 情境、C 細節。
// 顏色、字型、字級、圓角、陰影都從 scripts/brand.json 來；每張都要有店名標記。
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const { B, kits, fontCss, vars, brandCss, brand, assertFonts } = require('./brand.cjs');

const ROOT = process.cwd();
const outDir = path.resolve(process.argv[2] || 'out/pins');
fs.mkdirSync(outDir, { recursive: true });
const f = p => 'file://' + path.join(ROOT, p);
const ls = (d, re) => fs.readdirSync(path.join(ROOT, d)).filter(x => re.test(x)).sort().map(x => path.join(d, x));

const T = B.type.pin;
const D = B.fonts.display.family, N = B.fonts.body.family;
const base = k => `${vars(k)}*{box-sizing:border-box;margin:0}body{width:1000px;height:1500px;overflow:hidden;position:relative;background:var(--bg);font-family:"${N}",sans-serif;font-weight:800;color:var(--ink)}
h1{font-family:"${D}",serif;font-weight:700;font-size:${T.h1}px;line-height:1.05;letter-spacing:-1px}.h2{font-size:${T.h2}px}
.sub{font-size:${T.sub}px;font-weight:800;color:var(--accent);margin-top:18px}.chips{display:flex;gap:14px;margin-top:26px;flex-wrap:wrap}
.chip{background:var(--paper);border:3px solid var(--accent);border-radius:var(--r-pill);padding:10px 24px;font-size:${T.chip}px}
${brandCss(T.brand, 'bottom:34px;left:50%;transform:translateX(-50%)')}`;

function pages(kitKey, k) {
  const pat = ls(`out/kits/${kitKey}`, /^\d\d-.*\.jpg$/);
  const clip = ls(`out/clipart/${kitKey}/clipart`, /\.png$/);
  const col = ls(`out/coloring/${kitKey}`, /-coloring-\d\d\.png$/);
  const tile = (p, s = '50%') => `background:url('${f(p)}') 0 0/${s} repeat`;
  const P = [];
  // ---- 圖樣 ----
  P.push([`${kitKey}-patterns-A`, `<div style="padding:70px 70px 0"><h1>${k.name}<br>Seamless Patterns</h1><div class="sub">10 digital papers · 12×12 in · 300 DPI</div></div>
   <div style="position:absolute;top:470px;left:70px;right:70px;display:grid;grid-template-columns:1fr 1fr;gap:22px">${pat.slice(0, 4).map(p => `<div style="height:430px;border-radius:var(--r-lg);${tile(p)};box-shadow:var(--sh-1)"></div>`).join('')}</div>`]);
  P.push([`${kitKey}-patterns-B`, `<div style="position:absolute;inset:0;${tile(pat[1], '34%')};opacity:.25"></div>
   <div style="position:absolute;left:150px;top:330px;width:700px;height:620px;border-radius:var(--r-md);${tile(pat[0], '60%')};box-shadow:var(--sh-3)">
     <div style="position:absolute;left:310px;top:0;bottom:0;width:80px;background:var(--accent)"></div><div style="position:absolute;top:270px;left:0;right:0;height:80px;background:var(--accent)"></div>
     <div style="position:absolute;left:270px;top:205px;width:160px;height:120px;border:26px solid var(--ink);border-radius:50%;transform:rotate(-8deg)"></div></div>
   <div style="position:absolute;left:0;right:0;top:1030px;text-align:center"><h1 class="h2">Printable Gift Wrap Paper</h1><div class="sub">${k.name} · 10 seamless designs</div></div>`]);
  P.push([`${kitKey}-patterns-C`, `<div style="position:absolute;inset:0;${tile(pat[5], '40%')}"></div>
   <div style="position:absolute;left:170px;top:470px;width:660px;height:560px;border-radius:50%;background:var(--bg);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:var(--sh-2)">
   <div style="font-family:'${D}';font-size:${T.display}px;font-weight:700;color:var(--accent);line-height:1">10</div><h1 class="h2">${k.name}<br>Digital Papers</h1><div style="font-size:${T.chip}px;margin-top:14px">seamless · scrapbook · cards</div></div>`]);
  // ---- 剪貼畫 ----
  const scatter = clip.map((p, i) => { const c = i % 4, r = Math.floor(i / 4); return `<img src="${f(p)}" style="position:absolute;left:${60 + c * 225 + (r % 2) * 40}px;top:${470 + r * 220}px;width:190px;height:190px;object-fit:contain;transform:rotate(${(i * 37 % 24) - 12}deg)">`; }).join('');
  P.push([`${kitKey}-clipart-A`, `<div style="padding:70px 70px 0"><h1>${k.name}<br>Clipart Bundle</h1><div class="sub">${clip.length} elements · PNG + SVG</div><div class="chips"><span class="chip">transparent PNG</span><span class="chip">SVG</span><span class="chip">sticker sheet</span></div></div>${scatter}`]);
  P.push([`${kitKey}-clipart-B`, `<div style="position:absolute;inset:0;${tile(pat[0], '30%')};opacity:.18"></div>
   <img src="${f(`out/clipart/${kitKey}/stickers-letter.png`)}" style="position:absolute;left:150px;top:150px;width:700px;transform:rotate(-4deg);box-shadow:var(--sh-3);border-radius:var(--r-sm)">
   <div style="position:absolute;left:0;right:0;top:1120px;text-align:center"><h1 class="h2">Printable Stickers</h1><div class="sub">${k.name} · print &amp; cut at home</div></div>`]);
  P.push([`${kitKey}-clipart-C`, `<div style="display:grid;grid-template-columns:1fr 1fr;gap:30px;padding:90px 90px 0">${clip.slice(0, 4).map(p => `<div style="background:var(--paper);border-radius:var(--r-lg);height:380px;display:flex;align-items:center;justify-content:center;box-shadow:var(--sh-1)"><img src="${f(p)}" style="width:76%;height:76%;object-fit:contain"></div>`).join('')}</div>
   <div style="position:absolute;left:90px;right:90px;top:1000px"><h1 class="h2">Cute ${k.name} Clipart</h1><div class="sub">planners · cards · crafts · invitations</div></div>`]);
  // ---- 著色頁 ----
  P.push([`${kitKey}-coloring-A`, `<div style="padding:70px 70px 0"><h1>${k.name}<br>Coloring Pages</h1><div class="sub">10 bold &amp; easy pages · kids &amp; toddlers</div><div class="chips"><span class="chip">PDF + PNG</span><span class="chip">US Letter</span></div></div>
   <img src="${f(col[0])}" style="position:absolute;left:90px;top:560px;width:520px;transform:rotate(-6deg);box-shadow:var(--sh-2)">
   <img src="${f(col[6])}" style="position:absolute;left:400px;top:600px;width:520px;transform:rotate(5deg);box-shadow:var(--sh-2)">`]);
  P.push([`${kitKey}-coloring-B`, `<div style="position:absolute;left:50px;top:200px;right:50px;height:760px;display:grid;grid-template-columns:1fr 1fr;gap:20px">
   <div style="background:var(--paper);border-radius:var(--r-lg);display:flex;align-items:center;justify-content:center"><img src="${f(`out/lineart-png/${kitKey}/${k.hero}.png`)}" style="width:94%"></div>
   <div style="background:var(--paper);border-radius:var(--r-lg);display:flex;align-items:center;justify-content:center"><img src="${f(`out/png3000/${kitKey}/${k.hero}.png`)}" style="width:94%"></div></div>
   <div class="sub" style="position:absolute;left:0;right:0;top:70px;text-align:center;margin:0">before → after</div><div style="position:absolute;left:0;right:0;top:1060px;text-align:center"><h1 class="h2">Print. Color. Smile.</h1><div class="sub">${k.name} coloring pages for kids</div></div>`]);
  P.push([`${kitKey}-coloring-C`, `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:18px;padding:70px">${col.slice(0, 9).map(p => `<img src="${f(p)}" style="width:100%;box-shadow:var(--sh-1)">`).join('')}</div>
   <div style="position:absolute;left:70px;right:70px;top:1180px;text-align:center"><h1 class="h2">10 Printable Pages</h1><div class="sub">${k.name} · instant download</div></div>`]);
  return P;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1000, height: 1500 } });
  const tmp = path.join(outDir, '_tmp.html');
  let n = 0;
  for (const [kk, k] of Object.entries(kits)) {
    if (process.argv[3] && process.argv[3] !== kk) continue;
    for (const [name, body] of pages(kk, k)) {
      fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8"><style>${fontCss()}${base(k)}</style></head><body>${body}${brand}</body></html>`);
      await page.goto('file://' + tmp, { waitUntil: 'load' });
      await assertFonts(page);
      await page.screenshot({ path: path.join(outDir, `${name}.jpg`), type: 'jpeg', quality: 90 });
      n++;
    }
  }
  fs.unlinkSync(tmp);
  await browser.close();
  console.log(`pins: ${n} 張 → ${outDir}`);
})();
