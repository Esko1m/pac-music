import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Disc3, Music2, Smartphone, Sparkles } from "lucide-react";
import { PHONE_STEPS, type PhoneScreenId } from "./data";

function PhoneScreen({ id }: { id: PhoneScreenId }) {
  const [frozen, setFrozen] = useState(false);

  if (id === "home") {
    return (
      <div className="flex h-full flex-col justify-between bg-[#FFF5EA] p-[7cqw] text-[#141217]">
        <div>
          <div className="flex items-center justify-between">
            <span className="kt-display text-[8cqw]">pac</span>
            <span className="rounded-full border border-[#141217] bg-[#93EDC3] px-[3cqw] py-[1cqw] text-[4cqw] font-extrabold">
              C++20
            </span>
          </div>
          <div className="mt-[4cqw] text-[4.5cqw] font-extrabold uppercase text-[#141217]/55">Library</div>
          <div className="kt-display text-[11cqw] leading-none">1,420</div>
          <div className="mt-[3cqw] flex gap-[2cqw]">
            {["OPUS", "FLAC", "LRC"].map((t) => (
              <span key={t} className="rounded-full border border-[#141217] bg-[#ECE3FF] px-[2.8cqw] py-[0.8cqw] text-[3.6cqw] font-extrabold">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex h-[18cqw] items-end gap-[2cqw]">
          {[42, 74, 58, 92, 66, 84, 50].map((h, i) => (
            <motion.span
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: i * 0.05 }}
              className="flex-1 rounded-t-[2cqw] border border-[#141217] bg-[#C6B0FF]"
            />
          ))}
        </div>

        <div className="space-y-[2cqw]">
          {[
            { t: "Instant Crush", s: "Daft Punk · Opus" },
            { t: "Daylist · Night", s: "24 tracks · Local" },
          ].map((r, i) => (
            <motion.div
              key={r.t}
              initial={{ x: -12, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.12 + i * 0.08 }}
              className="flex items-center justify-between rounded-[3cqw] border border-[#141217] bg-white px-[3cqw] py-[2cqw]"
            >
              <div>
                <div className="text-[4.2cqw] font-extrabold leading-tight">{r.t}</div>
                <div className="text-[3.4cqw] text-[#141217]/60">{r.s}</div>
              </div>
              <Music2 className="h-[5cqw] w-[5cqw]" />
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "lyrics") {
    return (
      <div className="relative flex h-full flex-col justify-between bg-[#ECE3FF] p-[7cqw] text-[#141217]">
        <div>
          <span className="rounded-full border border-[#141217] bg-[#FFF5EA] px-[3cqw] py-[1cqw] text-[3.8cqw] font-extrabold">
            LRCLIB · Word Sync
          </span>
          <div className="kt-display mt-[4cqw] text-[9cqw] leading-[0.95]">Midnight Signal</div>
        </div>

        <div className="space-y-[3cqw]">
          <p className="text-[4.8cqw] font-extrabold leading-[1.3]">
            <span className="rounded bg-[#FFE15A] px-[1.5cqw]">Every pixel</span> drawn natively
          </p>
          <p className="text-[4.4cqw] font-bold text-[#141217]/60">Zero Chromium overhead</p>
        </div>

        <motion.div
          initial={{ scale: 2.4, rotate: -30, opacity: 0 }}
          animate={{ scale: 1, rotate: -12, opacity: 1 }}
          transition={{ type: "spring", stiffness: 360, damping: 16 }}
          className="self-end rounded-[3cqw] border-2 border-[#141217] bg-[#93EDC3] px-[4cqw] py-[1.5cqw] text-[5cqw] font-black uppercase"
        >
          SYNCED
        </motion.div>
      </div>
    );
  }

  if (id === "automix") {
    return (
      <div className="flex h-full flex-col items-center justify-between bg-[#DDFAEB] p-[7cqw] text-center text-[#141217]">
        <div className="text-[4cqw] font-extrabold uppercase tracking-wider">AutoMix · 124 BPM</div>
        <div className="relative grid h-[38cqw] w-[38cqw] place-items-center">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#FFF5EA" strokeWidth="10" />
            <motion.circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#C6B0FF"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={251.3}
              initial={{ strokeDashoffset: 251.3 }}
              animate={{ strokeDashoffset: 251.3 * 0.28 }}
              transition={{ duration: 1.2 }}
            />
          </svg>
          <div className="kt-display absolute text-[9cqw]">8A</div>
        </div>
        <div className="rounded-[3cqw] border border-[#141217] bg-[#FFF5EA] px-[4cqw] py-[2cqw] text-[4cqw] font-extrabold">
          Bassline swap on downbeat
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between bg-[#141217] p-[7cqw] text-[#FFF5EA]">
      <div className="flex items-center justify-between">
        <span className="text-[4cqw] font-extrabold uppercase tracking-wider">QR Remote</span>
        <Smartphone className="h-[5cqw] w-[5cqw] text-[#93EDC3]" />
      </div>

      <motion.div
        initial={{ rotateY: 90 }}
        animate={{ rotateY: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        className={`rounded-[5cqw] border-2 border-[#FFF5EA] p-[5cqw] transition-all ${
          frozen ? "bg-neutral-700 grayscale" : "bg-[#C6B0FF] text-[#141217]"
        }`}
      >
        <div className="flex items-center justify-between">
          <Disc3 className="h-[7cqw] w-[7cqw]" />
          <Sparkles className="h-[5cqw] w-[5cqw]" />
        </div>
        <div className="kt-display mt-[4cqw] text-[7cqw]">Living Room</div>
        <div className="text-[3.6cqw] font-bold opacity-80">Chromecast · Wi-Fi Sync</div>
      </motion.div>

      <button
        onClick={() => setFrozen((f) => !f)}
        className="rounded-full border-2 border-[#FFF5EA] bg-[#FFF5EA] py-[2.5cqw] text-[4.2cqw] font-extrabold text-[#141217]"
      >
        {frozen ? "Resume cast" : "Pause remote"}
      </button>
    </div>
  );
}

export function PhoneTour() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(3, Math.max(0, Math.floor(v * 4)));
    setStep(idx);
  });

  const active = PHONE_STEPS[step];
  const tilt = step % 2 === 0 ? -2.5 : 2.5;

  return (
    <section className="bg-[#FFF5EA] py-20 lg:py-0">
      <div ref={containerRef} className="lg:h-[400vh]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:sticky lg:top-0 lg:h-screen lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-6 flex flex-wrap gap-2 lg:hidden">
              {PHONE_STEPS.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setStep(i)}
                  className={`rounded-full border-2 border-[#141217] px-3.5 py-1.5 text-xs font-extrabold ${
                    i === step ? "bg-[#141217] text-[#FFF5EA]" : "bg-[#FFF5EA] text-[#141217]"
                  }`}
                >
                  {s.kicker}
                </button>
              ))}
            </div>

            <div className="space-y-5">
              {PHONE_STEPS.map((s, i) => {
                const isOn = i === step;
                return (
                  <button
                    key={s.id}
                    onClick={() => setStep(i)}
                    className={`block w-full text-left transition-opacity duration-300 ${
                      isOn ? "opacity-100" : "opacity-32 hover:opacity-65"
                    }`}
                  >
                    <div className="text-xs font-extrabold tracking-[0.12em] uppercase">{s.kicker}</div>
                    <div className="kt-display mt-1 text-2xl sm:text-3xl">{s.title}</div>
                    <AnimatePresence initial={false}>
                      {isOn && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4 }}
                          className="overflow-hidden pt-2 text-[16px] font-medium leading-[1.5] text-[#141217]/80"
                        >
                          {s.body}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center lg:col-span-7">
            <motion.div
              animate={{ rotate: tilt }}
              transition={{ type: "spring", stiffness: 180, damping: 20 }}
              className="kt-sticker relative w-full max-w-[430px] overflow-hidden rounded-[36px] bg-[#C6B0FF]"
            >
              <img
                src="/images/kite/hand.webp"
                alt="Hand holding phone running PAC"
                className="block h-auto w-full select-none"
              />
              <div
                className="kt-screen absolute overflow-hidden bg-[#FFF5EA]"
                style={{
                  top: "8.9%",
                  left: "34.2%",
                  width: "39.9%",
                  height: "66.4%",
                  borderRadius: "13cqw",
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ y: "18%", scale: 0.96, opacity: 0 }}
                    animate={{ y: "0%", scale: 1, opacity: 1 }}
                    exit={{ y: "-10%", scale: 0.94, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 210, damping: 24 }}
                    className="h-full w-full"
                  >
                    <PhoneScreen id={active.id} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
