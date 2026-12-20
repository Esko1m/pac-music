import { useRef } from "react";
import { MotionConfig } from "motion/react";
import { PacStyles } from "./ui";
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { ImportDemo } from "./ImportDemo";
import { Formats } from "./Formats";
import { AudioPot } from "./AudioPot";
import { PhoneTour } from "./PhoneTour";
import { StickerWall } from "./StickerWall";
import { Platforms } from "./Platforms";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { KiteString } from "./KiteString";

export default function PacApp() {
  const rootRef = useRef<HTMLDivElement>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={rootRef} className="kt-root relative min-h-screen overflow-x-clip">
        <PacStyles />
        <Nav />
        <main>
          <Hero />
          <ImportDemo />
          <Formats />
          <AudioPot />
          {/* <PhoneTour /> */}
          <StickerWall />
          <Platforms />
          <Faq />
        </main>
        <Footer />
        <KiteString rootRef={rootRef} />
      </div>
    </MotionConfig>
  );
}
