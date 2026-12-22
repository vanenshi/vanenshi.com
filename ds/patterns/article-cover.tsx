import { Image } from '@/ds/primitives/image';

/**
 * The picture of a post, across the edge between the hero and the text. On a phone it runs
 * from edge to edge under the hero.
 */
export function ArticleCover({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative">
      <div
        data-tone="orange"
        className="absolute inset-x-0 top-0 hidden h-1/2 bg-surface sm:block"
      />
      <div className="relative mx-auto max-w-page sm:px-10 lg:px-16">
        <div className="overflow-hidden sm:rounded-2xl">
          <Image
            src={src}
            alt={alt}
            ratio="wide"
            /* The pictures are diagrams and terminals that start at the left. */
            position="left"
            priority
            sizes="(min-width: 1408px) 1280px, 100vw"
          />
        </div>
      </div>
    </div>
  );
}
