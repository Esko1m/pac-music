import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Check, Eye, Send, Sparkles } from "lucide-react";
import { COLORS, EASE_OUT, SPRING_POP } from "./data";
import { Reveal, RollingNumber } from "./ui";

const SOURCES = [
  {
    id: "spotify",
    name: "my_spotify_data.zip",
    meta: "Spotify export",
    trackCount: 1420,
    display: "1,420 tracks",
    item: "Liked songs, 18 playlists & 64 albums",
    tint: COLORS.mint,
  },
  {
    id: "m3u8",
    name: "friday-night-house.m3u8",
    meta: "Playlist file",
    trackCount: 84,
    display: "84 tracks",
    item: "Smart reorder by BPM & musical key",
    tint: COLORS.lilac,
  },
  {
    id: "flac",
    name: "Discovery (FLAC)",
    meta: "Local folder",
    trackCount: 14,
    display: "14 lossless",
    item: "FLAC 24-bit · tags & covers embedded",
    tint: COLORS.butter,
  },
] as const;

type Phase = "idle" | "flying" | "matching" | "ready";

const COINS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  dx: (i % 4) * 18 - 28,
  dy: Math.floor(i / 4) * 14 - 14,
  rot: (i % 2 === 0 ? 1 : -1) * (240 + i * 35),
}));

export function ImportDemo() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(stageRef, { once: true, amount: 0.55 });

  const [sourceIdx, setSourceIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [indexedTotal, setIndexedTotal] = useState(12480);
  const [coinBurst, setCoinBurst] = useState(0);
  const [balancePop, setBalancePop] = useState(0);
  const userTouched = useRef(false);
  const timers = useRef<number[]>([]);

  const source = SOURCES[sourceIdx];

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const runImport = (fromUser = true) => {
    if (fromUser) userTouched.current = true;
    clearTimers();
    if (reduced) {
      setPhase("ready");
      setIndexedTotal((b) => b + source.trackCount);
      return;
    }
    setPhase("flying");
    timers.current.push(
      window.setTimeout(() => setPhase("matching"), 650),
      window.setTimeout(() => {
        setPhase("ready");
        setCoinBurst((k) => k + 1);
      }, 1450),
      window.setTimeout(() => {
        setIndexedTotal((b) => b + source.trackCount);
        setBalancePop((k) => k + 1);
      }, 2250),
    );
  };

  useEffect(() => {
    if (!inView || userTouched.current) return;
    const t = window.setTimeout(() => {
      if (!userTouched.current) runImport(false);
    }, 1400);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  useEffect(() => clearTimers, []);

  const stepIndex = phase === "idle" ? -1 : phase === "flying" ? 0 : phase === "matching" ? 1 : 2;

  return (
    <section id="pac-import" className="bg-[#FFF5EA] py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <span className="kt-sticker-sm inline-block rounded-full bg-[#FFE15A] px-3.5 py-1 text-xs font-extrabold tracking-[0.12em] uppercase">
              Local import
            </span>
            <h2 className="kt-display mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] text-[#141217]">
              Your library,
              <br />
              on your device.
            </h2>
          </Reveal>

          <div className="mt-8 space-y-4">
            {[
              {
                label: "Bring your Spotify library",
                sub: "Ask Spotify for your data and pick the my_spotify_data.zip it sends you: your liked songs, playlists, saved albums and followed artists are matched in the catalog and added to your library. Nothing is sent to Spotify.",
                icon: Send,
              },
              {
                label: "Downloads for offline",
                sub: "A download keeps the song's original audio inside PAC and plays without internet, with its synced lyrics. The non-music parts (SponsorBlock) are skipped offline too.",
                icon: Eye,
              },
              {
                label: "Very loud",
                sub: "A fourth volume level next to Quiet, Normal and Loud: -7 LUFS. Quiet songs get up to 8 dB louder, and the limiter keeps their peaks clean.",
                icon: Check,
              },
            ].map((s, i) => {
              const active = stepIndex >= i;
              const Icon = s.icon;
              return (
                <div key={s.label} className="flex items-start gap-4">
                  <motion.span
                    animate={
                      active
                        ? {
                            scale: [1, 1.18, 1],
                            rotate: [0, -8, 0],
                            backgroundColor: i === 2 ? COLORS.mint : COLORS.ink,
                            color: i === 2 ? COLORS.ink : COLORS.paper,
                          }
                        : { scale: 1, backgroundColor: COLORS.paper, color: COLORS.ink }
                    }
                    transition={{ duration: 0.4, ease: EASE_OUT }}
                    className="kt-sticker-sm grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.span>
                  <div>
                    <div className="text-[16px] font-extrabold">{s.label}</div>
                    <div className="text-[14px] font-medium text-[#141217]/65">{s.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div ref={stageRef} className="lg:col-span-7">
          <div className="kt-sticker kt-dots relative overflow-hidden rounded-[36px] bg-[#ECE3FF] p-5 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#141217]/60">Pick a source</div>
                <div role="radiogroup" aria-label="Import source" className="mt-2 flex flex-wrap gap-2">
                  {SOURCES.map((c, i) => {
                    const selected = i === sourceIdx;
                    return (
                      <button
                        key={c.id}
                        role="radio"
                        aria-checked={selected}
                        onClick={() => {
                          userTouched.current = true;
                          clearTimers();
                          setSourceIdx(i);
                          setPhase("idle");
                        }}
                        className={`relative rounded-full border-2 border-[#141217] px-3.5 py-1.5 text-sm font-extrabold transition-colors ${
                          selected ? "text-[#FFF5EA]" : "bg-[#FFF5EA] text-[#141217]"
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="pac-src-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                            className="absolute inset-0 -z-0 rounded-full bg-[#141217]"
                          />
                        )}
                        <span className="relative z-10">{c.meta}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <motion.div
                key={balancePop}
                animate={balancePop ? { scale: [1, 1.08, 1], rotate: [0, -2, 0] } : {}}
                transition={SPRING_POP}
                className="kt-sticker-sm rounded-2xl bg-[#FFF5EA] px-4 py-2.5 text-right"
              >
                <div className="text-[11px] font-extrabold tracking-wider uppercase text-[#141217]/60">
                  Library · On-Device
                </div>
                <div className="kt-display text-2xl sm:text-3xl" aria-live="polite">
                  <RollingNumber value={indexedTotal.toLocaleString("en-US")} />
                </div>
              </motion.div>
            </div>

            <div className="relative mt-7 flex min-h-[270px] items-center justify-center">
              <AnimatePresence>
                {coinBurst > 0 &&
                  !reduced &&
                  COINS.map((c) => (
                    <motion.span
                      key={`${coinBurst}-${c.id}`}
                      aria-hidden="true"
                      initial={{ x: c.dx, y: c.dy + 40, scale: 0, opacity: 1, rotate: 0 }}
                      animate={{
                        x: [c.dx, c.dx * 1.4, 210],
                        y: [c.dy + 40, c.dy - 90, -145],
                        scale: [0, 1.25, 0.6],
                        rotate: c.rot,
                        opacity: [0, 1, 1, 0],
                      }}
                      transition={{
                        duration: 0.8,
                        delay: c.id * 0.05,
                        x: { ease: [0.55, 0, 0.75, 0.35], duration: 0.8, delay: c.id * 0.05 },
                        y: { ease: [0.2, 0.85, 0.3, 1], duration: 0.8, delay: c.id * 0.05 },
                      }}
                      className="pointer-events-none absolute z-30 grid h-8 w-8 place-items-center rounded-full border-2 border-[#141217] bg-[#FFE15A] text-sm font-black shadow-[2px_2px_0_#141217]"
                    >
                      ♪
                    </motion.span>
                  ))}
              </AnimatePresence>

              <AnimatePresence mode="wait">
                {(phase === "idle" || phase === "flying") && (
                  <motion.div
                    key={source.id}
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={
                      phase === "flying"
                        ? { x: 420, y: -260, rotate: 28, scale: 0.4, opacity: 0 }
                        : { opacity: 1, y: 0, scale: 1, rotate: -1 }
                    }
                    transition={
                      phase === "flying"
                        ? { duration: 0.65, ease: [0.5, 0, 0.75, 0] }
                        : { duration: 0.35, ease: EASE_OUT }
                    }
                    className="kt-sticker w-full max-w-md overflow-hidden rounded-[24px] bg-[#FFF5EA]"
                  >
                    <div
                      style={{ background: source.tint }}
                      className="flex items-center justify-between border-b-[2.5px] border-[#141217] px-5 py-3"
                    >
                      <span className="text-xs font-extrabold tracking-wider uppercase">Import #0142 · Local</span>
                      <span className="text-xs font-extrabold">{source.meta}</span>
                    </div>
                    <div className="p-5">
                      <div className="text-xs font-extrabold tracking-wider uppercase text-[#141217]/55">Source file</div>
                      <div className="mt-0.5 truncate text-xl font-extrabold">{source.name}</div>
                      <div className="mt-1 text-sm font-medium text-[#141217]/70">{source.item}</div>
                      <div className="mt-4 flex items-end justify-between border-t-2 border-dashed border-[#141217]/20 pt-4">
                        <span className="text-xs font-extrabold tracking-wider uppercase text-[#141217]/55">Tracks</span>
                        <span className="kt-display text-3xl sm:text-4xl">{source.display}</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {phase === "matching" && (
                  <motion.div
                    key="matching"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    className="kt-sticker flex items-center gap-3 rounded-full bg-[#FFF5EA] px-6 py-4 text-lg font-extrabold"
                  >
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                      className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#141217] bg-[#FFE15A]"
                    >
                      <Sparkles className="h-4 w-4" />
                    </motion.span>
                    Matching {source.name} locally…
                  </motion.div>
                )}

                {phase === "ready" && (
                  <motion.div
                    key="ready"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-4 text-center"
                  >
                    <div className="kt-sticker flex items-center gap-3 rounded-full bg-[#93EDC3] px-6 py-4 text-lg font-extrabold">
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 500, damping: 14 }}
                        className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#141217] bg-[#FFF5EA]"
                      >
                        <Check className="h-5 w-5" />
                      </motion.span>
                      Added {source.display} offline
                    </div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.4, rotate: -14 }}
                      animate={{ opacity: 1, scale: 1, rotate: -2 }}
                      transition={{ type: "spring", stiffness: 420, damping: 15, delay: 0.15 }}
                      className="kt-sticker-sm rounded-2xl bg-[#FFE15A] px-4 py-2.5 text-sm font-extrabold"
                    >
                      SponsorBlock intros skipped · .lrc lyrics synced
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-4 flex justify-center">
              <button
                onClick={() => {
                  if (phase === "ready") {
                    userTouched.current = true;
                    setSourceIdx((i) => (i + 1) % SOURCES.length);
                    setPhase("idle");
                  } else {
                    runImport(true);
                  }
                }}
                className="kt-btn inline-flex items-center gap-2 rounded-full bg-[#C6B0FF] px-7 py-3.5 text-[16px] font-extrabold text-[#141217]"
              >
                {phase === "ready" ? "Import another" : "Import library"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
