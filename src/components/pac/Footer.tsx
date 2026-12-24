import { useRef, useState } from "react";
import { motion, useAnimationFrame, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { COLORS, EASE_OUT } from "./data";
import { PacSeal, Magnetic } from "./ui";

const LETTERS = ["p", "a", "c"];
const LETTER_COLORS = [COLORS.tang, COLORS.butter, COLORS.mint];

const COLUMNS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Local import", href: "#pac-import" },
      { label: "Native codecs", href: "#pac-formats" },
      { label: "Audio engine", href: "#pac-audio" },
      { label: "Download", href: "#pac-platforms" },
    ],
  },
  {
    title: "Platforms",
    links: [
      { label: "Windows x64 Installer", href: "/pacSetup.exe" },
      { label: "macOS Apple Silicon (.dmg)", href: "/pac-0.18.0-arm64.dmg" },
      { label: "Android arm64 (.apk)", href: "/pac-0.18.0-android.apk" },
    ],
  },
];

export function Footer() {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const kiteRef = useRef<HTMLDivElement>(null);
  const stringRef = useRef<SVGPathElement>(null);
  const [hoveredLetter, setHoveredLetter] = useState<number | null>(null);

  useAnimationFrame((t) => {
    if (reduced || !stageRef.current || !kiteRef.current || !stringRef.current) return;
    const w = stageRef.current.clientWidth;
    const h = stageRef.current.clientHeight;
    const p = (t % 11000) / 11000;
    const kx = (-0.12 + p * 1.2) * w;
    const ky = h * 0.34 + Math.sin(p * Math.PI * 3) * (h * 0.14);
    const rot = Math.sin(p * Math.PI * 4) * 12;
    kiteRef.current.style.transform = `translate3d(${kx.toFixed(1)}px, ${ky.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
    const cx = (kx + 20) * 0.45;
    const cy = h * 0.85;
    stringRef.current.setAttribute("d", `M 0 ${h} Q ${cx.toFixed(1)} ${cy.toFixed(1)}, ${(kx + 45).toFixed(1)} ${(ky + 75).toFixed(1)}`);
  });

  return (
    <footer className="relative overflow-hidden rounded-t-[48px] bg-[#141217] pt-20 pb-10 text-[#FFF5EA]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="kt-display text-[clamp(3rem,7vw,5.4rem)] leading-[0.88]">
              Go fly
              <br />
              with <span className="text-[#C6B0FF]">pac.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[17px] font-medium text-[#FFF5EA]/75">
              Download PAC in seconds. Your first album can play before your coffee cools.
            </p>
            <div className="mt-7">
              <Magnetic>
                <a
                  href="/pacSetup.exe"
                  download="pacSetup.exe"
                  className="inline-flex items-center gap-2.5 rounded-full border-[2.5px] border-[#FFF5EA] bg-[#C6B0FF] px-7 py-4 text-[16px] font-extrabold text-[#141217] shadow-[0_5px_0_#FFF5EA] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-1"
                >
                  Get PAC free <ArrowRight className="h-4 w-4" />
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 lg:col-span-7">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <div className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#FFF5EA]/50">
                  {col.title}
                </div>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        target={l.external ? "_blank" : undefined}
                        rel={l.external ? "noreferrer" : undefined}
                        className="inline-block text-[15px] font-bold text-[#FFF5EA]/85 transition-[transform,color] duration-150 hover:translate-x-1 hover:text-[#93EDC3]"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div ref={stageRef} className="relative mt-14 overflow-hidden pt-6 pb-4">
          <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <path ref={stringRef} fill="none" stroke="#FFF5EA" strokeOpacity="0.4" strokeWidth="2" />
          </svg>

          <div ref={kiteRef} className="pointer-events-none absolute left-0 top-0 z-20 w-20 sm:w-24" aria-hidden="true">
            <PacSeal />
          </div>

          <div className="kt-display relative z-10 flex select-none justify-center leading-[0.82] text-[#C6B0FF]" style={{ fontSize: "clamp(7rem, 33vw, 28rem)" }}>
            {LETTERS.map((ch, i) => (
              <motion.span
                key={i}
                initial={{ y: 90, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: EASE_OUT, delay: i * 0.07 }}
                onPointerEnter={() => setHoveredLetter(i)}
                onPointerLeave={() => setHoveredLetter(null)}
                animate={
                  hoveredLetter === i
                    ? { y: "-10%", rotate: i % 2 === 0 ? -6 : 6, color: LETTER_COLORS[(i + 1) % LETTER_COLORS.length] }
                    : { y: 0, rotate: 0, color: COLORS.tang }
                }
                className="inline-block cursor-pointer"
              >
                {ch}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#FFF5EA]/15 pt-6 text-xs font-medium text-[#FFF5EA]/60">
          <span>© 2026 PAC. Open source MIT. Not affiliated with Spotify, YouTube, or Google.</span>
          <a
            href="https://github.com/Esko1m"
            target="_blank"
            rel="noreferrer"
            className="text-[#FFF5EA]/75 no-underline transition-colors hover:text-[#C6B0FF] hover:underline"
          >
            Dev · github.com/Esko1m
          </a>
        </div>
      </div>
    </footer>
  );
}
