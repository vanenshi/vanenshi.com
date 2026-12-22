import '@/ds/tokens.css';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata, Viewport } from 'next';
import { brandColors } from '@/ds/brand';
import { HtmlDocument } from '@/ds/primitives/document';
import { locales } from '@/lib/i18n';
import { getLang } from '@/lib/lang';
import { siteConfig } from '@/site.config';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: [
      { url: '/static/favicons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/static/favicons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/static/favicons/apple-touch-icon.png',
  },
};

export const viewport: Viewport = { themeColor: brandColors.orange };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({ children }: LayoutProps<'/[lang]'>) {
  return (
    <HtmlDocument lang={await getLang()}>
      {children}
      <Analytics />
      <SpeedInsights />
    </HtmlDocument>
  );
}
