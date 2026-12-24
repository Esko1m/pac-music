import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { COLORS, PLATFORM_PLANS } from "./data";
import { Magnetic, Reveal } from "./ui";

const MACOS_CARD = {
  name: "macOS",
  sub: "Apple Silicon (arm64) · .dmg",
  installerLabel: "pac-0.18.0-arm64.dmg",
  shortLabel: "macOS .dmg",
  installerNote: "Drag PAC to Applications",
  bg: COLORS.paper,
  ctaBg: COLORS.ink,
  ctaFg: COLORS.paper,
  tilt: 0,
  href: "/pac-0.18.0-arm64.dmg",
  downloadName: "pac-0.18.0-arm64.dmg",
  features: [
    "Native Apple Silicon C++20 build",
    "Synced word-by-word lyrics & karaoke",
    "Offline downloads with SponsorBlock",
    "In-app one-click updates",
  ],
};

const ANDROID_CARD = {
  name: "Android",
  sub: "Android 10 or newer · arm64",
  installerLabel: "pac-0.18.0-android.apk",
  shortLabel: "Android .apk",
  installerNote: "Direct APK · in-app auto updates",
  bg: COLORS.mintSoft,
  ctaBg: COLORS.ink,
  ctaFg: COLORS.paper,
  tilt: 1.5,
  href: "/pac-0.18.0-android.apk",
  downloadName: "pac-0.18.0-android.apk",
  features: [
    "Native C++20 Android NDK engine",
    "Offline downloads with SponsorBlock",
    "Synced word-by-word lyrics & karaoke",
    "Import my_spotify_data.zip on phone",
  ],
};

export function Platforms() {
  const win = PLATFORM_PLANS[0];
  const cards = [
    {
      ...win,
      bg: COLORS.lilacSoft,
      tilt: -1.5,
      shortLabel: win.installerLabel,
      downloadName: "pacSetup.exe",
    },
    MACOS_CARD,
    ANDROID_CARD,
  ];

  return (
    <section id="pac-platforms" className="bg-[#FFF5EA] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="text-center">
          <span className="kt-sticker-sm inline-block rounded-full bg-[#ECE3FF] px-3.5 py-1 text-xs font-extrabold tracking-[0.12em] uppercase">
            Download v0.18.0
          </span>
          <h2 className="kt-display mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] text-[#141217]">
            Pick your platform.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[18px] font-medium text-[#141217]/75">
            Free, open source, and per-user. No admin rights or account needed to start.
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-6xl gap-6 lg:grid-cols-3">
          {cards.map((card) => (
            <motion.article
              key={card.name}
              initial={{ rotate: card.tilt }}
              whileHover={{ rotate: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              style={{ background: card.bg }}
              className="kt-sticker relative flex flex-col justify-between rounded-[30px] p-7"
            >
              <div>
                <h3 className="kt-display text-3xl text-[#141217]">{card.name}</h3>
                <p className="mt-1 text-sm font-bold text-[#141217]/70">{card.sub}</p>

                <div className="mt-6">
                  <div className="kt-display text-4xl text-[#141217]">{card.shortLabel}</div>
                  <div className="mt-1 text-xs font-extrabold tracking-wider uppercase text-[#141217]/65">
                    {card.installerNote}
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5">
                  {card.features.map((f) => (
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
                    href={card.href}
                    download={card.downloadName}
                    style={{ background: card.ctaBg, color: card.ctaFg }}
                    className="kt-btn flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[15px] font-extrabold"
                  >
                    Download {card.shortLabel} <ArrowRight className="h-4 w-4" />
                  </a>
                </Magnetic>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
