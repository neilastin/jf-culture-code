"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { hiring } from "@/content/external";
import { cn } from "@/lib/cn";
import { ArrowIcon } from "@/components/ui/Icons";
import { ConfirmChip, SectionHeading } from "./Shared";

type Line = { who: "you" | "us"; text: string; key: string };

/** Three bouncing dots while "we" type. */
function Typing() {
  return (
    <motion.div
      className="flex w-fit gap-1.5 rounded-2xl rounded-bl-md bg-white px-4 py-3.5"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      aria-hidden="true"
    >
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-2 w-2 rounded-full bg-ink/50 motion-safe:animate-bounce" style={{ animationDelay: `${i * 120}ms` }} />
      ))}
    </motion.div>
  );
}

/** Part 6c: the hiring process laid out step by step, then a chat that answers the awkward questions. */
export function NoSurprises() {
  const [log, setLog] = useState<Line[]>([]);
  const [typing, setTyping] = useState(false);
  const [asked, setAsked] = useState<number[]>([]);
  const chat = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    const el = chat.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [log, typing]);

  const ask = (i: number) => {
    if (typing || asked.includes(i)) return;
    const { q, a } = hiring.questions[i];
    setAsked((s) => [...s, i]);
    setLog((l) => [...l, { who: "you", text: q, key: `q${i}` }]);
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      setLog((l) => [...l, { who: "us", text: a, key: `a${i}` }]);
    }, 900);
  };

  const reset = () => {
    window.clearTimeout(timer.current);
    setTyping(false);
    setLog([]);
    setAsked([]);
  };

  return (
    <section id={hiring.id} aria-labelledby={`${hiring.id}-title`} className="bg-mint text-ink">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 lg:py-28">
        <SectionHeading id={hiring.id} audience="candidates" heading={hiring.heading} lead={hiring.lead} />

        {/* The process */}
        <div className="mt-12 flex items-center gap-3">
          <ConfirmChip />
          <p className="text-sm font-bold text-ink/70">{hiring.stagesNote}</p>
        </div>
        <motion.ol
          className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ shown: { transition: { staggerChildren: 0.12 } } }}
        >
          {hiring.stages.map((s, i) => (
            <motion.li
              key={s.n}
              className="relative flex flex-col rounded-3xl bg-white p-5 shadow-md sm:p-6"
              variants={{ hidden: { opacity: 0, y: 30, rotate: -3 }, shown: { opacity: 1, y: 0, rotate: 0 } }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
            >
              <span className="font-display grid h-11 w-11 place-items-center rounded-full bg-ink text-lg text-lime">{s.n}</span>
              <p className="mt-5 text-lg font-extrabold">{s.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/80 sm:text-base">{s.body}</p>
              {i < hiring.stages.length - 1 && (
                <ArrowIcon className="absolute top-8 -right-3 z-10 hidden h-6 w-6 rounded-full bg-lime p-1 lg:block" />
              )}
            </motion.li>
          ))}
        </motion.ol>

        {/* The chat */}
        <div className="mt-16 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
          <div>
            <p className="font-display text-3xl sm:text-4xl">{hiring.askHeading}</p>
            <p className="mt-3 text-lg text-ink/80">{hiring.askIntro}</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {hiring.questions.map((item, i) => {
                const done = asked.includes(i);
                return (
                  <li key={item.q}>
                    <motion.button
                      type="button"
                      onClick={() => ask(i)}
                      disabled={done}
                      whileHover={done ? undefined : { scale: 1.04, rotate: -1 }}
                      whileTap={done ? undefined : { scale: 0.96 }}
                      className={cn(
                        "rounded-full px-4 py-2.5 text-left text-sm font-extrabold transition-colors sm:text-base",
                        done ? "bg-ink/10 text-ink/45 line-through decoration-2" : "bg-ink text-white shadow-md hover:bg-together",
                      )}
                    >
                      {item.q}
                    </motion.button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex h-[30rem] flex-col overflow-hidden rounded-[2rem] bg-ink/90 shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4 text-white">
              <span className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-teal motion-safe:animate-pulse" />
                <span className="font-display text-sm">Journey Further</span>
                <span className="text-xs text-white/60">usually replies honestly</span>
              </span>
              {log.length > 0 && (
                <button type="button" onClick={reset} className="text-xs font-bold text-white/70 underline-offset-4 hover:text-white hover:underline">
                  Start again
                </button>
              )}
            </div>
            <div ref={chat} className="flex flex-1 flex-col gap-3 overflow-y-auto p-5" aria-live="polite" data-lenis-prevent>
              {log.length === 0 && !typing && (
                <p className="m-auto max-w-[24ch] text-center text-base font-bold text-white/50">Go on. Ask the one you actually want to know.</p>
              )}
              <AnimatePresence initial={false}>
                {log.map((line) => (
                  <motion.p
                    key={line.key}
                    layout
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    className={cn(
                      "max-w-[85%] rounded-2xl px-4 py-3 text-base leading-relaxed",
                      line.who === "you" ? "self-end rounded-br-md bg-lime font-bold text-ink" : "self-start rounded-bl-md bg-white text-ink",
                    )}
                  >
                    {line.text}
                  </motion.p>
                ))}
                {typing && <Typing key="typing" />}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <motion.a
            href="#"
            onClick={(e) => e.preventDefault()}
            whileHover={{ scale: 1.05, rotate: -1.5 }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-lg font-extrabold text-lime shadow-lg"
          >
            {hiring.cta.label}
            <ArrowIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.a>
          <span className="text-sm font-bold text-ink/60">{hiring.cta.note}</span>
        </div>
      </div>
    </section>
  );
}
