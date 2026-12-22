import type { ReactNode } from 'react';

/** Keeps code, URLs, emails and Latin product names left to right inside right-to-left text. */
export function Ltr({ children }: { children: ReactNode }) {
  return (
    <bdi dir="ltr" className="inline-block">
      {children}
    </bdi>
  );
}
