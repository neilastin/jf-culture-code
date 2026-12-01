"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { growth } from "@/content/external";
import { cn } from "@/lib/cn";
import { TickIcon } from "@/components/ui/Icons";
import { Hint, useHint } from "@/components/ui/Hint";
import { ConfirmChip, ImagePlaceholder, SectionHeading } from "./Shared";

const LAST = growth.stops.length - 1;
const pct = (i: number) => (i / LAST) * 100;

/**
 * Part 6b: a career timeline you can scrub. Drag along the track (or tap a
 * stop, or use the arrow keys) and the traveller hops between milestones.
 */
export function HowYouGrow() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const track = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [hint, dismiss] = useHint(track);
  const stop = growth.stops[active];

  const go = (i: number) => {
    const next = Math.max(0, Math.min(LAST, i));
    if (next === active) return;
    setDir(next > active ? 1 : -1);
    setActive(next);
    dismiss();
  };

  const fromPointer = (e: PointerEvent) => {
    const el = track.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const t = (e.clientX - box.left) / box.width;
    go(Math.round(t * LAST));
  };

  const onKey = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    go(active + step);
  };

  return (
    <section id={growth.id} aria-labelledby={`${growth.id}-title`} className="bg-ink text-white">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 lg:py-28">
        <SectionHeading id={growth.id} audience="candidates" heading={growth.heading} lead={growth.lead} tone="dark" />

        {/* The track */}
        <div className="relative mt-16 px-8 sm:px-10">
          <div
            ref={track}
            className="relative h-20 cursor-grab touch-none select-none active:cursor-grabbing"
            onPointerDown={(e) => {
              dragging.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              fromPointer(e);
            }}
            onPointerMove={(e) => dragging.current && fromPointer(e)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          >
            <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-white/12" />
            <motion.div
              className="absolute top-1/2 left-0 h-2 -translate-y-1/2 rounded-full bg-gradient-to-r from-teal to-lime"
              animate={{ width: `${pct(active)}%` }}
              transition={{ type: "spring", stiffness: 160, damping: 22 }}
            />
            <motion.div
              aria-hidden="true"
              className="absolute top-1/2 z-10 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lime text-ink shadow-[0_0_0_8px_rgb(212_255_139/0.18)]"
              animate={{ left: `${pct(active)}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <span className="font-display text-xs">You</span>
            </motion.div>
            <Hint show={hint} tone="light" className="absolute -top-10 left-0">
              Drag along your career
            </Hint>
          </div>

          <div role="tablist" aria-label="Milestones" className="relative mt-2 h-20 sm:h-16" onKeyDown={onKey}>
            {growth.stops.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active === i}
                tabIndex={active === i ? 0 : -1}
                onClick={() => go(i)}
                className={cn(
                  "font-display absolute w-20 rounded-full py-2 text-[0.55rem] leading-tight transition-colors duration-300 sm:w-36 sm:text-xs",
                  i === 0 ? "text-left" : i === LAST ? "-translate-x-full text-right" : "-translate-x-1/2",
                  // Alternate rows on small screens so neighbouring labels never collide.
                  i % 2 ? "top-8 sm:top-0" : "top-0",
                  active === i ? "text-lime" : i < active ? "text-white/80" : "text-white/45 hover:text-white",
                )}
                style={{ left: `${pct(i)}%` }}
              >
                {s.when}
              </button>
            ))}
          </div>
        </div>

        {/* The stop */}
        <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
          <div className="relative min-h-80 overflow-hidden rounded-[2rem] bg-white text-ink" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false} custom={dir}>
              <motion.div
                key={stop.id}
                custom={dir}
                className="p-7 sm:p-10"
                initial={{ opacity: 0, x: dir * 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -80 }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-display rounded-md bg-teal px-3 py-1.5 text-xs">{stop.when}</span>
                  {stop.confirm && <ConfirmChip />}
                </div>
                <p className="font-display mt-5 text-3xl sm:text-5xl">{stop.title}</p>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/85 sm:text-xl">{stop.body}</p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {stop.points.map((p, i) => (
                    <motion.li
                      key={p}
                      className="flex items-start gap-2.5 text-base font-bold"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.07 }}
                    >
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime">
                        <TickIcon className="h-3 w-3" />
                      </span>
                      {p}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          <figure className="flex flex-col gap-4 rounded-[2rem] bg-together p-6 sm:p-8">
            <span className="self-start rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold tracking-wide uppercase">{growth.story.label}</span>
            <blockquote className="text-xl leading-snug font-extrabold sm:text-2xl">“{growth.story.quote}”</blockquote>
            <figcaption className="text-sm font-bold text-white/80">{growth.story.who}</figcaption>
            <ImagePlaceholder tone="dark" className="mt-auto min-h-36" note="Portrait of a real colleague who's grown here, shot in the office" />
          </figure>
        </div>
      </div>
    </section>
  );
}
