import { allBlogs, allSnippets, type Blog, type Snippet } from 'content-collections';
import { isShown } from './drafts';
import { formatPostMeta, type DateStyle } from './format';
import type { Lang, PagePath } from './i18n';

export type Post = Blog;
export type { Snippet };

const byNewest = (a: Post, b: Post) => b.publishedAt.localeCompare(a.publishedAt);

/**
 * Every post that the site may show, in every language. A draft exists in `next dev` only:
 * never in the build, the sitemap or the feed. Read posts from here, not from `allBlogs`.
 */
export const allPosts = allBlogs.filter(isShown);

/** The posts of one language, newest first. */
export function getPosts(lang: Lang): Post[] {
  return allPosts.filter((post) => post.lang === lang).sort(byNewest);
}

export function getPost(lang: Lang, slug: string): Post | undefined {
  return allPosts.find((post) => post.lang === lang && post.slug === slug);
}

/** The languages a post exists in. */
export function postLangs(slug: string): Lang[] {
  return allPosts.filter((post) => post.slug === slug).map((post) => post.lang);
}

export function postPath(slug: string): PagePath {
  return `/blog/${slug}`;
}

/** What a post card shows. */
export type PostSummary = {
  href: PagePath;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  /** Date and reading time, already in the page's language. */
  meta: string;
};

/** `unit` is the reading time unit from content/site. */
export function toPostSummary(
  lang: Lang,
  post: Post,
  unit: string,
  style: DateStyle = 'monthYear',
): PostSummary {
  return {
    href: postPath(post.slug),
    title: post.title,
    excerpt: post.description,
    image: post.image,
    imageAlt: post.imageAlt,
    meta: formatPostMeta(lang, post, unit, style),
  };
}

/** When the post last changed. */
export function postModified(post: Post) {
  return post.updatedAt ?? post.publishedAt;
}

/** The latest change in a language, for the `lastModified` of list pages. */
export function newestChange(lang: Lang): string | undefined {
  return getPosts(lang).map(postModified).sort().at(-1);
}

/** Other posts in the same language: most shared tags first, then newest. */
export function getRelatedPosts(lang: Lang, slug: string, count = 2): Post[] {
  const tags = new Set(getPost(lang, slug)?.tags);
  const shared = (post: Post) => post.tags?.filter((tag) => tags.has(tag)).length ?? 0;
  return getPosts(lang)
    .filter((post) => post.slug !== slug && !post.draft)
    .sort((a, b) => shared(b) - shared(a) || byNewest(a, b))
    .slice(0, count);
}

export function getSnippets(lang: Lang): Snippet[] {
  return allSnippets
    .filter((snippet) => snippet.lang === lang)
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getSnippet(lang: Lang, slug: string): Snippet | undefined {
  return allSnippets.find((snippet) => snippet.lang === lang && snippet.slug === slug);
}

export function snippetLangs(slug: string): Lang[] {
  return allSnippets.filter((snippet) => snippet.slug === slug).map((snippet) => snippet.lang);
}

export function snippetPath(slug: string): PagePath {
  return `/snippets/${slug}`;
}
