import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { CSSProperties } from 'react';
import type { FontLoader } from 'takumi-js';
import { languages, type Lang, type Script } from '@/lib/i18n';

/** The `unicode-range` of each @fontsource subset. Takumi picks the file by codepoint. */
const ranges = {
  latin: [
    [0x0000, 0x00ff], [0x0131, 0x0131], [0x0152, 0x0153], [0x02bb, 0x02bc], [0x02c6, 0x02c6],
    [0x02da, 0x02da], [0x02dc, 0x02dc], [0x0304, 0x0304], [0x0308, 0x0308], [0x0329, 0x0329],
    [0x2000, 0x206f], [0x20ac, 0x20ac], [0x2122, 0x2122], [0x2191, 0x2191], [0x2193, 0x2193],
    [0x2212, 0x2212], [0x2215, 0x2215], [0xfeff, 0xfeff], [0xfffd, 0xfffd],
  ],
  latinExt: [
    [0x0100, 0x02ba], [0x02bd, 0x02c5], [0x02c7, 0x02cc], [0x02ce, 0x02d7], [0x02dd, 0x02ff],
    [0x1d00, 0x1dbf], [0x1e00, 0x1e9f], [0x1ef2, 0x1eff], [0x2020, 0x2020], [0x20a0, 0x20c0],
    [0x2113, 0x2113], [0x2c60, 0x2c7f], [0xa720, 0xa7ff],
  ],
} satisfies Record<string, [number, number][]>;

type Face = {
  heading: string;
  body: string;
  /** How a headline of this size sets in the heading face. */
  headline: (fontSize: number) => CSSProperties;
  subsets: [family: string, file: string, unicodeRange: [number, number][]][];
};

/** The faces of each script. */
const faces: Record<Script, Face> = {
  latin: {
    heading: 'Bricolage Grotesque',
    body: 'Instrument Sans',
    headline: (fontSize) => ({
      fontWeight: 700,
      lineHeight: 1.06,
      letterSpacing: -0.022 * fontSize,
      fontVariationSettings: `"opsz" ${Math.min(fontSize, 96)}`,
    }),
    subsets: [
      ['Bricolage Grotesque', 'bricolage-grotesque-latin-opsz-normal', ranges.latin],
      ['Bricolage Grotesque', 'bricolage-grotesque-latin-ext-opsz-normal', ranges.latinExt],
      ['Instrument Sans', 'instrument-sans-latin-wght-normal', ranges.latin],
      ['Instrument Sans', 'instrument-sans-latin-ext-wght-normal', ranges.latinExt],
    ],
  },
};

export function faceOf(lang: Lang) {
  return faces[languages[lang].script];
}

export function loadFonts(lang: Lang): Promise<FontLoader[]> {
  return Promise.all(
    faceOf(lang).subsets.map(async ([name, file, unicodeRange]) => ({
      name,
      unicodeRange,
      data: await readFile(join(process.cwd(), 'public/static/fonts', `${file}.woff2`)),
    })),
  );
}
