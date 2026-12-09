---
name: react-bits
description: Curated editorial motion & UI primitives from DavidHDev/react-bits (TypeScript + Tailwind v4 + GSAP + Motion) installed in src/components/reactbits for directed brandbook scenes, kinetic typography, tactile framing, and micro-interactions.
license: MIT
---

# React Bits — Editorial Brandbook Motion Primitives

Source repository: https://github.com/DavidHDev/react-bits

## Installed Primitives (`src/components/reactbits/`)

Use these ready-to-import components inside ALFA University College (`AUC One`) brandbook scenes and editorial spreads, strictly adhering to the 4-token palette (`#141312`, `#FAF9F7`, `#9E1B32`, `#F5F1EA`), sharp `0px` geometry, `1px` construction lines, and `prefers-reduced-motion` accessibility:

### Text & Kinetic Typography
- **`SplitText`** (`src/components/reactbits/SplitText/SplitText.tsx`) — Character/word/line GSAP entrance choreography for scene titles and section headers.
- **`ScrollReveal`** (`src/components/reactbits/ScrollReveal/ScrollReveal.tsx`) — Line/word progressive opacity reveal tied to viewport entry.
- **`ScrollFloat`** (`src/components/reactbits/ScrollFloat/ScrollFloat.tsx`) — Floating word/glyph arrival for full-bleed manifesto statements.
- **`ScrollVelocity`** (`src/components/reactbits/ScrollVelocity/ScrollVelocity.tsx`) — Velocity-reactive horizontal kinetic type bands (ideal for typography specimens & chapter dividers).
- **`MaskedHeading`** (`src/components/reactbits/MaskedHeading/MaskedHeading.tsx`) — Masked editorial display typography with GSAP reveal control.
- **`DecryptedText`** (`src/components/reactbits/DecryptedText/DecryptedText.tsx`) — Technical monospace code/index decryption reveal (`001 — 008`, `DKU047(B)`, MQA codes).
- **`TrueFocus`** (`src/components/reactbits/TrueFocus/TrueFocus.tsx`) — Bracket/bounding-box sequential focus framing (aligns with Safe Zone / Illustrator selection mechanics).
- **`CountUp`** (`src/components/reactbits/CountUp/CountUp.tsx`) — Tabular-numeral institutional metrics (`3,276`, `62`/`64`, `8`, `1998`).

### Spatial, Framing & Navigation Primitives
- **`Magnet`** (`src/components/reactbits/Magnet/Magnet.tsx`) — Subtle magnetic pull (`padding={24..32}`, `magnetStrength={14..20}`) for primary editorial triggers (`Apply`, `Index`).
- **`FadeContent`** (`src/components/reactbits/FadeContent/FadeContent.tsx`) — Crisp threshold fade without layout shift.
- **`Crosshair`** (`src/components/reactbits/Crosshair/Crosshair.tsx`) — 1px construction crosshair guides inside Safe Zone / grid inspection scenes (desktop fine-pointer only).
- **`Noise`** (`src/components/reactbits/Noise/Noise.tsx`) — Very subtle low-opacity (`0.025–0.04`) analog paper/film grain overlay on dark charcoal (`#141312`) or solid crimson (`#9E1B32`) spreads.
- **`ScrollExpand`** (`src/components/reactbits/ScrollExpand/ScrollExpand.tsx`) — Scroll-scrubbed media frame expansion from bounded editorial portrait to full-bleed (`100vw × 100svh`) environmental scene.
- **`ScrollStack`** (`src/components/reactbits/ScrollStack/ScrollStack.tsx`) — Layered sticky card stacking as spreads physically slide over preceding chapters.
- **`StaggeredMenu`** (`src/components/reactbits/StaggeredMenu/StaggeredMenu.tsx`) — GSAP-choreographed full-screen editorial index drawer.
- **`LogoLoop`** (`src/components/reactbits/LogoLoop/LogoLoop.tsx`) — Seamless horizontal partner / accreditation strip when needed on academic spreads.

## Guardrails for Brandbook Use
1. **Restraint over spectacle**: Never stack multiple competing text effects in the same `100svh` viewport. One signature motion mechanic per scene.
2. **Sharp editorial geometry**: Enforce `border-radius: 0`, `1px` construction hairlines, and zero neon glows, rainbow gradients, or bouncy overshoot springs.
3. **Performance & Lenis harmony**:
   - Animate `transform` and `opacity` only.
   - Never run duplicate `requestAnimationFrame` scroll drivers alongside Lenis + `gsap.ticker`.
   - Always honor `prefers-reduced-motion: reduce` by rendering final legible static states immediately.
