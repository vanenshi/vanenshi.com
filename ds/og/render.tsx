import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { measure, render, type FontLoader } from 'takumi-js';
import { defaultLocale, type Lang } from '@/lib/i18n';
import { loadFonts } from './fonts';
import { Headline, safeWidth, ShareImage, size } from './templates';
import type { ShareCard } from './types';

/** Social networks skip or downgrade images above this. */
const maxBytes = 300_000;

/** The size to try for each kind of card, largest first. */
const headlineSizes = {
  home: [64, 60, 56],
  career: [62, 56, 50],
  page: [72, 64, 56, 50],
  story: [64, 60, 56, 50],
  post: [62, 56, 50],
} as const;
const smallSizes = [46, 42];

/** A title without its subtitle: "(…)", ": …" or " - …". */
function shorten(title: string) {
  const short = title.replace(/\s*\([^)]*\)\s*$/, '').split(/\s*:\s|\s+[-–—|]\s+/)[0];
  return short.length >= 12 ? short : title;
}

/** How many lines the headline takes, and its height. Infinity lines when a word overflows. */
async function measureHeadline(card: ShareCard, text: string, fontSize: number, fonts: FontLoader[]) {
  const tree = await measure(
    <div style={{ display: 'flex', flexDirection: 'column', width: safeWidth }}>
      {/* No maxLines, so that a fourth line is counted. */}
      <Headline lang={card.lang} text={text} fontSize={fontSize} />
    </div>,
    { width: safeWidth, fonts },
  );
  const runs = tree.children.flatMap((child) => child.runs);
  const overflows = runs.some((run) => run.width > safeWidth + 1);
  return {
    lines: overflows ? Infinity : new Set(runs.map((run) => Math.round(run.y))).size,
    height: tree.height,
  };
}

/**
 * The largest headline that fits in three lines. A long title loses its subtitle
 * before its type gets small: the full title is still in `og:title` beside the image.
 */
async function fitHeadline(card: ShareCard, fonts: FontLoader[]) {
  const sizes = headlineSizes[card.kind];
  const titles = [...new Set([card.title, shorten(card.title)])];
  for (const group of [sizes, smallSizes]) {
    for (const title of titles) {
      for (const fontSize of group) {
        const { lines, height } = await measureHeadline(card, title, fontSize, fonts);
        if (lines <= 3) return { title, fontSize, height };
      }
    }
  }
  // Longer than any real title: the line clamp cuts it with an ellipsis.
  const title = titles[titles.length - 1];
  const fontSize = smallSizes[smallSizes.length - 1];
  const { height } = await measureHeadline(card, title, fontSize, fonts);
  return { title, fontSize, height };
}

const asset = (file: string) => readFile(join(process.cwd(), 'ds/og/assets', file));

async function loadImages(card: ShareCard) {
  switch (card.kind) {
    case 'story': {
      // The Peygir shot has no words to translate. The other two have one per language, and
      // a language without its own uses that of the default language.
      const picture = (lang: Lang) =>
        asset(card.product === 'peygir' ? 'peygir.jpg' : `${card.product}-${lang}.jpg`);
      const data = await picture(card.lang).catch(() => picture(defaultLocale));
      return [{ src: 'picture', data }];
    }
    case 'post':
      return [{ src: 'picture', data: await readFile(join(process.cwd(), 'public', card.image)) }];
    default:
      return [{ src: 'portrait', data: await asset('portrait.webp') }];
  }
}

/** A 1200x630 JPEG below 300 KB. */
export async function renderShareImage(card: ShareCard) {
  const [fonts, images] = await Promise.all([loadFonts(card.lang), loadImages(card)]);
  const { title, fontSize, height } = await fitHeadline(card, fonts);
  const element = <ShareImage card={{ ...card, title }} fontSize={fontSize} headlineHeight={height} />;

  let jpeg = await render(element, { ...size, format: 'jpeg', quality: 90, fonts, images });
  for (const quality of [82, 72, 60]) {
    if (jpeg.byteLength < maxBytes) break;
    jpeg = await render(element, { ...size, format: 'jpeg', quality, fonts, images });
  }
  return jpeg;
}
