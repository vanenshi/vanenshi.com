export type PersonId = 'eray' | 'mohammad' | 'yasin' | 'evren' | 'ugur' | 'maryam';

/** `width` and `height` are the pixels of the file. */
type Picture = { src: string; alt: string; width: number; height: number };
type Point = { title: string; text: string };

export type HomeContent = {
  /** Title tag and meta description (140 to 160 characters). */
  meta: { title: string; description: string };
  /** The h1 of the page. */
  title: string;
  intro: string;
  hero: {
    work: string;
    contact: string;
    /** Subject of the mail that the contact link opens. */
    contactSubject: string;
    proof: string;
    portraitAlt: string;
    /** The three small cards around the portrait, one for each product and one person. */
    profile: { product: string; title: string; checks: string[] };
    approval: { product: string; status: string; title: string; text: string };
    quote: { text: string; name: string; role: string };
  };
  /** Fractional First. */
  search: {
    title: string;
    intro: string;
    pillars: Point[];
    link: string;
    run: {
      product: string;
      request: string;
      steps: { text: string; source: string }[];
      question: string;
      /** The profile of an anonymous leader. It is a client's leader, never Amir. */
      screenshotAlt: string;
    };
  };
  /** Peygir. */
  assistant: {
    title: string;
    intro: string;
    points: Point[];
    link: string;
    screenshotAlt: string;
    phoneAlt: string;
  };
  /** Mozayedegar. The screenshots show the product in the language of the page. */
  marketplace: {
    title: string;
    text: string;
    link: string;
    desktop: Picture;
    phone: Picture;
    /** The top of the phone screen, for a phone. */
    phoneTop: Picture;
  };
  recommendations: {
    title: string;
    all: string;
    /** Name of the row of quotes. */
    region: string;
    people: { id: PersonId; name: string; role: string; quote: string }[];
  };
  /** Amir's public repositories. `id` is the name on GitHub. */
  tools: { title: string; items: { id: string; title: string; text: string; link: string }[] };
  posts: { title: string; all: string };
  problems: { title: string; text: string; subject: string }[];
};
