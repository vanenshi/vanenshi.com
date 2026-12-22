import { compileMDX } from '@content-collections/mdx';
import remarkGfm from 'remark-gfm';
import { describe, expect, it } from 'vitest';
import { remarkNoRawHtml } from '../lib/mdx-guard';

/** The same compiler as content-collections.ts, without its cache. */
function compile(content: string) {
  const cache = async (input: unknown, run: (input: never) => unknown) => run(input as never);
  return compileMDX(
    { cache: cache as never },
    {
      content,
      _meta: { directory: '', extension: 'mdx', fileName: 'x.mdx', filePath: 'x.mdx', path: 'x' },
    },
    { remarkPlugins: [remarkGfm, remarkNoRawHtml] },
  );
}

describe('remarkNoRawHtml', () => {
  it.each([
    ['a block element', '<div>text</div>'],
    ['an inline element', 'Press <kbd>k</kbd>.'],
    ['an element in an expression', '{<span>text</span>}'],
    ['an element in a prop', '<Note icon={<i />}>text</Note>'],
    ['a className', '<Note className="p-4">text</Note>'],
    ['a style', '<Note style={{ color: "red" }}>text</Note>'],
    ['a spread', '<Note {...{ className: "p-4" }}>text</Note>'],
    ['an import', "import Note from './note'"],
    ['a capitalised tag variable', '{(() => { const T = "div"; return <T>x</T>; })()}'],
    [
      'a hand-built element',
      '{[{ $$typeof: Symbol.for("react.transitional.element"), type: "div", key: null, props: {} }]}',
    ],
    ['an inline expression', 'Total: {1 + 1}'],
    ['an expression prop', '<Note icon={makeIcon()}>text</Note>'],
    ['an object prop', '<Note options={{ a: 1 }}>text</Note>'],
    ['a template with a value', '<Note label={`a ${b}`}>text</Note>'],
    ['a member element', '<_components.div>text</_components.div>'],
    ['an element in a table', '| a |\n| - |\n| <span>1</span> |'],
  ])('rejects %s', async (_, content) => {
    await expect(compile(content)).rejects.toThrow(/not allowed in content/);
  });

  it('accepts Markdown, components and HTML inside code', async () => {
    const content = [
      '## Title',
      'Some **bold** text, `<div>` and a [link](/blog).',
      '<GistEmbed url="https://gist.github.com/a/b" />',
      '{/* a comment */}',
      '<Note level={2} offset={-1} open={true} title={`plain`} wide />',
      '```tsx\n<div className="x" style={{}} />\n```',
      '| a |\n| - |\n| 1 |',
    ].join('\n\n');
    await expect(compile(content)).resolves.toContain('GistEmbed');
  });
});
