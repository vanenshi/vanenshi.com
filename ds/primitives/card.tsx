import { cva } from 'class-variance-authority';
import type { ReactNode } from 'react';
import type { Tone } from '@/ds/primitives/tone';

const card = cva('min-w-0 overflow-hidden bg-surface text-fg', {
  variants: {
    padding: { none: '', sm: 'p-4', md: 'p-5 lg:p-7', lg: 'p-6 lg:p-8' },
    radius: { md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', '2xl': 'rounded-2xl' },
    elevation: {
      flat: '',
      outline: 'shadow-outline',
      shadow: 'shadow-card',
      float: 'shadow-float',
    },
  },
});

type CardProps = {
  /** Without a tone the card takes the card colours of the surface around it. */
  tone?: Tone;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  radius?: 'md' | 'lg' | 'xl' | '2xl';
  elevation?: 'flat' | 'outline' | 'shadow' | 'float';
  as?: 'div' | 'li' | 'article' | 'figure';
  children: ReactNode;
};

export function Card({
  tone,
  padding = 'md',
  radius = 'xl',
  elevation = 'flat',
  as: Tag = 'div',
  children,
}: CardProps) {
  return (
    <Tag
      data-tone={tone}
      data-card={tone ? undefined : true}
      className={card({ padding, radius, elevation })}
    >
      {children}
    </Tag>
  );
}
