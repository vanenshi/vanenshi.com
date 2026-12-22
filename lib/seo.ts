import type { Metadata } from 'next';
import { siteContent } from '@/content/site';
import { siteConfig } from '@/site.config';
import {
  defaultLocale,
  href,
  languages,
  locales,
  ogImagePath,
  otherLanguages,
  type Lang,
  type PagePath,
} from './i18n';

/** The full URL of a canonical path in one language. */
export function absoluteUrl(lang: Lang, path: string) {
  const local = href(lang, path);
  return local === '/' ? siteConfig.url : `${siteConfig.url}${local}`;
}

/**
 * `hreflang` map of a page: the languages it exists in, plus `x-default`. A page in one
 * language has none.
 */
export function languageAlternates(path: PagePath, translations: readonly Lang[] = locales) {
  if (translations.length < 2) return undefined;
  const fallback = translations.includes(defaultLocale) ? defaultLocale : translations[0];
  return {
    ...Object.fromEntries(translations.map((lang) => [lang, absoluteUrl(lang, path)])),
    'x-default': absoluteUrl(fallback, path),
  };
}

type PageSeo = {
  lang: Lang;
  path: PagePath;
  /** Without the site name: it is added here, except on the home page. */
  title: string;
  /** 140 to 160 characters. */
  description: string;
  /** A share image other than the generated one. */
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article' | 'profile';
  /** The languages the page exists in. */
  translations?: readonly Lang[];
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
  noindex?: boolean;
};

/** The metadata of every page comes from this function. */
export function buildMetadata({
  lang,
  path,
  title,
  description,
  image = ogImagePath(lang, path),
  imageAlt = title,
  type = 'website',
  translations = locales,
  publishedTime,
  modifiedTime,
  tags,
  noindex,
}: PageSeo): Metadata {
  const site = siteContent(lang);
  const fullTitle = path === '/' ? title : `${title} - ${site.name}`;
  const url = absoluteUrl(lang, path);
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt }];
  const openGraph = {
    title: fullTitle,
    description,
    url,
    siteName: site.name,
    locale: languages[lang].ogLocale,
    alternateLocale: otherLanguages(lang, translations).map((other) => languages[other].ogLocale),
    images,
  };

  return {
    title: { absolute: fullTitle },
    description,
    authors: [{ name: site.name, url: siteConfig.url }],
    robots: noindex ? { index: false, follow: true } : undefined,
    alternates: {
      canonical: url,
      languages: languageAlternates(path, translations),
      types: {
        'application/rss+xml': [{ url: absoluteUrl(lang, '/feed.xml'), title: site.feed.title }],
      },
    },
    openGraph:
      type === 'article'
        ? { ...openGraph, type, publishedTime, modifiedTime, tags, authors: [siteConfig.url] }
        : { ...openGraph, type },
    twitter: {
      card: 'summary_large_image',
      site: siteConfig.twitter,
      creator: siteConfig.twitter,
      title: fullTitle,
      description,
      images,
    },
  };
}

/** Metadata of an address that does not exist. Next adds `noindex` to the 404 response. */
export function notFoundMetadata(lang: Lang): Metadata {
  const { notFound, name } = siteContent(lang);
  return { title: { absolute: `${notFound.title} - ${name}` }, description: notFound.description };
}
