import type { ReactNode } from 'react';

/** Where the "skip to content" link of the header leads. */
export const contentId = 'main-content';

/** The main landmark: everything between the hero and the footer. */
export function Main({ children }: { children: ReactNode }) {
  return <main id={contentId}>{children}</main>;
}
