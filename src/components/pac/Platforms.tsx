import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { PLATFORM_PLANS } from "./data";
import { Magnetic, Reveal } from "./ui";

export function Platforms() {
  const win = PLATFORM_PLANS[0];

  return (
    <section id="pac-platforms" className="bg-[#FFF5EA] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="text-center">
          <span className="kt-sticker-sm inline-block rounded-full bg-[#ECE3FF] px-3.5 py-1 text-xs font-extrabold tracking-[0.12em] uppercase">
            Download v0.18.0
          </span>
          <h2 className="kt-display mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] text-[#141217]">
            Download for Windows.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[18px] font-medium text-[#141217]/75">
            Free, open source, and per-user. No admin rights or account needed to start.
          </p>
        </Reveal>

        <div className="mx-auto mt-12 max-w-md">
          <motion.article
            initial={{ rotate: -1 }}
            whileHover={{ rotate: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            style={{ background: "#ECE3FF" }}
            className="kt-sticker relative flex flex-col justify-between rounded-[30px] p-7"
          >
            <div>
              <h3 className="kt-display text-3xl text-[#141217]">{win.name}</h3>
              <p className="mt-1 text-sm font-bold text-[#141217]/70">{win.sub}</p>

              <div className="mt-6">
                <div className="kt-display text-4xl text-[#141217]">{win.installerLabel}</div>
                <div className="mt-1 text-xs font-extrabold tracking-wider uppercase text-[#141217]/65">
                  {win.installerNote}
                </div>
              </div>

              <ul className="mt-6 space-y-2.5">
                {win.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[15px] font-bold text-[#141217]">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 border-[#141217] bg-[#FFF5EA]">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Magnetic className="w-full">
                <a
                  href={win.href}
                  download="pacSetup.exe"
                  style={{ background: win.ctaBg, color: win.ctaFg }}
                  className="kt-btn flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[15px] font-extrabold"
                >
                  Download {win.installerLabel} <ArrowRight className="h-4 w-4" />
                </a>
              </Magnetic>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
