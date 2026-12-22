import type { Page } from '@playwright/test';
import sharp from 'sharp';
import { defaultLocale, dir, href, languages, locales } from '../../lib/i18n';
import { siteConfig } from '../../site.config';
import { expect, path, test } from './fixtures';

// The server is up before the test files load, so each URL of the sitemap is its own test.
const sitemap = await (await fetch('http://localhost:4500/sitemap.xml')).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

const widths = [320, 390, 820, 1440];

/** `content` of the one meta tag with this name or property. */
async function meta(page: Page, key: string) {
  const tag = page.locator(`meta[name="${key}"], meta[property="${key}"]`);
  await expect(tag, key).toHaveCount(1);
  const content = await tag.getAttribute('content');
  expect(content, key).toBeTruthy();
  return content as string;
}

/** `hreflang` to URL, of a document in the DOM or fetched from `from`. */
function alternates(page: Page, from?: string) {
  return page.evaluate(async (url) => {
    const doc = url
      ? new DOMParser().parseFromString(await (await fetch(url)).text(), 'text/html')
      : document;
    const links = doc.querySelectorAll('link[rel="alternate"][hreflang]');
    return Object.fromEntries(
      [...links].map((link) => [link.getAttribute('hreflang'), link.getAttribute('href')]),
    ) as Record<string, string>;
  }, from);
}

test('the sitemap lists every language', () => {
  expect(urls.length).toBeGreaterThan(10);
  expect(new Set(urls).size).toBe(urls.length);
  for (const lang of locales) expect(urls).toContain(`${siteConfig.url}${href(lang, '/career')}`);
});

test('titles and descriptions are unique', async ({ page }) => {
  await page.goto('/');
  const metas = await page.evaluate(
    (paths) =>
      Promise.all(
        paths.map(async (url) => {
          const html = await (await fetch(url)).text();
          const doc = new DOMParser().parseFromString(html, 'text/html');
          return {
            title: doc.title,
            description: doc.querySelector('meta[name="description"]')?.getAttribute('content'),
          };
        }),
      ),
    urls.map(path),
  );
  for (const key of ['title', 'description'] as const) {
    const values = metas.map((entry) => entry[key]);
    expect(values.every(Boolean), `every page has a ${key}`).toBe(true);
    const twice = values.filter((value, index) => values.indexOf(value) !== index);
    expect(twice, `repeated ${key}`).toEqual([]);
  }
});

for (const url of urls) {
  const local = path(url);
  const lang =
    locales.find(
      (other) =>
        other !== defaultLocale && (local === `/${other}` || local.startsWith(`/${other}/`)),
    ) ?? defaultLocale;
  // The path without the prefix of its language.
  const canonicalPath = local.slice(href(lang, '/').replace(/\/$/, '').length) || '/';

  test.describe(local, () => {
    test('head, share image and structured data', async ({ page, request, errors }) => {
      const response = await page.goto(local);
      expect(response?.status()).toBe(200);

      await expect(page.locator('h1')).toHaveCount(1);
      // The design system's stylesheet and no other: none can be added by a page.
      const sheets = page.locator('link[rel="stylesheet"]');
      await expect(sheets).toHaveCount(1);
      await expect(sheets).toHaveAttribute('href', /^\/_next\//);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('html')).toHaveAttribute('dir', dir(lang));

      const title = await page.title();
      const description = await meta(page, 'description');
      expect(title).toBeTruthy();

      const canonical = page.locator('link[rel="canonical"]');
      await expect(canonical).toHaveCount(1);
      await expect(canonical).toHaveAttribute('href', url);

      // `hreflang` is there when the page exists in two or more languages, and only then.
      // Every one of them names the same set, itself included.
      const own = await alternates(page);
      const named = Object.keys(own).filter((key) => key !== 'x-default');
      // A post or snippet may lack a translation. Every other page exists in every language.
      const translated = /^\/(blog|snippets)\/./.test(canonicalPath) ? named.length : locales.length;
      expect(named.length).toBe(translated > 1 ? translated : 0);
      if (named.length > 0) {
        expect(own[lang]).toBe(url);
        expect(own['x-default']).toBe(own[defaultLocale] ?? own[named[0]]);
        for (const other of named) {
          expect(urls, `hreflang ${other}`).toContain(own[other]);
          expect(await alternates(page, path(own[other])), `hreflang of ${other}`).toEqual(own);
        }
      }

      expect(await meta(page, 'og:url')).toBe(url);
      expect(await meta(page, 'og:title')).toBe(title);
      expect(await meta(page, 'og:description')).toBe(description);
      expect(await meta(page, 'og:locale')).toBe(languages[lang].ogLocale);
      await meta(page, 'og:type');
      await meta(page, 'og:site_name');
      expect(await meta(page, 'twitter:card')).toBe('summary_large_image');
      expect(await meta(page, 'twitter:title')).toBe(title);
      expect(await meta(page, 'twitter:description')).toBe(description);
      const image = await meta(page, 'og:image');
      expect(await meta(page, 'twitter:image')).toBe(image);
      await meta(page, 'og:image:alt');

      const file = await request.get(path(image));
      expect(file.status()).toBe(200);
      expect(file.headers()['content-type']).toBe('image/jpeg');
      const body = await file.body();
      expect(body.byteLength).toBeLessThan(300_000);
      const { width, height, format } = await sharp(body).metadata();
      expect({ width, height, format }).toEqual({ width: 1200, height: 630, format: 'jpeg' });

      const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
      for (const script of scripts) expect(JSON.parse(script)['@context']).toBeTruthy();
      // The list pages have none.
      if (!/^\/(blog|snippets(\/.+)?)$/.test(canonicalPath))
        expect(scripts.length).toBeGreaterThan(0);

      expect(errors).toEqual([]);
    });

    test('fits every width, without console errors', async ({ page, errors }) => {
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(local, { waitUntil: 'networkidle' });
        // Lazy images load, and fail, only when they come near the screen.
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 700) {
            scrollTo(0, y);
            await new Promise((resolve) => setTimeout(resolve, 30));
          }
          await document.fonts.ready;
        });
        await page.waitForLoadState('networkidle');
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `sideways scroll at ${width}px`).toBe(0);
      }
      expect(errors).toEqual([]);
    });

    test('internal links resolve', async ({ page, request }) => {
      await page.goto(local);
      const hrefs = await page
        .locator('a[href]')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href') as string));
      const internal = [...new Set(hrefs)]
        .map((href) => (href.startsWith(siteConfig.url) ? path(href) : href))
        .filter((href) => href.startsWith('/') || href.startsWith('#'));
      expect(internal.length).toBeGreaterThan(0);

      for (const href of internal) {
        const [file, anchor] = href.split('#');
        // No redirect either: a link names the final address.
        const target = await request.get(file || local, { maxRedirects: 0 });
        expect(target.status(), href).toBe(200);
        // HTML itself defines `#top`: it needs no element.
        if (anchor && anchor !== 'top')
          expect(await target.text(), href).toContain(`id="${decodeURIComponent(anchor)}"`);
      }
    });
  });
}
