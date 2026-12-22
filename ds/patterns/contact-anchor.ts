import type { PagePath } from '@/lib/i18n';

/**
 * The id of a page's contact band. It differs per page because React Activity keeps
 * earlier pages in the document, and two elements must not share an id.
 */
export function contactAnchor(path: PagePath) {
  return path === '/' ? 'contact' : `contact${path.replaceAll('/', '-')}`;
}
