# vanenshi.com

Personal portfolio + blog, in English only; the code takes more languages. Next.js 16 (App Router, Cache Components), Content Collections (MDX in `data/`, config in `content-collections.ts`), Tailwind v4 with a closed design system in `ds/`, deployed on Vercel. Node 22, pnpm. The decision record is `docs/adr/0002-app-router-i18n-ready-closed-design-system.md`.

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->


## Commands

- `pnpm dev` — dev server. Drafts show here only; unknown slugs behave differently than in a build.
- `pnpm build` — lint + content-collections + `next build`. A lint error cannot deploy. Sitemap (`app/sitemap.ts`), RSS (`app/[lang]/feed.xml`), robots and share images are part of `next build`: there are no post-build scripts.
- `pnpm lint`, `pnpm typecheck`, `pnpm test` (vitest: content parity, contrast, lint rules, MDX guard, redirects).
- `pnpm test:e2e` — Playwright (installed Chrome) against `next start` on port 4500. Run `pnpm build` first. Every sitemap URL is checked for SEO tags, share image, width, console errors and links.
- New post: `pnpm create:blog` (plop template). It starts as `draft: true`.
- The resume PDF on the site is `public/static/docs/amir_shekari_resume.pdf`. Edit and build it only from `resume-site.tex` in the sibling `resume-latex` project. Then copy the PDF here. Never make it another way.

## Layout

- `app/[lang]/` — the pages. English has no prefix (a rewrite in `next.config.ts` maps `/x` to `/en/x`); another language is `/<lang>/x`. `href(lang, path)` in `lib/i18n.ts` is the only place that builds a localized URL.
- `ds/` — `tokens.css` (the only stylesheet), `primitives/`, `patterns/`, `prose/` (MDX), `og/` (share images). No barrel files.
- `content/<page>/{types,en}.ts` + `index.ts` — all page copy, one file per language. `content/site` holds the shared strings.
- `lib/` — i18n (the list of languages), seo, jsonld, posts, format. Site facts are in `site.config.ts`.
- Read posts through `lib/posts.ts`, never `allBlogs`: it hides drafts.
- A new slug route needs a line in `unknownSlugRewrites()` in `next.config.ts`. Do not add a `[...rest]` page: `app/global-not-found.tsx` answers unknown URLs.
- A new page needs: `content/<page>`, a `PagePath`, a sitemap entry and a share card in `app/og/cards.ts`.

## Design system

The site is closed: `ds/` styles, everything else composes. ESLint enforces this and `tests/lint.test.ts` checks the rules. Never weaken a rule; inline `eslint-disable` is ignored.

- Outside `ds/`: no `className`, `style`, HTML elements, prop spreading, `next/link` or `next/image`. Use ds components.
- No component takes `className` or `style`. Placement is a layout component (`Section`, `Stack`, `Split`, `Cluster`); a look is a `cva` variant.
- A new visual idea is a component or a variant in `ds/`. Its words come in as props: no copy inside `ds/`.
- Inside `ds/`: tokens only, no arbitrary values, no raw colours. A missing step goes into `ds/tokens.css`; an unused one comes out.
- Colour comes from a `data-tone` on a surface. Every text/background pair must reach WCAG AA (`tests/contrast.test.ts`).
- Logical classes only (`ps`, `me`, `start`, `text-start`). Code and URLs stay `dir="ltr"`.
- Server components by default. Only the copy button and the phone menu are `'use client'`.
- Self-hosted fonts live in `public/static/fonts`, cached for a year: a changed font needs a new file name.

## Content and languages

- The site is English only. Do not add text in another language unless the author asks and writes or reviews it.
- `languages` in `lib/i18n.ts` is the only list of languages. Never compare a language to a code (`lang === 'xx'`): put the fact in its record.
- `hreflang` and the language link appear only when a page exists in two or more languages.
- MDX takes Markdown and design-system components with literal props only. Raw HTML, `{…}` expressions and `import` fail the build. `data/blog/writing-reference.mdx` shows every block.

### Add a language

1. `lib/i18n.ts`: add one line to `languages`. Its key is the URL prefix and the file suffix (`de`).
2. Every `content/<page>/`: add `de.ts` that exports `de`, and add it to `index.ts`. `pnpm typecheck` fails until each has it.
3. Translate posts and snippets as `<slug>.de.mdx`, with the same frontmatter keys. Without the file the page does not exist in that language.
4. Optional: a story picture for its share card, `ds/og/assets/<product>-de.jpg`. Without it the English one shows. Product screenshots are named in `content/`, with their own size.
5. New script: add the fonts to `public/static/fonts`, `@font-face` and `:lang()` families to `ds/tokens.css`, and the script to `ds/fonts.ts` and `ds/og/fonts.ts`. The letter spacing and line heights are measured for Latin: in the `:lang()` block set `--tracking-*` to `0em` for a joined script, and raise `--leading-*` and `--text-*--line-height` until no lines touch. Check `--family-serif` and `--family-mono` too.
6. Right to left: also mirror the arrows, charts and drawings. Only logical classes and `dir` exist today. `translate-x` is physical: without a mirrored one, the portrait of `ds/patterns/home-hero.tsx` leaves the screen, and no test sees it.
7. Look at the dates and numbers: the comma in `formatPostMeta`, the order of month and year from `Intl`, and the digits of ordered lists (`ol[data-list]` in `ds/tokens.css`).
8. Run `pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e`. Titles and descriptions must differ between languages.

## Share images

- `app/og/cards.ts` takes every word from `content/` or the post. Do not write copy there.
- `ds/og` draws them with Takumi, which can shape every script (`next/og` cannot). Inline styles only, colours from `ds/og/palette.ts`.
- Name and headline stay inside the centre 630px square; chat apps crop to it. Each file stays below 300 KB.
- The pictures in `ds/og/assets` are screenshots. `fractional-first-en.jpg` is the hiring board of the story page at 800px wide, 3x, resized to 2080px: retake it when the board changes.

## SEO

Every page and post ships with full metadata. It all comes from `buildMetadata` in `lib/seo.ts`; structured data comes from `lib/jsonld.ts` through `ds/primitives/json-ld`.

Rules when creating or editing posts:

1. **Frontmatter is the source of truth.** Required: `title`, `description`,
   `publishedAt`, `image`, `imageAlt`. Optional: `tags`, `featured`, `draft`,
   and `updatedAt` — set it whenever a post gets a meaningful content update
   (feeds `dateModified` in JSON-LD and `article:modified_time` in OG tags).
2. **Description**: unique per post and language, 140–160 chars (the build
   fails otherwise), phrased around the search query the post answers.
3. **Title**: match search intent — write it as the question/phrase someone
   would type, not a clever pun. Keep the primary keyword near the front.
4. **Canonical and hreflang**: every page calls `buildMetadata` with its
   canonical `path`; pass `translations` when a page is not in every language.
5. **Internal links**: every new post links to 2–3 related existing posts,
   and at least one older post is edited to link back to the new one.
6. **Headings**: one `h1` (the page title, rendered by the page header); body
   starts at `h2`. Don't skip levels.
7. **Images**: descriptive `alt` text always; hero image required in
   frontmatter (used on the share image and in JSON-LD).
   A picture inside a post has no border and no rounded corners of its own: the page draws
   the frame. A cover fills its file edge to edge, with its content near the centre,
   because each page crops it in another shape.
8. **Structured data**: don't hand-roll `<script type="application/ld+json">`.
9. Slugs are permanent once published (renaming breaks URLs; if unavoidable,
   add a redirect in `next.config.ts`).
