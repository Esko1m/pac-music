import { useRef, useState } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { Reveal, RollingNumber } from "./ui";

const BUBBLES = [
  { left: "16%", size: 12, dur: "3.6s", delay: "0s" },
  { left: "38%", size: 18, dur: "4.4s", delay: "0.7s" },
  { left: "62%", size: 10, dur: "3.2s", delay: "1.4s" },
  { left: "80%", size: 14, dur: "4.1s", delay: "0.3s" },
  { left: "26%", size: 8, dur: "3.9s", delay: "2.0s" },
];

export function AudioPot() {
  const reduced = useReducedMotion();
  const [lufs, setLufs] = useState(14); // 7 to 18 (represents -18 to -7 LUFS, inverted slider)
  const levelTarget = ((18 - lufs) / 11) * 68 + 12; // 12% to 80%
  const pct = ((18 - lufs) / 11) * 100;
  const boostDb = Math.max(0, Math.round((18 - lufs) * 0.72));
  const headroom = Math.max(1, Math.round(lufs * 0.6));
  const labelMode = lufs <= 8 ? "Very Loud" : lufs <= 11 ? "Loud" : lufs <= 14 ? "Normal" : "Quiet";

  const fillSpring = useSpring(levelTarget, { stiffness: 70, damping: 13 });
  fillSpring.set(levelTarget);

  const tilt = useSpring(0, { stiffness: 120, damping: 6 });
  const lastX = useRef<{ v: number; t: number }>({ v: lufs, t: 0 });
  const settleTimer = useRef<number>(0);

  const handleChange = (nextLufs: number) => {
    const now = performance.now();
    const dt = Math.max(16, now - lastX.current.t);
    const vel = ((lastX.current.v - nextLufs) / dt) * 120;
    lastX.current = { v: nextLufs, t: now };
    setLufs(nextLufs);
    if (!reduced) {
      tilt.set(Math.max(-9, Math.min(9, vel * 2.5)));
      window.clearTimeout(settleTimer.current);
      settleTimer.current = window.setTimeout(() => tilt.set(0), 120);
    }
  };

  return (
    <section id="pac-audio" className="kt-dots relative overflow-hidden bg-[#93EDC3] py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal>
            <span className="kt-sticker-sm inline-block rounded-full bg-[#FFF5EA] px-3.5 py-1 text-xs font-extrabold tracking-[0.12em] uppercase">
              Audio engine
            </span>
            <h2 className="kt-display mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] text-[#141217]">
              Loudness? Already
              <br />
              levelled.
            </h2>
            <p className="mt-5 max-w-md text-[18px] font-medium leading-[1.55] text-[#141217]/85">
              Dial in PAC’s loudness target from Quiet to Very Loud (-7 LUFS). Quiet tracks get boosted cleanly while the built-in limiter keeps every peak distortion-free.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8">
            <div className="kt-sticker rounded-[28px] bg-[#FFF5EA] p-6">
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor="pac-lufs" className="text-sm font-extrabold tracking-wider uppercase text-[#141217]/65">
                  Target loudness · {labelMode}
                </label>
                <span className="kt-display text-3xl text-[#141217]">-{lufs} LUFS</span>
              </div>

              <input
                id="pac-lufs"
                type="range"
                min={7}
                max={18}
                step={1}
                value={25 - lufs}
                onChange={(e) => handleChange(25 - Number(e.target.value))}
                style={{ "--pct": `${pct}%` } as React.CSSProperties}
                className="kt-range mt-4 w-full"
              />

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="kt-sticker-sm rounded-2xl bg-[#DDFAEB] p-4">
                  <div className="text-xs font-extrabold tracking-wider uppercase text-[#141217]/60">Quiet boost</div>
                  <div className="kt-display mt-1 text-2xl sm:text-3xl" aria-live="polite">
                    +<RollingNumber value={String(boostDb)} /> dB
                  </div>
                </div>
                <div className="kt-sticker-sm rounded-2xl bg-[#141217] p-4 text-[#FFF5EA]">
                  <div className="text-xs font-extrabold tracking-wider uppercase text-[#FFF5EA]/65">Peak headroom</div>
                  <div className="kt-display mt-1 text-2xl text-[#93EDC3] sm:text-3xl" aria-live="polite">
                    <RollingNumber value={String(headroom)} /> dB
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="relative flex justify-center lg:col-span-6">
          <div className="relative w-full max-w-[340px]">
            <div className="kt-sticker relative z-10 mx-auto h-8 w-44 rounded-t-2xl bg-[#C6B0FF]" />

            <motion.div
              initial={{ scale: 0.3, rotate: -20, opacity: 0 }}
              whileInView={{ scale: 1, rotate: 6, opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 380, damping: 16 }}
              className="kt-sticker-sm absolute -right-4 -top-5 z-20 rounded-full bg-[#FFE15A] px-4 py-2 text-xs font-extrabold uppercase sm:-right-8"
            >
              No more volume jumps
            </motion.div>

            <div className="kt-sticker relative h-[410px] overflow-hidden rounded-[56px_56px_64px_64px] bg-[#FFF5EA]">
              <motion.div
                style={{
                  height: useSpring(levelTarget, { stiffness: 70, damping: 13 }).get()
                    ? undefined
                    : undefined,
                }}
              />
              <motion.div
                animate={{ height: `${levelTarget}%` }}
                transition={{ type: "spring", stiffness: 70, damping: 13 }}
                className="absolute inset-x-0 bottom-0 bg-[#C6B0FF]"
              >
                <motion.div style={{ rotate: tilt }} className="absolute -top-6 left-[-50%] right-[-50%] h-10 overflow-hidden">
                  <svg viewBox="0 0 400 32" preserveAspectRatio="none" className="kt-wave h-full w-[200%]" style={{ "--dur": "5s" } as React.CSSProperties}>
                    <path d="M0 16 Q 50 4, 100 16 T 200 16 T 300 16 T 400 16 L 400 32 L 0 32 Z" fill="#C6B0FF" />
                  </svg>
                </motion.div>
                <motion.div style={{ rotate: tilt }} className="absolute -top-4 left-[-50%] right-[-50%] h-8 overflow-hidden opacity-60">
                  <svg viewBox="0 0 400 32" preserveAspectRatio="none" className="kt-wave h-full w-[200%]" style={{ "--dur": "3.2s" } as React.CSSProperties}>
                    <path d="M0 16 Q 50 28, 100 16 T 200 16 T 300 16 T 400 16 L 400 32 L 0 32 Z" fill="#A78BFA" />
                  </svg>
                </motion.div>

                {BUBBLES.map((b, i) => (
                  <span
                    key={i}
                    aria-hidden="true"
                    style={{
                      left: b.left,
                      width: b.size,
                      height: b.size,
                      "--dur": b.dur,
                      "--delay": b.delay,
                    } as React.CSSProperties}
                    className="kt-rise absolute bottom-3 rounded-full border-2 border-[#141217]/40 bg-[#FFF5EA]/45"
                  />
                ))}
              </motion.div>

              <div className="relative z-10 flex h-full flex-col items-center justify-between p-6 text-center">
                <span className="kt-sticker-sm rounded-full bg-[#FFF5EA] px-3.5 py-1 text-xs font-extrabold">
                  {labelMode} · -{lufs} LUFS
                </span>
                <div className="rounded-2xl border-2 border-[#141217] bg-[#FFF5EA]/90 px-4 py-2.5">
                  <div className="kt-display text-2xl text-[#141217]">+{boostDb} dB</div>
                  <div className="text-xs font-bold text-[#141217]/75">clean limiter active</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
