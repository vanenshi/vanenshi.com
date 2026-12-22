import { ContinueReading } from '@/ds/patterns/continue-reading';
import { Heading } from '@/ds/primitives/heading';
import { Image } from '@/ds/primitives/image';
import { Link } from '@/ds/primitives/link';
import { Text } from '@/ds/primitives/text';
import type { PostSummary } from '@/lib/posts';

type PostCardProps = {
  post: PostSummary;
  /**
   * feature: the dark card at the top of the blog. lead: the large post of the home page.
   * stacked: picture above text. side: the smaller posts beside the lead on the home page.
   * row: title and date, a line of the archive. related: small picture, title and date
   * under an article.
   */
  layout: 'feature' | 'lead' | 'stacked' | 'side' | 'row' | 'related';
  headingLevel?: 2 | 3 | 4;
  /** The first picture of the page: load it first. */
  priority?: boolean;
  /** side: keep the start of the picture when it is cropped, not its middle. */
  cropStart?: boolean;
};

export function PostCard({
  post,
  layout,
  headingLevel = 3,
  priority = false,
  cropStart = false,
}: PostCardProps) {
  const image = { src: post.image, priority };
  const alt = post.imageAlt;

  if (layout === 'feature') {
    return (
      <article data-tone="night" className="overflow-hidden rounded-2xl bg-surface text-fg">
        <Link href={post.href} variant="block">
          <span className="grid grid-cols-1 lg:grid-cols-split-7-5">
            <span className="relative block aspect-video lg:aspect-auto lg:min-h-105">
              <span className="absolute inset-0 *:size-full">
                <Image
                  {...image}
                  alt={alt}
                  ratio="video"
                  /* The pictures are diagrams and terminals that start at the left. */
                  position="left"
                  sizes="(min-width: 1001px) 58vw, 100vw"
                />
              </span>
            </span>
            <span className="flex flex-col justify-center gap-4 px-5 py-6 lg:p-11">
              <Heading level={headingLevel} size="lg">
                {post.title}
              </Heading>
              <Text as="span" color="muted">
                {post.excerpt}
              </Text>
              <ContinueReading meta={post.meta} />
            </span>
          </span>
        </Link>
      </article>
    );
  }

  if (layout === 'lead' || layout === 'stacked') {
    const lead = layout === 'lead';
    return (
      <article>
        <Link href={post.href} variant="block">
          <span className="flex flex-col gap-4">
            <Image
              {...image}
              alt={alt}
              ratio={lead ? 'video' : '2/1'}
              position="left"
              radius="xl"
              sizes="(min-width: 1001px) 50vw, 100vw"
            />
            <span className="mt-2 block">
              <Heading level={headingLevel} size="md">
                {post.title}
              </Heading>
            </span>
            <Text as="span" color="muted" size={lead ? 'lg' : 'base'}>
              {post.excerpt}
            </Text>
            <ContinueReading meta={post.meta} />
          </span>
        </Link>
      </article>
    );
  }

  if (layout === 'side') {
    return (
      <article className="border-t border-line pt-5.5 pb-3.5 sm:border-0 sm:p-0">
        <Link href={post.href} variant="block">
          <span className="grid grid-cols-thumb-phone items-start gap-4.5 sm:grid-cols-thumb sm:gap-6">
            <span className="order-last block sm:order-first">
              <Image
                {...image}
                alt={alt}
                ratio="thumb"
                position={cropStart ? 'left' : 'center'}
                radius="lg"
                /* Wider than the box: a wide picture is cropped to fill it. */
                sizes="(min-width: 681px) 340px, 180px"
              />
            </span>
            <span className="flex flex-col gap-2.5">
              <Heading level={headingLevel} size="2xs">
                {post.title}
              </Heading>
              <span className="hidden sm:block">
                <Text as="span" color="muted">
                  {post.excerpt}
                </Text>
              </span>
              <ContinueReading meta={post.meta} />
            </span>
          </span>
        </Link>
      </article>
    );
  }

  if (layout === 'related') {
    return (
      <article>
        <Link href={post.href} variant="block">
          <span className="grid grid-cols-related items-start gap-4 sm:grid-cols-related-wide sm:gap-6">
            <Image {...image} alt={alt} ratio="4/3" radius="lg" sizes="200px" />
            <span className="flex flex-col gap-3">
              <Heading level={headingLevel} size="sm">
                {post.title}
              </Heading>
              <ContinueReading meta={post.meta} />
            </span>
          </span>
        </Link>
      </article>
    );
  }

  return (
    <article>
      <Link href={post.href} variant="block">
        <span className="grid grid-cols-1 items-center gap-x-8 gap-y-3 py-5 sm:grid-cols-split-end">
          <Heading level={headingLevel} size="sm">
            {post.title}
          </Heading>
          <ContinueReading meta={post.meta} />
        </span>
      </Link>
    </article>
  );
}
