'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { Icon } from '@/ds/primitives/icon';

/** The menu button of the phone header. Without JavaScript it still opens and closes. */
export function PhoneMenu({ label, children }: { label: string; children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);

  // React Activity hides a page instead of removing it, and `<details>` keeps its state.
  // The cleanup runs when the page is hidden, so the menu is closed when it comes back.
  useLayoutEffect(() => {
    const element = menu.current;
    if (!element) return;
    const close = () => element.removeAttribute('open');
    const outside = (node: EventTarget | null) => node instanceof Node && !element.contains(node);
    // A tap outside closes the menu, and so does focus that leaves it: the menu would
    // cover the focused element. Escape works from anywhere.
    const onPointer = (event: PointerEvent) => {
      if (outside(event.target)) close();
    };
    const onFocus = (event: FocusEvent) => {
      if (outside(event.target)) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !element.open) return;
      close();
      element.querySelector('summary')?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('focusin', onFocus);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('focusin', onFocus);
      document.removeEventListener('keydown', onKey);
      close();
    };
  }, []);

  return (
    <details
      ref={menu}
      // A link to an anchor on the same page does not hide the page.
      onClick={(event) => {
        if ((event.target as Element).closest('a')) menu.current?.removeAttribute('open');
      }}
    >
      <summary aria-label={label} className="flex size-12 items-center justify-center">
        <Icon name="menu" size="lg" />
      </summary>
      <div className="absolute inset-x-0 top-full z-20 bg-surface px-5 pb-5 text-fg shadow-menu">
        {children}
      </div>
    </details>
  );
}
