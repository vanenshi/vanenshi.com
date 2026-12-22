import { blogContent } from '@/content/blog';
import { careerContent } from '@/content/career';
import { fractionalFirstContent } from '@/content/fractional-first';
import { homeContent } from '@/content/home';
import { mozayedegarContent } from '@/content/mozayedegar';
import { peygirContent } from '@/content/peygir';
import { siteContent } from '@/content/site';
import { snippetsContent } from '@/content/snippets';
import type { Note, ShareCard } from '@/ds/og/types';
import { formatDate, formatNumber } from '@/lib/format';
import { isLang, locales, type Lang } from '@/lib/i18n';
import { getPost, getPosts, getSnippet, getSnippets } from '@/lib/posts';

/*
 * Every word of a share image comes from content/ or from the post, so a card cannot say
 * something that its page does not.
 */

const stories = {
  'fractional-first': fractionalFirstContent,
  peygir: peygirContent,
  mozayedegar: mozayedegarContent,
};

type Product = keyof typeof stories;

/**
 * A headline takes no full stop. Names that a balanced headline must not split over two
 * lines stay together: with a no-break space, and with U+2060 around the hyphen, because
 * the fonts have no non-breaking hyphen (U+2011).
 */
const headline = (title: string) =>
  title
    .replace(/\.$/, '')
    .replace(/VS Code|Step Functions|React Native|React Query/g, (name) =>
      name.replace(' ', '\u00a0'),
    )
    .replace(/\u2011/g, '-\u2060');

/** The two cards beside the portrait of the home page: what each product is showing. */
function homeNotes(lang: Lang): [Note, Note] {
  const { approval, profile } = homeContent(lang).hero;
  return [
    { style: 'peygir', label: approval.product, text: approval.status },
    { style: 'fractional-first', label: profile.product, text: profile.checks[0] },
  ];
}

/** The two newest jobs that have a story of their own. */
function careerNotes(lang: Lang): [Note, Note] {
  const [newest, before] = careerContent(lang)
    .work.jobs.filter((job) => job.story)
    .map((job): Note => ({ style: 'year', label: job.year, text: job.company }));
  return [newest, before];
}

/** The share image of a page, by its canonical path without the leading slash (`home` for `/`). */
export function getShareCard(lang: string, path: string): ShareCard | undefined {
  if (!isLang(lang)) return undefined;
  const site = siteContent(lang);
  const base = { lang, name: site.name };

  if (path === 'home') {
    return {
      ...base,
      kind: 'home',
      title: headline(homeContent(lang).title),
      notes: homeNotes(lang),
    };
  }
  if (path === 'career') {
    return {
      ...base,
      kind: 'career',
      title: headline(careerContent(lang).title),
      notes: careerNotes(lang),
    };
  }
  if (path === 'blog') return { ...base, kind: 'page', title: headline(blogContent(lang).title) };
  if (path === 'snippets') {
    return { ...base, kind: 'page', title: headline(snippetsContent(lang).title) };
  }

  const [section, slug, ...rest] = path.split('/');
  if (!slug || rest.length > 0) return undefined;

  if (section === 'work' && Object.hasOwn(stories, slug)) {
    const product = slug as Product;
    const { productName, title } = stories[product](lang);
    return { ...base, kind: 'story', product, productName, title: headline(title) };
  }

  if (section === 'blog') {
    const post = getPost(lang, slug);
    if (!post) return undefined;
    const minutes = formatNumber(lang, Math.max(1, Math.ceil(post.readingTime.minutes)));
    return {
      ...base,
      kind: 'post',
      title: headline(post.title),
      // Month and year: a full date does not fit beside the name inside the centre square.
      details: [formatDate(lang, post.publishedAt, 'monthYear'), `${minutes} ${site.minutes}`],
      image: post.image,
    };
  }

  if (section === 'snippets') {
    const snippet = getSnippet(lang, slug);
    return snippet && { ...base, kind: 'page', title: headline(snippet.title) };
  }

  return undefined;
}

/** Every share image to prerender. A post or snippet has one in each language it exists in. */
export function getShareCardPaths() {
  const pages = [
    'home',
    'career',
    'blog',
    'snippets',
    ...Object.keys(stories).map((id) => `work/${id}`),
  ];
  return locales.flatMap((lang) =>
    [
      ...pages,
      ...getPosts(lang).map((post) => `blog/${post.slug}`),
      ...getSnippets(lang).map((snippet) => `snippets/${snippet.slug}`),
    ].map((path) => ({ lang, path })),
  );
}
