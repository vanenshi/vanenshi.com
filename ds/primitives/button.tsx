import type { ReactNode } from 'react';
import { Link } from '@/ds/primitives/link';
import type { Href } from '@/lib/i18n';

type ButtonProps = {
  href: Href;
  size?: 'md' | 'lg';
  /** Full width on a phone. */
  block?: boolean;
  children: ReactNode;
};

/** A link that looks like a button. Its colours come from the tone around it. */
export function Button({ href, size = 'md', block, children }: ButtonProps) {
  return (
    <Link href={href} variant={size === 'lg' ? 'button-lg' : 'button'} block={block}>
      {children}
    </Link>
  );
}
