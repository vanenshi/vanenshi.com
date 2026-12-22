import { readdirSync } from 'node:fs';
import { defineCollection, defineConfig, type Context, type Meta } from '@content-collections/core';
import { compileMDX } from '@content-collections/mdx';
import { transformerNotationDiff, transformerNotationHighlight } from '@shikijs/transformers';
import readingTime from 'reading-time';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import { createCssVariablesTheme } from 'shiki';
import type { Pluggable } from 'unified';
import { z } from 'zod';
import { headingText, rehypeCollectHeadings, type Heading } from './lib/headings';
import { defaultLocale, locales } from './lib/i18n';
import { remarkNoRawHtml } from './lib/mdx-guard';
import { remarkImages } from './lib/mdx-images';
import { siteConfig } from './site.config';

const remarkPlugins: Pluggable[] = [remarkGfm, remarkNoRawHtml, remarkImages];
/** After rehype-slug: what runs between it and these sees the ids of the headings. */
const rehypePlugins: Pluggable[] = [
  [
    rehypePrettyCode,
    {
      // Token colours are CSS variables (`--shiki-*`), set in ds/tokens.css.
      theme: createCssVariablesTheme(),
      keepBackground: false,
      // A block without a language gets the same frame as the others.
      defaultLang: { block: 'plaintext' },
      transformers: [transformerNotationDiff(), transformerNotationHighlight()],
    },
  ],
  [
    rehypeAutolinkHeadings,
    {
      // The `#` follows the heading, outside it: a heading is read without the link's name,
      // and the link is named after the heading (ds/prose/mdx.tsx).
      behavior: 'after',
      test: ['h2', 'h3'],
      properties: (heading: Parameters<typeof headingText>[0]) => ({
        dataHeadingAnchor: true,
        dataHeadingText: headingText(heading),
      }),
      group: (heading: { tagName: string }) => ({
        type: 'element',
        tagName: 'div',
        properties: { dataHeading: heading.tagName.slice(1) },
        children: [],
      }),
    },
  ],
];

// reading-time returns an interface, which fails CC's Serializable check
// (no index signature), so it is wrapped again as an object literal.
function readStats(content: string) {
  const { text, time, words, minutes } = readingTime(content, { wordsPerMinute: 300 });
  return { text, time, words, minutes };
}

/** `<slug>.mdx` is in the default language; `<slug>.<lang>.mdx` is its translation. */
function fileInfo(meta: Meta) {
  const name = meta.fileName.replace(/\.mdx?$/, '');
  const lang = locales.find((other) => name.endsWith(`.${other}`));
  return lang
    ? { slug: name.slice(0, -(lang.length + 1)), lang }
    : { slug: name, lang: defaultLocale };
}

async function compile<T extends { content: string; _meta: Meta }>(context: Context, doc: T) {
  // The headings must come from the same run as the code. `compileMDX` caches by the source
  // alone and would skip that run, so its cache is passed by and this one holds both.
  const built = await context.cache(
    [doc.content, doc._meta],
    async () => {
      const headings: Heading[] = [];
      const mdx = await compileMDX({ ...context, cache: async (input, run) => run(input) }, doc, {
        remarkPlugins,
        rehypePlugins: [rehypeSlug, rehypeCollectHeadings(headings), ...rehypePlugins],
      });
      return { mdx, headings };
    },
    { key: '__mdx-headings' },
  );
  return { ...doc, ...fileInfo(doc._meta), ...built, readingTime: readStats(doc.content) };
}

/** The meta description of a post or snippet, in any language. */
const description = z.string().min(140).max(160);

/**
 * content-collections skips a file that fails its schema and still exits with 0, so the
 * page's URL would answer 404. This fails the build instead.
 */
function requireEveryFile(directory: string) {
  // Generic, so that the hook does not widen the collection's document type.
  return <T>(documents: T[]) => {
    const files = readdirSync(directory, { recursive: true, encoding: 'utf8' }).filter((file) =>
      file.endsWith('.mdx'),
    );
    const skipped = files.length - documents.length;
    if (skipped) {
      throw new Error(
        `${directory}: ${skipped} file(s) failed the schema, see the messages above.`,
      );
    }
  };
}

const blog = defineCollection({
  name: 'Blog',
  directory: 'data/blog',
  include: '**/*.mdx',
  schema: z.object({
    content: z.string(),
    featured: z.boolean().optional(),
    // A draft shows in development only (lib/posts.ts).
    draft: z.boolean().optional(),
    title: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string().optional(),
    description,
    image: z.string(),
    // Describes the hero image for screen readers and image search.
    imageAlt: z.string(),
    tags: z.array(z.string()).optional(),
  }),
  transform: async (doc, context) => ({
    ...(await compile(context, doc)),
    editUrl: `${siteConfig.repoEditUrl}blog/${doc._meta.filePath}`,
  }),
  onSuccess: requireEveryFile('data/blog'),
});

const snippet = defineCollection({
  name: 'Snippet',
  directory: 'data/snippet',
  include: '**/*.mdx',
  schema: z.object({
    content: z.string(),
    title: z.string(),
    description,
    categories: z.array(z.string()).optional(),
  }),
  transform: async (doc, context) => ({
    ...(await compile(context, doc)),
    editUrl: `${siteConfig.repoEditUrl}snippet/${doc._meta.filePath}`,
  }),
  onSuccess: requireEveryFile('data/snippet'),
});

export default defineConfig({
  content: [blog, snippet],
});
