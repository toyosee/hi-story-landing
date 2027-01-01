import { existsSync } from 'node:fs';
import { expect, it } from 'vitest';
import { RECORD } from '../src/content';
import { pages } from '../src/prerender';

const all = Object.entries(pages);

it.each(all)('%s uses icons, never emojis', (_name, { html }) => {
  // The copyright sign counts as a pictograph in Unicode, and is the one exception.
  expect(html.replaceAll('©', '')).not.toMatch(
    /[\p{Extended_Pictographic}\p{Regional_Indicator}]/u,
  );
});

it.each(all)(
  '%s has no inline styles, which the security policy would block',
  (_name, { html }) => {
    expect(html).not.toContain('style="');
  },
);

it.each(all)('%s links only to pages, files and sections that exist', (_name, { html }) => {
  const landing = pages['index.html'].html;
  for (const [, href = ''] of html.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
    if (/^(https:|mailto:)/.test(href) || href === '/') continue;
    if (href === '/coming-soon') continue;
    const [path = '', id] = href.split('#');
    if (id) expect(landing, href).toContain(`id="${id}"`);
    else expect(existsSync(`public${path}`), href).toBe(true);
  }
});

it('sends every Join Hi-Story button to the coming-soon page', () => {
  const joins = [...pages['index.html'].html.matchAll(/<a href="([^"]+)"[^>]*>Join Hi-Story/g)];
  expect(joins.length).toBeGreaterThanOrEqual(3);
  for (const [, href] of joins) expect(href).toBe('/coming-soon');
});

it('gives every line from the record a book and page', () => {
  for (const r of RECORD) {
    expect(r.source).toMatch(/\(\d{4}\), p\. \d+$/);
    expect(r.url).toMatch(/^https:\/\/archive\.org\/details\//);
  }
});
