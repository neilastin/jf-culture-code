"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { lessons } from "@/content/external";
import { cn } from "@/lib/cn";
import { CrossIcon, TickIcon } from "@/components/ui/Icons";
import { Hint, useHint } from "@/components/ui/Hint";
import { SectionHeading } from "./Shared";

/** One lesson: the mistake on the front, what we changed on the back. */
function LessonCard({ wrong, changed, flipped, onFlip, index }: { wrong: string; changed: string; flipped: boolean; onFlip: () => void; index: number }) {
  const face = "absolute inset-0 flex flex-col rounded-[2rem] border-2 p-6 [backface-visibility:hidden] sm:p-8";
  return (
    <motion.li
      className="[perspective:1400px]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 160, damping: 18, delay: index * 0.08 }}
    >
      <button
        type="button"
        onClick={onFlip}
        aria-pressed={flipped}
        aria-label={flipped ? `What we changed: ${changed}` : `What we got wrong: ${wrong}. Show what we changed.`}
        className="block h-full w-full text-left"
      >
        <motion.div
          className="relative min-h-[19rem] [transform-style:preserve-3d] sm:min-h-[21rem]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 140, damping: 18 }}
        >
          <div className={cn(face, "border-dont-line bg-dont text-ink")}>
            <span className="flex items-center gap-2 text-xs font-extrabold tracking-wider uppercase">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-cross text-white">
                <CrossIcon className="h-3.5 w-3.5" />
              </span>
              What we got wrong
            </span>
            <p className="font-display mt-6 text-2xl leading-tight sm:text-[1.7rem]">{wrong}</p>
            <span className="mt-auto pt-6 text-sm font-extrabold text-ink/60">Tap to see what we changed</span>
          </div>
          <div className={cn(face, "border-via-line bg-via text-ink [transform:rotateY(180deg)]")}>
            <span className="flex items-center gap-2 text-xs font-extrabold tracking-wider uppercase">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-sage text-white">
                <TickIcon className="h-3.5 w-3.5" />
              </span>
              What we changed
            </span>
            <p className="mt-6 text-xl leading-snug font-bold sm:text-2xl">{changed}</p>
            <span className="mt-auto pt-6 text-sm font-extrabold text-ink/60">Tap to flip back</span>
          </div>
        </motion.div>
      </button>
    </motion.li>
  );
}

/** Part 7c: honest lessons, each one flipping to the change it led to. */
export function WhatWeGotWrong() {
  const [flipped, setFlipped] = useState<boolean[]>(() => lessons.items.map(() => false));
  const grid = useRef<HTMLUListElement>(null);
  const [hint, dismiss] = useHint(grid);
  const all = flipped.every(Boolean);

  const flip = (i: number) => {
    dismiss();
    setFlipped((f) => f.map((v, j) => (j === i ? !v : v)));
  };

  return (
    <section id={lessons.id} aria-labelledby={`${lessons.id}-title`} className="bg-lime-field text-ink">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id={lessons.id} audience="industry" heading={lessons.heading} lead={lessons.lead}>
            <span className="mt-5 inline-block rounded-full bg-ink px-3 py-1 text-xs font-extrabold tracking-wide text-white uppercase">
              {lessons.label} content
            </span>
          </SectionHeading>
          <button
            type="button"
            onClick={() => {
              dismiss();
              setFlipped(lessons.items.map(() => !all));
            }}
            className="rounded-full bg-ink px-6 py-3 text-base font-extrabold text-white shadow-lg transition-transform duration-300 ease-[var(--ease-spring)] hover:scale-105"
          >
            {all ? "Back to the mistakes" : "Flip them all"}
          </button>
        </div>

        <div className="relative">
          <Hint show={hint} className="absolute -top-4 left-4 z-10">
            {lessons.flipHint}
          </Hint>
          <ul ref={grid} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {lessons.items.map((l, i) => (
              <LessonCard key={l.wrong} wrong={l.wrong} changed={l.changed} flipped={flipped[i]} onFlip={() => flip(i)} index={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
