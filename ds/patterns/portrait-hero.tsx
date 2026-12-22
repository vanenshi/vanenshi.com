import NextImage from 'next/image';
import type { ReactNode } from 'react';
import { Heading } from '@/ds/primitives/heading';

type PortraitHeroProps = {
  title: string;
  intro: string;
  /** The first link is a `Button` with `block`, the second an `arrow` link. */
  actions: ReactNode;
  /** A square cut-out with a clear background, 1024px, under `public/`. */
  portrait: { src: string; alt: string; placeholder: `data:image/${string}` };
};

/**
 * A page opening with a person: the words beside a cut-out portrait that stands on the
 * bottom edge of the hero. Put it in a `PageHero` with `space="none"`.
 */
export function PortraitHero({ title, intro, actions, portrait }: PortraitHeroProps) {
  return (
    <div className="grid grid-cols-1 items-end gap-x-10 lg:grid-cols-split-7-5">
      {/* The pulls at the top turn the padding of `PageHero` into the one of this hero. */}
      <div className="-mt-1.5 min-w-0 pb-2 sm:mt-4 lg:-mt-2 lg:self-center lg:pb-21">
        <Heading level={1}>{title}</Heading>
        <div className="mt-3.5 sm:mt-7">
          <p className="max-w-measure text-lg sm:text-xl">{intro}</p>
        </div>
        <div className="mt-5 flex flex-col items-start gap-1.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7 sm:gap-y-3">
          {actions}
        </div>
      </div>
      {/* The picture is wider than its column: the shoulders run into the page padding. */}
      <div className="-mx-5 sm:mx-auto sm:w-full sm:max-w-140 lg:-mx-10 lg:-mt-12 lg:w-auto lg:max-w-none">
        <NextImage
          src={portrait.src}
          alt={portrait.alt}
          width={1024}
          height={1024}
          sizes="(min-width: 1001px) 580px, (min-width: 681px) 560px, 100vw"
          loading="eager"
          fetchPriority="high"
          placeholder={portrait.placeholder}
          className="block h-80 w-full bg-top! object-cover object-top sm:h-115 lg:h-140"
        />
      </div>
    </div>
  );
}
