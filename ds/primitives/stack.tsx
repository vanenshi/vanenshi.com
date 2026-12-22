import { cva } from 'class-variance-authority';
import type { ReactNode } from 'react';
import { aligns, gaps, justifies, type Gap } from '@/ds/primitives/space';

const stack = cva('flex min-w-0 flex-col', {
  variants: {
    gap: gaps,
    align: aligns,
    justify: justifies,
    measure: { none: '', narrow: 'max-w-measure', wide: 'max-w-measure-wide' },
  },
});

export type StackProps = {
  gap?: Gap;
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between';
  measure?: 'none' | 'narrow' | 'wide';
  as?: 'div' | 'ul' | 'ol' | 'li' | 'article' | 'figure' | 'nav';
  id?: string;
  /** `aria-label`. */
  label?: string;
  children: ReactNode;
};

/** Children in a column. */
export function Stack({
  gap = 'md',
  align = 'stretch',
  justify,
  measure,
  as: Tag = 'div',
  id,
  label,
  children,
}: StackProps) {
  return (
    <Tag id={id} aria-label={label} className={stack({ gap, align, justify, measure })}>
      {children}
    </Tag>
  );
}
