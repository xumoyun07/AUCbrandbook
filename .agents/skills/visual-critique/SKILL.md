---
name: visual-critique
description: Visual and UX critique across 7 dimensions — hierarchy, brand consistency, composition, typography, colour, affordance, and information density (`/critique-screen`, `/critique-ux`). Activate when reviewing existing ALFA pages, Playwright screenshots, or diagnosing visual/UX friction before editing.
---

# Visual Critique (ALFA Adapted)

Structured 7-dimension redline review for existing pages and components (always pair code review with real Playwright renders when visual output changes).

## ALFA Context Mapping
- **Brand Consistency (`critique-brand-consistency`)**: Verify `#FCFAFA`/`#FFFFFF`/`#F7F3F2`/`#2B2525`, `--light-primary` (`#8F0016`) CTA weight, `--light-tertiary` (`#00496B`) registry metadata, and seamless `HairlineFigure` plate matching (`surface="card" | "alt" | "page"`).
- **Typography & Density (`critique-typography`, `critique-information-density`)**: Enforce `Playfair` `500–600` headings, non-italic `.alfa-caption`, `tabular-nums`, scannable card grids (max 3–4 columns), and mobile progressive disclosure (`MobileNavDrawer`, compact accordions).
- **Affordance (`critique-affordance`)**: Check touch targets (`>= 44px`), visible focus rings (`focus-visible:outline-2`), clear button hierarchy (one primary Crimson CTA per hero/step), and active tab contrast.

## Workflow Commands (`references/commands/`)
- [`critique-screen`](./references/commands/critique-screen.md) — Run all 7 visual critiques and rank P1/P2/P3 fixes
- [`critique-ux`](./references/commands/critique-ux.md) — Run focused UX critique on affordances, density, and hierarchy

## Reference Skills (`references/skills/`)
- [`critique-visual-hierarchy`](./references/skills/critique-visual-hierarchy/SKILL.md)
- [`critique-brand-consistency`](./references/skills/critique-brand-consistency/SKILL.md)
- [`critique-composition`](./references/skills/critique-composition/SKILL.md)
- [`critique-typography`](./references/skills/critique-typography/SKILL.md)
- [`critique-color`](./references/skills/critique-color/SKILL.md)
- [`critique-affordance`](./references/skills/critique-affordance/SKILL.md)
- [`critique-information-density`](./references/skills/critique-information-density/SKILL.md)
