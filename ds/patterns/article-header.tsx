import { PageHero } from '@/ds/patterns/page-hero';
import type { NavSection } from '@/ds/patterns/site-header';
import { Avatar } from '@/ds/primitives/avatar';
import { Heading } from '@/ds/primitives/heading';
import { Icon } from '@/ds/primitives/icon';
import { Link } from '@/ds/primitives/link';
import { Text } from '@/ds/primitives/text';
import type { Href, Lang, PagePath } from '@/lib/i18n';

type ArticleHeaderProps = {
  path: PagePath;
  current?: NavSection;
  translations?: readonly Lang[];
  fallbackPath?: PagePath;
  /** The list this article belongs to. */
  back: { href: Href; label: string };
  title: string;
  intro?: string;
  /** Who wrote it and when. `details` is already in the page's language. */
  byline?: { image: string; name: string; details: string };
};

/** The opening of a post or a snippet. */
export function ArticleHeader({
  path,
  current,
  translations,
  fallbackPath,
  back,
  title,
  intro,
  byline,
}: ArticleHeaderProps) {
  return (
    <PageHero
      path={path}
      current={current}
      translations={translations}
      fallbackPath={fallbackPath}
    >
      <div className="flex flex-col items-start">
        <Link href={back.href} variant="block">
          <span className="mb-3.5 flex min-h-11 items-center gap-2.5 font-semibold">
            <Icon name="arrow-back" />
            {back.label}
          </span>
        </Link>
        <Heading level={1} size="post" measure>
          {title}
        </Heading>
        {intro && (
          <div className="mt-6">
            <Text size="lg" measure="wide">
              {intro}
            </Text>
          </div>
        )}
        {byline && (
          <div className="mt-6 flex items-center gap-4 text-sm font-medium sm:mt-8 sm:text-base">
            <Avatar src={byline.image} alt="" />
            <Text as="div" size="inherit">
              <span className="block">{byline.name}</span>
              <span className="block">{byline.details}</span>
            </Text>
          </div>
        )}
      </div>
    </PageHero>
  );
}
