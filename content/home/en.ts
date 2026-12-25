import type { HomeContent } from './types';

const auctionsPhone = 'Car and pickup auctions on Mozayedegar, on a phone';

export const en: HomeContent = {
  meta: {
    title: 'Amir Shekari - Technical co-founder and CTO',
    description:
      'I rebuild companies around AI. I’m a technical co-founder and CTO: I turn what a company knows into agents that do the work, check it and recover from errors.',
  },
  title: 'I rebuild companies around AI.',
  intro:
    'I’m a technical co-founder and CTO. I turn what a company knows into agents that do the work, check it and recover when something breaks.',
  hero: {
    work: 'See my work',
    contact: 'Write to me',
    contactSubject: 'Hello from your site',
    proof: 'Read what clients and teammates say',
    portraitAlt: 'Amir Shekari with arms crossed',
    profile: {
      product: 'Fractional First',
      title: 'Profile ready to review',
      checks: ['Facts checked', 'Identity hidden', 'Not sent yet'],
    },
    approval: {
      product: 'Peygir AI',
      status: 'Needs approval',
      title: 'Make online payments the top priority',
      text: 'Payments ship 9 days earlier. The price checker ships 5 days later.',
    },
    quote: {
      text: '“His work is reliable and requires no follow-up or corrections.”',
      name: 'Berk Bacalan',
      role: 'Senior Software Development Engineer',
    },
  },
  search: {
    title: 'I’m rebuilding a search firm around AI agents',
    intro:
      'Fractional First finds senior leaders for companies. Agents use every call, profile and note to find the best person for each role.',
    pillars: [
      {
        title: 'Knowledge base',
        text: 'Calls with clients, leaders and the team become knowledge that agents use. When an agent makes a mistake, the lesson becomes a rule.',
      },
      {
        title: 'Automation',
        text: 'Agents write profiles, role descriptions, shortlists and most of the code. AI judges score their answers.',
      },
      {
        title: 'Data',
        text: 'One search over our own talent database gives a ranked list with a reason for each leader.',
      },
    ],
    link: 'See how a client finds a leader',
    run: {
      product: 'Fractional First',
      request: 'Our client needs someone who has led a global technology company. Who fits?',
      steps: [
        { text: 'Read the call with the client', source: 'Knowledge base' },
        { text: 'Searched and ranked our leaders', source: 'Data' },
        { text: 'Wrote a profile without the name', source: 'Automation' },
      ],
      question: 'I found a strong match. Show this profile to the client?',
      screenshotAlt: 'Profile of a senior leader on Fractional First, with a blurred photo and no name',
    },
  },
  assistant: {
    title: 'An AI project manager that decides and does the work',
    intro:
      'Peygir AI watches the code and the chat, and makes a new plan when something changes. At Mozayedegar, it replaced the project manager completely.',
    points: [
      { title: 'It runs the week.', text: 'It estimates, plans, unblocks people and keeps goals on track.' },
      { title: 'It learns the company.', text: 'It knows who is strong in what, and how the team works.' },
      {
        title: 'It works autonomously.',
        text: 'It pauses only when the scope of a change is too high, until someone with the authority confirms it.',
      },
    ],
    link: 'See one day with Peygir AI',
    screenshotAlt: 'Peygir AI answers a planning question, shows what would move, and drafts a change for approval',
    phoneAlt: 'Peygir AI drafts a change and waits for approval',
  },
  marketplace: {
    title: 'I turned an auction startup into an AI-\u2060native company',
    text: 'I co-\u2060founded Mozayedegar as its CTO. Our AI turns newspaper notices into 4 times more listings than people typed by hand. With websites included, that’s more than 2,000 clean listings a day. Agents also plan, write and check our code.',
    link: 'Read the Mozayedegar story',
    desktop: {
      src: '/static/images/mozayedegar-auctions-desktop-en.jpg',
      alt: 'Car and pickup auctions on Mozayedegar, with filters and closing dates',
      width: 2000,
      height: 1265,
    },
    phone: {
      src: '/static/images/mozayedegar-auctions-phone-en.jpg',
      alt: auctionsPhone,
      width: 780,
      height: 1310,
    },
    phoneTop: {
      src: '/static/images/mozayedegar-auctions-phone-en-top.webp',
      alt: auctionsPhone,
      width: 780,
      height: 1014,
    },
  },
  recommendations: {
    title: 'People trust me with the hard parts',
    all: 'See LinkedIn recommendations',
    region: 'Recommendations',
    people: [
      {
        id: 'eray',
        name: 'Eray Karatas',
        role: 'Senior Front-end Developer, Roombadi',
        quote:
          '“He has a remarkable talent for simplifying complex concepts, fostering team cohesion, and maintaining composure in high-pressure situations.”',
      },
      {
        id: 'mohammad',
        name: 'Mohammad Mohammadzade',
        role: 'Managed me directly',
        quote:
          '“The best thing about him is that he never says no to challenges and works hard to overcome them.”',
      },
      {
        id: 'yasin',
        name: 'Yasin Çelenk',
        role: 'Client and founder of Userex',
        quote: '“He led the team with feedback, ownership of the project, and efforts to add value.”',
      },
      {
        id: 'evren',
        name: 'Evren Akar',
        role: 'Client, Sr. Software Development Manager',
        quote: '“… he also gives good advice about the development of the business.”',
      },
      {
        id: 'ugur',
        name: 'Ugur Aykoc',
        role: 'Senior Software Development Specialist',
        quote:
          '“He approaches challenges with a solution-oriented mindset and took on a leading role in successfully completing projects.”',
      },
      {
        id: 'maryam',
        name: 'Maryam Talebnejad',
        role: 'Product Manager, Mozayedegar',
        quote:
          '“He is an intelligent, precise, and eager to learn person and really involves himself in project.”',
      },
    ],
  },
  tools: {
    title: 'Tools I made for my work, free to use',
    items: [
      {
        id: 'llm-friendly-framework',
        title: 'LLM-friendly framework',
        text: 'Rules, templates and checks for codebases that AI agents write. When a rule is broken twice, it becomes a check that fails the build.',
        link: 'See the framework',
      },
      {
        id: 'skills',
        title: 'Skills for coding agents',
        text: 'The agent plans a change before it writes code. Then a fresh agent reviews the plan.',
        link: 'See the skills',
      },
      {
        id: 'expo-plugins',
        title: 'Expo plugins',
        text: 'For mobile apps: each version of an app gets its own name on the home screen, on iOS and Android.',
        link: 'See the plugins',
      },
    ],
  },
  posts: { title: 'What I learn, I write down', all: 'See all posts' },
  problems: [
    {
      title: '“It gives wrong answers”',
      text: 'At Synaps AI, I tested prompts against reviewer feedback until resume scoring met every accuracy target the client set.',
      subject: 'It gives wrong answers',
    },
    {
      title: '“It costs too much to run”',
      text: 'At Mozayedegar, I compared models on each task and used the cheapest one that was good enough.',
      subject: 'It costs too much to run',
    },
    {
      title: '“Nobody trusts it to act”',
      text: 'Peygir AI works autonomously. When the scope of a change is too high, it shows the effect first and pauses for approval.',
      subject: 'Nobody trusts it to act',
    },
  ],
};
