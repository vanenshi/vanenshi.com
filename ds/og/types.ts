import type { Lang } from '@/lib/i18n';

/** A small piece of product UI beside the portrait. */
export type Note = {
  label: string;
  text: string;
  style: 'fractional-first' | 'peygir' | 'year';
};

/** Everything a share image shows. All strings arrive already localized and formatted. */
export type ShareCard = { lang: Lang; name: string; title: string } & (
  | { kind: 'home' | 'career'; notes: [Note, Note] }
  | {
      kind: 'story';
      product: 'fractional-first' | 'peygir' | 'mozayedegar';
      productName: string;
    }
  | {
      kind: 'post';
      /** Date, then reading time. */
      details: [string, string];
      /** The post's hero image, as its path under public/. */
      image: string;
    }
  | { kind: 'page' }
);
