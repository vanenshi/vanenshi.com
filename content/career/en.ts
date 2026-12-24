import type { CareerContent } from './types';

export const en: CareerContent = {
  meta: {
    title: 'Senior AI engineer: experience and resume',
    description:
      'Amir Shekari is a senior AI engineer in Istanbul who works remotely. 7 years of backends, mobile products and now AI agents for small teams.',
  },
  title: 'Seven years of making software people can rely on',
  intro: 'I started with smart-home devices, then built products for more than 100,000 people. Now I build AI agents for small teams and startups. I live in Istanbul and work remotely.',
  portraitAlt: 'Amir Shekari with arms crossed',
  resume: 'Download my resume',
  linkedin: 'See my LinkedIn profile',
  lessons: {
    title: 'Each job taught me one more way that things break',
    items: [
      {
        title: 'Devices',
        text: 'Smart-home devices send millions of messages. Some arrive late, twice or never.',
      },
      {
        title: 'Products',
        text: 'People open an app on slow phones and bad networks, and they still expect it to work.',
      },
      {
        title: 'AI agents',
        text: 'A model can be wrong and sound right. The system around it must notice.',
      },
    ],
  },
  work: {
    title: 'Where I’ve worked',
    jobs: [
      {
        year: '2026',
        company: 'Fractional First',
        role: 'Senior Product and AI Engineer',
        dates: 'October 2026 to today, full-time, remote',
        text: 'I turn an executive search firm’s knowledge into agents that search, write and check.',
        story: {
          href: '/work/fractional-first',
          text: 'Read the story',
          label: 'Read the story of Fractional First',
        },
      },
      {
        year: '2025',
        company: 'Leal Technologies',
        role: 'Senior Software Engineer, contract',
        dates: 'June to December 2025, London, remote',
        text: 'I built 2 products as the only engineer: Glim, an AI email cleaner, and Thawapp, a mobile app for iOS and Android.',
      },
      {
        year: '2024',
        company: 'Synaps AI',
        role: 'Senior Software Engineer, contract',
        dates: 'July 2024 to June 2025, Istanbul, remote',
        text: 'I delivered AI resume scoring in 2 months and met every accuracy target the client set. Then I built cheat detection for video interviews.',
      },
      {
        year: '2022',
        company: 'Mozayedegar',
        role: 'Co-founder and CTO',
        dates: 'November 2022 to October 2026, now part-time CTO',
        text: 'I turned a live-auction startup into an AI-\u2060native company. Its AI turns notices from newspapers and websites into more than 2,000 listings a day.',
        story: {
          href: '/work/mozayedegar',
          text: 'Read the story',
          label: 'Read the story of Mozayedegar',
        },
      },
      {
        year: '2021',
        company: 'Roombadi',
        role: 'Software Engineer, backend and mobile',
        dates: 'July 2021 to February 2023',
        text: 'I built a roommate app from zero and took it to more than 100,000 people, with live chat and matching by location.',
      },
      {
        year: '2019',
        company: 'Sobh Parlar Asia',
        role: 'Software Engineer',
        dates: 'July 2019 to July 2021, Tabriz',
        text: 'I built the system behind smart-home devices. It took in millions of device messages a day.',
      },
    ],
  },
  skills: {
    title: 'What I bring to a small team',
    items: [
      {
        title: 'AI that works every day',
        text: 'Agents, knowledge bases, search, answer scoring, tracing and the right model for each task.',
      },
      {
        title: 'The whole product',
        text: 'TypeScript, Node.js, .NET, Python, React, Next.js, React Native, PostgreSQL and Elasticsearch.',
      },
      {
        title: 'Systems that stay up',
        text: 'AWS, Kubernetes, Docker, automated tests, safe releases and clear alerts.',
      },
      {
        title: 'A team that moves together',
        text: 'I write decisions down, review designs, interview new engineers and help them start.',
      },
    ],
  },
  quotes: {
    title: 'What it’s like to work with me',
    items: [
      {
        quote: '“His work is reliable and requires no follow-up or corrections.”',
        name: 'Berk Bacalan',
        role: 'Senior Software Development Engineer',
        avatar: '/static/images/berk-bacalan.jpg',
      },
      {
        quote: '“He led the team with feedback, ownership of the project, and efforts to add value.”',
        name: 'Yasin Çelenk',
        role: 'Client and founder of Userex',
        avatar: '/static/images/yasin-celenk.jpg',
      },
    ],
  },
  education: [
    {
      title: 'University of Tabriz',
      text: 'B.Sc. in Computer Science and Engineering, 2017 to 2022',
    },
    {
      title: 'Top 10 of more than 300 teams',
      text: 'ICPC programming contest, Asia regional final, Tehran, 2019',
    },
  ],
};
