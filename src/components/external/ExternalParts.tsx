import { chapters } from "@/content/external";
import { Part } from "@/components/layout/Part";
import { AssembleTeam } from "./AssembleTeam";
import { CultureChain } from "./CultureChain";
import { HowYouGrow } from "./HowYouGrow";
import { NoSurprises } from "./NoSurprises";
import { Rituals } from "./Rituals";
import { Scoreboard } from "./Scoreboard";
import { HiddenClientIdeas } from "./HiddenClientIdeas";
import { ChapterOpener } from "./Shared";
import { TheDeal } from "./TheDeal";
import { WhatWeGotWrong } from "./WhatWeGotWrong";

/** Part 6: for candidates deciding whether to apply, or whether to say yes. */
export function JoinUs() {
  const c = chapters.joinUs;
  return (
    <>
      <Part id={c.id}>
        <ChapterOpener {...c} audience="candidates" field="bg-teal" photos={["photos/belong-1", "photos/today-all-hands", "photos/hs-3"]} />
      </Part>
      <TheDeal />
      <HowYouGrow />
      <NoSurprises />
    </>
  );
}

/** Part 7: for the industry, on the road to being the most admired agency. */
export function MostAdmired() {
  const c = chapters.mostAdmired;
  return (
    <>
      <Part id={c.id}>
        <ChapterOpener {...c} audience="industry" field="bg-gold" photos={["photos/front-office", "photos/open-candid-table", "photos/belong-2"]} />
      </Part>
      <Scoreboard />
      <Rituals />
      <WhatWeGotWrong />
    </>
  );
}

/** Part 8: for clients, showing how the culture turns into better work. */
export function ForClients() {
  const c = chapters.forClients;
  return (
    <HiddenClientIdeas id={c.id}>
      <ChapterOpener {...c} audience="clients" field="bg-[#c9c6ff]" photos={["photos/proactive-desk", "photos/via-proactive-clients", "photos/open-candid"]} />
      <CultureChain />
      <AssembleTeam />
    </HiddenClientIdeas>
  );
}
