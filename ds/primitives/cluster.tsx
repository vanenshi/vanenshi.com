import { cva } from 'class-variance-authority';
import type { ReactNode } from 'react';
import { aligns, gaps, justifies, type Gap } from '@/ds/primitives/space';

const cluster = cva('flex min-w-0 flex-wrap', {
  variants: { gap: gaps, align: aligns, justify: justifies },
});

type ClusterProps = {
  gap?: Gap;
  align?: 'start' | 'center' | 'end' | 'baseline' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between';
  as?: 'div' | 'ul' | 'ol' | 'li' | 'nav';
  label?: string;
  children: ReactNode;
};

/** Children in a row that wraps. */
export function Cluster({
  gap = 'md',
  align = 'center',
  justify = 'start',
  as: Tag = 'div',
  label,
  children,
}: ClusterProps) {
  return (
    <Tag aria-label={label} className={cluster({ gap, align, justify })}>
      {children}
    </Tag>
  );
}
