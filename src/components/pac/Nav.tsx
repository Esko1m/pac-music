import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { EASE_OUT, NAV_LINKS } from "./data";
import { PacMark, Magnetic } from "./ui";

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.1 }}
      className="fixed inset-x-0 top-3 z-50 mx-auto max-w-6xl px-4"
    >
      <nav
        aria-label="Primary"
        className={`flex items-center justify-between rounded-full px-4 py-2 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[2.5px] border-[#141217] bg-[#FFF5EA] shadow-[0_6px_0_#141217]"
            : "border-[2.5px] border-transparent bg-transparent"
        }`}
      >
        <a href="#top" className="group flex items-center gap-2.5">
          <PacMark size={30} className="transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:-rotate-14" />
          <span className="kt-display text-[26px] leading-none tracking-tight text-[#141217]">pac</span>
        </a>

        <div className="hidden items-center gap-1 md:flex" onPointerLeave={() => setHovered(null)}>
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onPointerEnter={() => setHovered(l.href)}
              className="relative rounded-full px-4 py-2 text-[15px] font-bold text-[#141217]"
            >
              {hovered === l.href && (
                <motion.span
                  layoutId="pac-nav-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full border-2 border-[#141217] bg-[#FFE15A]"
                />
              )}
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <Magnetic>
            <a
              href="#pac-platforms"
              className="kt-btn inline-flex items-center gap-2 rounded-full bg-[#141217] px-5 py-2.5 text-[15px] font-extrabold text-[#FFF5EA]"
            >
              Get PAC
            </a>
          </Magnetic>
        </div>
      </nav>
    </motion.header>
  );
}
