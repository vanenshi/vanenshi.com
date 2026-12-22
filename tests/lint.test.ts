/**
 * The design system stays closed only while these lint rules fire. Each case lints a bad
 * snippet as if it were a file of the project, with the real eslint.config.mjs.
 */
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ESLint } from 'eslint';
import { describe, expect, it, vi } from 'vitest';

const root = fileURLToPath(new URL('..', import.meta.url));
const eslint = new ESLint({ cwd: root });

// The first lint of a run loads the config and the Tailwind theme.
vi.setConfig({ testTimeout: 60_000 });

/** The rules that report an error for this code at this path. */
async function errors(code: string, filePath: string) {
  const [result] = await eslint.lintText(code, { filePath: `${root}${filePath}` });
  const fatal = result.messages.find((message) => message.fatal);
  if (fatal) throw new Error(fatal.message);
  return result.messages
    .filter((message) => message.severity === 2)
    .map((message) => message.ruleId);
}

const page = 'app/[lang]/example/page.tsx';
const pattern = 'ds/patterns/example.tsx';
const share = 'ds/og/example.tsx';

const component = (jsx: string) => `export function Example() {\n  return ${jsx};\n}\n`;
const withText = (jsx: string) =>
  `import { Text } from '@/ds/primitives/text';\n\n${component(jsx)}`;

// Vercel keeps pnpm in `.vercel/cache`; linting that copy failed the deployment.
it.each(['.vercel/cache/pnpm.js', '.next/server/page.js', 'playwright-report/trace/index.js'])(
  'skips the generated file %s',
  async (path) => {
    expect(await eslint.isPathIgnored(`${root}${path}`)).toBe(true);
  },
);

describe('outside ds/', () => {
  it.each([
    ['className', withText('<Text className="x">a</Text>')],
    ['class', withText('<Text class="x">a</Text>')],
    ['style', withText('<Text style={{}}>a</Text>')],
    ['tw', withText('<Text tw="p-4">a</Text>')],
    ['css', withText('<Text css={{}}>a</Text>')],
    ['a spread className', withText("<Text {...{ className: 'x' }}>a</Text>")],
    ['dangerouslySetInnerHTML', withText("<Text dangerouslySetInnerHTML={{ __html: '' }} />")],
    ['an HTML element', component('<div>a</div>')],
  ])('rejects %s', async (_, code) => {
    expect(await errors(code, page)).toContain('no-restricted-syntax');
  });

  it('rejects restyling a component', async () => {
    expect(await errors(withText('<Text className="p-4">a</Text>'), page)).toContain(
      'shadcn/no-restyle',
    );
  });

  it('rejects inline styles', async () => {
    expect(await errors(withText("<Text style={{ color: 'red' }}>a</Text>"), page)).toContain(
      'shadcn/no-inline-styles',
    );
  });

  it.each([
    ["import './page.css';", page],
    ["import '@/ds/tokens.css';", page],
    ["import './other.css';", 'app/[lang]/layout.tsx'],
    ["import clsx from 'clsx';", page],
    ["import { twMerge } from 'tailwind-merge';", page],
    ["import { cva } from 'class-variance-authority';", 'content/home/en.ts'],
  ])('rejects %s', async (code, path) => {
    expect(await errors(code, path)).toContain('no-restricted-imports');
  });

  it('lets the root layout import the tokens', async () => {
    expect(await errors("import '@/ds/tokens.css';", 'app/[lang]/layout.tsx')).toEqual([]);
  });

  it('ignores inline eslint comments', async () => {
    const code = component('<div>a</div> // eslint-disable-line');
    expect(await errors(code, page)).toContain('no-restricted-syntax');
  });

  it.each([
    "import { createElement } from 'react';\ncreateElement('div', { className: 'p-4' });",
    "import { cloneElement as copy } from 'react';\nexport { copy };",
    "import * as React from 'react';\nReact.createElement('div');",
    "import * as R from 'react';\nR['createElement']('div');",
    "import React from 'react';\nconst { createElement: h } = React;\nh('div');",
    "await import('./x.css');",
    "await import('clsx' as string);",
    "require('./x.css');",
    "import x = require('./x');\nexport { x };",
  ])('rejects the escape %s', async (code) => {
    expect(await errors(code, page)).toContain('no-restricted-syntax');
  });

  it('rejects spreading a variable', async () => {
    const code = `import { Text } from '@/ds/primitives/text';
import { look } from '@/content/look';

export function Example() {
  return <Text {...look}>a</Text>;
}
`;
    expect(await errors(code, page)).toContain('no-restricted-syntax');
  });

  it.each([
    ['a string', "const Tag = 'marquee' as 'div';\n\n" + component('<Tag>a</Tag>')],
    ['a parameter', 'export function Example({ Tag }: { Tag: never }) {\n  return <Tag />;\n}\n'],
    ['a member', "const tags = { Box: 'div' as const };\n\n" + component('<tags.Box />')],
    ['an import from content', "import { Tag } from '@/content/tag';\n\n" + component('<Tag />')],
    ['a path out of ds/', "import { Tag } from '@/ds/../content/tag';\n\n" + component('<Tag />')],
    [
      'a reassigned function',
      "let Tag = () => null;\nTag = 'div' as never;\n\n" + component('<Tag />'),
    ],
  ])('rejects an element named by %s', async (_, code) => {
    expect(await errors(code, page)).toContain('local/known-components');
  });

  it('accepts design system, React and local components', async () => {
    const code = `import { Fragment, Suspense } from 'react';
import { Text } from '@/ds/primitives/text';

const Note = () => <Text>a</Text>;
function Notes() {
  return <Note />;
}

export function Example() {
  return (
    <Suspense>
      <Fragment>
        <Notes />
      </Fragment>
    </Suspense>
  );
}
`;
    expect(await errors(code, page)).toEqual([]);
  });

  it.each([
    "import Link from 'next/link';",
    "import Image from 'next/image';",
    "import Form from 'next/form';",
    "import Script from 'next/script';",
    "import Link from 'next/dist/client/link';",
    "import { jsx } from 'react/jsx-runtime';",
    "import './page.css?inline';",
    "import { Raw } from '@/public/raw';",
    "import { Raw } from '../../../public/raw';",
    "import { Headline } from '@/ds/og/templates';",
  ])('rejects %s', async (code) => {
    expect(await errors(code, page)).toContain('no-restricted-imports');
  });

  it('lets the share image routes import ds/og', async () => {
    const code = "import { renderShareImage } from '@/ds/og/render';\nexport { renderShareImage };";
    expect(await errors(code, 'app/og/example/route.ts')).toEqual([]);
  });

  it.each(['mts', 'cts', 'mjs', 'js'])('has the same rules for .%s files', async (ext) => {
    const code = "import './x.css';\nimport clsx from 'clsx';\nclsx(createElement);";
    const found = await errors(code, `app/example.${ext}`);
    expect(found).toContain('no-restricted-imports');
    expect(found).toContain('no-restricted-syntax');
  });

  it('has the same rules for .cjs files', async () => {
    const found = await errors("require('./x.css');", 'app/example.cjs');
    expect(found).toContain('no-restricted-syntax');
  });

  it('lints files under public/', async () => {
    expect(await errors(component('<div />'), 'public/raw.tsx')).toContain('no-restricted-syntax');
  });

  it.each([
    "import { 'createElement' as h } from 'react';\nh('div');",
    "'use client';\nexport const a = 1;",
    'export const metadata = { icons: { other: [] } };',
    'export const metadata = {};\nObject.assign(metadata).icons = [];',
    "export const link = { rel: 'stylesheet', url: 'https://example.com/a.css' };",
    "globalThis.document.title = 'a';",
    "export const theme = '#ff00aa';",
    "import 'data:text/css,body{color:red}';",
    "import './side-effect';",
  ])('rejects %s', async (code) => {
    expect(await errors(code, page)).toContain('no-restricted-syntax');
  });

  it.each([
    "import * as React from 'react';\nReact['create' + 'Element']('div');",
    "import React from 'react';\nexport { React };",
    "import { createElement as h } from 'react';\nh('div');",
    "export * from 'react';",
    "import { preinit } from 'react-dom';\npreinit('/a.css', { as: 'style' });",
    "import { jsx } from 'next/dist/compiled/react/jsx-runtime';\njsx('div', {});",
    "import 'data:text/css,body{color:red}';",
    "import { Headline } from '@/ds/patterns/../og/templates';",
    "import { Headline } from '../../ds/patterns/../og/templates';",
    "import { ShareImage } from '@/app/og/x';",
    "import { ShareImage } from '../og/x';",
  ])('rejects %s', async (code) => {
    expect(await errors(code, page)).toContain('no-restricted-imports');
  });

  it.each([
    "document.querySelector('h1');",
    'window.scrollTo(0, 0);',
    'export const sheet = new CSSStyleSheet();',
  ])('rejects the browser global in %s', async (code) => {
    expect(await errors(code, page)).toContain('no-restricted-globals');
  });

  it.each(['app/example.js', 'app/example.jsx', 'ds/patterns/example.jsx'])(
    'rejects the untyped file %s',
    async (path) => {
      expect(await errors('export const a = 1;', path)).toContain('local/typescript-only');
    },
  );
});

describe('inside ds/', () => {
  const box = (props: string, jsx: string) =>
    `export function Box(${props}) {\n  return ${jsx};\n}\n`;

  it.each([
    ['a prop', box('{ look }: { look: string }', '<div className={look} />')],
    [
      'a prop in a template',
      box('{ look }: { look: string }', '<div className={`p-4 ${look}`} />'),
    ],
    [
      'a prop as a fallback',
      box('{ look }: { look?: string }', "<div className={look ?? 'p-4'} />"),
    ],
    ['a member of the props', box('props: { look: string }', '<div className={props.look} />')],
    [
      'a prop through cva',
      "import { cva } from 'class-variance-authority';\n\nconst a = cva('');\n" +
        box('{ look }: { look: string }', '<div className={a({ className: look })} />'),
    ],
  ])('rejects the class from %s', async (_, code) => {
    expect(await errors(code, pattern)).toContain('local/static-class-name');
  });

  it.each([
    ['a className prop', box('{ className }: { className?: string }', '<div />')],
    ['a style prop', box('props: { style?: object }', '<div />')],
    ['a spread style', box('{ style }: never', '<div {...{ style }} />')],
    ['a style value', box('{ look }: never', '<div style={look} />')],
    ["a 'use client' directive", "'use client';\nexport const a = 1;"],
    ['a side-effect import', "import './side-effect';"],
    ['a raw heading', component('<h2>a</h2>')],
    ['a raw heading', component('<h3 className="text-xl">a</h3>')],
  ])('rejects %s', async (_, code) => {
    expect(await errors(code, pattern)).toContain('no-restricted-syntax');
  });

  it.each([
    "import type { ComponentProps } from 'react';\nexport type P = ComponentProps<'div'>;",
    "import type { CSSProperties } from 'react';\nexport type P = CSSProperties;",
    "import { preload } from 'react-dom';\nexport { preload };",
  ])('rejects %s', async (code) => {
    expect(await errors(code, pattern)).toContain('no-restricted-imports');
  });

  it.each([
    'z-9999',
    'w-37/100',
    '-translate-x-13/25',
    'lg:border-13',
    'opacity-37',
    'ring-19',
    'duration-1234',
    'grid-cols-17',
    'aspect-51/50',
    'rotate-13',
    'scale-137',
    'bg-ink/37',
    'stroke-13',
    'underline-offset-13',
  ])('rejects the bare value %s', async (name) => {
    const code = `export const tone = 'p-4 ${name}';`;
    expect(await errors(code, 'ds/patterns/classes.ts')).toContain('local/closed-scales');
  });

  it('accepts classes written in the file', async () => {
    const code = `import { cva } from 'class-variance-authority';

const box = cva('z-2 w-1/2 border-4 opacity-80 ring-7 grid-cols-6');
const fixed = 'p-4';

export function Box({ wide }: { wide: boolean }) {
  return (
    <div className={box()}>
      <div className={fixed} />
      <div className={wide ? fixed : undefined} />
    </div>
  );
}
`;
    expect(await errors(code, pattern)).toEqual([]);
  });

  it.each(['ds/primitives/copy-button.tsx', 'ds/patterns/phone-menu.tsx'])(
    'lets %s run in the browser',
    async (path) => {
      expect(await errors("'use client';\nexport const a = 1;", path)).toEqual([]);
    },
  );

  it.each([
    ['shadcn/no-raw-colors', component('<div className="bg-pink-500" />')],
    ['shadcn/no-arbitrary-values', component('<div className="p-[13px]" />')],
    ['shadcn/no-inline-styles', component("<div style={{ color: 'red' }} />")],
    ['shadcn/no-unknown-classes', component('<div className="rounded-huge" />')],
    ['shadcn/no-unknown-classes', component('<div className="p-37" />')],
    [
      'shadcn/require-static-classes',
      `import { Text } from '@/ds/primitives/text';

export function Example({ tone }: { tone: string }) {
  return <Text className={\`bg-\${tone}\`}>a</Text>;
}
`,
    ],
    ['shadcn/no-restyle', withText('<Text className="p-4">a</Text>')],
  ])('%s fires', async (rule, code) => {
    expect(await errors(code, pattern)).toContain(rule);
  });

  it.each([
    ['createElement', "import { createElement } from 'react';\ncreateElement('div');"],
    ['a dynamic import', "await import('./x');"],
    ['require', "require('./x');"],
    ['HTML', component('<div dangerouslySetInnerHTML={{ __html: "" }} />')],
    ['spread HTML', component('<div {...{ dangerouslySetInnerHTML: { __html: "" } }} />')],
    ['a spread style', component("<div {...{ style: { color: 'red' } }} />")],
    ['a style element', component('<style>{`a {}`}</style>')],
    ['a script element', component('<script />')],
    ['a link element', component('<link rel="stylesheet" href="/x" />')],
  ])('rejects %s', async (_, code) => {
    expect(await errors(code, pattern)).toContain('no-restricted-syntax');
  });

  it.each([
    "import './extra.css';",
    "import '@/ds/tokens.css';",
    "import clsx from 'clsx';",
    "import { palette } from '@/ds/og/palette';",
    "import { palette } from '../og/palette';",
  ])('rejects %s', async (code) => {
    expect(await errors(code, pattern)).toContain('no-restricted-imports');
  });

  it.each([
    "export const tones = { a: 'bg-ink p-[13px]' };",
    "export const tone = 'text-[#ff00aa]';",
    "export const tone = 'sm:[color:red]';",
    "export const tone = '[&_p]:m-0';",
    "export const tone = 'bg-ink/[0.3]';",
    "export const tone = 'p-(--gap)';",
    "export const tone = 'data-[open]:w-[3px]';",
    'export const tone = (n: number) => `m-[${n}px]`;',
  ])('rejects the class string in %s', async (code) => {
    expect(await errors(code, 'ds/patterns/classes.ts')).toContain('local/no-arbitrary-strings');
  });

  it('accepts aria and data variants', async () => {
    const code = "export const tone = 'aria-[current=page]:underline data-[open]:p-4';";
    expect(await errors(code, 'ds/patterns/classes.ts')).toEqual([]);
  });

  it('lets json-ld write its script', async () => {
    const code = component('<script dangerouslySetInnerHTML={{ __html: "" }} />');
    expect(await errors(code, 'ds/primitives/json-ld.tsx')).toEqual([]);
  });

  it('has tokens.css as the only stylesheet of the project', () => {
    const skip = new Set([
      'node_modules',
      '.next',
      '.claude',
      '.content-collections',
      '.git',
      '.vercel',
    ]);
    const stylesheets = (folder: string): string[] =>
      readdirSync(`${root}${folder}`, { withFileTypes: true }).flatMap((entry) => {
        if (skip.has(entry.name)) return [];
        const path = `${folder}${entry.name}`;
        if (entry.isDirectory()) return stylesheets(`${path}/`);
        return /\.(css|scss|sass|less)$/.test(entry.name) ? [path] : [];
      });
    expect(stylesheets('')).toEqual(['ds/tokens.css']);
  });

  it('accepts the tokens', async () => {
    const code = component('<div className="bg-surface p-4 text-fg lg:grid-cols-split-5-7" />');
    expect(await errors(code, pattern)).toEqual([]);
  });
});

describe('ds/og/', () => {
  it.each([
    ['a hex colour', component("<div style={{ color: '#ff0000' }} />")],
    ['a colour function', component("<div style={{ boxShadow: '0 0 2px rgba(0,0,0,.5)' }} />")],
    ['a colour in a template', component('<div style={{ border: `1px solid #fff` }} />')],
    ['a colour name', component("<div style={{ background: 'white' }} />")],
  ])('rejects %s', async (_, code) => {
    expect(await errors(code, share)).toContain('no-restricted-syntax');
  });

  it.each([
    ['a className', component('<div className="p-4" />')],
    ['a tw prop', component('<div tw="p-4" />')],
    ['a spread', component('<div {...({} as object)} />')],
    ['createElement', "import { createElement } from 'react';\ncreateElement('div');"],
  ])('rejects %s', async (_, code) => {
    expect(await errors(code, share)).toContain('no-restricted-syntax');
  });

  it('accepts palette colours and tone names', async () => {
    const code = `import { palette } from './palette';\n\n${component(
      "<div style={{ color: palette['orange'].fg }} />",
    )}`;
    expect(await errors(code, share)).toEqual([]);
  });
});
