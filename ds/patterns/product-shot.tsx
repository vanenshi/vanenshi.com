import { getImageProps } from 'next/image';

type Source = { src: string; width: number; height: number };

type ProductShotProps = {
  /** From the tablet up. */
  wide: Source;
  /** A closer crop of the product for a phone. */
  phone: Source;
  /** One text for both crops: only one of them is shown. */
  alt: string;
};

/**
 * The product on screen under the opening of a story. The browser downloads only the crop
 * it shows, and loads it first.
 */
export function ProductShot({ wide, phone, alt }: ProductShotProps) {
  const shared = { alt, loading: 'eager', fetchPriority: 'high' } as const;
  const sizes = '(min-width: 88rem) 1280px, 100vw';
  const { props: large } = getImageProps({ ...shared, ...wide, sizes });
  const { props: small } = getImageProps({ ...shared, ...phone, sizes });
  return (
    <picture>
      <source
        media="(min-width: 681px)"
        srcSet={large.srcSet}
        sizes={sizes}
        width={wide.width}
        height={wide.height}
      />
      <img {...small} alt={alt} className="block h-auto w-full rounded-t-xl sm:shadow-outline" />
    </picture>
  );
}
