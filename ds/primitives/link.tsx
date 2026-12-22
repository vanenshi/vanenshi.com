import { cva } from 'class-variance-authority';
import NextLink from 'next/link';
import type { Route } from 'next';
import type { ReactNode } from 'react';
import { Icon } from '@/ds/primitives/icon';
import { href as localize, type Href, type Lang } from '@/lib/i18n';
import { getLang } from '@/lib/lang';

const link = cva('', {
  variants: {
    variant: {
      /** Inside running text. */
      text: 'font-semibold text-accent underline decoration-2',
      /** On its own line. */
      underline: 'inline-block py-2 font-semibold underline',
      /** Navigation: underlined on hover and on the current page. */
      nav: 'inline-block py-2.5 no-underline decoration-2 hover:underline aria-[current=page]:underline',
      /** A call to read on, with an arrow. */
      arrow: 'group inline-flex min-h-12 items-center gap-2.5 font-bold no-underline',
      /** Around a card or a row. */
      block: 'group block min-w-0 no-underline',
      button:
        'inline-block rounded-md bg-button px-6 py-4 text-center font-semibold text-button-fg no-underline transition-colors hover:bg-button-hover',
      'button-lg':
        'inline-block rounded-md bg-button px-5 py-5 sm:px-8 text-center text-lg font-bold text-button-fg no-underline transition-colors hover:bg-button-hover',
      pill: 'inline-block rounded-sm bg-button px-4 py-2.5 text-sm font-semibold text-button-fg no-underline',
      /** Above the page until the keyboard reaches it. */
      skip: 'absolute start-3 -top-24 z-30 rounded-md bg-button px-4 py-3 font-semibold text-button-fg no-underline focus:top-3',
    },
    /* `justify-self`: from the tablet up, a grid cell must not stretch the button. */
    block: { true: 'block w-full sm:inline-block sm:w-auto sm:justify-self-start', false: '' },
  },
});

export type LinkVariant =
  'text' | 'underline' | 'nav' | 'arrow' | 'block' | 'button' | 'button-lg' | 'pill' | 'skip';

export type LinkProps = {
  /** A canonical path (`/career`), an anchor, a `/static/…` file, `https://…` or `mailto:…`. */
  href: Href;
  variant?: LinkVariant;
  /** Full width on a phone. For buttons. */
  block?: boolean;
  /** Marks the link to the current section (`aria-current`). */
  current?: boolean;
  /** `aria-label`, when the content does not name the link. */
  label?: string;
  /** The language to link in, where no page language exists (app/global-not-found.tsx). */
  lang?: Lang;
  children: ReactNode;
};

/** The only link of the site. It adds the language to internal paths. */
export async function Link({
  href,
  variant = 'text',
  block = false,
  current = false,
  label,
  lang,
  children,
}: LinkProps) {
  const url = localize(lang ?? (await getLang()), href);
  // Pages go through the router. Files and the feed are plain downloads.
  const isPage = href.startsWith('/') && !href.startsWith('/static/') && !href.endsWith('.xml');
  const props = {
    className: link({ variant, block }),
    'aria-current': current ? ('page' as const) : undefined,
    'aria-label': label,
  };
  const content =
    variant === 'arrow' ? (
      <>
        <span className="border-b-2 border-current pb-0.5">{children}</span>
        <Icon name="arrow" nudge />
      </>
    ) : (
      children
    );

  return isPage ? (
    <NextLink href={url as Route} {...props}>
      {content}
    </NextLink>
  ) : (
    <a href={url} {...props}>
      {content}
    </a>
  );
}
