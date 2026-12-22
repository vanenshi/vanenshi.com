import { cva } from 'class-variance-authority';
import NextImage from 'next/image';

const frame = cva('overflow-hidden', {
  variants: {
    ratio: {
      auto: '',
      square: 'relative aspect-square',
      '4/3': 'relative aspect-4/3',
      '3/2': 'relative aspect-3/2',
      video: 'relative aspect-video',
      '2/1': 'relative aspect-2/1',
      wide: 'relative aspect-video lg:aspect-banner',
      thumb: 'relative aspect-square sm:aspect-4/3',
      /** A product screen on a desktop. */
      screen: 'relative aspect-screen',
      /** A product screen on a phone: a short crop on a phone, the whole device beside `screen`. */
      device: 'relative aspect-crop sm:aspect-device',
    },
    radius: {
      none: '',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      '2xl': 'rounded-2xl',
      top: 'rounded-t-lg',
      'top-xl': 'rounded-t-xl',
      'top-2xl': 'rounded-t-2xl',
    },
    elevation: { flat: '', outline: 'shadow-outline', float: 'shadow-float' },
  },
});

const picture = cva('', {
  variants: {
    fill: { true: '', false: 'block h-auto w-full' },
    fit: { cover: 'object-cover', contain: 'object-contain' },
    position: { center: 'object-center', top: 'object-top', left: 'object-left' },
  },
});

export type ImageRatio =
  'square' | '4/3' | '3/2' | 'video' | '2/1' | 'wide' | 'thumb' | 'screen' | 'device';

type ImageProps = {
  /** A file under `public/`, as `/static/…`. */
  src: string;
  alt: string;
  fit?: 'cover' | 'contain';
  position?: 'center' | 'top' | 'left';
  radius?: 'none' | 'md' | 'lg' | 'xl' | '2xl' | 'top' | 'top-xl' | 'top-2xl';
  elevation?: 'flat' | 'outline' | 'float';
  /** The image above the fold: load it first. */
  priority?: boolean;
  /** A tiny copy of the picture that shows while the real one loads. */
  placeholder?: `data:image/${string}`;
  /** `sizes` for the responsive source set, for example `(min-width: 1001px) 50vw, 100vw`. */
  sizes?: string;
} & (
  | { ratio: ImageRatio; width?: never; height?: never }
  | { ratio?: never; width: number; height: number }
);

/** Either give a `ratio` (the image fills the width) or the file's `width` and `height`. */
export function Image({
  src,
  alt,
  ratio,
  width,
  height,
  fit = 'cover',
  position = 'center',
  radius = 'none',
  elevation = 'flat',
  priority = false,
  placeholder,
  sizes = '100vw',
}: ImageProps) {
  const fill = Boolean(ratio);
  return (
    <div className={frame({ ratio: ratio ?? 'auto', radius, elevation })}>
      <NextImage
        src={src}
        alt={alt}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        placeholder={placeholder}
        {...(fill ? { fill: true } : { width, height })}
        className={picture({ fill, fit, position })}
      />
    </div>
  );
}
