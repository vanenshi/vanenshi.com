/**
 * Share images cannot read CSS variables, so the tones are repeated here.
 * Keys match the variables a `data-tone` sets in ds/tokens.css (--bg, --fg, --muted, --accent).
 */
export const palette = {
  orange: { bg: '#ff8a4c', fg: '#1c120d' },
  ink: { bg: '#1c120d', fg: '#ffe4d3', muted: '#e9c3ad', accent: '#ff8a4c' },
  green: { bg: '#0f3d34', fg: '#eafaf4', muted: '#c6e4da' },
  indigo: { bg: '#312e81', fg: '#eef0ff', muted: '#d3d5fb' },
  navy: { bg: '#0b2a63', fg: '#e6eef6', accent: '#ffc62b' },
  paper: { bg: '#ffffff', fg: '#1b1f23', accent: '#b8410b' },
} as const;

export type Tone = keyof typeof palette;

/** Colours of the small pieces of product UI that the mockups float around the portrait. */
export const productColors = {
  fractionalFirst: '#43998a',
  fractionalFirstCheck: '#0c8a78',
  peygir: '#4338ca',
  peygirBadge: '#e8e7fd',
  peygirBadgeText: '#3730a3',
} as const;

export const shadow = {
  card: '0 18px 40px -12px rgba(92, 38, 10, 0.38)',
  picture: '0 24px 60px -16px rgba(8, 6, 40, 0.55)',
} as const;
