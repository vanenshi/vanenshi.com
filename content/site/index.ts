import type { Lang } from '@/lib/i18n';
import { getLang } from '@/lib/lang';
import { en } from './en';

export type { SiteContent } from './types';

const content = { en };

/** For route handlers, which cannot read the language from the URL segment. */
export function siteContent(lang: Lang) {
  return content[lang];
}

/** The shared strings in the language of the current page. */
export async function getSite() {
  return content[await getLang()];
}
