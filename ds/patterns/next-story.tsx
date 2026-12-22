import { getSite } from '@/content/site';
import { Container } from '@/ds/primitives/container';
import { Heading } from '@/ds/primitives/heading';
import { Icon } from '@/ds/primitives/icon';
import { Link } from '@/ds/primitives/link';
import { Text } from '@/ds/primitives/text';
import type { Tone } from '@/ds/primitives/tone';
import type { PagePath } from '@/lib/i18n';

type NextStoryProps = {
  /** The tone of the story it leads to. */
  tone: Tone;
  href: PagePath;
  title: string;
};

/** The band at the end of a work story that leads to the next one. */
export async function NextStory({ tone, href, title }: NextStoryProps) {
  const site = await getSite();
  return (
    <nav data-tone={tone} aria-label={site.nextStory} className="bg-surface text-fg">
      <Link href={href} variant="block">
        <Container>
          <div className="flex items-center justify-between gap-6 py-8 lg:py-11">
            <div className="flex min-w-0 flex-col gap-2">
              <Text size="sm" color="muted">
                {site.nextStory}
              </Text>
              <Heading level={2} size="next">
                {title}
              </Heading>
            </div>
            <Icon name="arrow" size="xl" nudge />
          </div>
        </Container>
      </Link>
    </nav>
  );
}
