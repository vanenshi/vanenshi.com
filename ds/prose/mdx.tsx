/*
 * The only renderer of post and snippet bodies. Markdown elements get their look here;
 * components that an author writes by name are in ds/prose/blocks.tsx.
 */
import { MDXContent } from '@content-collections/mdx/react';
import NextImage from 'next/image';
import { Children, isValidElement, type ComponentProps, type ReactNode } from 'react';
import { Link } from '@/ds/primitives/link';
import {
  Details,
  Figure,
  ImagePair,
  Kbd,
  Lead,
  Mark,
  Note,
  PullQuote,
  Repo,
  Tip,
  Video,
  Warning,
} from '@/ds/prose/blocks';
import { CodeBlock } from '@/ds/prose/code-block';
import { GistEmbed } from '@/ds/prose/gist-embed';
import { formatNumber } from '@/lib/format';
import { defaultLocale, type Href, type Lang } from '@/lib/i18n';
import { getLang } from '@/lib/lang';
import { getPost, getSnippet } from '@/lib/posts';

export type ProseLabels = {
  /** Name of the footnote list. */
  footnotes: string;
  /** The link from a footnote back into the text. */
  back: string;
  /** Starts the `aria-label` of the `#` beside a heading; the heading's words follow. */
  sectionLink: string;
};

type Attributes = Record<string, unknown>;

/** The language a link to another post must use: the default when there is no translation. */
function linkLang(lang: Lang, path: string): Lang {
  const [, section, slug] = path.match(/^\/(blog|snippets)\/([^/#?]+)/) ?? [];
  if (!section) return lang;
  const found = section === 'blog' ? getPost(lang, slug) : getSnippet(lang, slug);
  return found ? lang : defaultLocale;
}

async function ProseLink({ href = '', children }: { href?: string; children?: ReactNode }) {
  const lang = await getLang();
  return (
    <Link href={href as Href} lang={linkLang(lang, href)}>
      {children}
    </Link>
  );
}

/** The number of a footnote, in the digits of the page. */
async function FootnoteRef(props: ComponentProps<'a'>) {
  const number = formatNumber(await getLang(), Number(props.children));
  return (
    <a {...props} className="px-1 font-semibold text-accent">
      {number}
    </a>
  );
}

/** The text of a piece of highlighted code, without the lines a diff removes. */
function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) {
    let text = '';
    let removed = false;
    for (const child of node as ReactNode[]) {
      const next = textOf(child);
      const isRemoved =
        isValidElement<{ className?: string }>(child) &&
        Boolean(child.props.className?.includes('diff remove'));
      // The line break after a removed line goes with it.
      if (!isRemoved && !(removed && next === '\n')) text += next;
      removed = isRemoved;
    }
    return text;
  }
  return isValidElement<{ children?: ReactNode }>(node) ? textOf(node.props.children) : '';
}

/** rehype-pretty-code writes `<figure>` with a `<figcaption>` (the file name) and a `<pre>`. */
function CodeFigure(props: ComponentProps<'figure'>) {
  if (!('data-rehype-pretty-code-figure' in props)) return <figure {...props} />;
  const parts = Children.toArray(props.children).filter((part) => isValidElement<Attributes>(part));
  const caption = parts.find((part) => 'data-rehype-pretty-code-title' in part.props);
  const pre = parts.find((part) => part !== caption);
  const language = pre?.props['data-language'] as string | undefined;
  return (
    <CodeBlock
      title={
        (caption?.props.children as string | undefined) ??
        (language === 'plaintext' ? undefined : language)
      }
      value={textOf(pre?.props.children as ReactNode).trimEnd()}
    >
      {pre}
    </CodeBlock>
  );
}

function Pre(props: ComponentProps<'pre'>) {
  return (
    <pre {...props} dir="ltr" tabIndex={0} className="overflow-x-auto py-3.5 -outline-offset-3" />
  );
}

function Code(props: ComponentProps<'code'>) {
  // Highlighted blocks carry their language; inline code does not.
  if ('data-language' in props) return <code {...props} />;
  return (
    <code
      dir="ltr"
      data-inline-code
      className="rounded-sm bg-peach px-1.5 py-0.5 font-medium text-ink"
    >
      {props.children}
    </code>
  );
}

/** A Markdown picture: `![alt](/static/images/x.png "caption")`. */
function Picture({ src, alt, title, width, height }: ComponentProps<'img'>) {
  return (
    <figure data-figure>
      <div data-frame className="overflow-hidden rounded-xl border border-line">
        <NextImage
          src={src as string}
          alt={alt ?? ''}
          width={Number(width)}
          height={Number(height)}
          sizes="(min-width: 1001px) 700px, 100vw"
          className="block h-auto w-full"
        />
      </div>
      {title && <figcaption className="mt-3 text-sm text-muted">{title}</figcaption>}
    </figure>
  );
}

/** `text-align` of a table cell, from the `:--:` of Markdown. */
function alignment(style: ComponentProps<'td'>['style']) {
  if (style?.textAlign === 'center') return 'center';
  return style?.textAlign === 'right' ? 'end' : 'start';
}

function HeaderCell(props: ComponentProps<'th'>) {
  return (
    <th
      data-align={alignment(props.style)}
      className="border-b-2 border-fg py-3 pe-4 text-start align-bottom font-bold data-[align=center]:text-center data-[align=end]:text-end"
    >
      {props.children}
    </th>
  );
}

function Cell(props: ComponentProps<'td'>) {
  return (
    <td
      data-align={alignment(props.style)}
      className="border-b border-line py-2.5 pe-4 text-start align-top last:font-semibold data-[align=center]:text-center data-[align=end]:text-end"
    >
      {props.children}
    </td>
  );
}

const elements = {
  h2: (props: ComponentProps<'h2'>) => (
    <h2 {...props} className="scroll-mt-6 font-heading text-title font-bold tracking-tight" />
  ),
  h3: (props: ComponentProps<'h3'>) => (
    <h3 {...props} className="scroll-mt-6 font-heading text-2xl font-bold tracking-snug" />
  ),
  h4: (props: ComponentProps<'h4'>) => (
    <h4 {...props} className="scroll-mt-6 font-heading text-lg font-bold" />
  ),
  ul: (props: ComponentProps<'ul'>) => <ul data-list {...props} />,
  ol: (props: ComponentProps<'ol'>) => <ol data-list {...props} />,
  li: (props: ComponentProps<'li'>) => <li data-flow {...props} />,
  blockquote: (props: ComponentProps<'blockquote'>) => (
    <blockquote data-quote data-flow className="border-s-4 border-mark ps-5 text-muted">
      {props.children}
    </blockquote>
  ),
  hr: () => <hr className="h-1 w-18 rounded-full border-0 bg-mark" />,
  strong: (props: ComponentProps<'strong'>) => (
    <strong className="font-bold">{props.children}</strong>
  ),
  del: (props: ComponentProps<'del'>) => <del className="text-muted">{props.children}</del>,
  table: (props: ComponentProps<'table'>) => (
    <div data-table tabIndex={0} className="overflow-x-auto">
      <table className="w-full border-collapse text-base">{props.children}</table>
    </div>
  ),
  th: HeaderCell,
  td: Cell,
  figure: CodeFigure,
  // The title of a code block: CodeFigure reads it.
  figcaption: (props: ComponentProps<'figcaption'>) => <figcaption {...props} />,
  pre: Pre,
  code: Code,
  img: Picture,
};

const blocks = {
  Details,
  Figure,
  GistEmbed,
  ImagePair,
  Kbd,
  Lead,
  Mark,
  Note,
  PullQuote,
  Repo,
  Tip,
  Video,
  Warning,
};

/** Runs the compiled MDX of a post or snippet. */
export function Mdx({ code, labels }: { code: string; labels: ProseLabels }) {
  function Anchor(props: ComponentProps<'a'> & Attributes) {
    if ('data-heading-anchor' in props) {
      return (
        <a
          href={props.href}
          data-heading-anchor=""
          aria-label={`${labels.sectionLink}: ${props['data-heading-text']}`}
          className="ms-2 font-medium text-accent no-underline"
        >
          #
        </a>
      );
    }
    if ('data-footnote-ref' in props) return <FootnoteRef {...props} />;
    if ('data-footnote-backref' in props) {
      return (
        <a href={props.href} className="font-semibold text-accent underline">
          {labels.back}
        </a>
      );
    }
    return <ProseLink href={props.href}>{props.children}</ProseLink>;
  }

  /** Footnotes: the English heading of GitHub Markdown is replaced by one in the page's language. */
  function Footnotes(props: ComponentProps<'section'> & Attributes) {
    if (!('data-footnotes' in props)) return <section {...props} />;
    const list = Children.toArray(props.children).filter(
      (child) => isValidElement<Attributes>(child) && child.props.id !== 'footnote-label',
    );
    return (
      <section data-footnotes="" className="border-t border-line pt-3 text-sm text-muted">
        <h2 id="footnote-label" className="sr-only">
          {labels.footnotes}
        </h2>
        {list}
      </section>
    );
  }

  return (
    <div data-prose className="text-prose">
      <MDXContent
        code={code}
        components={{ ...elements, ...blocks, a: Anchor, section: Footnotes }}
      />
    </div>
  );
}
