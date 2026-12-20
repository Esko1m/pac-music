# PAC Design System

## Palette
- Paper `#FFF5EA` (base), Ink `#141217` (type, borders, shadows)
- Light Purple `#C6B0FF` / deep `#A78BFA` (hero, primary CTA, liquid), Soft Lilac `#ECE3FF`, Mint `#93EDC3` / soft `#DDFAEB`, Butter `#FFE15A`, Pink `#FF9CC5`
- Faint dot grid on colour fields: `radial-gradient(ink 18% 1.2px, transparent 1.4px)` at 22px.
- Selection: Ink background, Butter text. Focus ring: 3px Ink outline, 3px offset.

## Typography
- Display: **Bagel Fat One**, letter-spacing `-0.01em`, line-height `0.86` to `0.92`.
- Body & UI: **Gabarito** `400` to `900`; uppercase labels `800` with `0.12em` tracking.
- Hero `clamp(3.5rem, 9.4vw, 7.4rem)`, Section h2 `clamp(2.6rem, 6vw, 5rem)`.

## Surfaces, Stickers & Buttons
- Die-cut sticker border: `2.5px solid #141217` with hard offset shadow `4px 5px 0 #141217`.
- Physical key-press buttons: `2.5px solid #141217`, `0 5px 0 #141217` shadow; hover `-2px` (`0 7px 0`), active `+4px` (`0 1px 0`), `0.18s` ease `[0.22, 1, 0.36, 1]`.
- Magnetic primary CTAs: cursor offset `0.3` through spring (`stiffness: 280, damping: 17`), mouse only.

## Motion
- Wrap root in `<MotionConfig reducedMotion="user">`.
- Animate `transform` and `opacity` (plus FAQ height, SVG stroke offsets, and foil background positions).

## Avoid
- No dark navy, no glows, no gradients on surfaces (except the holographic card), no glassmorphism, no emoji, no fake logo strips.
