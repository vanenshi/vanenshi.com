'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { Icon } from '@/ds/primitives/icon';

type CopyButtonProps = {
  /** What goes to the clipboard. */
  value: string;
  label: string;
  copiedLabel: string;
};

export function CopyButton({ value, label, copiedLabel }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Also runs when React Activity hides the page.
  useLayoutEffect(
    () => () => {
      clearTimeout(timer.current);
      setCopied(false);
    },
    [],
  );

  async function copy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="flex min-h-11 cursor-pointer items-center gap-2 rounded-sm px-3 text-xs font-semibold"
    >
      <Icon name={copied ? 'check' : 'copy'} size="sm" />
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
