import { cva } from 'class-variance-authority';
import type { ReactNode } from 'react';

const container = cva('mx-auto w-full px-5 sm:px-10 lg:px-16', {
  variants: {
    width: { page: 'max-w-page', article: 'max-w-article' },
  },
});

export type ContainerWidth = 'page' | 'article';

/** The centred column with the page's side padding. */
export function Container({
  width = 'page',
  children,
}: {
  width?: ContainerWidth;
  children: ReactNode;
}) {
  return <div className={container({ width })}>{children}</div>;
}
