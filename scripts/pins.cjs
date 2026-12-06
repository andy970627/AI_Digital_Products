// Pinterest 直式圖釘（1000x1500）。用法：node scripts/pins.cjs out/pins [只跑某組，如 easter]
// 讀 out/kits、out/clipart、out/coloring 的成品，每個商品做 3 張：A 標題＋主視覺、B 情境、C 細節。
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = process.cwd();
const outDir = path.resolve(process.argv[2] || 'out/pins');
fs.mkdirSync(outDir, { recursive: true });
const f = p => 'file://' + path.join(ROOT, p);
const ls = (d, re) => fs.readdirSync(path.join(ROOT, d)).filter(x => re.test(x)).sort().map(x => path.join(d, x));

const KITS = {
  valentine: { name: 'Valentine', accent: '#D94B5C', ink: '#7a2a3d', bg: '#fff4e6' },
  spring: { name: 'Spring Floral', accent: '#6E9A6B', ink: '#3f5a46', bg: '#fff8ec' },
  stpatrick: { name: "St. Patrick's", accent: '#3E8E5B', ink: '#2f5e3f', bg: '#fff6e0' },
  easter: { name: 'Easter', accent: '#9B7FC7', ink: '#5B4A5E', bg: '#fff8ec' },
};
const FONT = `<link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=Nunito:wght@700;800&display=swap" rel="stylesheet">`;
const base = k => `*{box-sizing:border-box;margin:0}body{width:1000px;height:1500px;overflow:hidden;background:${k.bg};font-family:Nunito,sans-serif;color:${k.ink}}
h1{font-family:Fraunces,serif;font-weight:700;font-size:78px;line-height:1.05;letter-spacing:-1px}
.sub{font-size:34px;font-weight:800;color:${k.accent};margin-top:18px}.chips{display:flex;gap:14px;margin-top:26px;flex-wrap:wrap}
.chip{background:#fff;border:3px solid ${k.accent};border-radius:40px;padding:10px 24px;font-size:26px;font-weight:800}
.brand{position:absolute;bottom:34px;left:0;right:0;text-align:center;font-family:Fraunces,serif;font-size:30px;letter-spacing:4px;opacity:.8}`;

function pages(kitKey, k) {
  const pat = ls(`out/kits/${kitKey}`, /^\d\d-.*\.jpg$/);
  const clip = ls(`out/clipart/${kitKey}/clipart`, /\.png$/);
  const col = ls(`out/coloring/${kitKey}`, /-coloring-\d\d\.png$/);
  const colored = ls(`out/png3000/${kitKey}`, /\.png$/);
  const tile = (p, s = '50%') => `background:url('${f(p)}') 0 0/${s} repeat`;
  const P = [];
  // ---- 圖樣 ----
  P.push([`${kitKey}-patterns-A`, `<div style="padding:70px 70px 0"><h1>${k.name}<br>Seamless Patterns</h1><div class="sub">10 digital papers · 12×12 in · 300 DPI</div></div>
   <div style="position:absolute;top:470px;left:70px;right:70px;display:grid;grid-template-columns:1fr 1fr;gap:22px">${pat.slice(0, 4).map(p => `<div style="height:430px;border-radius:26px;${tile(p)};box-shadow:0 10px 30px rgba(0,0,0,.12)"></div>`).join('')}</div><div class="brand">LARK &amp; TULIP</div>`]);
  P.push([`${kitKey}-patterns-B`, `<div style="position:absolute;inset:0;${tile(pat[1], '34%')};opacity:.25"></div>
   <div style="position:absolute;left:150px;top:330px;width:700px;height:620px;border-radius:18px;${tile(pat[0], '60%')};box-shadow:0 30px 60px rgba(0,0,0,.25)">
     <div style="position:absolute;left:310px;top:0;bottom:0;width:80px;background:${k.accent}"></div><div style="position:absolute;top:270px;left:0;right:0;height:80px;background:${k.accent}"></div>
     <div style="position:absolute;left:270px;top:205px;width:160px;height:120px;border:26px solid ${k.ink};border-radius:50% 50% 50% 50%;transform:rotate(-8deg)"></div></div>
   <div style="position:absolute;left:0;right:0;top:1030px;text-align:center"><h1 style="font-size:64px">Printable Gift Wrap Paper</h1><div class="sub">${k.name} · 10 seamless designs</div></div><div class="brand">LARK &amp; TULIP</div>`]);
  P.push([`${kitKey}-patterns-C`, `<div style="position:absolute;inset:0;${tile(pat[5], '40%')}"></div>
   <div style="position:absolute;left:170px;top:470px;width:660px;height:560px;border-radius:50%;background:${k.bg};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.2)">
   <div style="font-family:Fraunces;font-size:150px;font-weight:700;color:${k.accent};line-height:1">10</div><div style="font-family:Fraunces;font-size:52px;font-weight:700">${k.name}<br>Digital Papers</div><div style="font-size:28px;font-weight:800;margin-top:14px">seamless · scrapbook · cards</div></div>`]);
  // ---- 剪貼畫 ----
  const scatter = clip.map((p, i) => { const c = i % 4, r = Math.floor(i / 4); return `<img src="${f(p)}" style="position:absolute;left:${60 + c * 225 + (r % 2) * 40}px;top:${470 + r * 220}px;width:190px;height:190px;object-fit:contain;transform:rotate(${(i * 37 % 24) - 12}deg)">`; }).join('');
  P.push([`${kitKey}-clipart-A`, `<div style="padding:70px 70px 0"><h1>${k.name}<br>Clipart Bundle</h1><div class="sub">${clip.length} elements · PNG + SVG</div><div class="chips"><span class="chip">transparent PNG</span><span class="chip">SVG</span><span class="chip">sticker sheet</span></div></div>${scatter}<div class="brand">LARK &amp; TULIP</div>`]);
  P.push([`${kitKey}-clipart-B`, `<div style="position:absolute;inset:0;${tile(pat[0], '30%')};opacity:.18"></div>
   <img src="${f(`out/clipart/${kitKey}/stickers-letter.png`)}" style="position:absolute;left:150px;top:150px;width:700px;transform:rotate(-4deg);box-shadow:0 30px 60px rgba(0,0,0,.25);border-radius:8px">
   <div style="position:absolute;left:0;right:0;top:1120px;text-align:center"><h1 style="font-size:66px">Printable Stickers</h1><div class="sub">${k.name} · print &amp; cut at home</div></div>`]);
  P.push([`${kitKey}-clipart-C`, `<div style="display:grid;grid-template-columns:1fr 1fr;gap:30px;padding:90px 90px 0">${clip.slice(0, 4).map(p => `<div style="background:#fff;border-radius:30px;height:380px;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(0,0,0,.08)"><img src="${f(p)}" style="width:76%;height:76%;object-fit:contain"></div>`).join('')}</div>
   <div style="position:absolute;left:90px;right:90px;top:1000px"><h1 style="font-size:66px">Cute ${k.name} Clipart</h1><div class="sub">planners · cards · crafts · invitations</div></div><div class="brand">LARK &amp; TULIP</div>`]);
  // ---- 著色頁 ----
  const heroIdx = 3;
  P.push([`${kitKey}-coloring-A`, `<div style="padding:70px 70px 0"><h1>${k.name}<br>Coloring Pages</h1><div class="sub">10 bold &amp; easy pages · kids &amp; toddlers</div><div class="chips"><span class="chip">PDF + PNG</span><span class="chip">US Letter</span></div></div>
   <img src="${f(col[0])}" style="position:absolute;left:90px;top:560px;width:520px;transform:rotate(-6deg);box-shadow:0 20px 40px rgba(0,0,0,.2)">
   <img src="${f(col[6])}" style="position:absolute;left:400px;top:600px;width:520px;transform:rotate(5deg);box-shadow:0 20px 40px rgba(0,0,0,.2)"><div class="brand" style="color:${k.ink}">LARK &amp; TULIP</div>`]);
  const hero = path.basename(col[heroIdx]);
  P.push([`${kitKey}-coloring-B`, `<div style="position:absolute;left:50px;top:200px;right:50px;height:760px;display:grid;grid-template-columns:1fr 1fr;gap:20px">
   <div style="background:#fff;border-radius:24px;display:flex;align-items:center;justify-content:center"><img src="${f(`out/lineart-png/${kitKey}/${LINE_HERO[kitKey]}.png`)}" style="width:94%"></div>
   <div style="background:#fff;border-radius:24px;display:flex;align-items:center;justify-content:center"><img src="${f(`out/png3000/${kitKey}/${LINE_HERO[kitKey]}.png`)}" style="width:94%"></div></div>
   <div style="position:absolute;left:0;right:0;top:70px;text-align:center;font-size:40px;font-weight:800;color:${k.accent}">before → after</div><div style="position:absolute;left:0;right:0;top:1060px;text-align:center"><h1 style="font-size:72px">Print. Color. Smile.</h1><div class="sub">${k.name} coloring pages for kids</div></div>`]);
  P.push([`${kitKey}-coloring-C`, `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:18px;padding:70px">${col.slice(0, 9).map(p => `<img src="${f(p)}" style="width:100%;box-shadow:0 6px 16px rgba(0,0,0,.12)">`).join('')}</div>
   <div style="position:absolute;left:70px;right:70px;top:1180px;text-align:center"><h1 style="font-size:60px">10 Printable Pages</h1><div class="sub">${k.name} · instant download</div></div>`]);
  return P;
}
const LINE_HERO = { valentine: 'v05a-bird', spring: 's04a-bee', stpatrick: 'p05b-hat', easter: 'e03a-chick' };

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1000, height: 1500 } });
  const tmp = path.join(outDir, '_tmp.html');
  let n = 0;
  for (const [kk, k] of Object.entries(KITS)) {
    if (process.argv[3] && process.argv[3] !== kk) continue;
    for (const [name, body] of pages(kk, k)) {
      fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8">${FONT}<style>${base(k)}</style></head><body>${body}</body></html>`);
      await page.goto('file://' + tmp, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(outDir, `${name}.jpg`), type: 'jpeg', quality: 90 });
      n++;
    }
  }
  fs.unlinkSync(tmp);
  await browser.close();
  console.log(`pins: ${n} 張 → ${outDir}`);
})();
