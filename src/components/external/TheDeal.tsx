"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";
import { deal } from "@/content/external";
import { cn } from "@/lib/cn";
import { SectionHeading } from "./Shared";

type Region = keyof typeof deal.regions;
const TILES = ["bg-teal", "bg-lime", "bg-mint", "bg-gold", "bg-[#c9c6ff]", "bg-lime-field", "bg-white", "bg-[#ffd9cf]"];

/** UK / US switch: a sliding pill behind the active option. */
function RegionSwitch({ region, onChange }: { region: Region; onChange: (r: Region) => void }) {
  return (
    <div role="radiogroup" aria-label="Where you'd be based" className="inline-flex rounded-full bg-ink p-1.5 shadow-lg">
      {(Object.keys(deal.regions) as Region[]).map((r) => (
        <button
          key={r}
          type="button"
          role="radio"
          aria-checked={region === r}
          onClick={() => onChange(r)}
          className={cn(
            "font-display relative rounded-full px-6 py-3 text-sm transition-colors duration-300 sm:px-8 sm:text-base",
            region === r ? "text-ink" : "text-white/80 hover:text-white",
          )}
        >
          {region === r && (
            <motion.span layoutId="deal-region" className="absolute inset-0 rounded-full bg-lime" transition={{ type: "spring", stiffness: 420, damping: 32 }} />
          )}
          <span className="relative">{deal.regions[r]}</span>
        </button>
      ))}
    </div>
  );
}

/** Part 6a: the full package, switchable between the UK and US entities, plus a week at a glance. */
export function TheDeal() {
  const [region, setRegion] = useState<Region>("uk");
  const [day, setDay] = useState(3);
  const items = deal.items[region];
  const activeDay = deal.week.days[day];

  return (
    <section id={deal.id} aria-labelledby={`${deal.id}-title`} className="bg-paper text-ink">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading id={deal.id} audience="candidates" heading={deal.heading} lead={deal.lead} />
          <RegionSwitch region={region} onChange={setRegion} />
        </div>

        <LayoutGroup>
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((item, i) => (
                <motion.li
                  key={`${region}-${item.id}`}
                  layout
                  className={cn(
                    "group relative flex min-h-56 flex-col rounded-3xl p-5 shadow-md transition-shadow duration-500 hover:shadow-xl sm:min-h-64 sm:p-6",
                    TILES[i % TILES.length],
                  )}
                  initial={{ opacity: 0, rotateY: -80, scale: 0.9 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateY: 80, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 220, damping: 20, delay: i * 0.04 }}
                  whileHover={{ y: -6, rotate: i % 2 ? 1.2 : -1.2 }}
                >
                  <p className="font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-none">{item.big}</p>
                  <p className="mt-1 text-sm font-extrabold tracking-wide uppercase opacity-70">{item.small}</p>
                  <p className="mt-auto pt-6 text-base leading-snug font-extrabold sm:text-lg">{item.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">{item.detail}</p>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </LayoutGroup>

        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          {/* Pay transparency is a proposal, so it's styled as one. */}
          <div className="flex flex-col justify-between rounded-3xl border-2 border-dashed border-ink/40 p-6 sm:p-8">
            <div>
              <p className="font-display text-3xl">{deal.pay.title}</p>
              <p className="mt-4 text-lg leading-snug font-bold sm:text-xl">{deal.pay.body}</p>
            </div>
            <p className="mt-6 text-sm text-ink/70">{deal.pay.note}</p>
          </div>

          <div className="rounded-3xl bg-ink p-6 text-white sm:p-8">
            <p className="font-display text-2xl text-lime sm:text-3xl">{deal.week.heading}</p>
            <div role="tablist" aria-label={deal.week.heading} className="mt-6 grid grid-cols-5 gap-2">
              {deal.week.days.map((d, i) => (
                <button
                  key={d.day}
                  type="button"
                  role="tab"
                  aria-selected={day === i}
                  onClick={() => setDay(i)}
                  className={cn(
                    "relative flex h-24 flex-col items-center justify-end rounded-2xl pb-3 transition-colors duration-300 sm:h-32",
                    day === i ? "text-ink" : d.highlight ? "bg-white/15 text-white hover:bg-white/25" : "bg-white/5 text-white/75 hover:bg-white/15",
                  )}
                >
                  {day === i && (
                    <motion.span layoutId="deal-day" className="absolute inset-0 rounded-2xl bg-teal" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                  )}
                  {d.highlight && (
                    <span className={cn("absolute top-3 h-2.5 w-2.5 rounded-full", day === i ? "bg-ink" : "bg-lime motion-safe:animate-pulse")} />
                  )}
                  <span className="font-display relative text-sm sm:text-lg">{d.day}</span>
                </button>
              ))}
            </div>
            <div className="mt-5 min-h-20" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDay.day}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="text-xl font-extrabold text-teal sm:text-2xl">{activeDay.where}</p>
                  <p className="mt-1 text-base text-white/80 sm:text-lg">{activeDay.note}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
