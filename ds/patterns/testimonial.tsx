import { Avatar } from '@/ds/primitives/avatar';

type TestimonialProps = {
  quote: string;
  name: string;
  role: string;
  /** `/static/…` picture of the person. */
  avatar: string;
  /** card: white, person first. tint: peach, larger quote, person last. */
  layout?: 'card' | 'tint';
};

export function Testimonial({
  quote,
  name,
  role,
  avatar,
  layout = 'card',
}: TestimonialProps) {
  const card = layout === 'card';
  const person = (
    <figcaption
      className={
        card
          ? 'grid grid-cols-figure-phone items-center gap-3.5 text-sm leading-snug sm:grid-cols-figure sm:gap-4 sm:text-base'
          : 'flex items-center gap-3.5'
      }
    >
      <Avatar src={avatar} alt="" size={card ? 'portrait' : 'quote'} />
      <span
        className={
          card
            ? 'flex min-w-0 flex-col wrap-anywhere'
            : 'flex min-w-0 flex-col leading-snug wrap-anywhere'
        }
      >
        <span className={card ? 'font-semibold' : 'font-bold'}>{name}</span>
        <span className={card ? 'text-muted' : undefined}>{role}</span>
      </span>
    </figcaption>
  );
  const words = (
    <blockquote className={card ? 'text-prose' : 'text-lg font-medium sm:text-xl'}>
      <p>{quote}</p>
    </blockquote>
  );

  return card ? (
    <figure
      data-card
      className="flex flex-col gap-4 rounded-lg bg-surface p-5.5 text-fg shadow-outline sm:gap-4.5 sm:p-6.5"
    >
      {person}
      {words}
    </figure>
  ) : (
    <figure
      data-tone="peach"
      className="flex flex-col gap-5.5 rounded-xl bg-surface p-5.5 text-fg sm:p-7"
    >
      {words}
      {person}
    </figure>
  );
}
