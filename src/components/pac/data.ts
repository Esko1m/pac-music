export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;
export const SPRING_POP = { type: "spring", stiffness: 420, damping: 18, mass: 0.7 } as const;

export const COLORS = {
  paper: "#FFF5EA",
  ink: "#141217",
  tang: "#C6B0FF",
  tangDeep: "#A78BFA",
  lilac: "#C6B0FF",
  lilacSoft: "#ECE3FF",
  mint: "#93EDC3",
  mintSoft: "#DDFAEB",
  butter: "#FFE15A",
  pink: "#FF9CC5",
};

export const NAV_LINKS = [
  { href: "#pac-import", label: "Import" },
  { href: "#pac-formats", label: "Formats" },
  { href: "#pac-audio", label: "Audio" },
  { href: "#pac-platforms", label: "Download" },
];

export interface AudioFormat {
  code: string;
  name: string;
  bitrate: number;
  decimals: number;
  unit: string;
  note: string;
  color: string;
}

export const FORMATS: AudioFormat[] = [
  { code: "OPUS", name: "YouTube Opus", bitrate: 256, decimals: 0, unit: " kbps", note: "YouTube Music Max quality · decoded natively in C++20", color: COLORS.mint },
  { code: "FLAC", name: "Lossless FLAC", bitrate: 1411, decimals: 0, unit: " kbps", note: "Bit-exact local playback · WASAPI exclusive mode ready", color: COLORS.lilac },
  { code: "ALAC", name: "Apple Lossless", bitrate: 980, decimals: 0, unit: " kbps", note: "Full tag & embedded cover support · gapless albums", color: COLORS.pink },
  { code: "WAV", name: "Uncompressed PCM", bitrate: 1536, decimals: 0, unit: " kbps", note: "Studio masters up to 192 kHz · zero resampling", color: COLORS.butter },
  { code: "MP3", name: "Legacy MP3", bitrate: 320, decimals: 0, unit: " kbps", note: "Instant folder scan · built-in BPM & musical key", color: COLORS.tang },
  { code: "LRC", name: "Synced Lyrics", bitrate: 48, decimals: 0, unit: " ms", note: "LRCLIB, Apple Music, KuGou & NetEase word-by-word sync", color: COLORS.mint },
];

export const PHONE_STEPS = [
  {
    id: "home",
    kicker: "01 / Home",
    title: "Every library, one window.",
    body: "YouTube Music, MusicBrainz, podcasts, internet radio, and your own FLAC folders live side by side with zero browser overhead.",
  },
  {
    id: "lyrics",
    kicker: "02 / Lyrics",
    title: "Word-by-word karaoke.",
    body: "Synced lyrics from LRCLIB, Apple Music, KuGou, and NetEase glow word by word with inline translations and a tap synchronizer.",
  },
  {
    id: "automix",
    kicker: "03 / AutoMix",
    title: "DJ transitions on beat.",
    body: "PAC finds beats, bars, and phrases, matches tempo without shifting pitch, and swaps basslines on the downbeat.",
  },
  {
    id: "remote",
    kicker: "04 / Remote",
    title: "Control from your phone.",
    body: "Scan a QR code to control playback, volume, queue, and search from any browser on Wi-Fi, or cast to Chromecast and Sonos.",
  },
] as const;

export type PhoneScreenId = (typeof PHONE_STEPS)[number]["id"];

export const STICKERS = [
  {
    quote: "Dropped my_spotify_data.zip and had 1,400 liked songs ready offline before my train hit the tunnel.",
    name: "Inès Moreau",
    role: "Motion designer",
    color: "#FFFFFF",
    shape: "rect",
    rotate: -6,
    pos: { left: "3%", top: "6%" },
  },
  {
    quote: "Opens instantaneously. Zero Chromium, zero RAM hogging, zero telemetry.",
    name: "Dev Raman",
    role: "Systems engineer",
    color: COLORS.lilac,
    shape: "circle",
    rotate: 8,
    pos: { left: "34%", top: "0%" },
  },
  {
    quote: "SponsorBlock skips intros even in offline downloads. Total game changer.",
    name: "Hana Kowalczyk",
    role: "Illustrator",
    color: COLORS.mint,
    shape: "rect",
    rotate: 4,
    pos: { left: "67%", top: "8%" },
  },
  {
    quote: "AutoEq profiles per headphone plus WASAPI exclusive mode is everything I wanted.",
    name: "Tomás Aguilar",
    role: "Sound designer",
    color: COLORS.pink,
    shape: "rect",
    rotate: -3,
    pos: { left: "10%", top: "52%" },
  },
  {
    quote: "Listen Together lets our studio sync playlists with end-to-end encryption and no accounts.",
    name: "Nadia Mensah",
    role: "Creative director",
    color: COLORS.paper,
    shape: "circle",
    rotate: 5,
    pos: { left: "44%", top: "48%" },
  },
  {
    quote: "Word-by-word karaoke lyrics and -7 LUFS loudness levelling in a tiny native exe.",
    name: "Sander Lindqvist",
    role: "Product builder",
    color: COLORS.tang,
    shape: "rect",
    rotate: -5,
    pos: { left: "70%", top: "54%" },
  },
] as const;

export const PLATFORM_PLANS = [
  {
    name: "Windows",
    sub: "Windows 10 (1809+) & 11 · 64-bit",
    installerLabel: "Setup.exe",
    portableLabel: "Portable.zip",
    installerNote: "Per-user install · no admin rights",
    portableNote: "Unzip & run · scoop install pac",
    bg: COLORS.paper,
    ctaBg: COLORS.ink,
    ctaFg: COLORS.paper,
    tilt: -1.5,
    featured: false,
    href: "/pacSetup.exe",
    features: [
      "Native Win32 + optional Windows 11 Mica",
      "WASAPI exclusive bit-exact audio",
      "One-click in-app auto updates",
      "Scoop & winget package support",
    ],
  },
  {
    name: "Linux",
    sub: "x86_64 · Ubuntu, Debian & Flatpak",
    installerLabel: "Flatpak",
    portableLabel: "AppImage",
    installerNote: "GTK4 + GLib native build",
    portableNote: ".deb for Ubuntu 24.04 & 26.04",
    bg: COLORS.tang,
    ctaBg: COLORS.ink,
    ctaFg: COLORS.paper,
    tilt: 0,
    featured: true,
    href: "/pacSetup.exe",
    features: [
      "Native GTK4 + Cairo rendering",
      "PulseAudio / PipeWire & keyring secrets",
      "Flatpak, .deb & AppImage releases",
      "Zero webview, zero Electron",
    ],
  },
  {
    name: "macOS & Android",
    sub: "Apple Silicon .dmg & arm64 .apk",
    installerLabel: "macOS .dmg",
    portableLabel: "Android .apk",
    installerNote: "macOS 26+ Apple Silicon",
    portableNote: "Android 10+ arm64 · in-app updates",
    bg: COLORS.mint,
    ctaBg: COLORS.ink,
    ctaFg: COLORS.paper,
    tilt: 1.5,
    featured: false,
    href: "/pacSetup.exe",
    features: [
      "Native macOS & Android NDK C++20",
      "Phone QR remote & Chromecast",
      "Offline downloads with SponsorBlock",
      "100% open source MIT license",
    ],
  },
];

export const FAQS = [
  {
    q: "Do I need a Spotify or YouTube account?",
    a: "No. You browse YouTube Music or MusicBrainz without any account. Coming from Spotify? Request your data export and drop my_spotify_data.zip into PAC — your liked songs, playlists, and albums are matched locally.",
    tint: COLORS.lilacSoft,
  },
  {
    q: "Where does the music come from?",
    a: "Audio streams from YouTube while YouTube Music or MusicBrainz provide the catalog, albums, and covers. Each song is matched to its official recording automatically, and you can swap the match anytime.",
    tint: COLORS.mintSoft,
  },
  {
    q: "Does PAC collect anything about me?",
    a: "Never. There is zero telemetry and no PAC server. Your library, listening statistics, Year in Review, and settings stay in a folder on your own device.",
    tint: COLORS.butter,
  },
  {
    q: "Which systems are supported?",
    a: "Windows 10/11 (x64), Linux x86_64 (Flatpak, Ubuntu .deb, AppImage), macOS Apple Silicon (.dmg), and Android arm64 (.apk).",
    tint: COLORS.pink,
  },
  {
    q: "Can I listen offline?",
    a: "Yes. Downloaded songs, podcast episodes, and your local MP3/FLAC/ALAC/WAV files play without internet, with synced lyrics and SponsorBlock segments skipped offline too.",
    tint: COLORS.lilacSoft,
  },
];
