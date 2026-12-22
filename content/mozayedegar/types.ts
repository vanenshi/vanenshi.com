type Step = {
  title: string;
  text: string;
  /** What the step gives for the one notice the page follows. */
  output: string;
  /** `raw`: machine text, as read. `check`: a pass. `plain`: anything else. */
  kind: 'raw' | 'plain' | 'check';
};

type Change = { label: string; title: string; text: string };

export type MozayedegarContent = {
  /** Title tag and meta description (140 to 160 characters). */
  meta: { title: string; description: string };
  /** The h1 of the page. */
  title: string;
  /** Name of the product, beside the author's name on the share card. */
  productName: string;
  facts: { label: string; value: string }[];
  /** Real screenshots of the product, in the language of the page. */
  shot: { desktop: { src: string; alt: string }; phone: { src: string; alt: string } };
  pivot: { title: string; text: string; before: Change; after: Change };
  pipeline: {
    title: string;
    text: string;
    paper: {
      /** Text alternative of the drawn newspaper page. */
      label: string;
      name: string;
      page: string;
      noticeTitle: string;
      notice: string;
    };
    steps: Step[];
    figure: { value: string; text: string };
  };
  search: {
    title: string;
    text: string;
    graph: {
      /** Text alternative of the drawing. */
      label: string;
      center: string;
      typed: { name: string; note: string };
      alias: { name: string; note: string };
      group: { name: string; note: string };
      version: { name: string; note: string };
      near: { name: string; note: string };
      short: { name: string; note: string };
    };
    box: { label: string; query: string; results: { title: string; meta: string }[] };
    score: { before: string; after: string; text: string };
  };
  agents: {
    title: string;
    text: string;
    steps: { role: string; title: string; text: string; person: boolean }[];
    notes: { rebuilt: { title: string; text: string }; product: { title: string; text: string; link: string } };
  };
  results: { title: string; text: string; stats: { value: string; label: string }[] };
  /** Title of the next story. */
  next: string;
};
