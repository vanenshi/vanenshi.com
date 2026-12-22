import { readFileSync } from 'node:fs';
import { withContentCollections } from '@content-collections/next';
import type { NextConfig } from 'next';
import { isShown } from './lib/drafts';
import { defaultLocale, href, locales, type Lang } from './lib/i18n';

/** Rewrites to here match no route, so app/global-not-found.tsx answers. */
const nowhere = `/${defaultLocale}/404`;

type Entry = { slug: string; lang: Lang; draft?: boolean };

/**
 * The posts or snippets as content-collections built them, so that the collection alone
 * decides which exist. Read from disk: `rewrites()` runs after the collections are built,
 * an `import` of this file would run before.
 */
function collection(name: 'allBlogs' | 'allSnippets'): Entry[] {
  const code = readFileSync(`.content-collections/generated/${name}.js`, 'utf8');
  return JSON.parse(code.slice(code.indexOf('['), code.lastIndexOf(']') + 1));
}

/**
 * A page that calls `notFound()` under the `[lang]` root layout answers with an empty
 * document that only JavaScript fills. So an unknown post or snippet is turned away here,
 * before it reaches its route. Not in `next dev`: there a new post must work at once.
 *
 * Vercel tests these rules on the file it serves. When a link is loaded in advance, that is
 * `<slug>.rsc` or `<slug>.segments/…`, so a known slug may be followed by one of those.
 */
function unknownSlugRewrites() {
  if (process.env.NODE_ENV === 'development') return [];
  const sections = { blog: 'allBlogs', snippets: 'allSnippets' } as const;
  return Object.entries(sections).flatMap(([section, name]) => {
    const entries = collection(name).filter(isShown);
    return locales.map((lang) => {
      const slugs = entries.filter((entry) => entry.lang === lang).map((entry) => entry.slug);
      return {
        source: `${href(lang, `/${section}`)}/:slug((?!(?:${slugs.join('|')})(?:$|\\.(?:prefetch\\.)?rsc$|\\.segments/))[^/]+)`,
        destination: nowhere,
      };
    });
  });
}

const config: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // One 404 document for every unknown address: see app/global-not-found.tsx.
  // `caseSensitiveRoutes`: without it `/EN` passes the rewrites below, reaches `[lang]` and
  // gets the empty 404. On a disk that ignores case it is then cached over `/en`.
  experimental: { globalNotFound: true, caseSensitiveRoutes: true },
  // Takumi ships a native binary that must be required at run time, not bundled.
  serverExternalPackages: ['@takumi-rs/core'],
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // `typedRoutes` stays off: internal links are canonical paths that `href()` localizes at
  // run time, so Next cannot type them. `PagePath` in lib/i18n.ts types them instead.
  async redirects() {
    return [
      // The default language has no prefix; `/en/x` is only the internal name of `/x`. `/en`
      // needs its own rule: an empty `:path*` leaves an empty `Location` header, not `/`.
      { source: `/${defaultLocale}`, destination: '/', permanent: true },
      { source: `/${defaultLocale}/:path+`, destination: '/:path+', permanent: true },
      { source: '/projects', destination: '/', permanent: true },
      { source: '/newsletter', destination: '/blog', permanent: true },
      { source: '/newsletter/:path*', destination: '/blog', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // The fonts keep their names, so a changed font needs a new file name.
        source: '/static/fonts/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
  async rewrites() {
    // What is not a page of the default language: its prefix is here already.
    const prefixed = [...locales, 'og', '_next', '_vercel'].join('|');
    return {
      // Before the files: here Vercel still has the address `/`. Later it asks for the data of
      // the page as `/index.rsc` or `/index.segments/…`, which no rule turns into `/en`, and
      // every link to the home page reloads the whole site.
      beforeFiles: [{ source: '/', destination: `/${defaultLocale}` }],
      afterFiles: [
        ...unknownSlugRewrites(),
        // These rewrites run after public files and static routes (sitemap.xml, robots.txt) and
        // before dynamic routes, so `og/` must be excluded: its route is dynamic.
        { source: `/:path((?!(?:${prefixed})(?:/|$)).*)`, destination: `/${defaultLocale}/:path` },
      ],
    };
  },
};

export default withContentCollections(config);
