import { describe, expect, it } from 'vitest';
import { brandColors } from '../ds/brand';
import { palette, productColors } from '../ds/og/palette';
import { colors, tones } from './tokens';

// Share images cannot read CSS variables, so ds/og repeats the colours. They must not drift.
describe('ds/og/palette.ts', () => {
  describe.each(Object.entries(palette))('tone %s', (name, tone) => {
    it.each(Object.entries(tone))('%s matches tokens.css', (key, value) => {
      expect(value).toBe(tones[name]?.[key]);
    });
  });

  it.each(Object.entries(productColors))('product colour %s is a token', (_, value) => {
    expect(Object.values(colors)).toContain(value);
  });
});

// The same for the colours of the browser bar and the manifest.
describe('ds/brand.ts', () => {
  it.each(Object.entries(brandColors))('%s is the token of that name', (name, value) => {
    expect(value).toBe(colors[name]);
  });
});
