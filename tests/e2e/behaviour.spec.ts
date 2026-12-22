import { defaultLocale, dir, href, locales, otherLanguages } from '../../lib/i18n';
import { expect, test } from './fixtures';

const redirects = [
  ['/en', '/'],
  ['/en/career', '/career'],
  ['/en/blog/safe-and-dynamic-urls-with-ts', '/blog/safe-and-dynamic-urls-with-ts'],
  ['/projects', '/'],
  ['/newsletter', '/blog'],
  ['/newsletter/anything', '/blog'],
];

for (const [from, to] of redirects) {
  test(`${from} redirects to ${to} for good`, async ({ request }) => {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe(to);
  });
}

const missing = [
  '/work/nope',
  ...locales.flatMap((lang) => [
    href(lang, '/nope'),
    href(lang, '/blog/nope'),
    href(lang, '/snippets/nope'),
  ]),
  // Not a language of the site, and one in other letters.
  '/xx',
  '/xx/career',
  '/EN',
  '/En/career',
  '/blog/Safe-and-dynamic-urls-with-ts',
];

for (const address of missing) {
  test(`${address} is a real 404 page`, async ({ page }) => {
    const response = await page.goto(address);
    expect(response?.status()).toBe(404);
    // Without JavaScript the words are there too.
    expect(await response?.text()).toContain('This page doesn’t exist');
    await expect(page.locator('h1').first()).toBeVisible();
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/);
  });
}

// writing-reference.mdx has `draft: true`: it exists in `next dev` only.
test('a draft is not in the build', async ({ request }) => {
  const draft = 'writing-reference';
  const addresses = locales.map((lang) => href(lang, `/blog/${draft}`));
  for (const address of [...addresses, `/og/${defaultLocale}/blog/${draft}.jpg`]) {
    expect((await request.get(address)).status(), address).toBe(404);
  }
  const lists = locales.flatMap((lang) =>
    ['/', '/blog', '/feed.xml'].map((path) => href(lang, path)),
  );
  for (const list of ['/sitemap.xml', ...lists]) {
    const response = await request.get(list);
    expect(response.status(), list).toBe(200);
    expect(await response.text(), list).not.toContain(draft);
  }
});

test('the header links to every other language and back', async ({ page }) => {
  // A link to another language names it in `hreflang`. The phone menu holds a hidden copy.
  const links = page.locator('nav a[hreflang]').filter({ visible: true });
  const html = page.locator('html');
  await page.goto('/career');
  await expect(links).toHaveCount(locales.length - 1);

  for (const other of otherLanguages(defaultLocale)) {
    await links.and(page.locator(`[hreflang="${other}"]`)).click();
    await expect(page).toHaveURL(href(other, '/career'));
    await expect(html).toHaveAttribute('lang', other);
    await expect(html).toHaveAttribute('dir', dir(other));

    await links.and(page.locator(`[hreflang="${defaultLocale}"]`)).click();
    await expect(page).toHaveURL('/career');
    await expect(html).toHaveAttribute('dir', dir(defaultLocale));
  }
});

test('the phone menu opens, closes and navigates', async ({ page, errors }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const button = page.locator('summary[aria-label="Menu"]');
  const menu = page.getByRole('navigation', { name: 'Menu' });
  await expect(menu).toBeHidden();

  await button.click();
  await expect(menu).toBeVisible();
  await button.press('Escape');
  await expect(menu).toBeHidden();
  await expect(button).toBeFocused();

  await button.click();
  await menu.getByRole('link', { name: 'Career' }).click();
  await expect(page).toHaveURL('/career');
  await expect(menu).toBeHidden();
  expect(errors).toEqual([]);
});

test('the copy button puts the code on the clipboard', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/blog/safe-and-dynamic-urls-with-ts');
  const block = page.locator('[data-code]').first();
  await block.getByRole('button', { name: 'Copy' }).click();
  await expect(block.getByRole('button', { name: 'Copied' })).toBeVisible();

  const copied = await page.evaluate(() => navigator.clipboard.readText());
  const shown = await block.locator('pre').innerText();
  const lines = (text: string) =>
    text
      .split('\n')
      .map((line) => line.trimEnd())
      .filter(Boolean);
  expect(lines(copied)).toEqual(lines(shown));
});
