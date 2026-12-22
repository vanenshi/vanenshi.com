import { languages, type Lang } from './i18n';

export type DateStyle = 'long' | 'monthYear' | 'month' | 'year';

const dateStyles: Record<DateStyle, Intl.DateTimeFormatOptions> = {
  long: { year: 'numeric', month: 'long', day: 'numeric' },
  monthYear: { year: 'numeric', month: 'long' },
  month: { month: 'long' },
  year: { year: 'numeric' },
};

/** UTC, so that `2024-12-19` never shows as the 18th. */
export function formatDate(lang: Lang, iso: string, style: DateStyle = 'long'): string {
  const format = new Intl.DateTimeFormat(languages[lang].tag, {
    ...dateStyles[style],
    timeZone: 'UTC',
  });
  return format.format(new Date(iso));
}

export function formatNumber(lang: Lang, value: number, options?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat(languages[lang].tag, options).format(value);
}

/** "May 2026, 4 min". `unit` comes from content/site. */
export function formatPostMeta(
  lang: Lang,
  post: { publishedAt: string; readingTime: { minutes: number } },
  unit: string,
  style: DateStyle = 'monthYear',
) {
  const minutes = formatNumber(lang, Math.max(1, Math.ceil(post.readingTime.minutes)));
  return `${formatDate(lang, post.publishedAt, style)}, ${minutes} ${unit}`;
}
