export type BlogContent = {
  /** Title tag and meta description (140 to 160 characters). */
  meta: { title: string; description: string };
  /** The h1 of the page. */
  title: string;
  intro: string;
  /** The rows at the end of the list: the feed, and the snippets. */
  follow: { question: string; rss: string; snippets: string; snippetsLink: string };
  /** A post's own page. */
  post: {
    contents: string;
    /** Unit of the reading time under the title: "9 min read". */
    minutesRead: string;
    readNext: string;
    author: string;
    authorLink: string;
    /** Used inside the text (ds/prose), of posts and of snippets. */
    prose: { footnotes: string; back: string; sectionLink: string };
  };
};
