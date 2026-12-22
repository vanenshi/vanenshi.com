export type SnippetsContent = {
  /** Title tag and meta description (140 to 160 characters). */
  meta: { title: string; description: string };
  /** The h1 of the page. */
  title: string;
  intro: string;
  /** The link back to the list, on a snippet's page. */
  all: string;
};
