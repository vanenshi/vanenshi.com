import { StoryLink } from '@/ds/patterns/story-link';
import { Heading } from '@/ds/primitives/heading';
import { Icon } from '@/ds/primitives/icon';
import { Image } from '@/ds/primitives/image';
import { Section } from '@/ds/primitives/section';
import type { Tone } from '@/ds/primitives/tone';
import type { Href } from '@/lib/i18n';

/** A product at work: what somebody asks, what it does, and the screen it answers with. */
type Run = {
  product: string;
  request: string;
  steps: { text: string; source: string }[];
  question: string;
  /** `wide` from the tablet up, `phone` a closer crop. Both are `/static/…` files. */
  screenshot: { alt: string; wide: string; phone: string };
};

type WindowStoryProps = {
  id: string;
  tone: Tone;
  title: string;
  intro: string;
  pillars: { title: string; text: string }[];
  link: { href: Href; label: string };
  run: Run;
};

function RunWindow({ product, request, steps, question, screenshot }: Run) {
  return (
    <div
      data-tone="paper"
      className="overflow-hidden rounded-xl bg-surface text-fg sm:rounded-b-none"
    >
      <p className="bg-teal px-4.5 py-3 font-semibold text-white sm:px-6 sm:py-3.5">{product}</p>
      <p className="mx-4.5 ms-10 mt-4.5 rounded-lg bg-mint px-4 py-3.5 sm:mx-6 sm:ms-20 sm:mt-6 sm:px-5 sm:py-4">
        {request}
      </p>
      <ul className="mx-4.5 mt-1.5 sm:mx-6 sm:mt-4.5">
        {steps.map((step) => (
          <li key={step.text} className="flex items-center gap-3 border-b border-line py-3.5">
            <Icon name="check" color="check" />
            <span className="min-w-0 flex-1">{step.text}</span>
            <span className="hidden text-xs font-semibold text-teal sm:block">{step.source}</span>
          </li>
        ))}
      </ul>
      <p className="mx-4.5 mt-4.5 text-lg leading-snug font-bold sm:mx-6 sm:mt-6">{question}</p>
      <div className="mx-4.5 mt-4.5 sm:hidden">
        <Image
          src={screenshot.phone}
          alt={screenshot.alt}
          width={592}
          height={670}
          radius="top"
          elevation="outline"
          sizes="(min-width: 681px) 1px, 90vw"
        />
      </div>
      <div className="mx-6 mt-6 hidden sm:block">
        <Image
          src={screenshot.wide}
          alt={screenshot.alt}
          width={1600}
          height={800}
          radius="top"
          elevation="outline"
          sizes="(min-width: 1001px) 700px, (min-width: 681px) 90vw, 1px"
        />
      </div>
    </div>
  );
}

/**
 * A story told beside the product itself: title and intro, then its parts next to a window
 * that stands on the bottom edge of the band. A phone shows the window first.
 */
export function WindowStory({ id, tone, title, intro, pillars, link, run }: WindowStoryProps) {
  const titleId = `${id}-title`;
  return (
    <Section id={id} tone={tone} spaceTop="fluid" spaceBottom="none" labelledBy={titleId}>
      <div className="mb-7 grid grid-cols-1 gap-y-4.5 sm:mb-9 sm:gap-y-6 lg:mb-16 lg:grid-cols-split-8-5 lg:items-end lg:gap-x-16">
        <Heading level={2} size="section" id={titleId}>
          {title}
        </Heading>
        <p className="text-lg text-muted">{intro}</p>
      </div>
      <div className="grid grid-cols-1 gap-y-3 sm:gap-y-9 lg:grid-cols-split-5-8 lg:items-start lg:gap-x-16">
        <div className="order-2 min-w-0 pb-11 sm:order-1 sm:pb-0">
          <ul>
            {pillars.map((pillar) => (
              <li
                key={pillar.title}
                className="border-b border-line py-5 last:border-0 sm:border-t sm:border-b-0 sm:pt-6 sm:pb-7 sm:last:border-t"
              >
                <Heading level={3} size="sm">
                  {pillar.title}
                </Heading>
                <p className="mt-1.5 text-muted sm:mt-2">{pillar.text}</p>
              </li>
            ))}
          </ul>
          <div className="sm:mt-5">
            <StoryLink href={link.href} label={link.label} />
          </div>
        </div>
        <div className="order-1 min-w-0 sm:order-2 sm:self-end">
          <RunWindow {...run} />
        </div>
      </div>
    </Section>
  );
}
