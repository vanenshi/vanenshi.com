/** Structured data objects. Render them with ds/primitives/json-ld. */
import type {
  Article,
  BlogPosting,
  BreadcrumbList,
  Graph,
  Person,
  ProfilePage,
  Thing,
  WebSite,
} from 'schema-dts';
import { siteContent } from '@/content/site';
import { siteConfig } from '@/site.config';
import { ogImagePath, type Lang, type PagePath } from './i18n';
import { absoluteUrl } from './seo';

const personId = `${siteConfig.url}/#person`;

function person(lang: Lang): Person {
  const site = siteContent(lang);
  return {
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    jobTitle: site.role,
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.photo}`,
    sameAs: [siteConfig.profiles.linkedin, siteConfig.profiles.github, siteConfig.profiles.x],
  };
}

function graph(...nodes: Thing[]): Graph {
  return { '@context': 'https://schema.org', '@graph': nodes } as Graph;
}

/** The home page: who the site is about. */
export function homeJsonLd(lang: Lang) {
  const website: WebSite = {
    '@type': 'WebSite',
    name: siteContent(lang).name,
    url: absoluteUrl(lang, '/'),
    inLanguage: lang,
    publisher: { '@id': personId },
  };
  return graph(person(lang), website);
}

export function profileJsonLd(lang: Lang) {
  const page: ProfilePage = {
    '@type': 'ProfilePage',
    url: absoluteUrl(lang, '/career'),
    inLanguage: lang,
    mainEntity: { '@id': personId },
  };
  return graph(person(lang), page);
}

type ArticleSeo = {
  lang: Lang;
  path: PagePath;
  title: string;
  description: string;
  image?: string;
  published?: string;
  modified?: string;
};

function article(seo: ArticleSeo) {
  return {
    headline: seo.title,
    description: seo.description,
    image: `${siteConfig.url}${seo.image ?? ogImagePath(seo.lang, seo.path)}`,
    url: absoluteUrl(seo.lang, seo.path),
    mainEntityOfPage: absoluteUrl(seo.lang, seo.path),
    inLanguage: seo.lang,
    datePublished: seo.published,
    dateModified: seo.modified ?? seo.published,
    author: { '@id': personId },
    publisher: { '@id': personId },
  };
}

/** A work story. */
export function articleJsonLd(seo: ArticleSeo) {
  const story: Article = { '@type': 'Article', ...article(seo) };
  return graph(person(seo.lang), story);
}

/** A blog post, with its place under the blog. */
export function postJsonLd(seo: ArticleSeo & { blogName: string }) {
  const posting: BlogPosting = { '@type': 'BlogPosting', ...article(seo) };
  const crumbs: [string, PagePath][] = [
    [siteContent(seo.lang).name, '/'],
    [seo.blogName, '/blog'],
    [seo.title, seo.path],
  ];
  const breadcrumb: BreadcrumbList = {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(([name, path], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: absoluteUrl(seo.lang, path),
    })),
  };
  return graph(person(seo.lang), posting, breadcrumb);
}
