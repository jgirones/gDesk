// Turns the single-page build into one ready-made HTML page per language,
// so the site is plain static files: "/", "/ca/", "/en/".
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const { render, content, site, pathOf } = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')));

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const template = await readFile(join(dist, 'index.html'), 'utf8');
const fallback = site.languages[0].code;

for (const { code } of site.languages) {
  const { title, description } = content[code].meta;
  const url = site.url + pathOf(code);
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...site.languages.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${site.url}${pathOf(l.code)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${site.url}${pathOf(fallback)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="gDesk" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${code}" />`,
  ].join('\n    ');
  const html = template
    .replace('<html lang="es">', `<html lang="${code}">`)
    .replace('<!--head-->', head)
    .replace('<!--app-->', render(code));
  const folder = join(dist, pathOf(code));
  await mkdir(folder, { recursive: true });
  await writeFile(join(folder, 'index.html'), html);
}

const pages = site.languages.map((l) => `  <url><loc>${site.url}${pathOf(l.code)}</loc></url>`).join('\n');
await writeFile(join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages}\n</urlset>\n`);
await rm(join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Pages written: ${site.languages.map((l) => pathOf(l.code)).join('  ')}`);
