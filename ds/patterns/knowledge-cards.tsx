import { cva } from 'class-variance-authority';
import { Heading } from '@/ds/primitives/heading';

export type Knowledge = { label: string; text: string };

const card = cva('min-w-0 rounded-xl p-5 sm:col-span-6 sm:p-7', {
  variants: {
    look: {
      lead: 'bg-indigo-deep text-white lg:col-span-7',
      second: 'bg-yellow text-yellow-ink lg:col-span-5',
      /** An odd last card fills its row on a tablet. */
      plain: 'bg-white text-night-blue sm:last:col-span-12 lg:col-span-4 lg:last:col-span-4',
    },
  },
});

const body = cva('font-semibold leading-snug', {
  variants: {
    look: { lead: 'text-lead', second: 'text-lg sm:text-xl', plain: 'text-lg sm:text-xl' },
  },
});

/** Examples of what a system has learned. The first two stand out. Made for five. */
export function KnowledgeCards({ items }: { items: Knowledge[] }) {
  return (
    <ul className="mt-7 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-12 sm:gap-4.5">
      {items.map((item, index) => {
        const look = index === 0 ? 'lead' : index === 1 ? 'second' : 'plain';
        return (
          <li key={item.label} className={card({ look })}>
            <div className="mb-2.5 opacity-85">
              <Heading level={3} size="label">
                {item.label}
              </Heading>
            </div>
            <p className={body({ look })}>{item.text}</p>
          </li>
        );
      })}
    </ul>
  );
}
