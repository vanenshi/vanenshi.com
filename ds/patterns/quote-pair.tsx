import type { ReactNode } from 'react';

/** Two `Testimonial`s side by side, one under the other on a phone. */
export function QuotePair({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-7">{children}</div>;
}
