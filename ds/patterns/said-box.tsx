import { cva } from 'class-variance-authority';

const box = cva('px-5 py-5 sm:px-7 sm:py-7', {
  variants: {
    variant: {
      /** Words said by a person, as a speech bubble. */
      said: 'rounded-2xl rounded-es-xs bg-forest text-foam',
      /** What came out of it. */
      outcome: 'rounded-xl bg-mint-strong text-forest-ink',
    },
  },
});

const caption = cva('mb-2 text-sm font-bold', {
  variants: { variant: { said: 'text-leaf', outcome: 'text-teal-ink' } },
});

type SaidBoxProps = {
  variant?: 'said' | 'outcome';
  label: string;
  text: string;
};

/** One sentence in large type, with where it comes from. */
export function SaidBox({ variant = 'said', label, text }: SaidBoxProps) {
  const Tag = variant === 'said' ? 'blockquote' : 'div';
  return (
    <Tag className={box({ variant })}>
      <p className={caption({ variant })}>{label}</p>
      <p className="text-2xl leading-snug font-semibold">{text}</p>
    </Tag>
  );
}
