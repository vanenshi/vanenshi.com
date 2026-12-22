import { compileMDX } from '@content-collections/mdx';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import { describe, expect, it } from 'vitest';
import { rehypeCollectHeadings, type Heading } from '../lib/headings';

/** The headings that content-collections.ts keeps for a post with this body. */
async function headingsOf(content: string) {
  const headings: Heading[] = [];
  const cache = async (input: unknown, run: (input: never) => unknown) => run(input as never);
  await compileMDX(
    { cache: cache as never },
    {
      content,
      _meta: { directory: '', extension: 'mdx', fileName: 'x.mdx', filePath: 'x.mdx', path: 'x' },
    },
    { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug, rehypeCollectHeadings(headings)] },
  );
  return headings.map(({ id, text }) => [id, text]);
}

describe('the table of contents', () => {
  it.each([
    ['emphasis', '## The _real_ cost', [['the-real-cost', 'The real cost']]],
    ['an entity', '## R&amp;D notes', [['rd-notes', 'R&D notes']]],
    ['a component', '## Press <Kbd>K</Kbd>', [['press-k', 'Press K']]],
    ['a setext heading', 'A setext heading\n---', [['a-setext-heading', 'A setext heading']]],
    ['a footnote list', 'Text[^1].\n\n[^1]: A note.', []],
    ['a fenced block', '```md\n## Not a heading\n```', []],
  ])('reads %s as the page does', async (_, content, expected) => {
    expect(await headingsOf(content)).toEqual(expected);
  });
});
