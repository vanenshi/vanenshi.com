import { StoryLink } from '@/ds/patterns/story-link';
import { Heading } from '@/ds/primitives/heading';
import { Image } from '@/ds/primitives/image';
import { Strong } from '@/ds/primitives/strong';
import type { Tone } from '@/ds/primitives/tone';
import type { Href } from '@/lib/i18n';

type Shot = { src: string; alt: string; width: number; height: number };

type BleedStoryProps = {
  id: string;
  tone: Tone;
  title: string;
  intro: string;
  points: { title: string; text: string }[];
  link: { href: Href; label: string };
  /** From the tablet up: it runs out of the page at the start side. */
  screenshot: Shot;
  /** A phone shows the phone screen, under the words. */
  phone: Shot;
};

/** A story beside a large screenshot of its product. */
export function BleedStory({
  id,
  tone,
  title,
  intro,
  points,
  link,
  screenshot,
  phone,
}: BleedStoryProps) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} data-tone={tone} className="overflow-hidden bg-surface text-fg">
      <div className="grid grid-cols-1 gap-y-6 pt-13 sm:gap-y-10 sm:py-14 lg:grid-cols-split-bleed lg:items-center lg:gap-x-18 lg:py-24 lg:pe-bleed">
        <div className="me-10 hidden min-w-0 overflow-hidden rounded-e-xl shadow-float ring-1 ring-line sm:block lg:me-0">
          <Image
            src={screenshot.src}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.height}
            sizes="(min-width: 1001px) 55vw, (min-width: 681px) 95vw, 1px"
          />
        </div>
        <div className="min-w-0 px-5 sm:px-10 lg:px-0">
          <Heading level={2} size="feature" id={titleId}>
            {title}
          </Heading>
          <p className="mt-4.5 text-lg text-muted sm:mt-6">{intro}</p>
          <ol className="mt-6 sm:mt-7">
            {points.map((point) => (
              <li key={point.title} className="border-t border-line py-4 text-muted">
                <Strong>{point.title}</Strong> {point.text}
              </li>
            ))}
          </ol>
          <div className="sm:mt-6">
            <StoryLink href={link.href} label={link.label} />
          </div>
        </div>
        <div className="mx-5 rounded-t-3xl bg-night-blue px-2 pt-2 ring-1 ring-line sm:hidden">
          <div className="overflow-hidden rounded-t-2xl">
            <Image
              src={phone.src}
              alt={phone.alt}
              width={phone.width}
              height={phone.height}
              sizes="(min-width: 681px) 1px, 90vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
