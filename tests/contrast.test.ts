import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { colors, focusRing, tones } from './tokens';

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

/** WCAG AA for text of any size. */
const AA = 4.5;

const pairs: [string, string][] = [
  ['fg', 'bg'],
  ['muted', 'bg'],
  ['accent', 'bg'],
  ['card-fg', 'card'],
  ['card-muted', 'card'],
  ['card-accent', 'card'],
  ['button-fg', 'button'],
  ['button-fg', 'button-hover'],
];

// Every tone that the design system names must be in the CSS, and the reverse.
const toneNames = [
  ...readFileSync(new URL('../ds/primitives/tone.ts', import.meta.url), 'utf8').matchAll(
    /\| '([a-z]+)'/g,
  ),
].map((match) => match[1]);

describe('tones', () => {
  it('has the same tones in tone.ts and tokens.css', () => {
    expect(Object.keys(tones).sort()).toEqual(toneNames.sort());
  });

  describe.each(Object.entries(tones))('%s', (_, tone) => {
    it.each(pairs)('%s on %s', (text, background) => {
      expect(contrast(tone[text], tone[background])).toBeGreaterThanOrEqual(AA);
    });
  });
});

/** WCAG 2.4.11 and 1.4.11: a focus ring against what it is drawn on. */
const ringContrast = 3;

describe('focus ring', () => {
  it('is drawn with a colour of the tone, not of the focused element', () => {
    expect(focusRing).toBe('fg');
  });

  // On the surface, and inside a box that draws the ring within its own card colours.
  it.each(Object.entries(tones))('shows on %s', (_, tone) => {
    expect(contrast(tone[focusRing!], tone.bg)).toBeGreaterThanOrEqual(ringContrast);
    expect(contrast(tone[`card-${focusRing}`], tone.card)).toBeGreaterThanOrEqual(ringContrast);
  });
});

/** Text and background colours that components pair by name (`text-ink` on `bg-stone`). */
function fixedPairs() {
  const found = new Set<string>();
  for (const folder of ['primitives', 'patterns', 'prose']) {
    let files: string[];
    try {
      files = readdirSync(new URL(`../ds/${folder}/`, import.meta.url));
    } catch {
      continue;
    }
    for (const file of files) {
      const source = readFileSync(new URL(`../ds/${folder}/${file}`, import.meta.url), 'utf8');
      for (const [literal] of source.matchAll(/'[^'\n]*'|"[^"\n]*"/g)) {
        const background = literal.match(/(?<![:\w-])bg-([a-z-]+)/)?.[1];
        const text = [...literal.matchAll(/(?<![:\w-])text-([a-z-]+)/g)].find((m) => colors[m[1]]);
        if (background && colors[background] && text) found.add(`${text[1]} ${background}`);
      }
    }
  }
  return [...found].map((pair) => pair.split(' ') as [string, string]);
}

// Code blocks: every syntax colour on the code background and its title bar.
const codePairs = Object.keys(colors)
  .filter((name) => name.startsWith('code-'))
  .flatMap((name) => [
    [name, 'ink'],
    [name, 'ink-raised'],
  ]) as [string, string][];

describe('fixed colour pairs', () => {
  it.each([...fixedPairs(), ...codePairs])('%s on %s', (text, background) => {
    expect(contrast(colors[text], colors[background])).toBeGreaterThanOrEqual(AA);
  });
});
