import { FactList, type Fact } from '@/ds/patterns/fact-list';
import { PageHero } from '@/ds/patterns/page-hero';
import { Heading } from '@/ds/primitives/heading';
import type { Tone } from '@/ds/primitives/tone';
import type { PagePath } from '@/lib/i18n';

type StoryHeroProps = {
  path: PagePath;
  tone: Tone;
  title: string;
  facts: Fact[];
};

/** The opening of a work story: the title beside the facts. */
export function StoryHero({ path, tone, title, facts }: StoryHeroProps) {
  return (
    <PageHero path={path} current="work" tone={tone}>
      {/* A tablet keeps the desktop space above and below the opening. */}
      <div className="@container sm:max-lg:py-6">
        <div className="grid grid-cols-1 items-start gap-7 sm:gap-10 lg:grid-cols-split-7-5 lg:items-end lg:gap-x-20">
          <Heading level={1}>{title}</Heading>
          <FactList facts={facts} />
        </div>
      </div>
    </PageHero>
  );
}
