import { cva } from 'class-variance-authority';
import type { ReactNode } from 'react';
import { SiteHeader, type NavSection } from '@/ds/patterns/site-header';
import { Container, type ContainerWidth } from '@/ds/primitives/container';
import type { Tone } from '@/ds/primitives/tone';
import type { Lang, PagePath } from '@/lib/i18n';

const body = cva('pt-5 lg:pt-11', {
  variants: {
    bottom: {
      none: '',
      md: 'pb-10 lg:pb-16',
      /** Room for the first block of the page to overlap the hero. */
      overlap: 'pb-48 lg:pb-52',
    },
  },
});

export type PageHeroProps = {
  path: PagePath;
  current?: NavSection;
  /** For the language link, see `SiteHeader`. */
  translations?: readonly Lang[];
  fallbackPath?: PagePath;
  tone?: Tone;
  /** Space under the content. */
  space?: 'none' | 'md' | 'overlap';
  width?: ContainerWidth | 'full';
  children: ReactNode;
};

/** The coloured top of a page: the site header and, under it, the page's opening. */
export function PageHero({
  path,
  current,
  translations,
  fallbackPath,
  tone = 'orange',
  space = 'md',
  width = 'page',
  children,
}: PageHeroProps) {
  return (
    <header data-tone={tone} className="bg-surface text-fg">
      <SiteHeader
        path={path}
        current={current}
        translations={translations}
        fallbackPath={fallbackPath}
      />
      <div className={body({ bottom: space })}>
        {width === 'full' ? children : <Container width={width}>{children}</Container>}
      </div>
    </header>
  );
}
