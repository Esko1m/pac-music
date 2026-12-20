import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, Disc3, Star } from "lucide-react";
import { EASE_OUT } from "./data";
import { HoloCard } from "./HoloCard";
import { PacSeal, Magnetic } from "./ui";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const hasPointer = useRef(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 120, damping: 16 });
  const py = useSpring(rawY, { stiffness: 120, damping: 16 });

  useAnimationFrame((t) => {
    if (reduced || hasPointer.current) return;
    rawX.set(Math.sin(t / 1500) * 0.22);
    rawY.set(Math.cos(t / 2100) * 0.14);
  });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  const s1x = useTransform(px, [-0.5, 0.5], [18, -18]);
  const s1y = useTransform(py, [-0.5, 0.5], [14, -14]);
  const s2x = useTransform(px, [-0.5, 0.5], [-22, 22]);
  const s2y = useTransform(py, [-0.5, 0.5], [12, -12]);
  const s3x = useTransform(px, [-0.5, 0.5], [14, -14]);

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse" || !ref.current) return;
        hasPointer.current = true;
        const r = ref.current.getBoundingClientRect();
        rawX.set((e.clientX - r.left) / r.width - 0.5);
        rawY.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        hasPointer.current = false;
      }}
      className="kt-dots relative flex min-h-[100svh] items-center overflow-hidden bg-[#C6B0FF] pt-28 pb-20 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        <div className="relative z-10 lg:col-span-6">
          <h1 className="kt-display text-[clamp(3.5rem,9.4vw,7.4rem)] leading-[0.86] text-[#141217]">
            <span className="block overflow-hidden py-1">
              <motion.span
                className="block"
                initial={{ y: "110%", rotate: 6 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{ duration: 0.95, ease: EASE_OUT, delay: 0.2 }}
              >
                Press play.
              </motion.span>
            </span>

            <span className="block overflow-hidden py-1">
              <motion.span
                className="relative inline-block"
                initial={{ y: "110%", rotate: 6 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{ duration: 0.95, ease: EASE_OUT, delay: 0.32 }}
              >
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, ease: EASE_OUT, delay: 1.05 }}
                  style={{ originX: 0 }}
                  className="absolute -inset-x-3 bottom-1 top-2 -z-10 rounded-[20px] bg-[#FFE15A]"
                />
                Zero bloat.
              </motion.span>
            </span>

            <span className="block overflow-hidden py-1">
              <motion.span
                className="block"
                initial={{ y: "110%", rotate: 6 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{ duration: 0.95, ease: EASE_OUT, delay: 0.44 }}
              >
                All yours.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE_OUT, delay: 0.7 }}
            className="mt-7 max-w-md text-[19px] font-medium leading-[1.45] text-[#141217]/90 sm:text-[21px]"
          >
            The native C++20 music player for Windows, Linux, macOS and Android. Stream YouTube Music or MusicBrainz with no account, import Spotify locally, and keep synced lyrics offline.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.85 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="/pacSetup.exe"
                download="pacSetup.exe"
                className="kt-btn inline-flex items-center gap-3 rounded-full bg-[#141217] px-7 py-4 text-[17px] font-extrabold text-[#FFF5EA]"
              >
                Download PAC free <ArrowRight className="h-5 w-5" />
              </a>
            </Magnetic>
            <a
              href="#pac-import"
              className="kt-btn inline-flex items-center gap-2 rounded-full bg-[#FFF5EA] px-6 py-4 text-[17px] font-extrabold text-[#141217]"
            >
              See it work <ArrowDown className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.1 }}
            className="mt-9 flex flex-wrap items-center gap-4 text-[14px] font-bold text-[#141217]/85"
          >
            <div className="flex -space-x-2.5" aria-hidden="true">
              {[
                { l: "W", bg: "#C6B0FF" },
                { l: "L", bg: "#93EDC3" },
                { l: "M", bg: "#FFE15A" },
                { l: "A", bg: "#FF9CC5" },
              ].map((a) => (
                <span
                  key={a.l}
                  style={{ background: a.bg }}
                  className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#141217] text-xs font-extrabold text-[#141217]"
                >
                  {a.l}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-[#FFE15A] text-[#141217]" />
              <span>v0.18.0 · 4 platforms · 0 telemetry</span>
            </span>
          </motion.div>
        </div>

        <motion.div style={{ y: stageY }} className="relative lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotateY: -100, rotateZ: -24, y: 160 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0, rotateZ: -7, y: 0 }}
            transition={{ type: "spring", stiffness: 70, damping: 14, delay: 0.35 }}
            className="relative mx-auto w-full max-w-[440px]"
          >
            <div className="kt-bob" style={{ "--dur": "5s", "--tilt": "1.2deg" } as React.CSSProperties}>
              <HoloCard px={px} py={py} />
            </div>

            <motion.div
              style={{ x: s1x, y: s1y }}
              initial={{ opacity: 0, scale: 0.3, rotate: -24 }}
              animate={{ opacity: 1, scale: 1, rotate: -5 }}
              transition={{ type: "spring", stiffness: 420, damping: 15, delay: 1.25 }}
              className="kt-sticker absolute -left-4 -top-8 z-20 flex items-center gap-3 rounded-2xl bg-[#FFF5EA] px-4 py-3 sm:-left-10"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl border-2 border-[#141217] bg-[#93EDC3]">
                <Disc3 className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <div className="text-[11px] font-extrabold tracking-wider text-[#141217]/60 uppercase">Spotify export</div>
                <div className="text-[15px] font-extrabold">+1,420 liked tracks</div>
              </div>
            </motion.div>

            <motion.div
              style={{ x: s2x, y: s2y }}
              initial={{ opacity: 0, scale: 0.3, rotate: 20 }}
              animate={{ opacity: 1, scale: 1, rotate: 4 }}
              transition={{ type: "spring", stiffness: 420, damping: 15, delay: 1.45 }}
              className="kt-sticker absolute -bottom-12 -left-2 z-20 w-52 rounded-2xl bg-[#FF9CC5] p-3.5 sm:-left-8"
            >
              <div className="flex items-center justify-between text-[11px] font-extrabold tracking-wider uppercase">
                <span>Offline cache</span>
                <span>72%</span>
              </div>
              <div className="mt-1 text-lg font-extrabold leading-none">3.4 GB FLAC</div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full border-2 border-[#141217] bg-[#FFF5EA]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "72%" }}
                  transition={{ duration: 0.9, ease: EASE_OUT, delay: 1.8 }}
                  className="h-full bg-[#141217]"
                />
              </div>
            </motion.div>

            <motion.div
              style={{ x: s3x }}
              initial={{ opacity: 0, scale: 0.3, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: 10 }}
              transition={{ type: "spring", stiffness: 420, damping: 15, delay: 1.65 }}
              className="kt-sticker absolute -bottom-10 -right-2 z-20 grid h-28 w-28 place-items-center rounded-full bg-[#FFE15A] sm:-right-8 sm:h-32 sm:w-32"
              aria-hidden="true"
            >
              <svg viewBox="0 0 120 120" className="kt-spin h-full w-full">
                <defs>
                  <path id="pac-badge-circle" d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" />
                </defs>
                <text className="fill-[#141217] text-[10.5px] font-extrabold tracking-[0.21em] uppercase">
                  <textPath href="#pac-badge-circle">0% telemetry • 4 platforms • </textPath>
                </text>
              </svg>
              <span className="kt-display absolute text-2xl">0%</span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40, y: -30, scale: 0.7 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.9 }}
            className="pointer-events-none absolute -right-2 -top-20 hidden w-28 sm:block lg:-right-6 lg:-top-16"
            aria-hidden="true"
          >
            <div className="kt-bob" style={{ "--dur": "3.4s", "--tilt": "5deg" } as React.CSSProperties}>
              <PacSeal />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
