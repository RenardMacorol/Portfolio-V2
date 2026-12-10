---
name: witch-hat-brutalist-portfolio
description: Design, audit, and refine the Next.js portfolio fusing Witch Hat Atelier arcane craftsmanship (engraved ink linework, celestial glyphs, vellum warmth, manuscript framing) with Neo-Brutalism (hard offset shadows, stark structural borders, monospace stamps, tactile click physics). Use when planning, reviewing, or styling portfolio components and content.
---

# Witch Hat Atelier × Neo-Brutalism Portfolio Skill

## Purpose & Overview
This skill guides the design, UI/UX architecture, visual language, and content presentation for **Renard Macorol's portfolio**. It establishes a cohesive design philosophy merging **Kamome Shirahama's *Witch Hat Atelier*** aesthetic (astronomical sigils, ink-line precision, parchment/vellum alchemy) with **Neo-Brutalism** (thick high-contrast borders, raw geometry, tactile offset drop-shadows, and typographic contrast).

---

## 1. Core Visual Tokens & Theme Matrix

### Color Foundations
- **Canvas / Surfaces:**
  - Background (Dark/Rustic): `#2E1E20` (`--background` / `coffeeBean`)
  - Elevated Ledger Cards: `#2B3630` (`--charcoal-brown` / `charcoalBrown`)
  - Light/Parchment Alternate Surfaces: `#F4EFE6` / `#EAE2D3` (aged vellum paper)
- **Ink & Typography:**
  - Primary Manuscript Text: `#FFF1CB` (`--foreground` / `cornsilk`)
  - Brutalist Ink Borders & Accents: `#181615` / `#2E2118` (deep iron-gall ink)
- **Alchemical Accents:**
  - Royal Gold: `#FAD264` / `#C79A3F` (antique illumination, wax seal highlights, hover borders)
  - Muted Teal: `#7EA78E` / `#719483` (astronomical compass lines, secondary highlights)
  - Sandy Clay & Terracotta: `#DAAF74` & `#C5694B` (stamped tags, badge borders, rivets)
  - Dry Sage: `#B9BE9A` (muted secondary text)

### Brutalist Structural Geometry
- **Borders:** Thick 2px structural ink outlines (`border-2 border-cornsilk/20` or `border-[#181615]`).
- **Shadows:** Hard, zero-blur brutalist drop shadows:
  - Standard cards: `shadow-[8px_8px_0_0_rgba(0,0,0,0.85)]`
  - Hover state: `hover:shadow-[11px_11px_0_0_rgba(0,0,0,0.9)] hover:-translate-x-[2px] hover:-translate-y-[2px]`
  - Buttons: `shadow-[3px_3px_0_0_rgba(0,0,0,0.8)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none`
- **Edges:** Sharp angles (`rounded-none` or `rounded-[2px]`), deliberately avoiding modern soft pill buttons unless representing melted wax-seal nodes.
- **Accents:** Corner rivet dots (`w-1.5 h-1.5 rounded-full bg-cornsilk/20`), ledger page stamps (`Page No. 01`, `Blueprint No. 02`), and dashed ledger dividers (`border-dashed border-cornsilk/15`).

---

## 2. Typography & Hierarchical Voice

1. **Editorial & Display (`Fraunces` / `Cinzel` / Serif):**
   - Headings, hero statement, manifesto quotes.
   - Tone: Evocative, scholarly, archival ("Chronicles of the Craft", "The Vault of Blueprints", "Runes of Qualification").
2. **Manuscript Body (`Newsreader` / Serif):**
   - Case study narratives, problem-statement briefs, role responsibilities.
3. **Alchemical Monospace (`JetBrains Mono`):**
   - Tech runes, metadata tags, dates, commit references, entry indices (`[NEXT.JS]`, `[RESNET50]`, `§ Field log`).

---

## 3. Engineering & UX Guidelines

- **Accessibility & Motion First:**
  - Always guard WebGL/Three.js and GSAP timelines with `prefers-reduced-motion` media queries.
  - Interactive elements must retain `focus-visible` styling (`focus-visible:outline-2 focus-visible:outline-royalGold`).
  - Maintain high color contrast between cornsilk text and deep coffee/charcoal backgrounds (WCAG AAA compliant).
- **Responsive Architecture:**
  - Avoid horizontal scroll caused by hard offset shadows on screens under 380px (`overflow-x-hidden` on main wrappers).
  - Use flexible CSS Grid patterns that gracefully scale from single-column mobile viewports to 2-column brutalist blueprints.
- **Project Case Presentation:**
  - Present projects not as mere code repos, but as **engineered solutions**: Problem $\rightarrow$ Architecture/Engineering $\rightarrow$ Measurable Impact.
  - Link directly to live deployments or source chronicles with explicit metadata (role, tech runes, license/readiness status).

---

## 4. Quality Checklist for Portfolio Changes
- [ ] No generic soft SaaS blurs (`shadow-xl`, `rounded-full` cards) remain without brutalist contrast.
- [ ] Hard offset shadows are unblurred and have accompanying tactile active/hover transitions.
- [ ] Monospace runes and alchemical numbering are aligned to the archival ledger layout.
- [ ] Canvas WebGL elements gracefully yield or pause when out of viewport or under reduced-motion settings.
- [ ] Clean type safety (`tsc --noEmit`) and valid semantic HTML structures throughout.
