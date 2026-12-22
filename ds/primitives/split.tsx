import { cva } from 'class-variance-authority';
import type { ReactNode } from 'react';
import { aligns, gaps, type Gap } from '@/ds/primitives/space';

const split = cva('grid grid-cols-1 *:min-w-0', {
  variants: {
    ratio: {
      even: 'lg:grid-cols-split-even',
      '4-7': 'lg:grid-cols-split-4-7',
      '5-7': 'lg:grid-cols-split-5-7',
      '7-5': 'lg:grid-cols-split-7-5',
      '7-6': 'lg:grid-cols-split-7-6',
      end: 'sm:grid-cols-split-end',
    },
    gap: gaps,
    align: aligns,
  },
});

type SplitProps = {
  /**
   * Widths of the two columns on desktop. `end`: the second column is as wide as its
   * content, and the two columns already start on tablet.
   */
  ratio?: 'even' | '4-7' | '5-7' | '7-5' | '7-6' | 'end';
  gap?: Gap;
  align?: 'start' | 'center' | 'end' | 'stretch';
  /** Exactly two children. */
  children: [ReactNode, ReactNode];
};

/** Two columns on desktop, one column below it (`end`: one column on a phone only). */
export function Split({ ratio = 'even', gap = '3xl', align = 'start', children }: SplitProps) {
  return <div className={split({ ratio, gap, align })}>{children}</div>;
}
