import { cva } from 'class-variance-authority';
import type { ReactNode } from 'react';

const badge = cva('inline-block w-fit text-2xs font-semibold whitespace-nowrap', {
  variants: {
    variant: {
      neutral: 'bg-stone text-ink',
      success: 'bg-success-soft text-success-ink',
      caution: 'bg-caution-soft text-caution-ink',
      info: 'bg-info-soft text-info-ink',
      violet: 'bg-violet-wash text-violet-ink',
      teal: 'bg-mint-strong text-forest-ink',
      yellow: 'bg-yellow text-yellow-ink',
    },
    shape: { pill: 'rounded-full px-3 py-1', square: 'rounded-sm px-2.5 py-1' },
  },
});

type BadgeProps = {
  variant?: 'neutral' | 'success' | 'caution' | 'info' | 'violet' | 'teal' | 'yellow';
  shape?: 'pill' | 'square';
  children: ReactNode;
};

export function Badge({ variant = 'neutral', shape = 'square', children }: BadgeProps) {
  return <span className={badge({ variant, shape })}>{children}</span>;
}
