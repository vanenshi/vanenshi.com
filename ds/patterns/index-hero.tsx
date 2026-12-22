import { PageHero } from '@/ds/patterns/page-hero';
import type { NavSection } from '@/ds/patterns/site-header';
import { Heading } from '@/ds/primitives/heading';
import { Text } from '@/ds/primitives/text';
import type { PagePath } from '@/lib/i18n';

type IndexHeroProps = {
  path: PagePath;
  current?: NavSection;
  title: string;
  intro: string;
  /** Room for the first block of the page to overlap the hero (PostIndex). */
  overlap?: boolean;
};

/** The opening of a list of writing: the title with the intro beside it. */
export function IndexHero({ path, current, title, intro, overlap = false }: IndexHeroProps) {
  return (
    <PageHero path={path} current={current} space={overlap ? 'overlap' : 'md'}>
      <div className="grid grid-cols-1 items-end gap-x-20 gap-y-3.5 lg:grid-cols-split-7-5">
        <Heading level={1} measure>
          {title}
        </Heading>
        <Text size="lg">{intro}</Text>
      </div>
    </PageHero>
  );
}
