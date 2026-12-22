import type { ReactNode } from 'react';
import { Container } from '@/ds/primitives/container';
import { Icon } from '@/ds/primitives/icon';

type ArticleLayoutProps = {
  /** The headings of the text. Fewer than two show no table of contents. */
  contents: { id: string; text: string }[];
  contentsLabel: string;
  children: ReactNode;
};

/**
 * The reading column, with the table of contents beside it on a wide screen and as a
 * closed block above it on a tablet or phone.
 */
export function ArticleLayout({ contents, contentsLabel, children }: ArticleLayoutProps) {
  const toc = contents.length > 1;
  return (
    <Container>
      <div
        data-toc={toc || undefined}
        className="pt-5 pb-11 lg:flex lg:justify-center lg:gap-20 lg:pt-13 lg:pb-16"
      >
        {toc && (
          <>
            <nav
              aria-label={contentsLabel}
              className="sticky top-6 hidden w-64 shrink-0 self-start text-sm leading-snug lg:block"
            >
              <p className="mb-2 text-base font-bold">{contentsLabel}</p>
              <ul className="divide-y divide-line border-t border-line">
                {contents.map((heading) => (
                  <li key={heading.id}>
                    <a
                      href={`#${heading.id}`}
                      className="block py-2.5 text-muted no-underline hover:text-fg hover:underline"
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <details className="group mb-7 lg:hidden">
              <summary className="flex min-h-13 items-center justify-between gap-4 border-y-2 border-fg font-bold">
                {contentsLabel}
                <span className="flex group-open:rotate-180">
                  <Icon name="chevron" size="sm" />
                </span>
              </summary>
              <ul className="divide-y divide-line border-b border-line">
                {contents.map((heading) => (
                  <li key={heading.id}>
                    <a href={`#${heading.id}`} className="block py-3 no-underline">
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </>
        )}
        <article className="w-full min-w-0 lg:max-w-article">{children}</article>
      </div>
    </Container>
  );
}
