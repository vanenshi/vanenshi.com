import type { Lang } from '@/lib/i18n';
import { getLang } from '@/lib/lang';
import { en } from './en';

export type { PeygirContent } from './types';

const content = { en };

/** For route handlers, which cannot read the language from the URL segment. */
export function peygirContent(lang: Lang) {
  return content[lang];
}

export async function getPeygir() {
  return content[await getLang()];
}
