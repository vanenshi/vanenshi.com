import { cva } from 'class-variance-authority';
import { cacheLife } from 'next/cache';
import {
  bundledLanguages,
  codeToTokens,
  createCssVariablesTheme,
  type BundledLanguage,
} from 'shiki';
import { CodeBlock } from '@/ds/prose/code-block';
import { LinkCard } from '@/ds/prose/link-card';

const token = cva('', {
  variants: {
    color: {
      comment: 'text-code-comment',
      string: 'text-code-string',
      keyword: 'text-code-keyword',
      type: 'text-code-type',
      constant: 'text-code-constant',
    },
  },
});

type TokenColor = NonNullable<NonNullable<Parameters<typeof token>[0]>['color']>;

/**
 * The CSS variables of Shiki's theme (ds/tokens.css) that differ from the text colour of
 * the block. A token of another colour needs no element.
 */
const tokenColors: Record<string, TokenColor> = {
  'var(--shiki-token-comment)': 'comment',
  'var(--shiki-token-string)': 'string',
  'var(--shiki-token-string-expression)': 'string',
  'var(--shiki-token-link)': 'string',
  'var(--shiki-token-keyword)': 'keyword',
  'var(--shiki-token-function)': 'type',
  'var(--shiki-token-constant)': 'constant',
  'var(--shiki-token-punctuation)': 'constant',
};

type Run = { text: string; color?: TokenColor };

/**
 * A line as runs of one colour. Every run is sent twice, as HTML and in the RSC payload,
 * so neighbours of one colour are joined, and a space joins whatever is before it.
 */
function runs(line: { content: string; color?: string }[]): Run[] {
  const joined: Run[] = [];
  for (const { content, color: variable } of line) {
    const last = joined.at(-1);
    const color = tokenColors[variable ?? ''];
    if (last && (last.color === color || !content.trim())) last.text += content;
    else joined.push({ text: content, color });
  }
  return joined;
}

type GistFile = { filename: string; content: string; truncated: boolean; raw_url: string };

async function download(url: string) {
  const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response;
}

/**
 * The first file of a gist, highlighted. A good answer is kept for a day and then asked for
 * again. When GitHub does not answer a running site, this throws: the page is then not
 * regenerated and Next keeps the last good one. A build (or `next dev`) has no last one, so
 * it gets null, shows a link and works offline; the site asks again within the hour.
 * No `expire`: a page that nobody opened for long must still have its old copy to serve.
 */
async function getGist(id: string) {
  'use cache';
  try {
    // The API, not the `/raw` address: that one does not say what the file is called.
    const gist = await (await download(`https://api.github.com/gists/${id}`)).json();
    const file = Object.values(gist.files as Record<string, GistFile>)[0];
    const content = file.truncated ? await (await download(file.raw_url)).text() : file.content;
    const code = content.replace(/\n$/, '');
    const extension = file.filename.split('.').pop() ?? '';
    const { tokens } = await codeToTokens(code, {
      lang: extension in bundledLanguages ? (extension as BundledLanguage) : 'text',
      theme: createCssVariablesTheme(),
    });
    cacheLife({ revalidate: 86_400 });
    return { file: file.filename, code, lines: tokens.map(runs) };
  } catch (error) {
    const building = process.env.NEXT_PHASE === 'phase-production-build';
    if (!building && process.env.NODE_ENV === 'production') throw error;
    cacheLife({ revalidate: 3600 });
    return null;
  }
}

/** A GitHub gist inside a post: `<GistEmbed url="https://gist.github.com/user/id" />`. */
export async function GistEmbed({ url }: { url: string }) {
  const id = url.match(/^https:\/\/gist\.github\.com\/(?:[\w-]+\/)?([0-9a-f]+)\/?$/)?.[1];
  if (!id) throw new Error(`GistEmbed: not a gist address: ${url}`);
  const gist = await getGist(id);
  if (!gist) {
    return <LinkCard href={url as `https://${string}`} title={url.replace('https://', '')} />;
  }
  return (
    <CodeBlock title={gist.file} value={gist.code}>
      <pre dir="ltr" tabIndex={0} className="max-h-120 overflow-auto py-3.5 -outline-offset-3">
        <code>
          {gist.lines.map((line, row) => (
            <span key={row} data-line="">
              {line.length === 0
                ? ' '
                : line.map((run, column) =>
                    run.color ? (
                      <span key={column} className={token({ color: run.color })}>
                        {run.text}
                      </span>
                    ) : (
                      run.text
                    ),
                  )}
            </span>
          ))}
        </code>
      </pre>
    </CodeBlock>
  );
}
