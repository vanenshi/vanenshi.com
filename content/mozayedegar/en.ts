import type { MozayedegarContent } from './types';

export const en: MozayedegarContent = {
  meta: {
    title: 'Case study: an LLM data pipeline and AI agents',
    description:
      'How I rebuilt my auction startup around AI: LLMs turn printed auction notices into searchable listings, and agents plan, write and check the code.',
  },
  title: 'I turned an auction startup into an AI-\u2060native company',
  productName: 'Mozayedegar',
  facts: [
    { label: 'Company', value: 'Mozayedegar, an auction marketplace' },
    { label: 'My role', value: 'Co-founder and CTO' },
    { label: 'When', value: '2022 to 2026, now part-\u2060time' },
  ],
  shot: {
    desktop: {
      src: '/static/images/mozayedegar-auctions-desktop-en.jpg',
      alt: 'Car and pickup auctions on Mozayedegar, with filters and closing dates',
    },
    phone: {
      src: '/static/images/mozayedegar-auctions-phone-en.jpg',
      alt: 'Car and pickup auctions on Mozayedegar, on a phone',
    },
  },
  pivot: {
    title: 'Our first product was too early',
    text: 'We built a place to hold live auctions online. The market wasn’t ready to sell that way. But companies still printed auction notices in newspapers, and nobody could search them. So we changed the company.',
    before: {
      label: 'Before',
      title: 'We held auctions',
      text: 'A seller had to bring the whole auction to our site.',
    },
    after: {
      label: 'After',
      title: 'We find every auction and make it searchable',
      text: 'The seller changes nothing. Our AI reads the notice where it already is.',
    },
  },
  pipeline: {
    title: 'Every day, newspapers become listings',
    text: 'I built this pipeline with a custom model that finds the notices on a printed page. Follow one notice from paper to search.',
    paper: {
      label: 'A newspaper page. One auction notice is marked.',
      name: 'The Morning Paper',
      page: 'Notices, page 14',
      noticeTitle: 'AUCTION No. 3',
      notice:
        'The company intends to sell ten (10) vehicles incl. Audi Q5 etron mod.2023 wht, Skoda Superb blk 2024, as seen, Tehran. Sealed offers until 24/12/2026',
    },
    steps: [
      {
        title: 'Read the page',
        text: 'The model finds each notice and crops it. Then OCR turns the picture into text.',
        output: '10 vehicles incl. Audi Q5 etron mod.2023 wht',
        kind: 'raw',
      },
      {
        title: 'Clean the text',
        text: 'An LLM corrects errors and writes a clear title.',
        output: '10 cars including a white 2023 Audi Q5 e-tron',
        kind: 'plain',
      },
      {
        title: 'Add the search details',
        text: 'It finds the category, the seller and the dates, and checks the city against real places.',
        output: 'Tehran, cars, closes 24 December 2026',
        kind: 'plain',
      },
      {
        title: 'Score the quality',
        text: 'Each result gets a confidence score.',
        output: '0.93, good enough to continue',
        kind: 'check',
      },
      {
        title: 'Look for duplicates',
        text: 'The same auction is often printed more than once.',
        output: 'No other listing matches',
        kind: 'check',
      },
      {
        title: 'Publish, or ask a person',
        text: 'A clear notice goes live. A doubtful one waits for a person, with the reason.',
        output: 'Published',
        kind: 'check',
      },
    ],
    figure: {
      value: '2,000+',
      text: 'listings a day, from newspapers and websites. We publish faster than our competitors, at a lower labor cost. People only check the difficult ones.',
    },
  },
  search: {
    title: 'Search that knows what you mean',
    text: 'People use nicknames, short names and wrong spelling. So we built a map of what each name means. An LLM connects each new listing to it and suggests new meanings.',
    graph: {
      label:
        'Peugeot type 2 is connected to Peugeot 206, which is connected to its other names, a version, its group and a similar car',
      center: 'Peugeot 206',
      typed: { name: 'Peugeot type 2', note: 'what people type' },
      alias: { name: '206 Peugeot', note: 'another name' },
      group: { name: 'Peugeot cars', note: 'the group' },
      version: { name: '206 SD', note: 'a version' },
      near: { name: '207', note: 'a similar car' },
      short: { name: 'P206', note: 'short name' },
    },
    box: {
      label: 'Example search',
      query: 'Peugeot type 2',
      results: [
        { title: 'Peugeot 206, white, 2019', meta: 'Tehran, closes in 3 days' },
        { title: 'Three Peugeot 206 SD, 2017', meta: 'Isfahan, closes in 5 days' },
        { title: 'P206 and spare parts', meta: 'Tabriz, closes in 8 days' },
      ],
    },
    score: {
      before: '0.42',
      after: '0.95',
      text: 'Search quality from 0 to 1, before and after the new search, in a test with 40 graded searches.',
    },
  },
  agents: {
    title: 'Then I made the whole company AI-\u2060native',
    text: 'We had old code in separate projects, and people did each step by hand. I moved everything to one codebase and put agents in every step of the work. Even the project manager is an agent.',
    steps: [
      {
        role: 'PM agent',
        title: 'Plans',
        text: 'It writes the task, estimates it and puts it in the sprint.',
        person: false,
      },
      {
        role: 'Coding agents',
        title: 'Build',
        text: 'They work in parallel and follow our written decisions.',
        person: false,
      },
      {
        role: 'Review agents',
        title: 'Check',
        text: 'One looks for problems. Three others try to prove it wrong.',
        person: false,
      },
      {
        role: 'Automated tests',
        title: 'Test',
        text: 'They use the product like a customer, even under heavy traffic.',
        person: false,
      },
      {
        role: 'An engineer',
        title: 'Decides',
        text: 'A person reads the risk level and releases the change.',
        person: true,
      },
    ],
    notes: {
      rebuilt: {
        title: '146 old admin pages, rebuilt by agents',
        text: 'Several agents worked on the pages in parallel. More than 1,600 tests checked the result.',
      },
      product: {
        title: 'The PM agent became its own product',
        text: 'It planned 4 products and the work of up to 8 engineers.',
        link: 'Read the Peygir AI story',
      },
    },
  },
  results: {
    title: 'Four years as co-\u2060founder and CTO',
    text: 'I led 4 products, hired engineers, and changed the technology and the business when they didn’t work.',
    stats: [
      { value: '99.9%', label: 'uptime, even at 3 times the normal traffic' },
      { value: '40%', label: 'fewer incidents after we added release checks' },
      { value: '1.2 s', label: 'to load a page, down from 4.5 s' },
    ],
  },
  next: 'I’m rebuilding a search firm around AI agents',
};
