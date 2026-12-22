import type { Lang } from '@/lib/i18n';
import { getLang } from '@/lib/lang';
import { en } from './en';

export type { HomeContent, PersonId } from './types';

const content = { en };

/** For route handlers, which cannot read the language from the URL segment. */
export function homeContent(lang: Lang) {
  return content[lang];
}

export async function getHome() {
  return content[await getLang()];
}
