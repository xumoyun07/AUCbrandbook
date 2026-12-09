---
name: interaction-design
description: Interaction design — forms (`/design-form`), search UX, navigation patterns, mobile drawers, Fitts's/Hick's/Miller's/Jakob's laws, state modelling (`/map-states`), error flows (`/error-flow`), loading, and micro-interactions. Activate when refining forms, search, filters, accordions, tabs, or interactive flows.
---

# Interaction Design (ALFA Adapted)

Behavioral clarity across forms, search, navigation, feedback, and progressive disclosure.

## ALFA Context Mapping
- **Forms & Wizards (`form-design`, `millers-law`, `error-handling-ux`, `feedback-patterns`)**: Governs the 3-step `ApplyNowView` admission wizard (`/apply-now`) and `ContactUsView` (`/contact-us`) — clean inline validation, honeypot (`websiteTrap`) + PDPA consent guard, and immediate confirmation state (`Settle` figure + `referenceId`).
- **Search & Catalogue Discovery (`search-ux`, `hicks-law`, `teslers-law`)**: Governs `SearchCommandModal` (`Ctrl K` / `Esc`), Hero quick programme finder, and `ProgrammesFinderView` (facet filters for level/school/mode + mobile bottom filter sheet).
- **Navigation & Touch (`navigation-patterns`, `fitts-law`, `serial-position-effect`)**: Governs `SiteHeader`, `MobileNavDrawer` (thumb-zone bottom sticky dock, accordions, `bodyOverflow` lock), and `MobileBottomBar` (`44px+` 4-tab fixed dock).
- **Motion (`animation-principles`, `micro-interaction-spec`, `doherty-threshold`)**: Keep transitions hardware-friendly (`transform`, `opacity`, `colors`) with `--ease-state` (`cubic-bezier(0.22, 1, 0.36, 1)`) and zero `animate-pulse`/`hover:scale`.

## Workflow Commands (`references/commands/`)
- [`design-form`](./references/commands/design-form.md) · [`design-interaction`](./references/commands/design-interaction.md) · [`map-states`](./references/commands/map-states.md) · [`error-flow`](./references/commands/error-flow.md) · [`design-onboarding`](./references/commands/design-onboarding.md)

## Reference Skills (`references/skills/`)
- Core flows: [`form-design`](./references/skills/form-design/SKILL.md) · [`search-ux`](./references/skills/search-ux/SKILL.md) · [`navigation-patterns`](./references/skills/navigation-patterns/SKILL.md) · [`onboarding-design`](./references/skills/onboarding-design/SKILL.md) · [`error-handling-ux`](./references/skills/error-handling-ux/SKILL.md) · [`loading-states`](./references/skills/loading-states/SKILL.md) · [`feedback-patterns`](./references/skills/feedback-patterns/SKILL.md) · [`state-machine`](./references/skills/state-machine/SKILL.md)
- Motion & feel: [`animation-principles`](./references/skills/animation-principles/SKILL.md) · [`micro-interaction-spec`](./references/skills/micro-interaction-spec/SKILL.md) · [`interfaces-that-feel`](./references/skills/interfaces-that-feel/SKILL.md) · [`gesture-patterns`](./references/skills/gesture-patterns/SKILL.md)
- Cognitive laws: [`fitts-law`](./references/skills/fitts-law/SKILL.md) · [`hicks-law`](./references/skills/hicks-law/SKILL.md) · [`millers-law`](./references/skills/millers-law/SKILL.md) · [`jakobs-law`](./references/skills/jakobs-law/SKILL.md) · [`teslers-law`](./references/skills/teslers-law/SKILL.md) · [`doherty-threshold`](./references/skills/doherty-threshold/SKILL.md) · [`peak-end-rule`](./references/skills/peak-end-rule/SKILL.md) · [`serial-position-effect`](./references/skills/serial-position-effect/SKILL.md) · [`zeigarnik-effect`](./references/skills/zeigarnik-effect/SKILL.md) · [`conversational-ux`](./references/skills/conversational-ux/SKILL.md)
