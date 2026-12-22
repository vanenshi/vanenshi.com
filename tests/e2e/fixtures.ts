import { test as base, expect } from '@playwright/test';
import { siteConfig } from '../../site.config';

/** The path of a URL of the site: canonical, sitemap and og tags name the production host. */
export function path(url: string) {
  expect(url.startsWith(siteConfig.url), `${url} is on ${siteConfig.url}`).toBe(true);
  return url.slice(siteConfig.url.length) || '/';
}

/** A page that collects what the browser reports as an error. */
export const test = base.extend<{ errors: string[] }>({
  errors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`${message.text()} ${message.location().url}`);
      });
      page.on('pageerror', (error) => errors.push(error.message));
      // Vercel Analytics and Speed Insights: these scripts exist on Vercel only.
      await page.route('**/_vercel/**', (route) =>
        route.fulfill({ contentType: 'text/javascript', body: '' }),
      );
      await use(errors);
    },
    { auto: true },
  ],
});

export { expect };
