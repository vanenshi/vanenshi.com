import { writeFileSync } from 'fs';
import { globby } from 'globby';
import prettier from 'prettier';
import allBlogs from '../.content-collections/generated/allBlogs.js';
import allNewsletters from '../.content-collections/generated/allNewsletters.js';
import allSnippets from '../.content-collections/generated/allSnippets.js';
import * as baseConfig from '../base-config.js';

function url(route, lastmod) {
  return `
    <url>
      <loc>${baseConfig.siteUrl}${route}</loc>
      ${lastmod ? `<lastmod>${new Date(lastmod).toISOString()}</lastmod>` : ''}
    </url>
  `;
}

async function generate() {
  const prettierConfig = await prettier.resolveConfig('./.prettierrc');

  // static, non-dynamic pages
  const pageFiles = await globby([
    'pages/**/*.tsx',
    '!pages/_*',
    '!pages/_*/**',
    '!pages/api/**',
    '!pages/404.tsx',
    '!pages/newsletter/**', // placeholder page, noindex until the newsletter launches
    '!pages/**/[[]*', // dynamic routes ([slug].tsx) — handled from generated content below
  ]);
  const staticRoutes = pageFiles.map((page) => {
    const path = page.replace(/^pages/, '').replace(/\.tsx$/, '');
    return path === '/index' ? '' : path.replace(/\/index$/, '');
  });

  // Home and /blog list the posts, so they change when the newest post changes.
  // Other static pages get no lastmod: a wrong lastmod is worse than none.
  const newestPost = allBlogs
    .map((doc) => doc.updatedAt ?? doc.publishedAt)
    .sort()
    .at(-1);
  const staticLastmod = { '': newestPost, '/blog': newestPost };

  const entries = [
    ...staticRoutes.map((route) => url(route, staticLastmod[route])),
    ...allBlogs.map((doc) => url(`/blog/${doc.slug}`, doc.updatedAt ?? doc.publishedAt)),
    ...allNewsletters.map((doc) => url(`/newsletter/${doc.slug}`, doc.publishedAt)),
    ...allSnippets.map((doc) => url(`/snippets/${doc.slug}`)),
  ];

  const sitemap = `
    <?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${entries.join('')}
    </urlset>
  `;

  const formatted = await prettier.format(sitemap, {
    ...prettierConfig,
    parser: 'html',
    printWidth: 500, // keep long URLs on one line — whitespace inside <loc> trips some crawlers
  });

  writeFileSync('public/sitemap.xml', formatted);
}

generate();
