import type { FractionalFirstContent } from './types';

export const en: FractionalFirstContent = {
  meta: {
    title: 'AI recruiting agents: rebuilding a search firm',
    description:
      'A senior AI engineer’s case study: AI agents that find and rank senior leaders with reasons, remember what is said in meetings and leave the decision to people.',
  },
  title: 'I’m rebuilding a search firm around AI agents',
  productName: 'Fractional First',
  facts: [
    { label: 'Client', value: 'Fractional First' },
    { label: 'My role', value: 'Senior Product and AI Engineer' },
    { label: 'When', value: 'October 2026 to today' },
    { label: 'Where', value: 'Remote' },
  ],
  board: {
    label:
      'Hiring board for one role, with 6 columns. Joe Carter is in the last column, Selected.',
    role: 'VP of Sales, ACME',
    status: 'Recommending',
    kind: 'Fractional',
    tags: { member: 'Member', guest: 'Guest profile', linkedin: 'LinkedIn only' },
    columns: [
      {
        name: 'Sourced',
        count: 14,
        leads: [
          { name: 'Ana Ruiz', score: 3, tag: 'linkedin', role: 'VP Sales, software', starred: false },
          { name: 'Mark Hale', score: 3, tag: 'guest', role: 'Sales director', starred: false },
        ],
      },
      {
        name: 'Contacted',
        count: 9,
        leads: [
          { name: 'Lena Fox', score: 3, tag: 'member', role: 'Head of sales', starred: false },
          { name: 'Ivo Brandt', score: 2, tag: 'guest', role: 'Sales advisor', starred: false },
        ],
      },
      {
        name: 'Assessed',
        count: 6,
        leads: [
          { name: 'Tom Berg', score: 4, tag: 'member', role: 'VP Sales, devices', starred: false },
          { name: 'Dana Cole', score: 3, tag: 'member', role: 'Commercial lead', starred: false },
        ],
      },
      {
        name: 'Recommended',
        count: 4,
        leads: [
          { name: 'Priya Nair', score: 4, tag: 'member', role: 'Sales leader, health', starred: false },
        ],
      },
      {
        name: 'Shortlisted',
        count: 2,
        leads: [
          { name: 'Sam Okafor', score: 4, tag: 'member', role: 'VP Sales, clinics', starred: true },
        ],
      },
      {
        name: 'Selected',
        count: 1,
        leads: [
          { name: 'Joe Carter', score: 5, tag: 'member', role: 'VP Sales, hospitals', starred: true },
        ],
      },
    ],
  },
  intro: {
    title: 'ACME needs a sales leader. This is how Joe gets the job.',
    lead: 'Fractional First finds senior leaders for companies, for a permanent role or for a few days a week. The hard part is choosing the right person. We put everything the firm knows behind that choice.',
  },
  need: {
    title: 'ACME explains the need',
    text: 'The call becomes a clear role: the real need, the budget, the number of days, and what would make the hire fail.',
    from: 'From the call with ACME',
    quote: '“We sell to hospitals. We need someone who did that before, two days a week.”',
  },
  search: {
    title: 'Agents search and rank',
    text: 'They search our own talent database first, then the web. Each leader gets a score and a reason that a person can check.',
    ranked: [
      {
        name: 'Joe Carter',
        reason: 'Sold to hospitals for 8 years. Wants 2 days a week.',
        score: 94,
        fits: true,
      },
      { name: 'Priya Nair', reason: 'Strong in health, but new to hospitals.', score: 88, fits: true },
      { name: 'Tom Berg', reason: 'Great record. Wants a permanent role.', score: 71, fits: false },
    ],
  },
  sources: {
    title: 'Every fact has a source',
    text: 'We don’t stop at job titles. We use the calls, the profile and the notes on each leader.',
    facts: [
      { source: 'Call with Joe', fact: 'He wants part-time work, starting next month.' },
      { source: 'Joe’s profile', fact: 'He built a sales team of 12 people from scratch.' },
      { source: 'Call with ACME', fact: 'The last hire failed: no hospital contacts.' },
    ],
  },
  decision: {
    title: 'People decide',
    text: 'A recruiter assesses the leaders on the hiring board and sends a shortlist. ACME reads profiles without names, meets the best people and chooses Joe.',
    label: 'Selected',
    outcome: 'Joe Carter starts at ACME, 2 days a week.',
  },
  meetings: {
    title: 'Nothing said in a meeting gets lost',
    lead: 'A good answer needs context, and most of it is spoken. So the firm’s memory starts with its meetings.',
    kinds: [
      {
        title: 'Calls with clients',
        text: 'What the company needs, and why the last hire failed.',
        outcome: 'Becomes the role',
      },
      {
        title: 'Calls with leaders',
        text: 'What a leader wants, when, and for how many days.',
        outcome: 'Stays with the leader’s profile',
      },
      {
        title: 'Team meetings',
        text: 'What we decided, and who does what next.',
        outcome: 'Becomes decisions, rules and tasks',
      },
    ],
  },
  lesson: {
    title: 'The agents learn too',
    mistake: {
      label: 'A mistake',
      text: 'The quality checks stopped after a rename, and nobody noticed.',
    },
    rule: {
      label: 'The rule for every agent now',
      text: 'After you rename something, prove that the checks still run.',
    },
    note: 'More than 60 lessons like this are in the knowledge base.',
  },
  automation: {
    title: 'I automated most of the manual work, including my own',
    columns: { job: 'The job', agents: 'What agents do', people: 'What people do' },
    jobs: [
      {
        job: 'Leader profiles',
        agents: 'Read a career history, write the profile and hide the name.',
        people: 'Read and share',
      },
      {
        job: 'Role descriptions',
        agents: 'Turn a client call into a role that leaders understand.',
        people: 'Approve',
      },
      {
        job: 'Shortlists',
        agents: 'Search, score, explain and build the list for the client.',
        people: 'Choose',
      },
      {
        job: 'Meeting notes',
        agents: 'Check the notes against the recording, then file decisions and tasks.',
        people: 'Approve the messages',
      },
      {
        job: 'Code',
        agents: 'Plan a feature, build it in parallel, test it and review it, even at night.',
        people: 'Approve the plan and merge',
      },
    ],
  },
  tools: {
    title: 'The tools I built to make this safe',
    judges: {
      title: 'AI judges for every answer',
      text: 'A second, stronger model scores each answer in production. When a score drops, I find the cause and fix it.',
      checks: [
        { question: 'Is every claim true to the source?', by: 'Judge' },
        { question: 'Can someone guess who this is?', by: 'Judge' },
        { question: 'Is the score fair to this person?', by: 'Judge' },
        { question: 'Is a name still in the text?', by: 'Code' },
      ],
    },
    others: [
      {
        title: '26 tools for any AI assistant',
        text: 'An internal MCP server connects Claude to our leaders, roles and shortlists. The team asks in plain words.',
      },
      {
        title: 'Jobs that finish',
        text: 'If a step fails, the job continues from that step. It never pays for the same work twice.',
      },
    ],
  },
  next: 'An AI project manager that decides and does the work',
};
