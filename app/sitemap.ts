import type { MetadataRoute } from 'next';
import { allSnippets } from 'content-collections';
import { locales, type Lang, type PagePath } from '@/lib/i18n';
import { allPosts, newestChange, postLangs, postModified, postPath, snippetLangs, snippetPath } from '@/lib/posts';
import { absoluteUrl, languageAlternates } from '@/lib/seo';

const pages: PagePath[] = [
  '/',
  '/blog',
  '/career',
  '/snippets',
  '/work/fractional-first',
  '/work/peygir',
  '/work/mozayedegar',
];

function entry(
  lang: Lang,
  path: PagePath,
  translations: readonly Lang[],
  lastModified?: string,
): MetadataRoute.Sitemap[number] {
  const languages = languageAlternates(path, translations);
  return {
    url: absoluteUrl(lang, path),
    lastModified,
    alternates: languages && { languages },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...locales.flatMap((lang) =>
      pages.map((path) => {
        // These two pages change when a post does.
        const lastModified = path === '/' || path === '/blog' ? newestChange(lang) : undefined;
        return entry(lang, path, locales, lastModified);
      }),
    ),
    ...allPosts.map((post) =>
      entry(post.lang, postPath(post.slug), postLangs(post.slug), postModified(post)),
    ),
    ...allSnippets.map((snippet) =>
      entry(snippet.lang, snippetPath(snippet.slug), snippetLangs(snippet.slug)),
    ),
  ];
}
