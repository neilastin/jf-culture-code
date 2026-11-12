import type { ReactNode } from "react";
import { audienceMeta, type Audience } from "@/content/external";
import type { MediaKey } from "@/content/media";
import { cn } from "@/lib/cn";
import { RevealText } from "@/components/motion/RevealText";
import { MediaImage } from "@/components/ui/MediaImage";
import { PageFurniture } from "@/components/ui/PageFurniture";

/** "New idea · For candidates" pill, so the meeting can see which audience each section serves. */
export function AudienceTag({ audience, className }: { audience: Audience; className?: string }) {
  const meta = audienceMeta[audience];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-1.5 text-xs font-extrabold text-ink shadow-sm sm:text-sm",
        meta.tag,
        className,
      )}
    >
      <span className="rounded-full bg-ink px-2 py-0.5 text-[0.65rem] tracking-wide text-white uppercase">New idea</span>
      {meta.label}
    </span>
  );
}

/** Marks prototype claims that still need checking with the People team. */
export function ConfirmChip({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-dashed border-current px-2 py-0.5 text-[0.65rem] font-extrabold tracking-wide uppercase opacity-75",
        className,
      )}
    >
      To confirm
    </span>
  );
}

/** A dashed box standing in for imagery we'd shoot or make, with a note saying what goes there. */
export function ImagePlaceholder({ note, className, tone = "light" }: { note: string; className?: string; tone?: "light" | "dark" }) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed p-4 text-center",
        tone === "light" ? "border-ink/30 bg-ink/[0.04] text-ink/70" : "border-white/35 bg-white/[0.06] text-white/80",
        className,
      )}
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, transparent 0 14px, color-mix(in srgb, currentColor 6%, transparent) 14px 15px)",
      }}
    >
      <p className="max-w-[26ch] text-xs leading-snug font-bold sm:text-sm">
        <span className="mb-1 block text-[0.65rem] tracking-wider uppercase opacity-70">Imagery to create</span>
        {note}
      </p>
    </div>
  );
}

/** Heading block for a new section: audience tag, big display heading and a lead line. */
export function SectionHeading({
  id,
  audience,
  heading,
  lead,
  tone = "light",
  className,
  children,
}: {
  id: string;
  audience: Audience;
  heading: string;
  lead: string;
  tone?: "light" | "dark";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("max-w-4xl", className)}>
      <AudienceTag audience={audience} />
      <RevealText as="h3" id={`${id}-title`} className="font-display mt-5 text-[clamp(2.2rem,6vw,4.75rem)]">
        {heading}
      </RevealText>
      <RevealText className={cn("mt-5 text-lg leading-relaxed sm:text-2xl sm:leading-snug", tone === "light" ? "text-ink/85" : "text-white/85")}>
        {lead}
      </RevealText>
      {children}
    </div>
  );
}

/**
 * Opens one of the new Parts: a bold field of colour with three recycled
 * photos fanned out beside the heading, like a print chapter divider.
 */
export function ChapterOpener({
  id,
  part,
  audience,
  heading,
  lead,
  body,
  photos,
  field,
}: {
  id: string;
  part: string;
  audience: Audience;
  heading: string;
  lead: string;
  body: string;
  photos: [MediaKey, MediaKey, MediaKey];
  field: string;
}) {
  const tilt = ["-rotate-6", "rotate-3", "-rotate-2"];
  const place = ["left-0 top-6 w-[58%]", "right-0 top-0 w-[52%]", "left-[22%] bottom-0 w-[56%]"];
  return (
    <div className={cn("relative isolate overflow-hidden text-ink", field)}>
      <div className="mx-auto max-w-[1400px] px-4 pt-[calc(var(--nav-h)+0.75rem)] pb-16 sm:px-8 lg:pb-24">
        <PageFurniture part={part} tone="dark" />
        <h2 id={`${id}-title`} className="sr-only">
          {heading}
        </h2>
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <AudienceTag audience={audience} className="bg-white" />
            <RevealText as="p" className="font-display mt-6 text-[clamp(2.8rem,8.5vw,7.5rem)]">
              {heading}
            </RevealText>
            <RevealText className="mt-8 max-w-2xl text-xl leading-snug font-bold sm:text-3xl">{lead}</RevealText>
            <RevealText className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/80 sm:text-xl">{body}</RevealText>
          </div>
          <div className="relative mx-auto aspect-[1/0.95] w-full max-w-[560px]" aria-hidden="true">
            {photos.map((p, i) => (
              <div
                key={p}
                className={cn(
                  "absolute aspect-[4/3] overflow-hidden rounded-2xl border-[6px] border-white shadow-2xl transition-transform duration-700 ease-[var(--ease-spring)] hover:z-10 hover:scale-105 hover:rotate-0",
                  tilt[i],
                  place[i],
                )}
              >
                <MediaImage name={p} alt="" fill sizes="(min-width: 1024px) 320px, 60vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
