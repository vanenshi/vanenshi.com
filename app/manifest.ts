import type { MetadataRoute } from 'next';
import { siteContent } from '@/content/site';
import { brandColors } from '@/ds/brand';
import { defaultLocale } from '@/lib/i18n';
import { siteConfig } from '@/site.config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.nickname,
    description: siteContent(defaultLocale).role,
    start_url: '/',
    display: 'browser',
    background_color: brandColors.cream,
    theme_color: brandColors.orange,
    icons: [192, 512].map((size) => ({
      src: `/static/favicons/android-chrome-${size}x${size}.png`,
      sizes: `${size}x${size}`,
      type: 'image/png',
    })),
  };
}
