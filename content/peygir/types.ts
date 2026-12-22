import type { DayEntry } from '@/ds/patterns/day-log';
import type { Decision } from '@/ds/patterns/decision-steps';
import type { Fact } from '@/ds/patterns/fact-list';
import type { Job } from '@/ds/patterns/job-cards';
import type { Knowledge } from '@/ds/patterns/knowledge-cards';
import type { Stat } from '@/ds/patterns/stat-row';

export type PeygirContent = {
  /** Title tag and meta description (140 to 160 characters). */
  meta: { title: string; description: string };
  /** The h1 of the page. */
  title: string;
  /** Name of the product, beside the author's name on the share card. */
  productName: string;
  facts: Fact[];
  shotAlt: string;
  problem: { title: string; text: string };
  day: { title: string; entries: DayEntry[] };
  jobs: { title: string; items: Job[] };
  learning: { title: string; text: string; items: Knowledge[] };
  decisions: { title: string; steps: [Decision, Decision, Decision] };
  firstVersion: { title: string; text: string; stats: Stat[] };
  /** Title of the story that follows this one. */
  next: string;
};
