import { EasterEggs } from "@/components/layout/EasterEggs";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteNav } from "@/components/layout/SiteNav";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ForClients, JoinUs, MostAdmired } from "@/components/external/ExternalParts";
import { Cover } from "@/components/sections/Cover";
import { HighStandards } from "@/components/sections/high-standards/HighStandards";
import { HowWeSucceed } from "@/components/sections/how-we-succeed/HowWeSucceed";
import { ThePromise } from "@/components/sections/promise/ThePromise";
import { Statement } from "@/components/sections/Statement";
import { Open } from "@/components/sections/values/Open";
import { Proactive } from "@/components/sections/values/Proactive";
import { Together } from "@/components/sections/values/Together";
import { WhoWeAre } from "@/components/sections/who-we-are/WhoWeAre";
import { YouBelongHere } from "@/components/sections/you-belong/YouBelongHere";
import { StoriesProvider } from "@/components/stories/StoriesProvider";

export default function Home() {
  return (
    <MotionProvider>
      <SmoothScroll>
        <StoriesProvider>
          <SiteNav />
          <main id="main">
            <Cover />
            <Statement />
            <WhoWeAre />
            <YouBelongHere />
            <HighStandards />
            <HowWeSucceed />
            <Together />
            <Open />
            <Proactive />
            <ThePromise />
            {/* External showcase prototype: Part 6 (Shape the Code) is removed; three new Parts for outside audiences. */}
            <JoinUs />
            <MostAdmired />
            <ForClients />
          </main>
          <SiteFooter />
          {/* Values in the Wild (StoryWall, StoryModal, ShareStoryDialog, AdminBar) is parked for launch; see README. */}
          <EasterEggs />
        </StoriesProvider>
      </SmoothScroll>
    </MotionProvider>
  );
}
