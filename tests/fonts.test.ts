import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { languages, locales } from '../lib/i18n';

// next/font only works inside the Next compiler.
vi.mock('next/font/google', () => ({ JetBrains_Mono: () => ({ variable: 'mono' }) }));

const css = readFileSync(new URL('../ds/tokens.css', import.meta.url), 'utf8');
const declared = [...css.matchAll(/url\('(\/static\/fonts\/[^']+)'\)/g)].map((match) => match[1]);
const exists = (path: string) => existsSync(new URL(`../public${path}`, import.meta.url));

describe('self-hosted fonts', () => {
  it('has the file of every @font-face in public/', () => {
    expect(declared.length).toBeGreaterThan(0);
    expect(declared.filter((path) => !exists(path))).toEqual([]);
  });

  // A preloaded file that no @font-face names is downloaded twice, or for nothing.
  it.each(locales)('preloads only declared files for %s', async (lang) => {
    const { preloadedFonts } = await import('../ds/fonts');
    const files = preloadedFonts[languages[lang].script];
    expect(files.length).toBeGreaterThan(0);
    expect(declared).toEqual(expect.arrayContaining(files));
  });
});
