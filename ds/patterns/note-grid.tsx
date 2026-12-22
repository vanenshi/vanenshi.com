import { cva } from 'class-variance-authority';
import { Heading } from '@/ds/primitives/heading';
import { Link } from '@/ds/primitives/link';
import type { PagePath } from '@/lib/i18n';

const grid = cva('grid grid-cols-1 sm:grid-cols-2', {
  variants: {
    rule: {
      /** A line above every note. */
      each: 'sm:gap-x-16',
      /** One strong line above the group. */
      group: 'gap-y-6.5 border-t-2 border-fg pt-8 sm:gap-x-16 sm:gap-y-8',
      /** No lines: notes inside a chapter. */
      none: 'gap-6 lg:gap-x-16',
    },
  },
});

const note = cva('min-w-0', {
  variants: {
    rule: { each: 'border-t border-sand py-5 sm:py-6', group: '', none: '' },
  },
});

const body = cva('mt-2', {
  variants: { rule: { each: 'text-bark', group: 'text-bark', none: '' } },
});

type Note = {
  title: string;
  text: string;
  link?: { href: PagePath; text: string };
};

type NoteGridProps = {
  notes: Note[];
  rule?: 'each' | 'group' | 'none';
  /** 2 when no heading stands above the grid. */
  headingLevel?: 2 | 3;
};

/** Short titled notes in two columns: skills, education, the results of a chapter. */
export function NoteGrid({ notes, rule = 'each', headingLevel = 3 }: NoteGridProps) {
  return (
    <ul className={grid({ rule })}>
      {notes.map((item) => (
        <li key={item.title} className={note({ rule })}>
          <Heading level={headingLevel} size="sm">
            {item.title}
          </Heading>
          <p className={body({ rule })}>{item.text}</p>
          {item.link && (
            <div className="mt-2">
              <Link href={item.link.href} variant="arrow">
                {item.link.text}
              </Link>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
