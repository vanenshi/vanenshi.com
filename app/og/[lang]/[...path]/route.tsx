import { cacheLife } from 'next/cache';
import { getShareCard, getShareCardPaths } from '@/app/og/cards';
import { renderShareImage } from '@/ds/og/render';
import type { ShareCard } from '@/ds/og/types';

/** `/og/en/home.jpg`, `/og/en/blog/<slug>.jpg`, … */
export function generateStaticParams() {
  return getShareCardPaths().map(({ lang, path }) => ({ lang, path: `${path}.jpg`.split('/') }));
}

/** The card is the cache key, so a changed text renders a new image. */
async function renderCached(card: ShareCard) {
  'use cache';
  cacheLife('max');
  // A plain Uint8Array: the cache cannot store a Buffer.
  return new Uint8Array(await renderShareImage(card));
}

export async function GET(_request: Request, { params }: { params: Promise<{ lang: string; path: string[] }> }) {
  const { lang, path } = await params;
  const file = path.join('/');
  const card = file.endsWith('.jpg') ? getShareCard(lang, file.slice(0, -'.jpg'.length)) : undefined;
  if (!card) return new Response('Not found', { status: 404 });

  return new Response(await renderCached(card), { headers: { 'Content-Type': 'image/jpeg' } });
}
