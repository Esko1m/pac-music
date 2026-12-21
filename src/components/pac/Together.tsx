import { Smartphone, Sparkles, Users } from "lucide-react";
import { COLORS } from "./data";
import { Reveal } from "./ui";

const TOGETHER_CARDS = [
  {
    title: "Listen together",
    body: "Start a session and share the invite link: your friends hear the same song at the same moment. End-to-end encrypted, no account required. Guests add songs; podcasts and radio are shared too.",
    icon: Users,
    bg: COLORS.paper,
    badge: COLORS.mint,
    tilt: -1.5,
  },
  {
    title: "Blend",
    body: "One shared playlist from your taste and a friend's, with a match percentage. You see exactly what is shared before anything is sent.",
    icon: Sparkles,
    bg: COLORS.lilacSoft,
    badge: COLORS.butter,
    tilt: 0.5,
  },
  {
    title: "Remote from your phone",
    body: "Scan a QR code and control PAC from your phone's browser on the same Wi-Fi: playback, volume, queue, search and your library. Nothing to install.",
    icon: Smartphone,
    bg: COLORS.mintSoft,
    badge: COLORS.pink,
    tilt: 1.5,
  },
] as const;

export function Together() {
  return (
    <section id="pac-together" className="kt-dots bg-[#FFE15A] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <span className="kt-sticker-sm inline-block rounded-full bg-[#FFF5EA] px-3.5 py-1 text-xs font-extrabold tracking-[0.12em] uppercase">
            Together
          </span>
          <h2 className="kt-display mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] text-[#141217]">
            Music is better with someone.
            <br />
            No server needed.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {TOGETHER_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delay={i * 0.08}>
                <article
                  style={{ background: card.bg, transform: `rotate(${card.tilt}deg)` }}
                  className="kt-sticker flex h-full flex-col justify-between rounded-[28px] p-7 transition-transform duration-200 hover:translate-y-[-6px] hover:rotate-0"
                >
                  <div>
                    <span
                      style={{ background: card.badge }}
                      className="kt-sticker-sm grid h-12 w-12 place-items-center rounded-2xl text-[#141217]"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="kt-display mt-5 text-3xl text-[#141217]">{card.title}</h3>
                    <p className="mt-3 text-[16px] font-medium leading-[1.55] text-[#141217]/80">
                      {card.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
