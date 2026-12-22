import type { PagePath } from '@/lib/i18n';

export type CareerContent = {
  /** Title tag and meta description (140 to 160 characters). */
  meta: { title: string; description: string };
  /** The h1 of the page. */
  title: string;
  intro: string;
  portraitAlt: string;
  resume: string;
  linkedin: string;
  lessons: { title: string; items: { title: string; text: string }[] };
  work: {
    title: string;
    /** Newest first. */
    jobs: {
      /** The year the job started. */
      year: string;
      company: string;
      role: string;
      dates: string;
      text: string;
      story?: { href: PagePath; text: string; label: string };
    }[];
  };
  skills: { title: string; items: { title: string; text: string }[] };
  quotes: { title: string; items: { quote: string; name: string; role: string; avatar: string }[] };
  education: { title: string; text: string }[];
};
