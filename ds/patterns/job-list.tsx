import { Heading } from '@/ds/primitives/heading';
import { Link } from '@/ds/primitives/link';
import type { PagePath } from '@/lib/i18n';

export type Job = {
  /** The year the job started, already in the digits of the language. */
  year: string;
  company: string;
  role: string;
  /** When and where. */
  dates: string;
  text: string;
  /** The page that tells more. `label` is the accessible name, with the company in it. */
  story?: { href: PagePath; text: string; label: string };
};

/** Jobs from new to old, with the years down the side. */
export function JobList({ jobs }: { jobs: Job[] }) {
  return (
    <ol>
      {jobs.map((job) => (
        <li
          key={job.company}
          className="grid grid-cols-1 gap-x-12 gap-y-2 border-t-2 border-fg py-6 last:border-b-2 sm:grid-cols-job-tablet sm:py-9 lg:grid-cols-job"
        >
          <p className="font-heading text-5xl leading-none font-bold tracking-tight text-year lg:text-4xl">
            {job.year}
          </p>
          <div className="min-w-0">
            <Heading level={3} size="md">
              {job.company}
            </Heading>
            <p className="mt-1.5 font-semibold">{job.role}</p>
            <p className="text-clay">{job.dates}</p>
          </div>
          <div className="mt-2 flex min-w-0 flex-col items-start sm:col-start-2 sm:mt-0 lg:col-start-auto">
            <p className="text-base sm:text-lg">{job.text}</p>
            {job.story && (
              <Link href={job.story.href} variant="arrow" label={job.story.label}>
                {job.story.text}
              </Link>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
