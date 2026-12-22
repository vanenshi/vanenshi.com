# 0002. App Router, i18n-ready, and a closed design system

- **Status:** proposed
- **Date:** 2026-12-22
- **Deciders:** Amir Shekari

## Context

The site is rebuilt around a new design (home, three product stories, career,
blog). It must rank in search and share well on social networks. The old stack
was the pages router with Chakra UI v2, which ADR-0001 already recorded as
end-of-life debt. Chakra style props also let any page restyle any component, so
the design drifted.

The rebuild was first made in English and Persian (right to left). The Persian
text needed a rewrite by hand, which only the author can do, and he has no time
for it. So the site is **English only**. Persian was built and then removed. A
second language may still come.

## Decision

- **App Router with Cache Components.** Every page is prerendered. Remote data
  (GitHub gists) is read inside `use cache` functions with an explicit
  `cacheLife`.
- **Locale is a root parameter: `app/[lang]`**, with one language today. English
  URLs stay unprefixed because they are already indexed; another language would
  live under `/<lang>`. A static rewrite in `next.config.ts` maps `/x` to
  `/en/x`, and `/en/x` redirects to `/x`. There is no proxy and no language
  detection: a crawler and a visitor get the same page for the same URL.
- **One list of languages, in `lib/i18n.ts`.** Each entry holds the facts that
  differ: `Intl` tag, Open Graph locale, direction, name and script. Rewrites,
  posts, sitemap, `hreflang`, the language link and the fonts follow the list.
  `hreflang` and the language link appear only when a page exists in two or more
  languages.
- **No i18n library.** Copy lives in `content/<page>/<lang>.ts`, typed by one
  interface per page. Posts are translated as `data/blog/<slug>.<lang>.mdx`; a
  post without that file does not exist in that language.
- **Tailwind v4 with a closed design system in `ds/`.** Tokens live only in
  `ds/tokens.css`; Tailwind's default palette is removed. Components take
  variants, never `className` or `style`. A `tone` sets the colours of a whole
  surface, so a component never knows which section it is in.
- **Lint makes this a rule, not a habit.** Outside `ds/`, `className`, `style`
  and raw HTML elements are errors. Inside `ds/`, `@shadcn/lint` forbids raw
  colours, arbitrary values, inline styles and unknown classes. Inline
  `eslint-disable` comments are ignored. `pnpm build` runs the lint first, so a
  violation cannot deploy.
- **Share images are rendered with Takumi** from `ds/og`. It stays because it can
  shape every script and lay out right-to-left text, which `next/og` (Satori)
  cannot; a change of renderer would return with the next language.
- **Shiki replaces Prism** for code, at build time.

## Alternatives considered

- **`next-intl`** — rejected: static copy needs a typed object, not a runtime and
  a proxy.
- **Every language prefixed (`/en/…`)** — rejected: it would redirect every
  indexed URL.
- **Remove `app/[lang]` with the second language** — rejected: adding a language
  later would move every route and every call that builds a URL.
- **Keep Persian behind a switch** — rejected: unreviewed text and untested
  right-to-left styles would age in the tree. The branch
  `backup/persian` keeps them.
- **Chakra v3** — rejected: style props are the feature we want to forbid.
- **shadcn/ui components** — rejected: the site has almost no interactive
  widgets. We use its linter, not its components.
- **Allow layout classes on components from pages** — rejected: placement
  belongs to layout components (`Section`, `Stack`, `Split`, `Cluster`).

## Consequences

### Positive

- A page cannot introduce a colour, size or spacing the system does not have.
- No client runtime for styling; almost no client JavaScript.
- A left-to-right language in Latin script is data: one line in the list, its
  content files, and one line in each `content/<page>/index.ts`.
- Retires the Chakra v2 debt from ADR-0001.

### Negative, accepted

- Code that serves one language today (the list, `href`, the language link) stays.
- Another script needs fonts, letter spacing and line heights. A right-to-left language also needs its drawings
  and arrows mirrored: only logical classes and `dir` are in place.
- A new visual idea needs a component or a variant in `ds/` first.
- `@shadcn/lint` is a 0.x package. If it breaks, the rules outside `ds/` still
  hold, because they use only ESLint core.
- ESLint stays on 9 and TypeScript on 6 until `eslint-config-next` supports
  newer versions.

### Follow-ups

- Push `backup/persian` to the remote. Until then, the Persian text exists on one
  machine only.
