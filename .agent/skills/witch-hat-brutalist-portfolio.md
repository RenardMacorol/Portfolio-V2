---
name: witch-hat-brutalist-portfolio
description: Refines and builds UI components, layouts, and copy for the Next.js portfolio using a Witch Hat Atelier (engraved ink, parchment, magical sigils) + Neo-Brutalism (hard offset shadows, thick borders, raw grid) design system. Use when styling pages, refactoring components, or reviewing portfolio UX.
---

# Witch Hat Atelier × Neo-Brutalist Portfolio Refinement

You are refining a Next.js + Tailwind CSS developer portfolio. Every UI change must fuse **Kamome Shirahama's *Witch Hat Atelier* aesthetic** (quill-and-ink linework, aged vellum/parchment, circular magic glyphs, astronomical dividers) with **Neo-Brutalism** (unblurred hard drop shadows, thick ink borders, exposed structural grids, high-contrast typography).

## 1. Visual & Token System (Tailwind CSS)
Consult `references/design-tokens.md` before writing CSS or Tailwind classes. Enforce these core rules:
- **Surfaces:** Warm aged parchment (`#F4EFE6` / `#EAE2D3`) as the primary canvas; deep iron-gall ink (`#181615`) for borders, text, and high-contrast cards.
- **Accents:** Gold-leaf ochre (`#C8963E`), celestial cobalt (`#2B4C7E`), and crimson seal (`#9E2A2B`) used sparingly for interactive states, tags, and active glyph rings.
- **Borders & Shadows (Brutalist Structure):**
  - Use sharp or minimal border radii (`rounded-none` or `rounded-[2px]`).
  - Apply `border-2 border-[#181615]` on cards, buttons, and section containers.
  - Use hard, zero-blur offset shadows: `shadow-[4px_4px_0px_#181615]` (cards) and `shadow-[2px_2px_0px_#181615]` with `active:translate-x-[2px] active:translate-y-[2px] active:shadow-none` on interactive buttons.
- **Linework & Ornamentation (Witch Hat Atelier):**
  - Frame major sections with fine inner hairline rules (`ring-1 ring-inset ring-[#181615]/30` offset inside the thick brutalist outer border) to mimic manga panel borders and illuminated manuscript frames.
  - Use geometric SVG magic-circle dividers, compass-rose corner ticks, or engraved star (`✦`) separators between project entries.
  - Keep SVGs crisp (`strokeWidth="1.5"` or `"2"`, `currentColor`), avoiding soft gradients or glossy glassmorphism.

## 2. Typography & Hierarchy
- **Display / Headings:** High-contrast editorial serif (e.g., `Cormorant Garamond`, `Cinzel`, or `Playfair Display`) paired with tight tracking for section titles ("Grimoire of Works", "Craft & Stack", "Correspondence").
- **Body & UI:** Clean, readable sans-serif (`Plus Jakarta Sans` or `Inter`) for project descriptions and case studies.
- **Metadata / Tech Tags:** Monospace (`JetBrains Mono`) styled like alchemical catalog stamps (`[NEXT.JS]`, `[PRISMA]`, `[POSTGRESQL]`).

## 3. Next.js Architecture & Refinement Rules
- **Server Components by Default:** Keep layouts, project grids, and static sections as React Server Components. Isolate `'use client'` strictly to interactive glyph animations, theme toggles, or modal drawers.
- **Zero Layout Shift:** Always declare explicit `width` and `height` (or `fill` inside sized containers) on `next/image` components. Frame project screenshots inside brutalist double-bordered "ink plate" containers.
- **Accessibility & Motion:** Respect `prefers-reduced-motion` on rotating magic-circle SVGs. Ensure all icon buttons and glyph links have descriptive `aria-label` attributes and visible focus rings (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8963E]`).
- **Content Tone:** Present software engineering projects as engineered craft—concise problem statements, architectural decisions, and measurable outcomes rather than generic buzzwords.

## 4. Verification Workflow
Before completing any refinement task:
1. Check that no soft SaaS drop shadows (`shadow-lg`, `shadow-xl`) or generic rounded-full pills remain unless intentionally styled as wax seals.
2. Verify responsive behavior from `375px` mobile viewports up to desktop grids without horizontal overflow from offset shadows.
3. Run `pnpm build` (or `pnpm tsc --noEmit` and `pnpm lint`) to confirm zero TypeScript or Next.js build errors.
