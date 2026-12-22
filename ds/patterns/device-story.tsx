import { StoryLink } from '@/ds/patterns/story-link';
import { Heading } from '@/ds/primitives/heading';
import { Image } from '@/ds/primitives/image';
import { Section } from '@/ds/primitives/section';
import type { Tone } from '@/ds/primitives/tone';
import type { Href } from '@/lib/i18n';

type Screen = { src: string; alt: string; width: number; height: number };

type DeviceStoryProps = {
  id: string;
  tone: Tone;
  title: string;
  text: string;
  link: { href: Href; label: string };
  desktop: Screen;
  /** Over the corner of the desktop screen, from the tablet up. */
  phone: Screen;
  /** The top of the phone screen, which is all that a phone shows. */
  phoneTop: Screen;
};

/** A story with its product on a desktop and on a phone. */
export function DeviceStory({
  id,
  tone,
  title,
  text,
  link,
  desktop,
  phone,
  phoneTop,
}: DeviceStoryProps) {
  const titleId = `${id}-title`;
  return (
    <Section id={id} tone={tone} spaceTop="fluid" spaceBottom="none" labelledBy={titleId}>
      <div className="sm:pb-22 lg:pb-30">
        <div className="grid grid-cols-1 gap-y-4.5 sm:gap-y-5 lg:grid-cols-2 lg:items-end lg:gap-x-16">
          <div className="max-w-lg lg:max-w-none">
            <Heading level={2} size="feature" id={titleId}>
              {title}
            </Heading>
          </div>
          <div className="min-w-0">
            <p className="max-w-measure-wide text-lg sm:text-base">{text}</p>
            <div className="mt-2 sm:mt-3">
              <StoryLink href={link.href} label={link.label} />
            </div>
          </div>
        </div>
        <div className="relative mt-5 hidden sm:mt-9 sm:block lg:mt-13">
          <div className="w-device overflow-hidden rounded-lg ring-1 ring-line">
            <Image
              src={desktop.src}
              alt={desktop.alt}
              width={desktop.width}
              height={desktop.height}
              sizes="(min-width: 1001px) 1090px, (min-width: 681px) 80vw, 1px"
            />
          </div>
          <div className="absolute end-2 -bottom-11 w-handset overflow-hidden rounded-2xl shadow-paper ring-7 ring-navy">
            <Image
              src={phone.src}
              alt={phone.alt}
              width={phone.width}
              height={phone.height}
              sizes="(min-width: 1001px) 300px, (min-width: 681px) 180px, 1px"
            />
          </div>
        </div>
        <div className="mt-5 rounded-t-3xl bg-navy px-2 pt-2 sm:hidden">
          <div className="overflow-hidden rounded-t-2xl">
            <Image
              src={phoneTop.src}
              alt={phoneTop.alt}
              width={phoneTop.width}
              height={phoneTop.height}
              sizes="(min-width: 681px) 1px, 90vw"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
