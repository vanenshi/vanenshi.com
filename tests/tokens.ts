/** Reads colours and tones from ds/tokens.css. */
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../ds/tokens.css', import.meta.url), 'utf8');

export const colors = Object.fromEntries(
  [...css.matchAll(/--color-([a-z-]+):\s*(#[0-9a-f]{6});/g)].map((match) => [match[1], match[2]]),
);

/** `var(--color-x)` to hex. Mixed (translucent) values stay as written. */
function resolve(value: string) {
  const name = value.match(/^var\(--color-([a-z-]+)\)$/)?.[1];
  if (!name) return value;
  if (!colors[name]) throw new Error(`Unknown colour in tokens.css: ${name}`);
  return colors[name];
}

export const tones: Record<string, Record<string, string>> = Object.fromEntries(
  [...css.matchAll(/\[data-tone='([a-z]+)'\] \{([^}]*)\}/g)].map(([, tone, body]) => [
    tone,
    Object.fromEntries(
      [...body.matchAll(/--([a-z-]+):\s*([^;]+);/g)].map(([, key, value]) => [key, resolve(value)]),
    ),
  ]),
);

/**
 * The variable the focus ring is drawn with. Undefined when the ring is not a tone colour,
 * for example `currentColor`, which is invisible around a button.
 */
export const focusRing = css.match(
  /:focus-visible \{\s*outline: 3px solid var\(--([a-z-]+)\);/,
)?.[1];
