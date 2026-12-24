import { TileRow } from '@/ds/patterns/tile-row';
import { AvatarStack, Avatar } from '@/ds/primitives/avatar';
import { Badge } from '@/ds/primitives/badge';
import { Button } from '@/ds/primitives/button';
import { Card } from '@/ds/primitives/card';
import { Container } from '@/ds/primitives/container';
import { Heading } from '@/ds/primitives/heading';
import { Icon } from '@/ds/primitives/icon';
import { Image } from '@/ds/primitives/image';
import { Link } from '@/ds/primitives/link';
import type { Href } from '@/lib/i18n';

type HomeHeroProps = {
  title: string;
  intro: string;
  /** The button. */
  work: { label: string; href: Href };
  /** The link beside it. A phone has the contact button of the site header instead. */
  contact: { label: string; href: Href };
  /** The faces under the buttons, and the way to what these people say. */
  proof: { label: string; href: Href; faces: string[] };
  portrait: { src: string; alt: string; placeholder: `data:image/${string}` };
  profile: { product: string; title: string; checks: string[] };
  approval: { product: string; status: string; title: string; text: string };
  quote: { text: string; name: string; role: string; avatar: string; href: Href };
};

/**
 * The opening of the home page: the words beside a portrait with three cards of the work
 * around it. Put it in a `PageHero` with `width="full"` and `space="none"`.
 */
export function HomeHero({
  title,
  intro,
  work,
  contact,
  proof,
  portrait,
  profile,
  approval,
  quote,
}: HomeHeroProps) {
  return (
    <div className="@container overflow-x-clip">
      <Container>
        {/* The pull at the top takes back the padding of `PageHero`. */}
        <div className="-mt-5 grid grid-cols-1 items-end pb-9 sm:pb-0 lg:-mt-11 lg:grid-cols-split-hero">
          <div className="relative z-4 min-w-0 pt-3.5 sm:pt-7 sm:pb-10 lg:self-center">
            <div className="mb-4.5 sm:mb-7">
              <TileRow />
            </div>
            <Heading level={1} size="hero">
              <span className="uppercase">{title}</span>
            </Heading>
            <p className="mt-3.5 max-w-measure text-base sm:mt-6 sm:text-lg">{intro}</p>
            <div className="mt-5 flex flex-col gap-x-6 gap-y-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
              <Button href={work.href} block>
                {work.label}
              </Button>
              <div className="hidden sm:block">
                <Link href={contact.href} variant="underline">
                  {contact.label}
                </Link>
              </div>
            </div>
            <div className="mt-11 hidden flex-wrap items-center gap-x-4 gap-y-3 sm:flex">
              <AvatarStack people={proof.faces.map((src) => ({ src, alt: '' }))} />
              <Link href={proof.href} variant="underline">
                {proof.label}
              </Link>
            </div>
          </div>

          <div className="@container relative -mx-5 min-w-0 sm:mx-0 sm:mt-2 lg:mt-0">
            <div className="relative h-115 @max-phone:h-96 sm:h-165 lg:h-165 lg:@2xl:h-190">
              {/* On a narrow phone it is placed from the end edge, so that it cannot leave the screen. */}
              <div className="absolute end-1 top-11 z-1 w-48 @max-phone:hidden max-sm:@lg:start-1/2 max-sm:@lg:end-auto sm:end-0 sm:top-5 sm:w-80 lg:top-11 lg:w-72 lg:@2xl:w-80">
                <Card tone="paper" padding="none" radius="lg" elevation="shadow">
                  <div className="bg-teal py-2 ps-14 pe-3 text-xs font-semibold text-white sm:px-4.5 sm:py-3">
                    <p>{profile.product}</p>
                  </div>
                  {/* The room at the left is where the portrait covers the card. */}
                  <div className="py-3 ps-14 pe-3 text-xs sm:pt-4.5 sm:pe-4.5 sm:pb-5 sm:ps-24">
                    <p className="hidden border-b border-line pb-3.5 text-base leading-snug font-bold sm:block">
                      {profile.title}
                    </p>
                    <ul className="flex flex-col gap-2 font-medium sm:pt-3.5">
                      {profile.checks.map((check) => (
                        <li
                          key={check}
                          className="flex items-center gap-1.5 whitespace-nowrap sm:gap-2"
                        >
                          <Icon name="check" size="sm" color="check" />
                          {check}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </div>

              {/* On a phone it is cut at the edges of the cards below: the elbow would end in mid-air
                  beside them. The insets are equal, so the middle stays the middle of the hero. */}
              <div className="pointer-events-none absolute start-5 end-5 top-0 bottom-0 z-2 overflow-hidden sm:start-0 sm:end-0 sm:overflow-visible">
                <div className="absolute start-1/2 top-0 w-105 -translate-x-face-narrow @max-phone:w-80 @max-phone:-translate-x-face sm:top-auto sm:bottom-0 sm:w-165 sm:-translate-x-1/2 lg:w-165 lg:-translate-x-face lg:@2xl:w-190">
                  <Image
                    src={portrait.src}
                    alt={portrait.alt}
                    width={1024}
                    height={1024}
                    priority
                    placeholder={portrait.placeholder}
                    sizes="(min-width: 1001px) 760px, (min-width: 681px) 660px, 410px"
                  />
                </div>
              </div>

              <div className="absolute start-5 end-5 bottom-0 z-3 sm:start-0 sm:end-auto sm:bottom-16 sm:w-80 lg:bottom-20 lg:w-72 lg:@2xl:bottom-26 lg:@2xl:w-96">
                <Card tone="paper" padding="sm" radius="lg" elevation="shadow">
                  <div className="mb-2 flex items-center justify-between gap-3 sm:mb-3">
                    <p className="text-xs font-bold text-violet-bright">{approval.product}</p>
                    <Badge variant="violet">{approval.status}</Badge>
                  </div>
                  <p className="text-sm leading-snug font-semibold sm:text-base">
                    {approval.title}
                  </p>
                  <p className="mt-1.5 text-xs text-muted sm:mt-2">{approval.text}</p>
                </Card>
              </div>
            </div>

            {/* In the flow under the picture on a phone, on its corner above that. */}
            <div className="relative z-3 mx-5 mt-3 sm:absolute sm:end-0 sm:bottom-6 sm:mx-0 sm:mt-0 sm:w-64 lg:@2xl:bottom-11 lg:@2xl:w-80">
              <Card tone="paper" padding="none" radius="lg" elevation="shadow">
                <Link href={quote.href} variant="block">
                  <figure className="flex items-start gap-3.5 p-4 sm:p-4.5">
                    <Avatar src={quote.avatar} alt="" />
                    <span className="flex min-w-0 flex-col text-xs">
                      <span className="text-sm sm:text-xs">{quote.text}</span>
                      <span className="mt-1.5 font-semibold sm:mt-2">{quote.name}</span>
                      <span className="text-muted">{quote.role}</span>
                    </span>
                  </figure>
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
