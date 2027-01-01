// Runs after both Vite builds: writes the finished markup, font preloads and link-preview
// tags into dist/*.html, so the pages are readable before any JavaScript arrives.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { pages, structuredData } from '../.ssr/prerender.js';

const dist = new URL('../dist/', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('.vite/manifest.json', dist), 'utf8'));
// Netlify sets URL to the site's main address. Without it, tags that need a full address are left out.
const site = (process.env.URL ?? '').replace(/\/$/, '');

const fonts = Object.values(manifest)
  .flatMap((e) => [e.file, ...(e.assets ?? [])])
  .filter((f, i, all) => /-latin-wght-normal.*\.woff2$/.test(f) && all.indexOf(f) === i);
if (fonts.length !== 2) throw new Error(`Expected 2 fonts to preload, found ${fonts.length}`);

const fill = (html, mark, value) => {
  if (!html.includes(mark)) throw new Error(`Missing ${mark}`);
  return html.replace(mark, () => value);
};

for (const [name, page] of Object.entries(pages)) {
  const file = new URL(name, dist);
  let html = await readFile(file, 'utf8');
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  const description = html.match(/name="description"\s+content="(.*?)"/)[1];
  const head = fonts.map(
    (f) => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin />`,
  );
  if (page.path) {
    head.push(
      '<meta property="og:type" content="website" />',
      '<meta property="og:site_name" content="Hi-Story" />',
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      '<meta name="twitter:card" content="summary_large_image" />',
    );
    if (site) {
      head.push(
        `<link rel="canonical" href="${site}${page.path}" />`,
        `<meta property="og:url" content="${site}${page.path}" />`,
        `<meta property="og:image" content="${site}/og.jpg" />`,
        '<meta property="og:image:width" content="1200" />',
        '<meta property="og:image:height" content="630" />',
        '<meta property="og:image:alt" content="Hi-Story: say hi to the people who made Nigeria" />',
      );
    }
  }
  if (name === 'index.html') {
    const json = JSON.stringify(structuredData).replaceAll('<', '\\u003c');
    head.push(`<script type="application/ld+json">${json}</script>`);
  }
  html = fill(html, '<!--head-->', head.join('\n    '));
  html = fill(html, '<!--app-->', page.html);
  await writeFile(file, html);
}

const robots = ['User-agent: *', 'Allow: /'];
if (site) {
  robots.push(`Sitemap: ${site}/sitemap.xml`);
  const urls = Object.values(pages).flatMap((p) =>
    p.path ? [`<url><loc>${site}${p.path}</loc></url>`] : [],
  );
  await writeFile(
    new URL('sitemap.xml', dist),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>\n`,
  );
}
await writeFile(new URL('robots.txt', dist), `${robots.join('\n')}\n`);
await rm(new URL('.vite', dist), { recursive: true });
await rm(new URL('../.ssr', import.meta.url), { recursive: true });
console.log(`Prerendered ${Object.keys(pages).length} pages${site ? ` for ${site}` : ''}`);
