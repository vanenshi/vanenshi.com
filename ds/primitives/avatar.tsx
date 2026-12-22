import { cva } from 'class-variance-authority';
import NextImage from 'next/image';

const pixels = { sm: 44, md: 52, lg: 72, xl: 96, portrait: 72, quote: 56 };

const avatar = cva('shrink-0 rounded-full bg-backdrop object-cover', {
  variants: {
    size: {
      sm: 'size-11',
      md: 'size-13',
      lg: 'size-18',
      xl: 'size-24',
      /** Under a large quote. */
      quote: 'size-14',
      /** On a card with a quote: smaller on a phone. */
      portrait: 'size-15 sm:size-18',
    },
    ringed: { true: 'ring-3 ring-surface', false: '' },
  },
});

export type AvatarSize = keyof typeof pixels;

type AvatarProps = {
  src: string;
  /** Empty when the name stands next to the picture. */
  alt: string;
  size?: AvatarSize;
};

export function Avatar({ src, alt, size = 'md' }: AvatarProps) {
  return (
    <NextImage
      src={src}
      alt={alt}
      width={pixels[size]}
      height={pixels[size]}
      className={avatar({ size, ringed: false })}
    />
  );
}

/** Overlapping faces. */
export function AvatarStack({ people }: { people: { src: string; alt: string }[] }) {
  return (
    <span className="flex ps-2.5">
      {people.map((person) => (
        <span key={person.src} className="-ms-2.5 flex">
          <NextImage
            src={person.src}
            alt={person.alt}
            width={pixels.sm}
            height={pixels.sm}
            className={avatar({ size: 'sm', ringed: true })}
          />
        </span>
      ))}
    </span>
  );
}
