import { StoryLink } from '@/ds/patterns/story-link';
import { Testimonial } from '@/ds/patterns/testimonial';
import { Heading } from '@/ds/primitives/heading';
import { Section } from '@/ds/primitives/section';
import type { Tone } from '@/ds/primitives/tone';
import type { Href } from '@/lib/i18n';

type QuoteWallProps = {
  id: string;
  tone: Tone;
  title: string;
  link: { href: Href; label: string };
  /**
   * Name of the row of quotes. It scrolls sideways on a phone only, so the name does not
   * say so. No `tabIndex`: browsers make a box that scrolls focusable by themselves.
   */
  region: string;
  quotes: { name: string; role: string; quote: string; avatar: string }[];
};

/**
 * Many testimonials at once: columns that fill evenly from the tablet up, one row that is
 * swiped on a phone.
 */
export function QuoteWall({ id, tone, title, link, region, quotes }: QuoteWallProps) {
  const titleId = `${id}-title`;
  return (
    <Section id={id} tone={tone} spaceTop="fluid" spaceBottom="none" labelledBy={titleId}>
      <div className="pb-10 lg:pb-18">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 sm:mb-6 lg:mb-9">
          <Heading level={2} size="band" id={titleId}>
            {title}
          </Heading>
          <div className="hidden sm:block">
            <StoryLink href={link.href} label={link.label} />
          </div>
        </div>
        <div
          role="region"
          aria-label={region}
          className="-mx-5 mt-6 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pt-0.5 pb-3.5 sm:mx-0 sm:mt-0 sm:block sm:columns-2 sm:gap-x-7 sm:overflow-visible sm:px-0 sm:pb-0 lg:columns-3"
        >
          {quotes.map((item) => (
            <div
              key={item.name}
              className="flex w-peek shrink-0 snap-start flex-col *:flex-1 sm:mb-7 sm:w-auto sm:break-inside-avoid"
            >
              <Testimonial
                quote={item.quote}
                name={item.name}
                role={item.role}
                avatar={item.avatar}
              />
            </div>
          ))}
        </div>
        <div className="sm:hidden">
          <StoryLink href={link.href} label={link.label} />
        </div>
      </div>
    </Section>
  );
}
