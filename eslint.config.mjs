import { plugin as shadcn } from '@shadcn/lint';
import next from 'eslint-config-next';
import { local } from './eslint.rules.mjs';

/*
 * The design system is closed: `ds/` styles the site, everything else only composes it.
 * tests/lint.test.ts checks that each of these rules fires. Do not weaken a rule.
 */

const extensions = '{js,jsx,mjs,cjs,ts,tsx,mts,cts}';
const source = `**/*.${extensions}`;

const styleProps = '/^(className|class|style|tw|css|dangerouslySetInnerHTML)$/';
const closed = 'Use a component of the design system (ds/), or add a variant there.';
const readable = 'Write JSX and static imports: the design system rules can only check those.';

/** Ways around the rules that read JSX and `import` statements. Banned everywhere. */
const noEscapes = [
  { selector: 'Identifier[name=/^(createElement|cloneElement)$/]', message: readable },
  {
    selector: 'MemberExpression[computed=true] > Literal[value=/^(createElement|cloneElement)$/]',
    message: readable,
  },
  { selector: 'ImportExpression', message: readable },
  { selector: "Identifier[name='require']", message: readable },
  { selector: 'TSImportEqualsDeclaration', message: readable },
  // `import { 'createElement' as h }`: the name is a string, not an identifier.
  { selector: "ImportSpecifier[imported.type='Literal']", message: readable },
  { selector: "ExportSpecifier[local.type='Literal']", message: readable },
];

const browserCode = 'Client code is the copy button and the phone menu of ds/, and no other.';
const clientDirective = {
  selector: "ExpressionStatement[directive='use client']",
  message: browserCode,
};
/** A module imported for what it does when it loads: a stylesheet, for one. */
const sideEffectImport = {
  selector: 'ImportDeclaration[specifiers.length=0]',
  message: 'No side-effect imports: only the two root documents load ds/tokens.css.',
};

const ownHead = 'Only app/[lang]/layout.tsx names the files of <head>. ' + closed;
/** Metadata can write any `<link>`, a stylesheet included. */
const noStylesheetMetadata = [
  { selector: "Property[key.name='rel'] > Literal[value=/stylesheet/i]", message: ownHead },
];
const noHeadLinks = [
  { selector: "Property[key.name='icons']", message: ownHead },
  { selector: "Property[key.value='icons']", message: ownHead },
  { selector: "MemberExpression[property.name='icons']", message: ownHead },
];

const noStyling = [
  {
    selector: `JSXAttribute[name.name=${styleProps}]`,
    message: `No styling props here. ${closed}`,
  },
  // A spread can carry any prop, from an object that no rule can read.
  { selector: 'JSXSpreadAttribute', message: `No prop spreading here. ${closed}` },
  {
    selector: "JSXOpeningElement[name.type='JSXIdentifier'][name.name=/^[a-z]/]",
    message: `No HTML elements here. ${closed}`,
  },
];

const innerHtml = 'Only ds/primitives/json-ld.tsx writes HTML.';
/** What the shadcn rules do not see, inside ds/. */
const noRawStyling = [
  { selector: "ObjectExpression > Property[key.name='style']", message: closed },
  { selector: "JSXAttribute[name.name='style']", message: closed },
  { selector: "JSXOpeningElement[name.name='style']", message: closed },
];
// No component takes `className` or `style`: not in its types, not from its props.
const noStylingProps = [
  { selector: 'TSPropertySignature[key.name=/^(className|class|style)$/]', message: closed },
  { selector: 'TSPropertySignature[key.value=/^(className|class|style)$/]', message: closed },
  { selector: 'ObjectPattern > Property[key.name=/^(className|class|style)$/]', message: closed },
];
// Headings get their look from one place. ds/prose styles the Markdown of the posts.
const noRawHeading = {
  selector: 'JSXOpeningElement[name.name=/^h[1-4]$/]',
  message: 'Use ds/primitives/heading, or add a size there.',
};
const noLinkElement = { selector: "JSXOpeningElement[name.name='link']", message: closed };
const noInnerHtml = [
  { selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']", message: innerHtml },
  { selector: "Property[key.name='dangerouslySetInnerHTML']", message: innerHtml },
  { selector: "Property[key.value='dangerouslySetInnerHTML']", message: innerHtml },
  { selector: "JSXOpeningElement[name.name='script']", message: innerHtml },
];

const named = (names, message) => names.map((name) => ({ name, message }));
const variants = ['class-variance-authority'];
/** Types that carry `className` and `style` into the props of a component. */
const elementProps = [
  'ComponentProps',
  'ComponentPropsWithRef',
  'ComponentPropsWithoutRef',
  'ComponentType',
  'CSSProperties',
  'HTMLAttributes',
  'HTMLProps',
];
const mergers = ['clsx', 'tailwind-merge'];
const runtimes = ['react/jsx-runtime', 'react/jsx-dev-runtime'];

const cssFile = '\\.(css|scss|sass|less)(\\?.*)?$';
/** Code under public/ is a download, not a module of the site. */
const publicFiles = { regex: '(^|/)public/', message: 'Files under public/ are not modules.' };
const shareImages = {
  regex: '(^@/|/)ds/og(/|$)',
  message: 'ds/og draws the share images. Only app/og imports it.',
};
/** app/og can hand on what it takes from ds/og. */
const shareRoutes = {
  regex: '^((\\.\\.?/)+|@/)(app/)?og(/|$)|/app/og(/|$)',
  message: 'Nothing imports from app/og: its routes are the only users of ds/og.',
};
const frameworkInternals = {
  regex: '^next/dist/',
  message: 'Next internals are not an API, and several take className or style. ' + closed,
};

/**
 * `stylesheet` is the one CSS file that may be imported, as a regex fragment. `paths` and
 * `patterns` are the other restrictions of the files in question. `internals: false` lets a
 * file read `next/dist`, which tests do to use the server's own matcher.
 */
function imports({ stylesheet, paths = [], patterns = [], internals = true } = {}) {
  return [
    'error',
    {
      paths: [...named([...mergers, ...runtimes], closed), ...paths],
      patterns: [
        {
          regex: stylesheet ? `^(?!${stylesheet}$).*${cssFile}` : cssFile,
          message:
            'Only app/[lang]/layout.tsx and app/global-not-found.tsx import CSS: ds/tokens.css.',
        },
        publicFiles,
        {
          regex: '^react-dom($|/)',
          message: 'react-dom can add a stylesheet to the page (`preinit`). ' + closed,
        },
        { regex: '^data:', message: 'A `data:` URL is a module that no rule can read.' },
        {
          // A `..` after a real folder name: the path does not say where it leads.
          regex: '(^|/)(?!\\.\\.?/)[^/]+/\\.\\.(/|$)',
          message: 'Write the path without `..` in the middle: the rules read it.',
        },
        ...(internals ? [frameworkInternals] : []),
        ...patterns,
      ],
    },
  ];
}

/**
 * Outside ds/: also no `cva`, no framework component that takes `className`, and of React
 * only what cannot make an element or touch the page.
 */
const siteImports = ({ stylesheet, patterns = [shareImages, shareRoutes], internals } = {}) =>
  imports({
    stylesheet,
    internals,
    paths: [
      ...named(variants, closed),
      { name: 'react', allowImportNames: ['Fragment', 'Suspense', 'cache', 'ReactNode'] },
    ],
    patterns: [
      {
        regex: '^next/(link|image|legacy/image|form|script|head)(\\.js)?$',
        message: `It takes className and style. ${closed}`,
      },
      ...patterns,
    ],
  });

/** The rules of the site's own code. */
const siteSyntax = [
  ...noEscapes,
  ...noStyling,
  clientDirective,
  ...noStylesheetMetadata,
  ...noHeadLinks,
  { selector: "MemberExpression[object.name='globalThis']", message: browserCode },
];
const colourInCode = {
  selector: `Literal[value=${'/#[0-9a-fA-F]{6}(?![0-9a-zA-Z])/'}]`,
  message: 'Colours are written in ds/: tokens.css, brand.ts and og/palette.ts.',
};

// A colour written out: hex or a colour function, anywhere.
const colorValue =
  '/#[0-9a-fA-F]{3,8}(?![0-9a-zA-Z])|(?:rgb|hsl)a?\\(|(?:hwb|lab|lch|oklab|oklch)\\(/';
// A CSS colour name, where a colour is expected. Elsewhere `orange` or `navy` is a tone name.
const colorName = '/^(white|black|red|green|blue|yellow|orange|purple|pink|gray|grey|navy|teal)$/';
const colorKey = '/([Cc]olor|^background|^border|^fill$|^stroke$)/';
const paletteOnly = 'ds/og takes inline styles, with the colours of ds/og/palette.ts.';

/** Inside ds/: no share images, and no types that would take a caller's classes. */
function dsImports({ noElementProps }) {
  return imports({
    paths: noElementProps ? [{ name: 'react', importNames: elementProps, message: closed }] : [],
    patterns: [shareImages, { regex: '^(\\.\\.?/)+og(/|$)', message: shareImages.message }],
  });
}
const dsSyntax = [...noEscapes, ...noStylingProps, clientDirective, sideEffectImport];

const config = [
  ...next,
  {
    linterOptions: { noInlineConfig: true, reportUnusedDisableDirectives: 'error' },
  },

  // Everything outside the design system: content, pages, helpers.
  {
    files: [source],
    ignores: ['ds/**'],
    plugins: { shadcn, local },
    settings: { shadcn: { ui: '@/ds' } },
    rules: {
      'no-restricted-syntax': ['error', ...siteSyntax, sideEffectImport],
      'no-restricted-imports': siteImports(),
      'no-restricted-globals': [
        'error',
        ...named(['window', 'document', 'CSSStyleSheet'], browserCode),
      ],
      'local/known-components': 'error',
      'shadcn/no-restyle': 'error',
      'shadcn/no-inline-styles': 'error',
    },
  },
  // Pages and helpers write no colour. Content may: a `#123456` there is a word.
  {
    files: [`{app,lib}/**/*.${extensions}`],
    rules: { 'no-restricted-syntax': ['error', ...siteSyntax, sideEffectImport, colourInCode] },
  },
  // The two root documents load the stylesheet; the layout also names the icons.
  {
    files: ['app/\\[lang\\]/layout.tsx', 'app/global-not-found.tsx'],
    rules: {
      'no-restricted-imports': siteImports({ stylesheet: '@/ds/tokens\\.css' }),
      'no-restricted-syntax': ['error', ...siteSyntax, colourInCode],
    },
  },
  {
    // The manifest's `icons` are a list in a JSON file, not links.
    files: ['app/\\[lang\\]/layout.tsx', 'app/manifest.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        ...siteSyntax.filter((rule) => !noHeadLinks.includes(rule)),
        colourInCode,
      ],
    },
  },
  {
    files: [`{app,ds}/**/*.{js,jsx,mjs,cjs}`],
    plugins: { local },
    rules: { 'local/typescript-only': 'error' },
  },
  // The share image routes are the only users of ds/og.
  {
    files: [`app/og/**/*.${extensions}`],
    rules: { 'no-restricted-imports': siteImports({ patterns: [] }) },
  },
  // Tests load the content files of every language by name.
  {
    files: ['tests/**/*.test.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        ...noEscapes.filter(({ selector }) => selector !== 'ImportExpression'),
        ...noStyling,
      ],
      'no-restricted-imports': siteImports({ patterns: [], internals: false }),
    },
  },
  // End-to-end tests run code in the browser.
  { files: ['tests/e2e/**'], rules: { 'no-restricted-globals': 'off' } },

  // Inside the design system: only the tokens of ds/tokens.css.
  {
    files: [`ds/**/*.${extensions}`],
    ignores: ['ds/og/**'],
    plugins: { shadcn, local },
    settings: { shadcn: { ui: '@/ds' } },
    rules: {
      'no-restricted-syntax': [
        'error',
        ...dsSyntax,
        ...noRawStyling,
        noLinkElement,
        ...noInnerHtml,
      ],
      'no-restricted-imports': dsImports({ noElementProps: true }),
      'local/no-arbitrary-strings': 'error',
      'local/closed-scales': 'error',
      'local/static-class-name': 'error',
      'shadcn/no-restyle': 'error',
      'shadcn/no-raw-colors': 'error',
      'shadcn/no-arbitrary-values': 'error',
      'shadcn/no-inline-styles': 'error',
      'shadcn/no-unknown-classes': 'error',
      'shadcn/require-static-classes': 'error',
    },
  },
  {
    files: ['ds/patterns/**/*.tsx'],
    rules: {
      'no-restricted-syntax': [
        'error',
        ...dsSyntax,
        ...noRawStyling,
        noLinkElement,
        ...noInnerHtml,
        noRawHeading,
      ],
    },
  },
  // The only client code.
  {
    files: ['ds/primitives/copy-button.tsx', 'ds/patterns/phone-menu.tsx'],
    rules: {
      'no-restricted-syntax': [
        'error',
        ...dsSyntax.filter((rule) => rule !== clientDirective),
        ...noRawStyling,
        noLinkElement,
        ...noInnerHtml,
        noRawHeading,
      ],
    },
  },
  // The renderer of Markdown passes on the props of its elements and reads their classes.
  {
    files: ['ds/prose/mdx.tsx'],
    rules: {
      'no-restricted-imports': dsImports({ noElementProps: false }),
      'no-restricted-syntax': [
        'error',
        ...dsSyntax.filter((rule) => !noStylingProps.includes(rule)),
        ...noRawStyling,
        noLinkElement,
        ...noInnerHtml,
      ],
    },
  },
  // The one component that writes HTML: the JSON-LD script.
  {
    files: ['ds/primitives/json-ld.tsx'],
    rules: { 'no-restricted-syntax': ['error', ...dsSyntax, ...noRawStyling, noLinkElement] },
  },
  // The document preloads the fonts with `<link>`.
  {
    files: ['ds/primitives/document.tsx'],
    rules: { 'no-restricted-syntax': ['error', ...dsSyntax, ...noRawStyling, ...noInnerHtml] },
  },

  // Share images are drawn by Takumi, not by the browser: inline styles, no Tailwind.
  // tokens.css does not scan ds/og, so a class written here would style nothing.
  {
    files: [`ds/og/**/*.${extensions}`],
    rules: {
      // Takumi draws these: there is no browser and no next/image.
      '@next/next/no-img-element': 'off',
      'no-restricted-imports': imports({ paths: named(variants, closed) }),
      'no-restricted-syntax': [
        'error',
        ...noEscapes,
        ...noInnerHtml,
        { selector: 'JSXAttribute[name.name=/^(className|class|tw)$/]', message: paletteOnly },
        { selector: 'JSXSpreadAttribute', message: paletteOnly },
        { selector: `Literal[value=${colorValue}]`, message: paletteOnly },
        { selector: `TemplateElement[value.raw=${colorValue}]`, message: paletteOnly },
        {
          selector: `Property[key.name=${colorKey}] > Literal[value=${colorName}]`,
          message: paletteOnly,
        },
        {
          selector: `JSXAttribute[name.name=${colorKey}] > Literal[value=${colorName}]`,
          message: paletteOnly,
        },
      ],
    },
  },
  // The palette is where the colours are written.
  {
    files: ['ds/og/palette.ts'],
    rules: { 'no-restricted-syntax': ['error', ...noEscapes] },
  },

  {
    ignores: [
      '.next/**',
      '.content-collections/**',
      '.claude/**',
      // Vercel unpacks its own copy of pnpm in here before it runs the build.
      '.vercel/**',
      'playwright-report/**',
      'test-results/**',
      'next-env.d.ts',
    ],
  },
];

export default config;
