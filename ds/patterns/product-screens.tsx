import { Image } from '@/ds/primitives/image';

type Screen = { src: string; alt: string };

/**
 * A product on a desktop with the same view on a phone over its corner. A phone shows the
 * small screen only. It stands on the bottom edge of its band.
 */
export function ProductScreens({ desktop, phone }: { desktop: Screen; phone: Screen }) {
  return (
    <div className="relative grid grid-cols-1 overflow-hidden pt-1.5 max-sm:px-7 sm:grid-cols-shot">
      <div className="min-w-0 max-sm:hidden">
        <Image
          src={desktop.src}
          alt={desktop.alt}
          ratio="screen"
          position="top"
          radius="top-xl"
          priority
          sizes="(min-width: 1281px) 1002px, (min-width: 681px) 80vw, 1px"
        />
      </div>
      <div className="min-w-0 sm:absolute sm:end-1.5 sm:bottom-0 sm:w-1/5 sm:rounded-t-2xl sm:ring-7 sm:ring-navy">
        <Image
          src={phone.src}
          alt={phone.alt}
          ratio="device"
          position="top"
          radius="top-2xl"
          priority
          sizes="(min-width: 1281px) 230px, (min-width: 681px) 18vw, 80vw"
        />
      </div>
    </div>
  );
}
