import type { ReactNode } from 'react';

/** Bold words inside a Text. */
export function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-fg">{children}</strong>;
}
