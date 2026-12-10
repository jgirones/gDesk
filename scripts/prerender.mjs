// Turns the single-page build into one ready-made HTML page per language,
// so the site is plain static files: "/", "/ca/", "/en/". Also writes
// sitemap.xml and robots.txt for the address set in src/site.js.
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const { render, content, site, pathOf } = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')));

const escape = (text) => String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// JSON inside <script>: "<" must not be able to close the element.
const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

const template = await readFile(join(dist, 'index.html'), 'utf8');
const languages = site.languages;
const fallback = languages[0].code;
const pageUrl = (code) => site.url + pathOf(code);
const today = new Date().toISOString().slice(0, 10);

// The typefaces of the first screen are fetched right away instead of after the stylesheet.
const assets = await readdir(join(dist, 'assets'));
const preload = assets
  .filter((name) => /^google-sans-latin-(400|700)-normal-.*\.woff2$/.test(name))
  .map((name) => `<link rel="preload" href="/assets/${name}" as="font" type="font/woff2" crossorigin />`);

function structuredData(code) {
  const t = content[code];
  const url = pageUrl(code);
  const image = `${site.url}/og-${code}.png`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: `${site.url}/`,
        name: site.name,
        inLanguage: languages.map((l) => l.code),
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: code,
        isPartOf: { '@id': `${site.url}/#website` },
        about: { '@id': `${site.url}/#software` },
        primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${site.url}/#software`,
        name: 'gDeskPoint',
        alternateName: site.name,
        description: t.meta.description,
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Remote desktop',
        operatingSystem: 'Windows 10, Windows 11',
        downloadUrl: new URL(site.downloadUrl, site.url).href,
        image,
        url,
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: code,
        mainEntity: t.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };
}

for (const { code, locale } of languages) {
  const { title, description, imageAlt } = content[code].meta;
  const url = pageUrl(code);
  const image = `${site.url}/og-${code}.png`;
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link rel="canonical" href="${url}" />`,
    ...languages.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${pageUrl(l.code)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${pageUrl(fallback)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escape(site.name)}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${locale}" />`,
    ...languages.filter((l) => l.code !== code).map((l) => `<meta property="og:locale:alternate" content="${l.locale}" />`),
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escape(imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(title)}" />`,
    `<meta name="twitter:description" content="${escape(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${escape(imageAlt)}" />`,
    ...preload,
    `<script type="application/ld+json">${json(structuredData(code))}</script>`,
  ].join('\n    ');
  const html = template
    .replace('<html lang="es">', `<html lang="${code}">`)
    .replace('<!--head-->', head)
    .replace('<!--app-->', render(code));
  const folder = join(dist, pathOf(code));
  await mkdir(folder, { recursive: true });
  await writeFile(join(folder, 'index.html'), html);
}

// Every page lists its versions in the other languages, as search engines ask.
const alternates = languages
  .map((l) => `    <xhtml:link rel="alternate" hreflang="${l.code}" href="${pageUrl(l.code)}" />`)
  .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl(fallback)}" />`)
  .join('\n');
const urls = languages
  .map((l) => `  <url>\n    <loc>${pageUrl(l.code)}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n  </url>`)
  .join('\n');
await writeFile(join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`);

await writeFile(join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site.url}/sitemap.xml\n`);

await rm(join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Pages written: ${languages.map((l) => pathOf(l.code)).join('  ')}  (+ sitemap.xml, robots.txt)`);
