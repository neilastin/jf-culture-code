"use client";

import { animate, AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { scoreboard, type Score } from "@/content/external";
import { cn } from "@/lib/cn";
import { SectionHeading } from "./Shared";

/** Counts the leading number of a value like "180+" up from zero, keeping the suffix. */
function CountUp({ value }: { value: string }) {
  const match = /^(\d+)(.*)$/.exec(value);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const target = match ? Number(match[1]) : 0;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || !target) return;
    const controls = animate(target > 1000 ? target - 40 : 0, target, {
      duration: reduce ? 0 : 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, target]);

  if (!match) return <span>{value}</span>;
  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">
        {n}
        {match[2]}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

function Board({ score, i, proposal }: { score: Score; i: number; proposal?: boolean }) {
  return (
    <motion.li
      layout
      className={cn(
        "flex min-h-44 flex-col justify-between rounded-3xl p-6 sm:min-h-52",
        proposal ? "border-2 border-dashed border-gold/70 bg-white/5 text-white" : "bg-gold text-ink",
      )}
      initial={{ opacity: 0, rotateX: -90 }}
      animate={{ opacity: 1, rotateX: 0 }}
      exit={{ opacity: 0, rotateX: 90 }}
      transition={{ type: "spring", stiffness: 200, damping: 20, delay: i * 0.06 }}
      style={{ transformPerspective: 800 }}
    >
      <p className={cn("font-display text-[clamp(2.4rem,6vw,4.4rem)] leading-none", proposal && "text-gold")}>
        {proposal ? score.value : <CountUp value={score.value} />}
      </p>
      <p className="mt-4 text-base leading-snug font-extrabold sm:text-lg">{score.label}</p>
    </motion.li>
  );
}

/** Part 7a: the numbers we'd publish, with a switch that reveals the ones we'd commit to sharing. */
export function Scoreboard() {
  const [open, setOpen] = useState(false);

  return (
    <section id={scoreboard.id} aria-labelledby={`${scoreboard.id}-title`} className="bg-ink text-white">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 lg:py-28">
        <SectionHeading id={scoreboard.id} audience="industry" heading={scoreboard.heading} lead={scoreboard.lead} tone="dark" />

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {scoreboard.known.map((s, i) => (
            <Board key={s.id} score={s} i={i} />
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            role="switch"
            aria-checked={open}
            onClick={() => setOpen((o) => !o)}
            className="group inline-flex items-center gap-4 rounded-full bg-white/10 py-2 pr-6 pl-2 text-base font-extrabold transition-colors hover:bg-white/15"
          >
            <span className={cn("relative h-9 w-16 rounded-full transition-colors duration-300", open ? "bg-gold" : "bg-white/25")}>
              <motion.span
                className="absolute top-1 left-1 h-7 w-7 rounded-full bg-white shadow"
                animate={{ x: open ? 28 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </span>
            {open ? scoreboard.toggleOn : scoreboard.toggleOff}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                {scoreboard.toPublish.map((s, i) => (
                  <Board key={s.id} score={s} i={i} proposal />
                ))}
              </ul>
              <p className="mt-5 text-sm font-bold text-white/60">{scoreboard.footnote}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
