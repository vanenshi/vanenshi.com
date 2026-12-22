import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { locales } from '../lib/i18n';

const folders = readdirSync(new URL('../content/', import.meta.url), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

async function load(folder: string, lang: string) {
  const file = await import(`../content/${folder}/${lang}.ts`);
  return file[lang];
}

/** The keys, types and list lengths of a value: everything but the words. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]));
  }
  if (typeof value === 'string') return value.trim() ? 'text' : 'empty text';
  return typeof value;
}

describe.each(folders)('content/%s', (folder) => {
  it('has the same shape in every language, with no empty text', async () => {
    const copies = await Promise.all(locales.map((lang) => load(folder, lang)));
    const shapes = copies.map(shape);
    for (const other of shapes) expect(other).toEqual(shapes[0]);
    expect(JSON.stringify(shapes[0])).not.toContain('empty text');
  });
});

describe.each(locales)('page metadata (%s)', (lang) => {
  const pages = folders.filter((folder) => folder !== 'site');

  it.each(pages)('%s has a description of 140 to 160 characters', async (folder) => {
    const { meta } = await load(folder, lang);
    expect(meta.description.length).toBeGreaterThanOrEqual(140);
    expect(meta.description.length).toBeLessThanOrEqual(160);
  });

  it('has a different title and description on every page', async () => {
    const metas = await Promise.all(pages.map(async (folder) => (await load(folder, lang)).meta));
    expect(new Set(metas.map((meta) => meta.title)).size).toBe(pages.length);
    expect(new Set(metas.map((meta) => meta.description)).size).toBe(pages.length);
  });
});
