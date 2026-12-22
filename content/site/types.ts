/** Strings shared by more than one page. */
export type SiteContent = {
  name: string;
  role: string;
  nav: {
    main: string;
    /** The first link of a page, for keyboard users. */
    skip: string;
    menu: string;
    work: string;
    blog: string;
    career: string;
    contact: string;
    footer: string;
    backToTop: string;
  };
  profiles: Record<'linkedin' | 'resume' | 'github' | 'x', { label: string; handle: string }>;
  contact: {
    title: string;
    text: string;
    button: string;
    /** Subject of the mail that the button opens. */
    subject: string;
  };
  continueReading: string;
  nextStory: string;
  allPosts: string;
  /** Unit of the reading time: "4 min". */
  minutes: string;
  copy: { copy: string; copied: string };
  notFound: { title: string; description: string; text: string; home: string; blog: string };
  feed: { title: string; description: string };
};
