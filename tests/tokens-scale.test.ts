import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../ds/tokens.css', import.meta.url), 'utf8');
const [theme] = css.match(/@theme static \{[\s\S]*?\n\}/)!;
const rest = css.replace(/@theme[^{]*\{[\s\S]*?\n\}/g, '');

describe('the scales of ds/tokens.css', () => {
  // A new size only needs a new line, which makes the closed scale open. This counts them:
  // take a near step instead, or remove one, before raising the number.
  it('has no more spacing steps than today', () => {
    expect(theme.match(/--spacing-[\d\\.]+:/g)!.length).toBeLessThanOrEqual(45);
  });

  // The ban on arbitrary values does not stop at the stylesheet.
  it('takes margins, paddings and radii from the scales outside @theme', () => {
    const raw = rest
      .split('\n')
      .filter((line) => /^\s*(margin|padding|border-radius)[\w-]*:/.test(line))
      .filter((line) => /(?<![\w.\\-])-?(?!0(?:rem|px))[\d.]+(rem|px|em)\b/.test(line));
    expect(raw).toEqual([]);
  });
});
