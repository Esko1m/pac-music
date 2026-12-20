import { useState } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";

const TRACKS = [
  { title: "Nights", artist: "Frank Ocean", time: "03:18", total: "05:07", pct: 65, codec: "OPUS 256 KBPS" },
  { title: "Pink + White", artist: "Frank Ocean", time: "01:44", total: "03:04", pct: 56, codec: "FLAC 24-BIT" },
  { title: "White Ferrari", artist: "Frank Ocean", time: "02:38", total: "04:08", pct: 64, codec: "ALAC LOSSLESS" },
];

export function HoloCard({
  px,
  py,
  compact = false,
}: {
  px: MotionValue<number>;
  py: MotionValue<number>;
  compact?: boolean;
}) {
  const [playing, setPlaying] = useState(true);
  const [trackIdx, setTrackIdx] = useState(0);
  const track = TRACKS[trackIdx];

  const rotateY = useTransform(px, [-0.5, 0.5], [-24, 24]);
  const rotateX = useTransform(py, [-0.5, 0.5], [18, -18]);
  const bgPos = useTransform([px, py], ([x, y]: number[]) => `${55 + x * 22}% ${40 + y * 20}%`);
  const foilFilter = useTransform(px, [-0.5, 0.5], ["hue-rotate(-40deg) saturate(2.1)", "hue-rotate(40deg) saturate(2.1)"]);
  const shine = useTransform([px, py], ([x, y]: number[]) => {
    const lx = 50 + x * 80;
    const ly = 50 + y * 80;
    return `radial-gradient(circle at ${lx}% ${ly}%, rgba(255,255,255,.78) 0%, rgba(255,255,255,.2) 26%, transparent 62%)`;
  });
  const stripePos = useTransform(px, [-0.5, 0.5], ["0% 0%", "80% 40%"]);
  const shadowX = useTransform(px, [-0.5, 0.5], [30, -30]);
  const shadowY = useTransform(py, [-0.5, 0.5], [22, -16]);

  return (
    <div className="relative" style={{ perspective: 1100 }}>
      <motion.div
        style={{ x: shadowX, y: shadowY }}
        className="pointer-events-none absolute inset-x-4 -bottom-6 h-10 rounded-full bg-[#141217]/35 blur-xl"
        aria-hidden="true"
      />

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          aspectRatio: "1.42",
          borderRadius: "28px",
        }}
        className="kt-sticker relative w-full overflow-hidden bg-[#ECE3FF]"
      >
        {/* Holographic foil base */}
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: "url(/images/kite/card.webp)",
            backgroundSize: "300% auto",
            backgroundPosition: bgPos,
            filter: foilFilter,
          }}
        />
        <motion.div
          className="absolute inset-0 opacity-55 mix-blend-color-dodge"
          style={{
            backgroundImage:
              "repeating-linear-gradient(115deg, rgba(255,156,197,.65) 0 18px, rgba(255,225,90,.65) 18px 36px, rgba(147,237,195,.65) 36px 54px, rgba(154,209,255,.65) 54px 72px, rgba(198,176,255,.65) 72px 90px)",
            backgroundSize: "220% 220%",
            backgroundPosition: stripePos,
          }}
        />
        <motion.div className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: shine }} />
        <motion.div className="pointer-events-none absolute inset-0 opacity-60 mix-blend-overlay" style={{ background: shine }} />

        {/* Music player print */}
        <div className={`relative z-10 flex h-full flex-col justify-between text-[#141217] ${compact ? "p-4" : "p-5 sm:p-6"}`}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center overflow-hidden rounded-full border-2 border-[#141217] bg-[#FFF5EA] p-0.5">
                <img src="/images/pac-logo.png" alt="" className="h-full w-full object-contain mix-blend-multiply" />
              </span>
              <span className={`kt-display leading-none ${compact ? "text-xl" : "text-2xl"}`}>pac</span>
            </div>
            <span className="rounded-full border-2 border-[#141217] bg-[#FFF5EA]/90 px-3 py-0.5 text-[11px] font-extrabold tracking-[0.12em] uppercase">
              {playing ? "Now playing" : "Paused"}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Spinning vinyl disc */}
            <div
              className={`relative grid h-20 w-20 shrink-0 place-items-center rounded-full border-[2.5px] border-[#141217] bg-[#141217] shadow-[2px_3px_0_#141217] sm:h-24 sm:w-24 ${
                playing ? "kt-spin" : ""
              }`}
              aria-hidden="true"
            >
              <div className="h-[78%] w-[78%] rounded-full border border-[#FFF5EA]/20" />
              <div className="absolute h-[54%] w-[54%] rounded-full border border-[#FFF5EA]/20" />
              <div className="absolute grid h-9 w-9 place-items-center overflow-hidden rounded-full border-2 border-[#141217] bg-[#FFF5EA] p-1">
                <img src="/images/pac-logo.png" alt="" className="h-full w-full object-contain mix-blend-multiply" />
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <div className="truncate text-xl font-extrabold leading-tight sm:text-2xl">{track.title}</div>
              <div className="mt-0.5 truncate text-sm font-bold text-[#141217]/75">{track.artist}</div>
              <div className="mt-2 inline-block rounded-full border-2 border-[#141217] bg-[#93EDC3]/90 px-2.5 py-0.5 text-[10px] font-extrabold tracking-[0.12em] uppercase">
                {track.codec}
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[11px] font-extrabold tabular-nums">
              <span>{track.time}</span>
              <span>{track.total}</span>
            </div>
            <div className="mt-1.5 h-2.5 overflow-hidden rounded-full border-2 border-[#141217] bg-[#FFF5EA]/85">
              <div className="h-full bg-[#141217]" style={{ width: `${track.pct}%` }} />
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-[11px] font-extrabold tracking-[0.12em] uppercase">LRCLIB · Synced</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous track"
                  onClick={() => setTrackIdx((i) => (i - 1 + TRACKS.length) % TRACKS.length)}
                  className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#141217] bg-[#FFF5EA] transition-transform active:translate-y-0.5"
                >
                  <SkipBack className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label={playing ? "Pause track" : "Play track"}
                  onClick={() => setPlaying((p) => !p)}
                  className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#141217] bg-[#FFE15A] transition-transform active:translate-y-0.5"
                >
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
                </button>
                <button
                  type="button"
                  aria-label="Next track"
                  onClick={() => setTrackIdx((i) => (i + 1) % TRACKS.length)}
                  className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#141217] bg-[#FFF5EA] transition-transform active:translate-y-0.5"
                >
                  <SkipForward className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
