import type { Lang } from '@/lib/i18n';
import { getLang } from '@/lib/lang';
import { en } from './en';

export type { SnippetsContent } from './types';

const content = { en };

/** For route handlers, which cannot read the language from the URL segment. */
export function snippetsContent(lang: Lang) {
  return content[lang];
}

export async function getSnippets() {
  return content[await getLang()];
}
