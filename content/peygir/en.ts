import type { PeygirContent } from './types';

export const en: PeygirContent = {
  meta: {
    title: 'An AI project manager that decides and does the work',
    description:
      'Peygir AI replaced the project manager at Mozayedegar. It plans sprints, works in GitLab and unblocks people on its own, and pauses only for high-scope changes.',
  },
  title: 'An AI project manager that decides and does the work',
  productName: 'Peygir AI',
  facts: [
    { label: 'What it is', value: 'An AI agent for software teams' },
    { label: 'My role', value: 'I design and build it' },
    { label: 'Works with', value: 'GitLab and team chat' },
    { label: 'Status', value: 'In use at Mozayedegar every day' },
  ],
  shotAlt: 'Peygir AI explains how a change to the plan moves the dates of 2 goals',
  problem: {
    title: 'A plan is old the moment you write it',
    text: 'Someone gets sick. A review waits. A leader changes the priority. Peygir AI watches the code and the chat, makes a new plan, and does the work. The team stays agile, and nobody has to chase anybody.',
  },
  day: {
    title: 'One day with Peygir AI',
    entries: [
      {
        time: '09:30',
        title: 'It runs the standup',
        text: 'It fills in yesterday’s work from GitLab. Each engineer confirms in 2 taps.',
        tag: 'Did it alone',
        asked: false,
      },
      {
        time: '10:15',
        title: 'It finds a review that blocks 2 people',
        text: 'It messages the reviewer and says who is waiting.',
        tag: 'Did it alone',
        asked: false,
      },
      {
        time: '11:00',
        title: 'It gets a weak ticket: 45 out of 100',
        text: 'It asks the author for the missing steps to repeat the bug.',
        tag: 'Did it alone',
        asked: false,
      },
      {
        time: '13:20',
        title: 'Leo is sick for 3 days',
        text: 'It recalculates every goal. The Payments goal moves from October 8 to October 13.',
        tag: 'Did it alone',
        asked: false,
      },
      {
        time: '13:21',
        title: 'It has a better plan',
        text: 'If Mina takes one task, Payments moves to October 9.',
        tag: 'Asked for a yes',
        asked: true,
      },
      {
        time: '13:40',
        title: 'The tech lead says yes',
        text: 'It checks that nothing changed, then updates GitLab.',
        tag: 'Did it after the yes',
        asked: false,
      },
    ],
  },
  jobs: {
    title: 'It does the jobs that fill a project manager’s week',
    items: [
      {
        title: 'Keeps goals on track',
        text: 'It simulates each goal 1,000 times and warns you before the date slips.',
        visual: {
          kind: 'forecast',
          goals: [
            { name: 'Payments', likely: 58, possible: 14, deadline: 80 },
            { name: 'Mobile app', likely: 66, possible: 22, deadline: 76 },
          ],
          legend: { likely: 'Likely', possible: 'Possible', deadline: 'Deadline' },
          outcome: {
            onTime: 'finishes before the deadline',
            atRisk: 'may finish after the deadline',
          },
        },
      },
      {
        title: 'Estimates the work',
        text: 'It compares a task with finished work and gives it a size and a reason. If a task is too big, it splits it.',
        visual: {
          kind: 'estimate',
          size: '13',
          note: 'Too big. Split into an API task (5), a screen (5) and tests (3).',
        },
      },
      {
        title: 'Keeps tickets clear',
        text: 'It scores every new ticket and fixes the structure.',
        visual: {
          kind: 'checks',
          rows: [
            { label: 'What is wrong', value: 'Clear', state: 'good' },
            { label: 'How to repeat it', value: 'Missing', state: 'bad' },
          ],
        },
      },
      {
        title: 'Finds the right person',
        text: 'It compares skills, experience and current workload.',
        visual: {
          kind: 'checks',
          rows: [
            { label: 'Mina', value: 'Best fit', state: 'good' },
            { label: 'Omar', value: 'Full this week', state: 'plain' },
          ],
        },
      },
      {
        title: 'Keeps leaders informed',
        text: 'Every morning they get one short page with what needs their attention.',
        visual: {
          kind: 'checks',
          rows: [
            { label: 'Decisions today', value: '1', state: 'plain' },
            { label: 'Goals at risk', value: '1', state: 'plain' },
          ],
        },
      },
    ],
  },
  learning: {
    title: 'It learns how your company works',
    text: 'Every finished task, review and decision teaches it something. This knowledge makes the next plan better.',
    items: [
      {
        label: 'Who knows what',
        text: 'Mina has the most experience in payments: 14 tasks and 9 reviews in the last year.',
      },
      { label: 'How managers decide', text: 'Customer bugs come before new features.' },
      { label: 'How developers work', text: 'Tasks of size 5 take this team 4 days, not 2.' },
      { label: 'New skills', text: 'Leo finished 10 tasks with Redis. He’s now experienced with it.' },
      { label: 'Your own words', text: '“The till” means the payment service.' },
    ],
  },
  decisions: {
    title: 'Small decisions alone, big decisions with you',
    steps: [
      {
        size: 'Small',
        examples: 'Ask, remind, report and unblock people.',
        decider: 'Peygir AI does it alone',
      },
      {
        size: 'Medium',
        examples: 'Give a task to another person.',
        decider: 'The tech lead says yes',
      },
      {
        size: 'Large',
        examples: 'Move the deadline of a goal.',
        decider: 'A company leader says yes',
      },
    ],
  },
  result: {
    title: 'It runs our real sprints',
    text: 'At Mozayedegar, Peygir AI replaced the project manager completely, and I improve it every day. The first version was called PM Copilot.',
    stats: [
      { value: '4', label: 'products planned with it' },
      { value: '8', label: 'engineers worked from its plans' },
      { value: 'Minutes', label: 'to plan a sprint, not hours' },
    ],
  },
  next: 'I turned an auction startup into an AI-\u2060native company',
};
