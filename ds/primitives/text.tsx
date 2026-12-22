import { cva } from 'class-variance-authority';
import type { ReactNode } from 'react';

const text = cva('', {
  variants: {
    size: {
      inherit: '',
      '2xs': 'text-2xs',
      xs: 'text-xs',
      sm: 'text-sm',
      base: 'text-base',
      lg: 'text-lg',
      lead: 'text-lead tracking-snug',
      stat: 'text-stat tracking-tighter',
    },
    color: { inherit: '', muted: 'text-muted', accent: 'text-accent' },
    weight: {
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
    },
    measure: { none: '', narrow: 'max-w-measure', wide: 'max-w-measure-wide' },
  },
});

export type TextSize = 'inherit' | '2xs' | 'xs' | 'sm' | 'base' | 'lg' | 'lead' | 'stat';

export type TextProps = {
  as?: 'p' | 'span' | 'div' | 'small' | 'figcaption' | 'blockquote';
  size?: TextSize;
  color?: 'inherit' | 'muted' | 'accent';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  measure?: 'none' | 'narrow' | 'wide';
  id?: string;
  children: ReactNode;
};

export function Text({
  as: Tag = 'p',
  size = 'base',
  color = 'inherit',
  weight,
  measure,
  id,
  children,
}: TextProps) {
  return (
    <Tag id={id} className={text({ size, color, weight, measure })}>
      {children}
    </Tag>
  );
}
