import type { ReactNode } from 'react';
import { fontVariables, preloadedFonts } from '@/ds/fonts';
import { dir, languages, type Lang } from '@/lib/i18n';

/** `<html>` and `<body>`. Only the root layout uses it. */
export function HtmlDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} dir={dir(lang)} className={fontVariables}>
      <body>
        {/* React moves these into <head>. */}
        {preloadedFonts[languages[lang].script].map((file) => (
          <link
            key={file}
            rel="preload"
            as="font"
            type="font/woff2"
            href={file}
            crossOrigin="anonymous"
          />
        ))}
        {children}
      </body>
    </html>
  );
}
