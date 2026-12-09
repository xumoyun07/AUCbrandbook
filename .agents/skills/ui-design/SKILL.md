---
name: ui-design
description: Interface craft — layout grids, color systems, typography scale, spacing systems, responsive breakpoints (`/responsive-audit`), Gestalt perceptual laws, readable measure, and visual hierarchy (`/design-screen`). Activate when designing, structuring, or auditing responsive layouts and visual craft.
---

# UI Design (ALFA Adapted)

Visual layout composition, perceptual Gestalt grouping, spacing/typography discipline, and multi-viewport responsiveness.

## ALFA Context Mapping
- **Light Mode Palette (`color-system`)**: Work strictly within ALFA's warm alabaster tokens in `app/globals.css`. Avoid `dark-mode-design` inversions except inside intentionally inverse strips (`SiteHeader` top utility strip, `SiteFooter`, `#2B2525`).
- **Grid & Spacing (`layout-grid`, `spacing-system`, `responsive-design`)**: Keep `max-w-7xl` 12-column desktop layouts, mobile single-column stacking without horizontal overflow (`360px` / `390px` / `1440px`), and strict `4px` spacing steps (`gap`, `padding`, `min-h`).
- **Gestalt & Focus (`law-of-proximity`, `law-of-common-region`, `von-restorff-effect`, `readable-measure`)**: Group MQA/KPT metadata cleanly inside `alfa-surface` cards with `max-w-prose` measure on long-form policy/overview copy and a single dominant primary action (`Apply Now` / `Find Programme`).

## Workflow Commands (`references/commands/`)
- [`design-screen`](./references/commands/design-screen.md)
- [`responsive-audit`](./references/commands/responsive-audit.md)
- [`color-palette`](./references/commands/color-palette.md)
- [`type-system`](./references/commands/type-system.md)
- [`platform-audit`](./references/commands/platform-audit.md)

## Reference Skills (`references/skills/`)
- [`layout-grid`](./references/skills/layout-grid/SKILL.md) · [`spacing-system`](./references/skills/spacing-system/SKILL.md) · [`responsive-design`](./references/skills/responsive-design/SKILL.md)
- [`typography-scale`](./references/skills/typography-scale/SKILL.md) · [`readable-measure`](./references/skills/readable-measure/SKILL.md)
- [`color-system`](./references/skills/color-system/SKILL.md) · [`visual-hierarchy`](./references/skills/visual-hierarchy/SKILL.md) · [`von-restorff-effect`](./references/skills/von-restorff-effect/SKILL.md)
- [`aesthetic-usability`](./references/skills/aesthetic-usability/SKILL.md) · [`illustration-style`](./references/skills/illustration-style/SKILL.md) · [`data-visualization`](./references/skills/data-visualization/SKILL.md)
- Gestalt: [`law-of-proximity`](./references/skills/law-of-proximity/SKILL.md) · [`law-of-common-region`](./references/skills/law-of-common-region/SKILL.md) · [`law-of-continuity`](./references/skills/law-of-continuity/SKILL.md) · [`law-of-closure`](./references/skills/law-of-closure/SKILL.md) · [`law-of-figure-ground`](./references/skills/law-of-figure-ground/SKILL.md) · [`law-of-similarity`](./references/skills/law-of-similarity/SKILL.md)
- Specialized: [`dark-mode-design`](./references/skills/dark-mode-design/SKILL.md) · [`platform-conventions`](./references/skills/platform-conventions/SKILL.md)
