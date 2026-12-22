import { notFound } from 'next/navigation';
import { lang } from 'next/root-params';
import { isLang, type Lang } from './i18n';

/** The language of the current page. Server components only. */
export async function getLang(): Promise<Lang> {
  const value = await lang();
  if (!isLang(value)) notFound();
  return value;
}
