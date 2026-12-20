"use client"

// PAC Landing — a focused, bloat-free landing page for PAC, a free,
// open-source native C++20 music player for Windows, Linux, macOS and Android.

import * as React from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger)

export type PacLink = { label: string; href?: string; external?: boolean }

export type PacScenario = {
  label: string
  prompt: string
  reply: string
  replyLink?: PacLink | null
  nowPlaying: string
}

export type PacLogoStyle = "script" | "badge" | "heavy" | "round" | "mono" | "serif"

export type PacLogo = {
  name: string
  style?: PacLogoStyle
  color?: string
}

export type PacOsId = "win" | "mac" | "linux" | "android"

export type PacDownloadOption = {
  os: PacOsId
  name: string
  req: string
  primaryLabel: string
  primaryHref: string
  secondary?: { label: string; href: string }[]
  commandLabel: string
  command: string
  note: string
}

export type PacImages = {
  hero?: string
  cta?: string
}

export type PacPaletteName = "fog" | "ember" | "volt"

export type PacPalette = {
  bg: string
  night: string
  accent: string
  agent: string
  ridges: [string, string, string, string, string, string]
}

export type PacPaletteInput = {
  bg?: string
  night?: string
  accent?: string
  agent?: string
  ridges?: string[]
}

export type PacLandingProps = {
  brand?: string
  version?: string
  repoUrl?: string
  releasesUrl?: string
  coffeeUrl?: string
  nav?: PacLink[]
  hero?: {
    badge?: string
    title: string[]
    subtitle: string
    cta?: string
    scenarios: PacScenario[]
  }
  logos?: {
    label: string
    items: PacLogo[]
  }
  cta?: {
    kicker?: string
    title: string
    text: string
    action: string
    assurances: string[]
    downloads: PacDownloadOption[]
  }
  footer?: {
    tagline: string
    links: PacLink[]
    finePrint: string
  }
  images?: PacImages
  palette?: PacPaletteName | PacPaletteInput
  scheme?: "auto" | "light" | "dark"
  className?: string
}

const PALETTES: Record<PacPaletteName, PacPalette> = {
  fog: {
    bg: "#f7f7f5",
    night: "#0c0d0d",
    accent: "#e4572e",
    agent: "#2a6ee0",
    ridges: ["#c9d3dc", "#e7d9cc", "#a9b8b4", "#86998f", "#5f776c", "#3c5148"],
  },
  ember: {
    bg: "#f8f5f0",
    night: "#100d0b",
    accent: "#d9480f",
    agent: "#0f7c6e",
    ridges: ["#f2c8a0", "#f6e2c8", "#d59b86", "#b9767a", "#8a5868", "#4f3646"],
  },
  volt: {
    bg: "#f7f7f5",
    night: "#0c0d0c",
    accent: "#ddff47",
    agent: "#2a6ee0",
    ridges: ["#c8d1c4", "#dde3d5", "#9fb09c", "#748772", "#4c5c4a", "#2b362a"],
  },
}

function resolvePalette(p?: PacPaletteName | PacPaletteInput): PacPalette {
  const base = PALETTES.ember
  if (!p) return base
  if (typeof p === "string") return PALETTES[p] || base
  return {
    bg: p.bg || base.bg,
    night: p.night || base.night,
    accent: p.accent || base.accent,
    agent: p.agent || base.agent,
    ridges:
      p.ridges && p.ridges.length >= 6
        ? (p.ridges.slice(0, 6) as PacPalette["ridges"])
        : base.ridges,
  }
}

const DEFAULT_PROPS: Required<
  Pick<
    PacLandingProps,
    | "brand"
    | "version"
    | "repoUrl"
    | "releasesUrl"
    | "coffeeUrl"
    | "nav"
    | "hero"
    | "logos"
    | "cta"
    | "footer"
  >
> = {
  brand: "PAC",
  version: "v0.18.0",
  repoUrl: "https://github.com/shadesofdeath/pac",
  releasesUrl: "https://github.com/shadesofdeath/pac/releases/latest",
  coffeeUrl: "https://buymeacoffee.com/berkayay",
  nav: [
    { label: "Features", href: "#top" },
    { label: "Platforms", href: "#platforms" },
    { label: "Download", href: "#download" },
  ],
  hero: {
    badge: "PAC v0.18.0 · Native C++20 Music Player",
    title: ["All your music,", "native and light"],
    subtitle:
      "Browse YouTube Music or MusicBrainz without an account, import your Spotify library locally, and listen offline with synced lyrics and AutoMix.",
    cta: "Download PAC",
    scenarios: [
      {
        label: "Catalog",
        prompt: "Search albums, full discographies & moods with no sign-in",
        reply:
          "Matched official recording in Opus (up to 256 kbps with Max quality). Zero ads, zero telemetry.",
        replyLink: { label: "Download PAC", href: "#download" },
        nowPlaying: "Opus 256 kbps · Zero telemetry",
      },
      {
        label: "Spotify Import",
        prompt: "Drop my_spotify_data.zip to bring liked songs & playlists",
        reply:
          "Indexed liked tracks, playlists & albums locally. Nothing is ever sent to Spotify.",
        replyLink: { label: "Download PAC", href: "#download" },
        nowPlaying: "On-device import · 100% local",
      },
      {
        label: "Synced Lyrics",
        prompt: "Open full-screen karaoke with word-by-word timing",
        reply:
          "Loaded syllable-synced lyrics from LRCLIB & Apple Music with inline translation.",
        replyLink: { label: "Download PAC", href: "#download" },
        nowPlaying: "Karaoke mode · Word sync active",
      },
      {
        label: "Offline",
        prompt: "Download playlists with SponsorBlock segments skipped",
        reply:
          "Saved original audio + .lrc lyrics inside PAC. Intros and sponsor reads stay skipped offline.",
        replyLink: { label: "Download PAC", href: "#download" },
        nowPlaying: "Offline ready · SponsorBlock active",
      },
    ],
  },
  logos: {
    label: "Native on four platforms · Built for open catalogs & local libraries",
    items: [
      { name: "Windows 11", style: "serif", color: "#7a2e1d" },
      { name: "Linux GTK4", style: "round", color: "#0f7c6e" },
      { name: "macOS", style: "mono", color: "#5b3a8c" },
      { name: "Android", style: "script", color: "#b4471f" },
      { name: "MusicBrainz", style: "badge", color: "#d9480f" },
      { name: "LRCLIB", style: "heavy", color: "#151515" },
    ],
  },
  cta: {
    kicker: "Get PAC",
    title: "Two clicks\nand it plays",
    text: "Pick your system. No admin rights required, and no account needed to start.",
    action: "Download PAC",
    assurances: ["Open source C++20", "Zero telemetry", "No account needed"],
    downloads: [
      {
        os: "win",
        name: "Windows",
        req: "Windows 10 (1809+) or 11 · 64-bit",
        primaryLabel: "Download Setup (.exe)",
        primaryHref: "https://github.com/shadesofdeath/pac/releases/latest",
        secondary: [{ label: "Portable .zip", href: "https://github.com/shadesofdeath/pac/releases/latest" }],
        commandLabel: "Scoop",
        command: "scoop bucket add pac https://github.com/shadesofdeath/pac; scoop install pac/pac",
        note: "Setup installs per-user with no admin rights. Portable unzips and runs anywhere.",
      },
      {
        os: "mac",
        name: "macOS",
        req: "macOS 26+ · Apple Silicon",
        primaryLabel: "Download .dmg",
        primaryHref: "https://github.com/shadesofdeath/pac/releases/latest",
        commandLabel: "DMG",
        command: "open PAC-*.dmg",
        note: "Drag PAC to Applications. First launch: System Settings → Privacy & Security → Open Anyway.",
      },
      {
        os: "linux",
        name: "Linux",
        req: "x86_64 · Ubuntu, Debian, or Flatpak",
        primaryLabel: "Download Flatpak",
        primaryHref: "https://github.com/shadesofdeath/pac/releases/latest",
        secondary: [
          { label: ".deb Ubuntu 24.04", href: "https://github.com/shadesofdeath/pac/releases/latest" },
          { label: "AppImage", href: "https://github.com/shadesofdeath/pac/releases/latest" },
        ],
        commandLabel: "Flatpak",
        command: "flatpak install --user ./PAC-*-x86_64.flatpak",
        note: "Native GTK4 + GLib build. Notifies you automatically when a new release is out.",
      },
      {
        os: "android",
        name: "Android",
        req: "Android 10+ · arm64",
        primaryLabel: "Download .apk",
        primaryHref: "https://github.com/shadesofdeath/pac/releases/latest",
        commandLabel: "ADB",
        command: "adb install PAC-arm64.apk",
        note: "Open the .apk on your phone. Future updates install directly from inside PAC.",
      },
    ],
  },
  footer: {
    tagline: "PAC — a free, open-source native music player for Windows, Linux, macOS and Android.",
    links: [
      { label: "GitHub", href: "https://github.com/shadesofdeath/pac", external: true },
      { label: "Releases", href: "https://github.com/shadesofdeath/pac/releases", external: true },
      { label: "Issues", href: "https://github.com/shadesofdeath/pac/issues", external: true },
      { label: "Buy me a coffee", href: "https://buymeacoffee.com/berkayay", external: true },
    ],
    finePrint: "PAC is an independent open-source project and is not affiliated with Spotify, YouTube, or Google.",
  },
}

// ---------- Helpers ----------

function useReducedMotion() {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(mq.matches)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])
  return reduced
}

function ridgePath(seed: number, base: number, amp: number, w = 1600, h = 900) {
  let d = `M 0 ${h}`
  const steps = 16
  for (let i = 0; i <= steps; i++) {
    const x = (w / steps) * i
    const y =
      base +
      Math.sin(i * 0.55 + seed * 1.7) * amp +
      Math.cos(i * 1.15 - seed * 0.9) * (amp * 0.45)
    d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return `${d} L ${w} ${h} Z`
}

// ---------- Primitives ----------

function PacMark({ size = 22 }: { size?: number }) {
  return (
    <svg className="pac-svg" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
      <circle cx="16" cy="24.5" r="4.8" />
      <circle cx="16" cy="14.5" r="3.5" opacity=".78" />
      <circle cx="16" cy="6.8" r="2.2" opacity=".52" />
    </svg>
  )
}

type PacIconName = "arrow" | "download" | "check" | "copy" | "close" | "menu" | "github" | "coffee"

function Icon({ name, size = 16 }: { name: PacIconName; size?: number }) {
  const common = {
    className: "pac-svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  }
  switch (name) {
    case "arrow":
      return <svg {...common}><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
    case "download":
      return <svg {...common}><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" /></svg>
    case "check":
      return <svg {...common}><path d="m5 12 5 5L20 7" /></svg>
    case "copy":
      return <svg {...common}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
    case "close":
      return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>
    case "menu":
      return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
    case "coffee":
      return <svg {...common}><path d="M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" /><path d="M6 2v3M10 2v3M14 2v3" /></svg>
    case "github":
      return (
        <svg className="pac-svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
      )
  }
}

function Pill({
  label,
  href,
  onClick,
  lg,
  light,
  icon,
}: {
  label: string
  href?: string
  onClick?: (e: React.MouseEvent) => void
  lg?: boolean
  light?: boolean
  icon?: PacIconName
}) {
  const ref = React.useRef<HTMLElement | null>(null)
  const move = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width - 0.5) * 6
    const y = ((e.clientY - r.top) / r.height - 0.5) * 5
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
  }
  const leave = () => {
    if (ref.current) ref.current.style.transform = ""
  }

  const cls = "pac-pill" + (lg ? " is-lg" : "") + (light ? " is-light" : "")
  const inner = (
    <>
      {icon && <Icon name={icon} size={lg ? 16 : 14} />}
      <span className="pac-roll" data-t={label}>
        <span>{label}</span>
      </span>
    </>
  )

  if (href) {
    return (
      <a
        ref={(n) => { ref.current = n }}
        className={cls}
        href={href}
        onClick={onClick}
        onPointerMove={move}
        onPointerLeave={leave}
      >
        {inner}
      </a>
    )
  }
  return (
    <button
      ref={(n) => { ref.current = n }}
      type="button"
      className={cls}
      onClick={onClick}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      {inner}
    </button>
  )
}

function Vista({
  src,
  tones,
  className,
  vistaRef,
  children,
}: {
  src?: string
  tones: string[]
  className?: string
  vistaRef?: React.RefObject<HTMLDivElement | null>
  children?: React.ReactNode
}) {
  return (
    <div ref={vistaRef} className={"pac-vista" + (className ? " " + className : "")}>
      <div className="pac-vista-media">
        <svg className="pac-ridges" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {tones.map((tone, i) => (
            <path key={i} d={ridgePath(i + 1, 220 + i * 95, 42 + i * 8)} fill={tone} />
          ))}
        </svg>
        {src && (
          <img
            className="pac-img"
            src={src}
            alt=""
            onLoad={(e) => {
              e.currentTarget.dataset.ok = "true"
            }}
          />
        )}
      </div>
      <div className="pac-vista-shade" aria-hidden="true" />
      {children}
    </div>
  )
}

// ---------- CSS ----------

const PAC_CSS = `
.pac-root{
  --pac-bg:var(--pac-day,#f8f5f0);
  --pac-ink:#111211;
  --pac-mute:#5c5f5b;
  --pac-faint:#878a86;
  --pac-line:rgba(17,18,17,.1);
  --pac-soft:#ebebe8;
  --pac-card:#fff;
  --pac-card-ink:#151615;
  --pac-card-mute:#686b67;
  --pac-card-line:rgba(0,0,0,.08);
  --pac-card-soft:#f1f1ef;
  --pac-dark:#0b0b0c;
  --pac-serif:"Instrument Serif","Newsreader","Iowan Old Style",Georgia,serif;
  --pac-sans:"Inter","Inter Variable",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  --pac-mono:"JetBrains Mono","SF Mono",ui-monospace,Menlo,Consolas,monospace;
  --pac-in:24px;
  --pac-r:14px;
  --pac-ease:cubic-bezier(.22,1,.36,1);
  position:relative;
  background:var(--pac-bg);
  color:var(--pac-ink);
  font-family:var(--pac-sans);
  font-size:15px;
  line-height:1.5;
  overflow-x:clip;
  -webkit-font-smoothing:antialiased;
  isolation:isolate;
}
.pac-root[data-scheme=dark],:where(.dark) .pac-root[data-scheme=auto]{
  --pac-bg:var(--pac-night,#100d0b);
  --pac-ink:#efeeea;
  --pac-mute:#a5a7a2;
  --pac-faint:#7d807b;
  --pac-line:rgba(255,255,255,.1);
  --pac-soft:#1d1f1e;
  --pac-card:#151716;
  --pac-card-ink:#f0efeb;
  --pac-card-mute:#a3a5a0;
  --pac-card-line:rgba(255,255,255,.08);
  --pac-card-soft:#202221;
  color-scheme:dark;
}
.pac-root :where(*,*::before,*::after){box-sizing:border-box}
.pac-root :where(h1,h2,h3,p,ol,ul,figure,blockquote){margin:0;padding:0}
.pac-root :where(ol,ul){list-style:none}
.pac-root :where(a){color:inherit;text-decoration:none}
.pac-root :where(button){font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:inherit}
.pac-root :where(a,button,input,[tabindex]):focus-visible{outline:2px solid var(--pac-agent);outline-offset:3px;border-radius:8px}
.pac-root [data-sec]{scroll-margin-top:72px}
.pac-svg{display:block;max-width:none;flex:none}
.pac-kicker{display:inline-flex;align-items:center;gap:8px;font:500 12px/1.3 var(--pac-mono);letter-spacing:.01em;color:var(--pac-mute)}
.pac-kicker::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--pac-accent)}

/* Nav */
.pac-nav{position:sticky;top:0;z-index:40;height:64px;display:flex;align-items:center;gap:20px;padding:0 28px;transition:background-color .35s,box-shadow .35s}
.pac-nav.is-scrolled{background:color-mix(in oklab,var(--pac-bg) 84%,transparent);-webkit-backdrop-filter:blur(14px) saturate(1.3);backdrop-filter:blur(14px) saturate(1.3);box-shadow:0 1px 0 var(--pac-line)}
.pac-brand{display:inline-flex;align-items:center;gap:8px;font-size:18px;font-weight:600;letter-spacing:-.01em;min-width:120px}
.pac-brand .pac-svg{transition:transform .4s var(--pac-ease)}
.pac-brand:hover .pac-svg{transform:rotate(-6deg)}
.pac-links{position:relative;display:flex;align-items:center;gap:4px;margin-left:40px;margin-right:auto}
.pac-links::before{content:"";position:absolute;top:0;left:0;height:36px;width:var(--pac-lw,0px);transform:translateX(var(--pac-lx,0px));border-radius:999px;background:var(--pac-soft);opacity:var(--pac-lo,0);transition:transform .35s var(--pac-ease),width .35s var(--pac-ease),opacity .2s}
.pac-link{position:relative;height:36px;display:inline-flex;align-items:center;padding:0 16px;font-size:14px;color:var(--pac-mute);border-radius:999px;transition:color .2s}
.pac-link:hover{color:var(--pac-ink)}
.pac-nav-end{display:flex;align-items:center;gap:20px}
.pac-signin{font-size:14px;color:var(--pac-mute);transition:color .2s}
.pac-signin:hover{color:var(--pac-ink)}
.pac-burger{display:none;width:36px;height:36px;border-radius:999px;align-items:center;justify-content:center;background:var(--pac-soft)}

/* Pill */
.pac-pill{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:36px;padding:0 16px;border-radius:999px;background:var(--pac-ink);color:var(--pac-bg);font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;transition:background-color .25s,box-shadow .25s;box-shadow:0 1px 2px rgba(0,0,0,.06)}
.pac-pill.is-lg{height:44px;padding:0 20px;font-size:15px}
.pac-pill.is-light{background:#fff;color:#111}
.pac-roll{position:relative;display:inline-block;overflow:hidden;height:1.3em;line-height:1.3em}
.pac-roll>span{display:block;transition:transform .45s var(--pac-ease)}
.pac-roll::after{content:attr(data-t);position:absolute;left:0;top:100%;transition:transform .45s var(--pac-ease)}
.pac-pill:hover .pac-roll>span,.pac-pill:hover .pac-roll::after{transform:translateY(-100%)}

/* Hero */
.pac-hero{padding:48px 0 0}
.pac-hero-copy{display:flex;flex-direction:column;align-items:center;text-align:center;padding:0 20px}
.pac-badge{display:inline-flex;align-items:center;gap:8px;height:28px;padding:0 12px;border-radius:999px;background:var(--pac-soft);font:400 12px/1.3 var(--pac-mono);letter-spacing:.01em;color:var(--pac-mute);margin-bottom:24px;transition:background-color .2s,color .2s}
.pac-badge:hover{background:color-mix(in oklab,var(--pac-soft) 70%,var(--pac-ink) 8%);color:var(--pac-ink)}
.pac-badge-dot{width:6px;height:6px;border-radius:50%;background:var(--pac-accent)}
.pac-title{font-family:var(--pac-serif);font-weight:400;font-size:clamp(46px,7.4vw,78px);line-height:1.02;letter-spacing:-.03em;color:var(--pac-ink)}
.pac-line{display:block;overflow:hidden;padding:0 .06em .1em;margin-bottom:-.1em}
.pac-line-in{display:inline-block}
.pac-sub{margin-top:24px;max-width:44ch;font-size:15.5px;line-height:1.8;color:var(--pac-mute)}
.pac-hero-cta{margin-top:24px}
.pac-hero-stage{margin-top:72px;position:relative}
.pac-vista{position:relative;overflow:hidden;border-radius:14px;background:#33403f;isolation:isolate;contain:paint}
.pac-vista.pac-hero-vista{min-height:540px;border-radius:0;clip-path:inset(0 var(--pac-in) round var(--pac-r))}
.pac-vista-media{position:absolute;inset:0}
.pac-ridges,.pac-img{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover}
.pac-img{opacity:0;transition:opacity 1.1s ease}
.pac-img[data-ok=true]{opacity:1}
.pac-vista-shade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(8,12,18,.04) 30%,rgba(8,12,18,.34))}

.pac-chat{position:relative;z-index:2;min-height:540px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:72px 20px 88px}
.pac-b{display:flex;gap:12px;border-radius:12px;font-size:13.5px;line-height:1.6;box-shadow:0 24px 50px -24px rgba(0,0,0,.55),0 2px 6px -2px rgba(0,0,0,.18);max-width:300px;width:100%}
.pac-b-dot{width:7px;height:7px;border-radius:50%;flex:none;margin-top:.62em}
.pac-b-alert{background:var(--pac-dark);color:#f2f2ef;padding:14px 20px 14px 16px;margin-left:108px}
.pac-b-alert .pac-b-dot{background:var(--pac-accent)}
.pac-b-agent{background:#fff;color:#151515;padding:16px 20px 16px 16px;margin-right:60px}
.pac-b-agent .pac-b-dot{background:var(--pac-agent)}
.pac-b-link{display:inline-flex;align-items:center;gap:4px;margin-top:8px;color:var(--pac-agent);font-weight:500}
.pac-b-link:hover{text-decoration:underline;text-underline-offset:3px}
.pac-np-pill{display:inline-flex;align-items:center;gap:10px;padding:8px 14px;border-radius:999px;background:rgba(11,11,12,.78);color:#f5f5f2;border:1px solid rgba(255,255,255,.14);font:500 12px/1 var(--pac-mono);backdrop-filter:blur(10px)}
.pac-eq{display:inline-flex;align-items:flex-end;gap:2.5px;height:13px}
.pac-eq i{width:2.5px;background:var(--pac-accent);border-radius:2px;animation:pac-eq 1s ease-in-out infinite}
.pac-eq i:nth-child(2){animation-delay:.2s}
.pac-eq i:nth-child(3){animation-delay:.45s}
.pac-eq i:nth-child(4){animation-delay:.15s}
.pac-chips{position:absolute;left:0;right:0;bottom:20px;z-index:3;display:flex;justify-content:center;flex-wrap:wrap;gap:8px;padding:0 16px}
.pac-chip{height:32px;padding:0 14px;border-radius:999px;background:rgba(11,11,12,.68);color:rgba(255,255,255,.84);border:1px solid rgba(255,255,255,.18);font-size:13px;font-weight:500;backdrop-filter:blur(8px);transition:background-color .2s,color .2s,border-color .2s}
.pac-chip:hover{color:#fff;border-color:rgba(255,255,255,.42)}
.pac-chip.is-on{background:#fff;color:#111;border-color:#fff}

/* Logos */
.pac-logos{padding:56px 24px}
.pac-logos-wrap{max-width:1080px;margin:0 auto;text-align:center}
.pac-logos-label{font:400 12px/1.4 var(--pac-mono);letter-spacing:.01em;color:var(--pac-faint);margin-bottom:24px}
.pac-logos-row{display:flex;flex-wrap:wrap;justify-content:center;gap:16px 36px;align-items:center}
.pac-wm{font-size:18px;color:var(--pac-mute);opacity:.88;transition:opacity .2s,color .2s}
.pac-wm:hover{opacity:1;color:var(--pac-ink)}
.pac-wm.is-heavy{font-weight:600;letter-spacing:-.02em}
.pac-wm.is-mono{font-family:var(--pac-mono);font-size:14px;letter-spacing:.01em}
.pac-wm.is-serif{font-family:var(--pac-serif);font-size:22px}
.pac-wm.is-round{font-weight:500;letter-spacing:0}
.pac-wm.is-badge{font:500 12px/1 var(--pac-mono);padding:6px 12px;border-radius:999px;border:1px solid var(--pac-line)}

/* Night CTA */
.pac-cta-sec{padding:24px 24px 96px}
.pac-cta-vista{max-width:1120px;margin:0 auto;border-radius:20px;padding:72px 36px;color:#f5f4f0;text-align:center}
.pac-cta-in{position:relative;z-index:2;max-width:580px;margin:0 auto;display:flex;flex-direction:column;align-items:center}
.pac-h2{font-family:var(--pac-serif);font-weight:400;font-size:clamp(36px,5vw,56px);line-height:1.05;letter-spacing:-.025em;margin-top:12px}
.pac-assurances{margin-top:24px;display:flex;flex-wrap:wrap;justify-content:center;gap:12px 20px;font:400 12px/1 var(--pac-mono);color:rgba(255,255,255,.74)}

/* Footer */
.pac-foot{padding:52px 24px 28px;border-top:1px solid var(--pac-line)}
.pac-foot-in{max-width:1120px;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:space-between;gap:24px;align-items:flex-start}
.pac-foot-links{display:flex;flex-wrap:wrap;gap:18px;font-size:13.5px;color:var(--pac-mute)}
.pac-foot-links a:hover{color:var(--pac-ink)}
.pac-fine{max-width:1120px;margin:24px auto 0;padding-top:18px;border-top:1px solid var(--pac-line);font-size:12px;color:var(--pac-faint)}
.pac-foot-mark{max-width:1120px;margin:28px auto 0;font-family:var(--pac-serif);font-size:clamp(64px,13vw,150px);line-height:.88;letter-spacing:-.04em;color:var(--pac-ink);opacity:.06;user-select:none}

/* Dialog */
.pac-modal-bg{position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.68);display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(8px)}
.pac-modal{max-width:680px;width:100%;max-height:90vh;overflow:auto;background:var(--pac-card);color:var(--pac-card-ink);border-radius:16px;border:1px solid var(--pac-card-line);padding:24px;box-shadow:0 32px 70px -24px rgba(0,0,0,.55)}
.pac-dl-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.pac-dl-tab{height:34px;padding:0 14px;border-radius:999px;font-size:13px;font-weight:500;border:1px solid var(--pac-card-line);background:var(--pac-card-soft);color:var(--pac-card-mute)}
.pac-dl-tab.is-on{background:var(--pac-ink);color:var(--pac-bg);border-color:var(--pac-ink)}
.pac-cmd{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--pac-card-soft);border:1px solid var(--pac-card-line);margin-top:14px}
.pac-cmd code{font:500 12px/1.4 var(--pac-mono);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pac-tag{font:500 11px/1 var(--pac-mono);padding:4px 8px;border-radius:6px;background:var(--pac-card);border:1px solid var(--pac-card-line);color:var(--pac-card-ink);white-space:nowrap}
.pac-icon-btn{height:32px;padding:0 12px;border-radius:999px;border:1px solid var(--pac-line);background:var(--pac-card);display:inline-flex;align-items:center;justify-content:center;font-size:12.5px}

@keyframes pac-eq{0%,100%{height:4px}50%{height:13px}}

@media (max-width:960px){
  .pac-b-alert,.pac-b-agent{margin-left:0;margin-right:0}
}
@media (max-width:720px){
  .pac-links,.pac-nav-end .pac-signin{display:none}
  .pac-burger{display:inline-flex}
}
`

// ---------- Main Component ----------

export default function PacLanding(props: PacLandingProps) {
  const brand = props.brand ?? DEFAULT_PROPS.brand
  const version = props.version ?? DEFAULT_PROPS.version
  const repoUrl = props.repoUrl ?? DEFAULT_PROPS.repoUrl
  const releasesUrl = props.releasesUrl ?? DEFAULT_PROPS.releasesUrl
  const coffeeUrl = props.coffeeUrl ?? DEFAULT_PROPS.coffeeUrl
  const nav = props.nav ?? DEFAULT_PROPS.nav
  const hero = props.hero ?? DEFAULT_PROPS.hero
  const logos = props.logos ?? DEFAULT_PROPS.logos
  const cta = props.cta ?? DEFAULT_PROPS.cta
  const footer = props.footer ?? DEFAULT_PROPS.footer

  const photo = (id: string, w: number) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=72&w=${w}`
  const images: PacImages = {
    hero: photo("1500964757637-c85e8a162699", 2400),
    cta: photo("1519681393784-d120267933ba", 2400),
    ...props.images,
  }
  const pal = resolvePalette(props.palette)
  const scheme = props.scheme ?? "auto"

  const reduced = useReducedMotion()
  const rootRef = React.useRef<HTMLDivElement>(null)
  const heroVistaRef = React.useRef<HTMLDivElement>(null)
  const linksRef = React.useRef<HTMLElement>(null)

  const [scrolled, setScrolled] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [dlOpen, setDlOpen] = React.useState(false)
  const [scenarioIdx, setScenarioIdx] = React.useState(0)
  const [selectedOs, setSelectedOs] = React.useState<PacOsId>("win")
  const [copiedCmd, setCopiedCmd] = React.useState(false)

  const activeScenario = hero.scenarios[scenarioIdx] ?? hero.scenarios[0]
  const currentDl = cta.downloads.find((d) => d.os === selectedOs) ?? cta.downloads[0]

  React.useEffect(() => {
    if (typeof navigator === "undefined") return
    const ua = navigator.userAgent.toLowerCase()
    if (ua.includes("android")) setSelectedOs("android")
    else if (ua.includes("mac")) setSelectedOs("mac")
    else if (ua.includes("linux")) setSelectedOs("linux")
    else setSelectedOs("win")
  }, [])

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  React.useEffect(() => {
    if (reduced || !heroVistaRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroVistaRef.current,
        { "--pac-in": "24px", "--pac-r": "14px" },
        {
          "--pac-in": "0px",
          "--pac-r": "0px",
          ease: "none",
          scrollTrigger: {
            trigger: heroVistaRef.current,
            start: "top 82%",
            end: "top 18%",
            scrub: true,
          },
        }
      )
    }, rootRef)
    return () => ctx.revert()
  }, [reduced])

  const hoverNav = (e: React.PointerEvent<HTMLAnchorElement> | React.FocusEvent<HTMLAnchorElement>) => {
    const navEl = linksRef.current
    if (!navEl) return
    const r = e.currentTarget.getBoundingClientRect()
    const nr = navEl.getBoundingClientRect()
    navEl.style.setProperty("--pac-lx", `${r.left - nr.left}px`)
    navEl.style.setProperty("--pac-lw", `${r.width}px`)
    navEl.style.setProperty("--pac-lo", "1")
  }
  const leaveNav = () => {
    linksRef.current?.style.setProperty("--pac-lo", "0")
  }

  const handleNav = (href?: string, e?: React.MouseEvent) => {
    if (!href) return
    if (href.startsWith("#")) {
      e?.preventDefault()
      setMenuOpen(false)
      document.querySelector(href)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" })
    }
  }

  const copyCommand = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopiedCmd(true)
      setTimeout(() => setCopiedCmd(false), 1800)
    } catch {
      // ignore
    }
  }

  return (
    <div
      ref={rootRef}
      className={`pac-root ${props.className ?? ""}`}
      data-scheme={scheme}
      style={
        {
          "--pac-day": pal.bg,
          "--pac-night": pal.night,
          "--pac-accent": pal.accent,
          "--pac-agent": pal.agent,
        } as React.CSSProperties
      }
    >
      <style>{PAC_CSS}</style>

      {/* Nav */}
      <header className={`pac-nav ${scrolled ? "is-scrolled" : ""}`}>
        <a className="pac-brand" href="#top" onClick={(e) => handleNav("#top", e)}>
          <PacMark size={22} />
          <span>{brand}</span>
        </a>

        <nav className="pac-links" ref={linksRef} aria-label="Primary" onPointerLeave={leaveNav}>
          {nav.map((item) => (
            <a
              key={item.label}
              className="pac-link"
              href={item.href || "#"}
              onPointerEnter={hoverNav}
              onFocus={hoverNav}
              onBlur={leaveNav}
              onClick={(e) => handleNav(item.href, e)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="pac-nav-end">
          <a className="pac-signin" href={repoUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <Pill label="Download" onClick={() => setDlOpen(true)} />
          <button className="pac-burger" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <Icon name="menu" size={18} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="pac-modal-bg" role="dialog" aria-modal="true" onClick={() => setMenuOpen(false)}>
          <div className="pac-modal" style={{ maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <span className="pac-brand"><PacMark size={22} /><span>{brand}</span></span>
              <button onClick={() => setMenuOpen(false)} aria-label="Close menu"><Icon name="close" size={20} /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {nav.map((item) => (
                <a
                  key={item.label}
                  href={item.href || "#"}
                  onClick={(e) => handleNav(item.href, e)}
                  style={{ fontSize: 28, fontFamily: "var(--pac-serif)", padding: "4px 0" }}
                >
                  {item.label}
                </a>
              ))}
              <div style={{ marginTop: 12 }}>
                <Pill label={`Download ${version}`} lg onClick={() => { setMenuOpen(false); setDlOpen(true) }} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="pac-hero" id="top" data-sec="">
        <div className="pac-hero-copy">
          {hero.badge && (
            <a className="pac-badge" href={releasesUrl} target="_blank" rel="noreferrer">
              <span className="pac-badge-dot" />
              <span>{hero.badge}</span>
              <Icon name="arrow" size={13} />
            </a>
          )}
          <h1 className="pac-title">
            {hero.title.map((line, idx) => (
              <span key={idx} className="pac-line"><span className="pac-line-in">{line}</span></span>
            ))}
          </h1>
          <p className="pac-sub">{hero.subtitle}</p>
          <div className="pac-hero-cta">
            <Pill label={hero.cta || "Download PAC"} lg onClick={() => setDlOpen(true)} />
          </div>
        </div>

        <div className="pac-hero-stage">
          <Vista src={images.hero} tones={pal.ridges} className="pac-hero-vista" vistaRef={heroVistaRef}>
            <div className="pac-chat">
              <div className="pac-b pac-b-alert">
                <span className="pac-b-dot" />
                <div><span>{activeScenario.prompt}</span></div>
              </div>

              <div className="pac-b pac-b-agent">
                <span className="pac-b-dot" />
                <div>
                  <span>{activeScenario.reply}</span>
                  {activeScenario.replyLink && (
                    <div>
                      <a
                        className="pac-b-link"
                        href={activeScenario.replyLink.href || "#"}
                        onClick={(e) => handleNav(activeScenario.replyLink?.href, e)}
                      >
                        <span>{activeScenario.replyLink.label}</span>
                        <Icon name="arrow" size={12} />
                      </a>
                    </div>
                  )}
                </div>
              </div>

              <div className="pac-np-pill">
                <span className="pac-eq" aria-hidden="true"><i /><i /><i /><i /></span>
                <span>{activeScenario.nowPlaying}</span>
              </div>
            </div>

            <div className="pac-chips" role="tablist" aria-label="PAC Capabilities">
              {hero.scenarios.map((s, i) => (
                <button
                  key={s.label}
                  role="tab"
                  aria-selected={i === scenarioIdx}
                  className={`pac-chip ${i === scenarioIdx ? "is-on" : ""}`}
                  onClick={() => setScenarioIdx(i)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </Vista>
        </div>
      </section>

      {/* Platforms & Catalogs */}
      <section className="pac-logos" id="platforms" data-sec="">
        <div className="pac-logos-wrap">
          <p className="pac-logos-label">{logos.label}</p>
          <div className="pac-logos-row">
            {logos.items.map((l) => (
              <span
                key={l.name}
                className={`pac-wm is-${l.style || "round"}`}
                style={l.color ? { color: l.color, borderColor: l.color } : undefined}
              >
                {l.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Night-sky CTA */}
      <section className="pac-cta-sec" id="download" data-sec="">
        <Vista src={images.cta} tones={pal.ridges} className="pac-cta-vista">
          <div className="pac-cta-in">
            {cta.kicker && <span className="pac-kicker" style={{ color: "#f5f4f0" }}>{cta.kicker}</span>}
            <h2 className="pac-h2" style={{ color: "#fff" }}>{cta.title}</h2>
            <p style={{ marginTop: 14, color: "rgba(255,255,255,.78)" }}>{cta.text}</p>
            <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
              <Pill label={cta.action} lg light icon="download" onClick={() => setDlOpen(true)} />
              <Pill label="View on GitHub" lg href={repoUrl} icon="github" />
            </div>
            <div className="pac-assurances">
              {cta.assurances.map((a) => (
                <span key={a}>{a}</span>
              ))}
            </div>
          </div>
        </Vista>
      </section>

      {/* Download Dialog */}
      {dlOpen && (
        <div className="pac-modal-bg" role="dialog" aria-modal="true" onClick={() => setDlOpen(false)}>
          <div className="pac-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span className="pac-kicker">Install {brand}</span>
                <h3 style={{ fontFamily: "var(--pac-serif)", fontSize: 30, fontWeight: 400, marginTop: 6 }}>
                  Choose your platform ({version})
                </h3>
              </div>
              <button onClick={() => setDlOpen(false)} aria-label="Close download dialog">
                <Icon name="close" size={20} />
              </button>
            </div>

            <div className="pac-dl-tabs" role="tablist">
              {cta.downloads.map((d) => (
                <button
                  key={d.os}
                  role="tab"
                  aria-selected={d.os === selectedOs}
                  className={`pac-dl-tab ${d.os === selectedOs ? "is-on" : ""}`}
                  onClick={() => setSelectedOs(d.os)}
                >
                  {d.name}
                </button>
              ))}
            </div>

            <div style={{ marginTop: 20 }}>
              <p style={{ fontSize: 13, color: "var(--pac-card-mute)" }}>{currentDl.req}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 14 }}>
                <Pill label={currentDl.primaryLabel} href={currentDl.primaryHref} icon="download" />
                {currentDl.secondary?.map((sec) => (
                  <a
                    key={sec.label}
                    className="pac-dl-tab"
                    style={{ display: "inline-flex", alignItems: "center" }}
                    href={sec.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {sec.label}
                  </a>
                ))}
              </div>

              <div className="pac-cmd">
                <div style={{ minWidth: 0, display: "flex", alignItems: "center", gap: 8 }}>
                  <span className="pac-tag">{currentDl.commandLabel}</span>
                  <code title={currentDl.command}>{currentDl.command}</code>
                </div>
                <button className="pac-icon-btn" onClick={() => copyCommand(currentDl.command)}>
                  <Icon name={copiedCmd ? "check" : "copy"} size={13} />
                  <span style={{ marginLeft: 5 }}>{copiedCmd ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <p style={{ marginTop: 12, fontSize: 12.5, color: "var(--pac-card-mute)" }}>{currentDl.note}</p>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="pac-foot">
        <div className="pac-foot-in">
          <div style={{ maxWidth: 420 }}>
            <a className="pac-brand" href="#top" onClick={(e) => handleNav("#top", e)}>
              <PacMark size={22} />
              <span>{brand}</span>
            </a>
            <p style={{ marginTop: 10, fontSize: 13.5, color: "var(--pac-mute)" }}>{footer.tagline}</p>
          </div>
          <nav className="pac-foot-links" aria-label="Footer">
            {footer.links.map((l) => (
              <a
                key={l.label}
                href={l.href || "#"}
                target={l.external ? "_blank" : undefined}
                rel={l.external ? "noreferrer" : undefined}
              >
                {l.label}
              </a>
            ))}
            <a
              href={coffeeUrl}
              target="_blank"
              rel="noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
            >
              <Icon name="coffee" size={14} />
              <span>Support</span>
            </a>
          </nav>
        </div>
        <p className="pac-fine">{footer.finePrint}</p>
        <div className="pac-foot-mark" aria-hidden="true">{brand}</div>
      </footer>
    </div>
  )
}
