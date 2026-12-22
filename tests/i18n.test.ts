import { describe, expect, it } from 'vitest';
import { formatDate, formatPostMeta } from '../lib/format';
import {
  defaultLocale,
  dir,
  href,
  isLang,
  languages,
  locales,
  ogImagePath,
  type Lang,
} from '../lib/i18n';

/** A language the site does not have: it shows the prefix rule while there is one language. */
const other = 'xx' as Lang;

describe('href', () => {
  it.each([
    ['/', '/xx'],
    ['/career', '/xx/career'],
    ['/blog/post', '/xx/blog/post'],
    ['/feed.xml', '/xx/feed.xml'],
    ['/#work', '/xx#work'],
  ])('localizes %s', (path, prefixed) => {
    expect(href(defaultLocale, path)).toBe(path);
    expect(href(other, path)).toBe(prefixed);
  });

  it.each([
    '#contact',
    '/static/docs/amir_shekari_resume.pdf',
    'https://github.com/vanenshi',
    'mailto:someone@example.com',
    '//example.com',
  ])('leaves %s alone', (path) => {
    expect(href(other, path)).toBe(path);
  });
});

describe('languages', () => {
  it.each(locales)('%s has a tag that Intl knows, and a direction', (lang) => {
    expect(Intl.DateTimeFormat.supportedLocalesOf(languages[lang].tag)).toHaveLength(1);
    expect(['ltr', 'rtl']).toContain(dir(lang));
  });

  it('knows its own codes only', () => {
    expect([isLang(defaultLocale), isLang(other), isLang(undefined)]).toEqual([true, false, false]);
  });

  it('names the share image after the canonical path', () => {
    expect(ogImagePath('en', '/')).toBe('/og/en/home.jpg');
    expect(ogImagePath('en', '/work/peygir')).toBe('/og/en/work/peygir.jpg');
  });
});

describe('formatting', () => {
  const post = { publishedAt: '2026-05-11', readingTime: { minutes: 3.2 } };

  it('writes English dates', () => {
    expect(formatDate('en', '2026-05-11')).toBe('May 11, 2026');
    expect(formatDate('en', '2026-05-11', 'year')).toBe('2026');
    expect(formatPostMeta('en', post, 'min')).toBe('May 2026, 4 min');
  });
});
