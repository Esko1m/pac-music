# pac-landing

Landing page component for **PAC** — a free, open-source native C++20 music player for Windows, Linux, macOS, and Android.

## Usage

```tsx
import PacLanding from "@/components/ui/pac-landing"

export default function Page() {
  return <PacLanding scheme="dark" palette="volt" />
}
```

## Props

- `palette`: `"volt"` (default), `"ember"`, `"fog"`, or custom `{ bg, night, accent, glow, ridges }`
- `scheme`: `"auto"` | `"light"` | `"dark"`
- `images`: `{ hero, studio, lyrics, cta }` (defaults to `/img/*.webp` from `public/img`)
