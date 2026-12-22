/**
 * The redirects of next.config.ts, matched and filled in with the functions the Next server
 * uses. `unstable_getResponseFromNextConfig` is not used here: it turns an empty
 * destination into `/`, while the server sends an empty `Location` and a blank page.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { getPathMatch } from 'next/dist/shared/lib/router/utils/path-match';
import { prepareDestination } from 'next/dist/shared/lib/router/utils/prepare-destination';
import { describe, expect, it } from 'vitest';
import { defaultLocale, href, locales } from '../lib/i18n';
import nextConfig from '../next.config';

/** As the server matches with `experimental.caseSensitiveRoutes`. */
const match = (source: string, path: string) => getPathMatch(source, { sensitive: true })(path);

/** Where the first matching redirect sends a path, or null. */
async function redirect(path: string) {
  const config = await nextConfig;
  for (const { source, destination } of await config.redirects!()) {
    const params = match(source, path);
    if (!params) continue;
    return prepareDestination({ appendParamsToQuery: false, destination, params, query: {} })
      .newUrl;
  }
  return null;
}

describe('redirects', () => {
  it.each([
    ['/en', '/'],
    ['/en/en', '/en'],
    ['/en/blog', '/blog'],
    ['/en/blog/some-post', '/blog/some-post'],
    ['/projects', '/'],
    ['/newsletter', '/blog'],
    ['/newsletter/first', '/blog'],
  ])('sends %s to %s', async (from, to) => {
    expect(await redirect(from)).toBe(to);
  });

  it.each(['/', '/blog', '/energy', '/EN'])('leaves %s alone', async (path) => {
    expect(await redirect(path)).toBeNull();
  });

  it('matches routes case-sensitively', async () => {
    expect((await nextConfig).experimental?.caseSensitiveRoutes).toBe(true);
  });
});

/** Where the first matching rewrite of a path goes, or null. */
async function rewrite(path: string) {
  const config = await nextConfig;
  const rewrites = await config.rewrites!();
  if (Array.isArray(rewrites)) throw new Error('next.config.ts returns rewrites by phase.');
  for (const { source, destination } of [...rewrites.beforeFiles!, ...rewrites.afterFiles!]) {
    const params = match(source, path);
    if (!params) continue;
    return prepareDestination({ appendParamsToQuery: false, destination, params, query: {} })
      .newUrl;
  }
  return null;
}

// An unknown slug must miss every route, or its 404 is an empty document.
describe('unknown posts and snippets', () => {
  const slugs = (folder: string) =>
    readdirSync(new URL(`../data/${folder}/`, import.meta.url))
      .filter((file) => file.endsWith('.mdx'))
      // Translations: their slugs are those of the default language.
      .filter((file) => !locales.some((lang) => file.endsWith(`.${lang}.mdx`)))
      // A draft is turned away outside `next dev`, like a post that does not exist.
      .filter(
        (file) =>
          !/^draft: true$/m.test(
            readFileSync(new URL(`../data/${folder}/${file}`, import.meta.url), 'utf8'),
          ),
      )
      .map((file) => file.replace('.mdx', ''));

  // A prefix that is no language of the site, or one in other letters, goes under the
  // default language, where no route matches it.
  it.each(['/xx', '/xx/career', '/EN', '/En/career'])('sends %s to no route', async (from) => {
    expect(await rewrite(from)).toBe(`/${defaultLocale}${from}`);
  });

  it.each([
    ...locales.flatMap((lang) => [href(lang, '/blog/nope'), href(lang, '/snippets/nope')]),
    `/blog/${slugs('blog')[0]}-and-more`,
    `/blog/${slugs('blog')[0].toUpperCase()}`,
    `/snippets/${slugs('snippet')[0].toUpperCase()}`,
    // A draft: it has a file, and the build has no page for it.
    '/blog/writing-reference',
  ])('turns %s away', async (path) => {
    expect(await rewrite(path)).toBe('/en/404');
  });

  it.each([
    ...slugs('blog').map((slug) => `/blog/${slug}`),
    ...slugs('snippet').map((slug) => `/snippets/${slug}`),
  ])('lets %s through to its page', async (path) => {
    expect(await rewrite(path)).toBe(`/en${path}`);
  });

  // Vercel tests the rules on the served file: `<slug>.rsc`, or `<slug>.segments/…` for a link
  // that is loaded in advance.
  it.each(['.rsc', '.prefetch.rsc', '.segments/'])('knows a slug followed by %s', async (end) => {
    for (const path of [`/blog/${slugs('blog')[0]}`, `/snippets/${slugs('snippet')[0]}`]) {
      expect(await rewrite(path + end)).toMatch(`/en${path}`);
    }
    expect(await rewrite(`/blog/nope${end}`)).toBe('/en/404');
    expect(await rewrite(`/blog/${slugs('blog')[0]}-and-more${end}`)).toBe('/en/404');
  });
});

// After the files, Vercel has renamed `/` to `/index`, and the rule would miss it.
it('rewrites the home page before the files', async () => {
  const rewrites = await (await nextConfig).rewrites!();
  expect(rewrites).toHaveProperty('beforeFiles', [
    { source: '/', destination: `/${defaultLocale}` },
  ]);
});
