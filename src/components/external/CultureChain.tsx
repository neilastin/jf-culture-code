"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { chain } from "@/content/external";
import { cn } from "@/lib/cn";
import { SectionHeading } from "./Shared";

const LAST = chain.links.length - 1;
const STEP_MS = 1500;

/**
 * Part 8a: culture to results as a chain. Once it scrolls into view a pulse
 * runs link by link; tap any link to stop on it. The last link pays off with
 * the proof points.
 */
export function CultureChain() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [active, setActive] = useState(-1);
  const [auto, setAuto] = useState(true);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!inView || !auto) return;
    const id = window.setInterval(() => {
      setActive((a) => {
        if (a >= LAST) {
          window.clearInterval(id);
          return a;
        }
        return a + 1;
      });
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [inView, auto, run]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };
  const replay = () => {
    setActive(-1);
    setAuto(true);
    setRun((r) => r + 1);
  };

  const shown = Math.max(active, 0);
  const link = chain.links[shown];
  const lit = (i: number) => i <= active;

  return (
    <section id={chain.id} aria-labelledby={`${chain.id}-title`} className="bg-paper text-ink">
      <div ref={ref} className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 lg:py-28">
        <SectionHeading id={chain.id} audience="clients" heading={chain.heading} lead={chain.lead} />

        <ol className="relative mt-14 grid gap-3 lg:grid-cols-6 lg:gap-0">
          {/* The connecting wire, filling as the pulse travels */}
          <div aria-hidden="true" className="absolute top-8 right-[8%] left-[8%] hidden h-1.5 rounded-full bg-ink/10 lg:block">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-together via-teal to-lime"
              animate={{ width: `${(Math.max(active, 0) / LAST) * 100}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            />
          </div>
          {chain.links.map((l, i) => (
            <li key={l.id} className="relative flex lg:justify-center">
              <button
                type="button"
                onClick={() => pick(i)}
                aria-pressed={active === i}
                className="group flex items-center gap-4 text-left lg:flex-col lg:gap-4 lg:text-center"
              >
                <motion.span
                  className={cn(
                    "font-display relative grid h-16 w-16 shrink-0 place-items-center rounded-full border-4 text-lg transition-colors duration-500",
                    lit(i) ? "border-ink bg-lime text-ink" : "border-ink/15 bg-white text-ink/40 group-hover:border-ink/40",
                    active === i && "bg-teal",
                  )}
                  animate={active === i ? { scale: 1.15 } : { scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 14 }}
                >
                  {active === i && (
                    <span className="absolute inset-[-10px] rounded-full border-2 border-teal motion-safe:animate-ping" aria-hidden="true" />
                  )}
                  {i + 1}
                </motion.span>
                <span className={cn("max-w-[14ch] text-base leading-tight font-extrabold transition-colors duration-500 sm:text-lg", lit(i) ? "text-ink" : "text-ink/45")}>
                  {l.title}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-12 min-h-64" aria-live="polite">
          <AnimatePresence mode="wait">
            {active < LAST ? (
              <motion.div
                key={link.id}
                className="rounded-[2rem] bg-ink p-8 text-white sm:p-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <p className="font-display text-sm text-teal">Link {shown + 1}</p>
                <p className="font-display mt-3 text-3xl sm:text-5xl">{link.title}</p>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/85 sm:text-xl">{link.body}</p>
              </motion.div>
            ) : (
              <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
                  {chain.proof.map((p, i) => (
                    <motion.li
                      key={p.brand}
                      className="rounded-[2rem] bg-ink p-7 text-white sm:p-8"
                      initial={{ opacity: 0, y: 40, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ type: "spring", stiffness: 220, damping: 16, delay: i * 0.12 }}
                    >
                      <p className="text-sm font-extrabold tracking-wide text-white/70 uppercase">{p.brand}</p>
                      <p className="font-display mt-3 text-[clamp(2.8rem,6vw,4.8rem)] leading-none text-lime">{p.stat}</p>
                      <p className="mt-3 text-lg font-bold">{p.label}</p>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-sm font-bold text-ink/60">{chain.proofNote}</p>
                  <button type="button" onClick={replay} className="rounded-full bg-ink px-5 py-2.5 text-sm font-extrabold text-white transition-transform hover:scale-105">
                    {chain.replay}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
