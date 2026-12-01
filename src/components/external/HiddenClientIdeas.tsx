"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { useScrollTo } from "@/components/motion/SmoothScroll";

export const HIDDEN_CLIENT_IDEAS_LABEL =
  "We had some ideas for if potential clients land on this, but weren't sure they're right, so we hid them here. Click to see.";

/**
 * Part 8 sits behind a button. We're not sure the client ideas are right yet,
 * so they're tucked away until someone asks to see them. The content stays in
 * the page (with `hidden`) so section ids exist from the first render.
 */
export function HiddenClientIdeas({ id, children }: { id: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const scrollTo = useScrollTo();

  useEffect(() => {
    if (!open) return;
    // Scroll effects inside were measured while hidden, so re-measure, then take the reader to the opener.
    const frame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      scrollTo(`${id}-content`);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open, id, scrollTo]);

  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      {!open && (
        <div className="bg-paper px-4 py-20 text-ink sm:px-8 sm:py-28">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`${id}-content`}
            onClick={() => setOpen(true)}
            className="group mx-auto flex w-full max-w-3xl flex-col items-center gap-5 rounded-3xl border-2 border-dashed border-ink/35 bg-white/60 px-6 py-10 text-center transition-colors hover:border-ink hover:bg-white sm:px-12 sm:py-14"
          >
            <span className="text-lg leading-snug font-bold sm:text-2xl">{HIDDEN_CLIENT_IDEAS_LABEL}</span>
            <span
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-2xl text-white transition-transform group-hover:translate-y-1"
            >
              ↓
            </span>
          </button>
        </div>
      )}
      <div id={`${id}-content`} hidden={!open}>
        {children}
      </div>
    </section>
  );
}
