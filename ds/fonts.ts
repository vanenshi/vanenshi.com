import { JetBrains_Mono } from 'next/font/google';
import type { Script } from '@/lib/i18n';

/*
 * The text fonts are declared in ds/tokens.css. next/font cannot preload them: every
 * language shares the `[lang]` segment, and it preloads per segment, so one script's files
 * would be preloaded on the pages of another.
 */
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--nf-mono', preload: false });

export const fontVariables = mono.variable;

/** The files the first screen of each script needs: its headings and its text. */
export const preloadedFonts: Record<Script, string[]> = {
  latin: [
    '/static/fonts/bricolage-grotesque-latin-opsz-normal.woff2',
    '/static/fonts/instrument-sans-latin-wght-normal.woff2',
  ],
};
