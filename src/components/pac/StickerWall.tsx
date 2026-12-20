import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { STICKERS } from "./data";
import { Reveal } from "./ui";

export function StickerWall() {
  const boardRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [zMap, setZMap] = useState<Record<number, number>>({});
  const topZ = useRef(10);

  return (
    <section className="kt-dots bg-[#FFE15A] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="kt-sticker-sm inline-block rounded-full bg-[#FFF5EA] px-3.5 py-1 text-xs font-extrabold tracking-[0.12em] uppercase">
              Built in C++20
            </span>
            <h2 className="kt-display mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] text-[#141217]">
              Native pixels,
              <br />
              zero spreadsheets.
            </h2>
          </div>
          <span className="kt-sticker-sm hidden rounded-full bg-[#FFF5EA] px-4 py-2 text-sm font-extrabold md:inline-block">
            Peel them off, move them around
          </span>
        </Reveal>

        <div ref={boardRef} className="relative mt-12 hidden min-h-[540px] md:block">
          {STICKERS.map((s, i) => (
            <motion.div
              key={s.name}
              drag={!reduced}
              dragConstraints={boardRef}
              dragElastic={0.18}
              onPointerDown={() => {
                topZ.current += 1;
                setZMap((m) => ({ ...m, [i]: topZ.current }));
              }}
              initial={{ opacity: 0, scale: 0.3, rotate: s.rotate - 16 }}
              whileInView={{ opacity: 1, scale: 1, rotate: s.rotate }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 340, damping: 15, delay: i * 0.08 }}
              whileHover={{ scale: 1.04, rotate: 0, y: -6 }}
              whileDrag={{ scale: 1.1, rotate: s.rotate * 0.3, boxShadow: "12px 16px 0 #141217" }}
              style={{
                left: s.pos.left,
                top: s.pos.top,
                background: s.color,
                zIndex: zMap[i] || i + 1,
              }}
              className={`kt-sticker absolute cursor-grab active:cursor-grabbing ${
                s.shape === "circle"
                  ? "flex h-64 w-64 flex-col items-center justify-center rounded-full p-7 text-center"
                  : "w-72 rounded-[26px] p-6"
              }`}
            >
              <p className="text-[15px] font-bold leading-[1.45] text-[#141217]">“{s.quote}”</p>
              <div className="mt-3 text-xs font-extrabold tracking-wider uppercase text-[#141217]/65">
                {s.name} · {s.role}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:hidden">
          {STICKERS.map((s) => (
            <div key={s.name} style={{ background: s.color }} className="kt-sticker rounded-[24px] p-5">
              <p className="text-[15px] font-bold leading-[1.45] text-[#141217]">“{s.quote}”</p>
              <div className="mt-3 text-xs font-extrabold tracking-wider uppercase text-[#141217]/65">
                {s.name} · {s.role}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
