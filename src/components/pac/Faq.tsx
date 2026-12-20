import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { COLORS, FAQS } from "./data";
import { Reveal } from "./ui";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-[#FFF5EA] py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <span className="kt-sticker-sm inline-block rounded-full bg-[#FFE15A] px-3.5 py-1 text-xs font-extrabold tracking-[0.12em] uppercase">
              Questions
            </span>
            <h2 className="kt-display mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] text-[#141217]">
              Fair questions.
            </h2>
            <p className="mt-4 max-w-sm text-[17px] font-medium text-[#141217]/75">
              Everything you need to know about catalogs, local imports, and offline playback.
            </p>
          </Reveal>
        </div>

        <div className="space-y-3.5 lg:col-span-7">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            const panelId = `pac-faq-panel-${i}`;
            return (
              <div
                key={item.q}
                style={{ background: isOpen ? item.tint : COLORS.paper }}
                className="kt-sticker overflow-hidden rounded-[22px] transition-colors duration-250"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-[18px] font-extrabold text-[#141217]">{item.q}</span>
                  <motion.span
                    animate={{
                      rotate: isOpen ? 135 : 0,
                      backgroundColor: isOpen ? COLORS.ink : COLORS.paper,
                      color: isOpen ? COLORS.paper : COLORS.ink,
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="kt-sticker-sm grid h-9 w-9 shrink-0 place-items-center rounded-full"
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-[16px] font-medium leading-[1.55] text-[#141217]/80">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
