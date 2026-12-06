// 把資料夾裡的 SVG 轉成透明背景 PNG，並裁掉四周空白。
// 用法：node scripts/render_svg.cjs motifs/valentine out/motifs/valentine [長邊px=1200]
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');

const [src, dst, sizeArg] = process.argv.slice(2);
if (!src || !dst) { console.error('用法：node scripts/render_svg.cjs <svg資料夾> <輸出資料夾> [長邊px]'); process.exit(1); }
const size = Number(sizeArg || 1200);
fs.mkdirSync(dst, { recursive: true });
const files = fs.readdirSync(src).filter(f => f.endsWith('.svg')).sort();
(async () => {
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: size, height: size } });
for (const f of files) {
  const svg = fs.readFileSync(path.join(src, f), 'utf8')
    .replace('<svg ', `<svg width="${size}" height="${size}" `);
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
  const out = path.join(dst, f.replace(/\.svg$/, '.png'));
  await page.locator('svg').screenshot({ path: out, omitBackground: true });
  console.log(out);
}
await browser.close();
})();
