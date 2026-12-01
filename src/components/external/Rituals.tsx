"use client";

import { motion } from "framer-motion";
import { useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { rituals, type Ritual } from "@/content/external";
import { cn } from "@/lib/cn";
import { announceEgg, confetti } from "@/lib/eggs";
import { ArrowIcon, TickIcon } from "@/components/ui/Icons";
import { Hint, useHint } from "@/components/ui/Hint";
import { ImagePlaceholder, SectionHeading } from "./Shared";

const WEEK = 7 * 1440;
const SEAN_PAUL = 5 * 1440 + 14 * 60 + 50; // Friday 2:50pm, UK time, in minutes from Sunday midnight
const DAYS: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

const subscribe = (tick: () => void) => {
  const id = window.setInterval(tick, 1000);
  return () => window.clearInterval(id);
};
/** Seconds until (or into) this week's Sean Paul slot, UK time. Null on the server. */
function useSeanPaul(): { playing: boolean; left: number } | null {
  const now = useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / 1000),
    () => null,
  );
  if (now === null) return null;
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(now * 1000));
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  const mins = DAYS[get("weekday")] * 1440 + Number(get("hour")) * 60 + Number(get("minute"));
  const into = (mins - SEAN_PAUL + WEEK) % WEEK;
  if (into < 10) return { playing: true, left: 0 };
  const left = ((SEAN_PAUL - mins + WEEK) % WEEK) * 60 - Number(get("second"));
  return { playing: false, left };
}

function SeanPaulClock() {
  const sp = useSeanPaul();
  const d = sp ? Math.floor(sp.left / 86400) : 0;
  const h = sp ? Math.floor((sp.left % 86400) / 3600) : 0;
  const m = sp ? Math.floor((sp.left % 3600) / 60) : 0;
  const s = sp ? sp.left % 60 : 0;
  return (
    <div className="mt-5 flex items-center gap-4 rounded-2xl bg-ink px-4 py-3 text-lime">
      <span className="flex h-8 items-end gap-1" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className="w-1.5 origin-bottom rounded-full bg-lime motion-safe:animate-[eq_0.9s_ease-in-out_infinite]"
            style={{ height: "100%", animationDelay: `${i * -0.17}s` }}
          />
        ))}
      </span>
      <span className="text-sm font-extrabold">
        {!sp ? " " : sp.playing ? "Playing right now in the UK offices" : (
          <>
            Next one in <span className="font-mono tabular-nums">{d}d {h}h {m}m {String(s).padStart(2, "0")}s</span>
          </>
        )}
      </span>
    </div>
  );
}

function RitualCard({ ritual, index }: { ritual: Ritual; index: number }) {
  const [stolen, setStolen] = useState(false);

  const steal = async (e: MouseEvent<HTMLButtonElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const text = `${ritual.name} (stolen from Journey Further)\n${ritual.steal.map((s) => `- ${s}`).join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* Clipboard can be blocked; the celebration still makes the point. */
    }
    setStolen(true);
    confetti({ x: box.left + box.width / 2, y: box.top }, 90);
    announceEgg(rituals.stolen);
  };

  return (
    <motion.li
      className={cn("flex w-[84vw] max-w-[25rem] shrink-0 snap-center flex-col rounded-[2rem] p-6 text-ink shadow-xl sm:p-7", ritual.colour)}
      initial={{ opacity: 0, y: 40, rotate: index % 2 ? 3 : -3 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 160, damping: 16, delay: (index % 3) * 0.08 }}
    >
      <p className="text-xs font-extrabold tracking-wider uppercase opacity-70">{ritual.when}</p>
      <p className="font-display mt-2 text-3xl leading-none sm:text-4xl">{ritual.name}</p>
      <ImagePlaceholder note={ritual.image} className="mt-5 min-h-32" />
      <p className="mt-5 text-base leading-relaxed">{ritual.story}</p>
      {ritual.id === "sean-paul" && <SeanPaulClock />}
      <div className="mt-auto pt-6">
        <p className="text-xs font-extrabold tracking-wider uppercase opacity-70">How to steal it</p>
        <ul className="mt-2 space-y-1.5">
          {ritual.steal.map((s) => (
            <li key={s} className="flex items-start gap-2 text-sm font-bold">
              <TickIcon className="mt-0.5 h-4 w-4 shrink-0" />
              {s}
            </li>
          ))}
        </ul>
        <motion.button
          type="button"
          onClick={steal}
          whileHover={{ scale: 1.04, rotate: -1 }}
          whileTap={{ scale: 0.94 }}
          className={cn(
            "mt-5 w-full rounded-full px-5 py-3 text-base font-extrabold shadow-md transition-colors",
            stolen ? "bg-white text-ink" : "bg-ink text-white",
          )}
        >
          {stolen ? "Stolen. Enjoy it." : rituals.stealLabel}
        </motion.button>
      </div>
    </motion.li>
  );
}

/** Part 7b: a swipeable deck of the rituals people actually turn up for, each one free to take. */
export function Rituals() {
  const deck = useRef<HTMLUListElement>(null);
  const [hint, dismiss] = useHint(deck);

  const nudge = (dir: 1 | -1) => {
    const el = deck.current;
    if (!el) return;
    dismiss();
    el.scrollBy({ left: dir * Math.min(420, el.clientWidth * 0.85), behavior: "smooth" });
  };

  return (
    <section id={rituals.id} aria-labelledby={`${rituals.id}-title`} className="overflow-hidden bg-paper text-ink">
      <div className="mx-auto max-w-[1400px] px-4 pt-20 sm:px-8 lg:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id={rituals.id} audience="industry" heading={rituals.heading} lead={rituals.lead} />
          <div className="relative flex gap-3">
            <Hint show={hint} className="absolute -top-12 right-0">
              Swipe through, steal one
            </Hint>
            {([-1, 1] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => nudge(d)}
                aria-label={d === 1 ? "Next ritual" : "Previous ritual"}
                className="grid h-14 w-14 place-items-center rounded-full bg-ink text-lime shadow-lg transition-transform duration-300 ease-[var(--ease-spring)] hover:scale-110"
              >
                <ArrowIcon className={cn("h-6 w-6", d === -1 && "rotate-180")} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <ul
        ref={deck}
        onScroll={dismiss}
        className="mx-auto mt-12 flex max-w-[1400px] snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-20 [scrollbar-width:none] sm:gap-5 sm:px-8 lg:pb-28 [&::-webkit-scrollbar]:hidden"
      >
        {rituals.items.map((r, i) => (
          <RitualCard key={r.id} ritual={r} index={i} />
        ))}
      </ul>
    </section>
  );
}
