---
name: design-systems
description: Design system architecture — token taxonomy (`/tokenize`), component specs (`/create-component`), system audits (`/audit-system`), WCAG accessibility audits, EN/BM localization design, iconography, motion systems, and governance. Activate when standardizing components, tokens, Astryx integrations, or accessibility.
---

# Design Systems (ALFA Adapted)

System consistency across Tailwind CSS v4 tokens (`app/globals.css`), Meta Astryx (`src/astryx-themes.ts`), shared UI wrappers (`HairlineShowcase.tsx`), and EN/BM localization (`src/lib/i18n.ts`).

## ALFA Context Mapping
- **Tokens & Theming (`design-token`, `theming-system`)**: Maintain `@layer reset, theme, base, astryx-base, astryx-theme, components, utilities` cascade integrity in `app/globals.css`; derive `--hairline-plate` cleanly from surface containers.
- **Accessibility (`accessibility-audit`)**: Enforce `4.5:1` contrast (especially burgundy `--light-primary` `#8F0016` and inverse `#2B2525` footer ink `--text-on-ink-muted: #DCD3D3`), visible focus outlines, `aria-expanded` / `aria-modal`, and keyboard Escape/Ctrl+K support.
- **Localization (`localization-design`)**: Keep every UI label mirrored across `en` and `ms` (Bahasa Malaysia) routes (`/ms/...`) without hardcoded untranslated fragments in components.
- **Iconography & Motion (`icon-system`, `motion-system`)**: Standardize `lucide-react` at `stroke-width: 1.5` via CSS base layer + `--ease-state` tokens.

## Workflow Commands (`references/commands/`)
- [`audit-system`](./references/commands/audit-system.md) · [`create-component`](./references/commands/create-component.md) · [`tokenize`](./references/commands/tokenize.md)

## Reference Skills (`references/skills/`)
- [`accessibility-audit`](./references/skills/accessibility-audit/SKILL.md) · [`design-token`](./references/skills/design-token/SKILL.md) · [`component-spec`](./references/skills/component-spec/SKILL.md) · [`theming-system`](./references/skills/theming-system/SKILL.md)
- [`localization-design`](./references/skills/localization-design/SKILL.md) · [`icon-system`](./references/skills/icon-system/SKILL.md) · [`motion-system`](./references/skills/motion-system/SKILL.md)
- [`naming-convention`](./references/skills/naming-convention/SKILL.md) · [`pattern-library`](./references/skills/pattern-library/SKILL.md) · [`design-system-governance`](./references/skills/design-system-governance/SKILL.md) · [`documentation-template`](./references/skills/documentation-template/SKILL.md)
