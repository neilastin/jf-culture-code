"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useRef, useState } from "react";
import { assemble, type Discipline } from "@/content/external";
import { cn } from "@/lib/cn";
import { Hint, useHint } from "@/components/ui/Hint";
import { SectionHeading } from "./Shared";

const spring = { type: "spring", stiffness: 260, damping: 24 } as const;

function Chip({ d, inTeam }: { d: Discipline; inTeam: boolean }) {
  return (
    <motion.li
      layout
      layoutId={`chip-${d.id}`}
      transition={spring}
      className={cn(
        "rounded-full px-4 py-2.5 text-sm font-extrabold whitespace-nowrap text-ink sm:text-base",
        inTeam ? cn(d.colour, "shadow-lg") : "bg-white/10 text-white/60",
      )}
    >
      {d.label}
    </motion.li>
  );
}

/** Part 8b: pick a client challenge and the right specialists fly in from the bench to one table. */
export function AssembleTeam() {
  const [picked, setPicked] = useState<string | null>(null);
  const area = useRef<HTMLDivElement>(null);
  const [hint, dismiss] = useHint(area);
  const challenge = assemble.challenges.find((c) => c.id === picked);
  const team = assemble.disciplines.filter((d) => challenge?.team.includes(d.id));
  const bench = assemble.disciplines.filter((d) => !challenge?.team.includes(d.id));

  return (
    <section id={assemble.id} aria-labelledby={`${assemble.id}-title`} className="bg-together text-white">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 lg:py-28">
        <SectionHeading id={assemble.id} audience="clients" heading={assemble.heading} lead={assemble.lead} tone="dark" />

        <div ref={area} className="relative mt-12">
          <Hint show={hint} tone="light" className="absolute -top-11 left-0">
            Pick a challenge
          </Hint>
          <div role="radiogroup" aria-label="Client challenges" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {assemble.challenges.map((c) => (
              <motion.button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={picked === c.id}
                onClick={() => {
                  dismiss();
                  setPicked(c.id);
                }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                className={cn(
                  "rounded-3xl p-5 text-left text-lg leading-snug font-extrabold transition-colors duration-300 sm:p-6",
                  picked === c.id ? "bg-lime text-ink shadow-xl" : "bg-white/12 text-white hover:bg-white/20",
                )}
              >
                “{c.label}”
              </motion.button>
            ))}
          </div>
        </div>

        <LayoutGroup>
          <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)]">
            <div className="flex min-h-80 flex-col rounded-[2rem] bg-ink p-6 sm:p-8">
              <p className="font-display text-sm text-teal">{assemble.teamLabel}</p>
              {challenge ? (
                <ul className="mt-6 flex flex-wrap gap-3">
                  <motion.li
                    layout
                    key="analyst"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={spring}
                    className="rounded-full border-2 border-lime bg-ink px-4 py-2.5 text-sm font-extrabold text-lime sm:text-base"
                  >
                    ★ {assemble.analyst}
                  </motion.li>
                  {team.map((d) => (
                    <Chip key={d.id} d={d} inTeam />
                  ))}
                </ul>
              ) : (
                <p className="m-auto text-lg font-bold text-white/45">{assemble.idle}</p>
              )}
              <AnimatePresence mode="wait">
                {challenge && (
                  <motion.div
                    key={challenge.id}
                    className="mt-auto pt-8"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, delay: 0.25 }}
                  >
                    <p className="max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">{challenge.why}</p>
                    <p className="font-display mt-4 text-sm text-lime">{assemble.promise}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="rounded-[2rem] border-2 border-dashed border-white/25 p-6 sm:p-8">
              <p className="font-display text-sm text-white/70">{assemble.benchLabel}</p>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {bench.map((d) => (
                  <Chip key={d.id} d={d} inTeam={false} />
                ))}
              </ul>
            </div>
          </div>
        </LayoutGroup>
      </div>
    </section>
  );
}
