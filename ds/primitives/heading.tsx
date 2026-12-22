import { cva } from 'class-variance-authority';
import type { ReactNode } from 'react';

const heading = cva('font-bold', {
  variants: {
    size: {
      '2xs': 'font-heading text-lg leading-snug tracking-snug',
      xs: 'font-heading text-xl leading-snug tracking-snug',
      sm: 'font-heading text-2xl tracking-snug',
      md: 'font-heading text-3xl tracking-tight',
      lg: 'font-heading text-4xl tracking-tight',
      xl: 'font-heading text-5xl tracking-tight',
      '2xl': 'font-heading text-6xl tracking-tight',
      display: 'font-heading text-7xl tracking-tighter @max-sm:text-display-phone',
      /** The home page: the h1 beside the portrait and its large section titles. */
      hero: 'font-heading text-6xl tracking-tight sm:text-5xl lg:text-6xl @max-phone:text-display-phone',
      section: 'font-heading text-section tracking-tight sm:text-4xl lg:text-section',
      feature: 'font-heading text-section tracking-tight sm:text-4xl lg:text-5xl',
      band: 'font-heading text-section tracking-tight sm:text-3xl lg:text-4xl',
      /** The title of a post or snippet. */
      post: 'font-heading text-post-title tracking-tighter',
      /** The title of the story that follows: one size on every screen. */
      next: 'font-heading text-next tracking-tight',
      /** The title of a lesson: larger on a phone, where it stands alone. */
      lesson: 'font-heading text-4xl tracking-snug sm:text-3xl',
      /** A small caption over a card, set in the body face. */
      label: 'font-body text-sm',
    },
    color: { inherit: '', muted: 'text-muted', accent: 'text-accent' },
    measure: { true: 'max-w-heading', false: '' },
  },
});

export type HeadingSize =
  | '2xs'
  | 'xs'
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'
  | '2xl'
  | 'display'
  | 'hero'
  | 'section'
  | 'feature'
  | 'band'
  | 'post'
  | 'next'
  | 'lesson'
  | 'label';

const tags = { 1: 'h1', 2: 'h2', 3: 'h3', 4: 'h4' } as const;
const defaultSizes: Record<1 | 2 | 3 | 4, HeadingSize> = {
  1: 'display',
  2: 'xl',
  3: 'sm',
  4: '2xs',
};

type HeadingProps = {
  /** The element: h1 to h4. One h1 per page. */
  level: 1 | 2 | 3 | 4;
  /** The look. Each level has a default. */
  size?: HeadingSize;
  color?: 'inherit' | 'muted' | 'accent';
  /** Limit the line to about 16 characters' worth of width. */
  measure?: boolean;
  id?: string;
  children: ReactNode;
};

export function Heading({
  level,
  size = defaultSizes[level],
  color = 'inherit',
  measure = false,
  id,
  children,
}: HeadingProps) {
  const Tag = tags[level];
  return (
    <Tag id={id} className={heading({ size, color, measure })}>
      {children}
    </Tag>
  );
}
