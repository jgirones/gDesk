// Draws the icons and the social-sharing images into public/.
// They are kept in the repository; run this again only after changing the
// logo or the hero texts:   node scripts/make-images.cjs
// Needs Playwright with Chromium (npm install --no-save playwright && npx playwright install chromium).
const { chromium } = require('playwright');
const { readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');

const root = join(__dirname, '..');
const pub = join(root, 'public');
const fonts = join(root, 'node_modules/@fontsource/google-sans/files');

// The logo, as in public/favicon.svg. `square` fills the whole canvas, for
// systems that round or crop the icon themselves.
function logo(size, { square = false, pad = 0 } = {}) {
  const glyph = `<g transform="translate(${pad} ${pad}) scale(${(64 - 2 * pad) / 64})">
    <circle cx="29" cy="26" r="10" fill="none" stroke="#fff" stroke-width="6"/>
    <path d="M42 14v29" fill="none" stroke="#fff" stroke-width="6"/>
    <path d="M17 48q12.5 10 25 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <circle cx="51" cy="46" r="4.5" fill="#7BE08F"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">
    <rect width="64" height="64" rx="${square ? 0 : 14}" fill="#1C64C8"/>${glyph}</svg>`;
}

// An .ico file holding PNG images (supported since Windows Vista).
function ico(pngs) {
  const head = Buffer.alloc(6 + 16 * pngs.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
  let offset = head.length;
  pngs.forEach(({ size, data }, i) => {
    const at = 6 + 16 * i;
    head.writeUInt8(size >= 256 ? 0 : size, at); head.writeUInt8(size >= 256 ? 0 : size, at + 1);
    head.writeUInt16LE(1, at + 4); head.writeUInt16LE(32, at + 6);
    head.writeUInt32LE(data.length, at + 8); head.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...pngs.map((p) => p.data)]);
}

function card(t, host) {
  const font = (w) => `@font-face{font-family:GS;font-weight:${w};src:url(data:font/woff2;base64,${readFileSync(join(fonts, `google-sans-latin-${w}-normal.woff2`)).toString('base64')}) format('woff2')}`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    ${font(400)}${font(500)}${font(700)}
    *{margin:0;box-sizing:border-box}
    body{width:1200px;height:630px;overflow:hidden;font-family:GS,sans-serif;color:#eef3fa;
      background:radial-gradient(900px 520px at 18% -10%,#1c64c873,transparent 65%),
                 radial-gradient(640px 420px at 105% 110%,#3fb37f40,transparent 60%),#060d1a}
    body::before{content:"";position:absolute;inset:0;
      background-image:linear-gradient(#ffffff0a 1px,transparent 1px),linear-gradient(90deg,#ffffff0a 1px,transparent 1px);
      background-size:56px 56px;mask-image:radial-gradient(ellipse at 20% 0%,#000,transparent 75%)}
    main{position:relative;padding:72px 84px;height:100%;display:flex;flex-direction:column}
    .brand{display:flex;align-items:center;gap:18px;font-size:40px;font-weight:700;letter-spacing:-.01em}
    .pill{display:inline-flex;align-items:center;gap:12px;margin-top:auto;padding:9px 20px 9px 15px;width:max-content;
      border:1px solid #ffffff2e;border-radius:999px;background:#ffffff0d;font-size:22px;font-weight:500}
    .pill i{width:12px;height:12px;border-radius:50%;background:#7be08f;box-shadow:0 0 0 5px #7be08f33}
    h1{margin-top:26px;font-size:78px;line-height:1.05;letter-spacing:-.035em;font-weight:700}
    h1 span{background:linear-gradient(90deg,#b9d6fb,#6fa5ee 45%,#5fd58a);-webkit-background-clip:text;color:transparent}
    .url{position:absolute;right:84px;top:84px;font-size:22px;color:#a3b1c6}
  </style></head><body><main>
    <div class="brand">${logo(64)}gDesk</div>
    <div class="url">${host}</div>
    <div class="pill"><i></i>${t.hero.pill}</div>
    <h1>${t.hero.title1}<br><span>${t.hero.title2}</span></h1>
  </main></body></html>`;
}

(async () => {
  const { content } = await import(pathToFileURL(join(root, 'src/content/index.js')));
  const { site } = await import(pathToFileURL(join(root, 'src/site.js')));
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });

  async function png(svg, size) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<style>*{margin:0}body{background:transparent}svg{display:block}</style>${svg}`);
    return page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
  }

  writeFileSync(join(pub, 'favicon.ico'), ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(logo(size), size) })))));
  writeFileSync(join(pub, 'favicon-96x96.png'), await png(logo(96), 96));
  writeFileSync(join(pub, 'apple-touch-icon.png'), await png(logo(180, { square: true, pad: 6 }), 180));
  writeFileSync(join(pub, 'icon-192.png'), await png(logo(192), 192));
  writeFileSync(join(pub, 'icon-512.png'), await png(logo(512), 512));
  writeFileSync(join(pub, 'icon-maskable-512.png'), await png(logo(512, { square: true, pad: 11 }), 512));

  await page.setViewportSize({ width: 1200, height: 630 });
  for (const [code, t] of Object.entries(content)) {
    await page.setContent(card(t, new URL(site.url).host), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    writeFileSync(join(pub, `og-${code}.png`), await page.screenshot({ type: 'png' }));
  }
  await browser.close();
  console.log('Images written to public/');
})();
