import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { EASE_OUT, FORMATS } from "./data";
import { Reveal, RollingNumber } from "./ui";

const MARGIN_BADGES = [
  { label: "OPUS", code: "OPUS", pos: "left-6 top-16", dur: "4.4s", tilt: "-6deg" },
  { label: "FLAC", code: "FLAC", pos: "right-8 top-24", dur: "5.2s", tilt: "5deg" },
  { label: "ALAC", code: "ALAC", pos: "left-12 bottom-20", dur: "4.8s", tilt: "4deg" },
  { label: "LRC", code: "LRC", pos: "right-10 bottom-16", dur: "5.4s", tilt: "-4deg" },
];

export function Formats() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [idx, setIdx] = useState(0);
  const userPicked = useRef(false);

  useEffect(() => {
    if (!inView || userPicked.current) return;
    const id = window.setInterval(() => {
      if (!userPicked.current) setIdx((i) => (i + 1) % FORMATS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [inView]);

  const fmt = FORMATS[idx];

  return (
    <section ref={ref} id="pac-formats" className="kt-dots relative overflow-hidden bg-[#C6B0FF] py-24 sm:py-32">
      {MARGIN_BADGES.map((b) => (
        <button
          key={b.code}
          onClick={() => {
            userPicked.current = true;
            const found = FORMATS.findIndex((c) => c.code === b.code);
            if (found >= 0) setIdx(found);
          }}
          style={{ "--dur": b.dur, "--tilt": b.tilt } as React.CSSProperties}
          className={`kt-bob kt-sticker absolute hidden h-20 w-20 place-items-center rounded-full bg-[#FFF5EA] text-lg font-extrabold transition-transform duration-200 hover:scale-112 lg:grid ${b.pos}`}
        >
          {b.label}
        </button>
      ))}

      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <span className="kt-sticker-sm inline-block rounded-full bg-[#FFF5EA] px-3.5 py-1 text-xs font-extrabold tracking-[0.12em] uppercase">
            Catalog
          </span>
          <h2 className="kt-display mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] text-[#141217]">
            No account?
            <br />
            Still everything.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[18px] font-medium leading-[1.55] text-[#141217]/85">
            Search songs, albums, artists and playlists, with a best-result card and results that update as you type. The whole YouTube Music catalog is there without an account, and every song is pinned to exactly that recording.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="kt-sticker mx-auto max-w-2xl rounded-[32px] bg-[#FFF5EA] p-6 sm:p-10">
            <div className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#141217]/55">
              {fmt.name}
            </div>

            <div className="kt-display mt-3 text-[clamp(2.8rem,7vw,4.75rem)] leading-none text-[#141217]" aria-live="polite">
              <RollingNumber value={fmt.bitrate.toLocaleString("en-US")} />
              <span className="ml-2 text-[0.45em]">{fmt.unit.trim()}</span>
            </div>

            <div
              role="radiogroup"
              aria-label="Audio format"
              className="mt-7 inline-flex flex-wrap justify-center gap-1.5 rounded-full border-2 border-[#141217] bg-[#ECE3FF] p-1.5"
            >
              {FORMATS.map((c, i) => {
                const active = i === idx;
                return (
                  <button
                    key={c.code}
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      userPicked.current = true;
                      setIdx(i);
                    }}
                    className="relative rounded-full px-4 py-2 text-sm font-extrabold text-[#141217]"
                  >
                    {active && (
                      <motion.span
                        layoutId="pac-fmt-pill"
                        style={{ background: c.color }}
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full border-2 border-[#141217]"
                      />
                    )}
                    <span className="relative z-10">{c.code}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 h-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={fmt.code}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                  className="text-sm font-bold text-[#141217]/70"
                >
                  {fmt.note}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 text-left sm:grid-cols-3">
          {[
            {
              title: "Spotify export",
              sub: "Import your Spotify library from Spotify's data export: liked songs, playlists, albums and artists",
            },
            {
              title: "YouTube Music",
              sub: "YouTube Music: albums, full discographies, moods and the home feed",
            },
            {
              title: "MusicBrainz",
              sub: "Or the open MusicBrainz catalog, switched any time in Settings",
            },
          ].map((s) => (
            <div
              key={s.title}
              className="kt-sticker rounded-[24px] bg-[#FFF5EA] px-5 py-6 transition-transform duration-200 hover:-translate-y-1 hover:-rotate-1"
            >
              <div className="kt-display text-2xl text-[#141217]">{s.title}</div>
              <div className="mt-2 text-sm font-bold leading-snug text-[#141217]/75">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
