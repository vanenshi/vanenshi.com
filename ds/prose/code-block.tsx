import type { ReactNode } from 'react';
import { getSite } from '@/content/site';
import { CopyButton } from '@/ds/primitives/copy-button';

type CodeBlockProps = {
  /** File name, or the language when the author gave no name. */
  title?: string;
  /** What the copy button puts on the clipboard. */
  value: string;
  /** The `<pre>`. */
  children: ReactNode;
};

/** The dark frame of a code block: the title bar with the copy button, then the code. */
export async function CodeBlock({ title, value, children }: CodeBlockProps) {
  const { copy } = await getSite();
  return (
    <div
      data-code
      data-tone="ink"
      className="overflow-hidden bg-surface text-xs leading-relaxed text-code-fg"
    >
      <div className="flex items-center justify-between gap-3 bg-ink-raised ps-5 pe-2 text-sand">
        <bdi dir="ltr" className="min-w-0 truncate font-mono">
          {title}
        </bdi>
        <span className="shrink-0 py-0.5 font-body">
          <CopyButton value={value} label={copy.copy} copiedLabel={copy.copied} />
        </span>
      </div>
      {children}
    </div>
  );
}
