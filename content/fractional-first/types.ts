export type FractionalFirstContent = {
  /** Title tag and meta description (140 to 160 characters). */
  meta: { title: string; description: string };
  /** The h1 of the page. */
  title: string;
  /** Name of the product, beside the author's name on the share card. */
  productName: string;
  facts: { label: string; value: string }[];
  /** The drawn hiring board of one role. */
  board: {
    /** What the picture shows, for screen readers. */
    label: string;
    role: string;
    status: string;
    kind: string;
    tags: { member: string; guest: string; linkedin: string };
    /** In the order of the search. The last column holds the person who got the role. */
    columns: {
      name: string;
      count: number;
      leads: {
        name: string;
        score: number;
        tag: 'member' | 'guest' | 'linkedin';
        role: string;
        starred: boolean;
      }[];
    }[];
  };
  intro: { title: string; lead: string };
  need: { title: string; text: string; from: string; quote: string };
  search: {
    title: string;
    text: string;
    ranked: { name: string; reason: string; score: number; fits: boolean }[];
  };
  sources: { title: string; text: string; facts: { source: string; fact: string }[] };
  decision: { title: string; text: string; label: string; outcome: string };
  meetings: {
    title: string;
    lead: string;
    kinds: { title: string; text: string; outcome: string }[];
  };
  lesson: {
    title: string;
    mistake: { label: string; text: string };
    rule: { label: string; text: string };
    note: string;
  };
  automation: {
    title: string;
    columns: { job: string; agents: string; people: string };
    jobs: { job: string; agents: string; people: string }[];
  };
  tools: {
    title: string;
    judges: {
      title: string;
      text: string;
      checks: { question: string; by: string }[];
    };
    others: { title: string; text: string }[];
  };
  /** Title of the story that follows this one. */
  next: string;
};
