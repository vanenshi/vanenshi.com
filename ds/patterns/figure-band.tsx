/** One big figure and what it means, on a navy block. */
export function FigureBand({ value, text }: { value: string; text: string }) {
  return (
    <div
      data-tone="navy"
      className="grid grid-cols-1 items-center gap-5 rounded-xl bg-surface px-5 py-6 text-white sm:px-10 sm:py-9 lg:grid-cols-band lg:gap-x-16"
    >
      <p className="whitespace-nowrap font-heading text-9xl leading-crush font-bold tracking-tighter text-accent">
        {value}
      </p>
      <p className="min-w-0 text-xl leading-snug font-medium sm:text-2xl sm:leading-snug">{text}</p>
    </div>
  );
}
