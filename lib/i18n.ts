/** Pure helpers: safe in client components, route handlers, config files and tests. */

type Language = {
  /** BCP 47 tag, for `Intl`. */
  tag: string;
  /** Open Graph locale. */
  ogLocale: string;
  dir: 'ltr' | 'rtl';
  /** Its name, in itself: the text of the link to it. */
  name: string;
  /** Which fonts it needs: ds/fonts.ts and ds/og/fonts.ts. */
  script: string;
};

/**
 * Every language of the site, and what differs between them. Rewrites, routes, posts, the
 * sitemap, `hreflang`, the language link and the fonts follow this list. To add one, see
 * "Add a language" in CLAUDE.md.
 */
export const languages = {
  en: { tag: 'en-US', ogLocale: 'en_US', dir: 'ltr', name: 'English', script: 'latin' },
} as const satisfies Record<string, Language>;

export type Lang = keyof typeof languages;
export type Script = (typeof languages)[Lang]['script'];
export const locales = Object.keys(languages) as Lang[];
/** Its URLs have no prefix, and its posts have no suffix. */
export const defaultLocale: Lang = 'en';

/** The canonical (unprefixed) path of a page. */
export type PagePath =
  | '/'
  | '/blog'
  | `/blog/${string}`
  | '/career'
  | '/snippets'
  | `/snippets/${string}`
  | `/work/${'fractional-first' | 'peygir' | 'mozayedegar'}`
  | '/feed.xml';

/** Everything a link may point to. */
export type Href =
  | PagePath
  | `/#${string}`
  | `#${string}`
  | `/static/${string}`
  | `https://${string}`
  | `mailto:${string}`;

export function isLang(value: unknown): value is Lang {
  return locales.includes(value as Lang);
}

export function dir(lang: Lang): Language['dir'] {
  return languages[lang].dir;
}

/** `among` without `lang`. Empty while the site has one language. */
export function otherLanguages(lang: Lang, among: readonly Lang[] = locales): Lang[] {
  return among.filter((other) => other !== lang);
}

/**
 * The URL of a canonical path in one language. This is the only place that builds a
 * localized URL. External links, in-page anchors and files under /static pass through.
 */
export function href(lang: Lang, path: string): string {
  const isPage = path.startsWith('/') && !path.startsWith('//') && !path.startsWith('/static/');
  if (!isPage || lang === defaultLocale) return path;
  if (path === '/') return `/${lang}`;
  return path.startsWith('/#') ? `/${lang}${path.slice(1)}` : `/${lang}${path}`;
}

/** The share image of a page. app/og serves these URLs. */
export function ogImagePath(lang: Lang, path: PagePath) {
  return `/og/${lang}${path === '/' ? '/home' : path}.jpg`;
}
