/*
 * The headings of a post, read from the tree that becomes the page, after `rehype-slug`:
 * the table of contents and the `#` links use the page's own ids and words.
 */

/** The part of a hast node that is read here. */
type Node = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
};

export type Heading = { id: string; text: string; depth: number };

/** The words of a heading as it reads: without footnote numbers. */
export function headingText(node: Node): string {
  if (node.type === 'text') return node.value ?? '';
  if (node.properties && 'dataFootnoteRef' in node.properties) return '';
  return (node.children ?? []).map(headingText).join('');
}

/** A rehype plugin that adds every `##` and `###` heading to `headings`. */
export function rehypeCollectHeadings(headings: Heading[]) {
  function visit(node: Node) {
    const depth = node.tagName === 'h2' ? 2 : node.tagName === 'h3' ? 3 : 0;
    const id = node.properties?.id;
    // `footnote-label` is the hidden heading that GitHub Markdown adds over the footnotes.
    if (depth && typeof id === 'string' && id !== 'footnote-label') {
      headings.push({ id, text: headingText(node).trim(), depth });
    }
    node.children?.forEach(visit);
  }
  return () => (tree: Node) => visit(tree);
}
