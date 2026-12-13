# AGENTS.md — EKA Eyewear Session Bootloader & Rules

> **MANDATORY SESSION-START WORKFLOW (READ FIRST IN EVERY NEW CHAT):**
> Whenever a new conversation starts in this workspace, **before** asking the user for context or making edits, you MUST read:
> 1. `PROGRESS.md` — Current project state, live URLs, completed work, and **Next Immediate Action**
> 2. `PREFERENCES.md` — User's confirmed design, motion, palette, audience, and feature preferences
> 3. `LESSONS.md` — Recorded bugs, Next.js 16 quirks, and permanent fixes so mistakes are never repeated
>
> **MANDATORY POST-TASK RULE:**
> After completing **any** task, update `PROGRESS.md` (and `PREFERENCES.md` / `LESSONS.md` if applicable) so the next session has 100% carry-forward context automatically.

---

## Project Mission
Revamp **https://ekaeyewear.com/** into a state-of-the-art, international luxury eyewear website & Progressive Web App (PWA) for **EKA Eyewear** (*"Make in India. Made for the World."* — optometrist-founded, Italian-trained CNC cellulose acetate atelier in Gujarat, India), deployed on **Vercel** (`https://eka-eyewear.vercel.app`) and backed by **GitHub** (`https://github.com/PR1Y4NK/eka-eyewear`).

## Core Architecture & UI/UX Stack
- **Framework:** Next.js 16 (App Router, TypeScript, Cache Components) + Tailwind CSS v4
- **Foundation UI (Accessible Primitives):** `shadcn/ui` patterns, `@base-ui/react`, `cva`, `clsx`, `tailwind-merge`
- **Micro-Interaction Specialists:**
  - `sonner` — Toast notifications (Sample Kit, currency switch, spec copy, B2B inquiry)
  - `vaul` — Mobile-first bottom-sheet / slide-over drawers (Frame Quick-View, Sample Kit, Navigation)
  - `cmdk` — Global `⌘K` / `Ctrl+K` command palette (SKU search, navigation, currency switch)
  - `@number-flow/react` — Animated pricing, MOQ totals, and capacity metrics
- **Design System (Exact Concept 1):**
  - All-light **Jaipur Sandstone (`#FBF6EE`)** canvas with subtle diamond *jaali* hairline lattice (`.bg-jaali-sandstone`)
  - Crisp `1px` ink (`#161214`) all-4-corner 45° octagon-chamfered containers (`.chamfer-oct-lg`, `.chamfer-oct-md`, `.chamfer-oct-sm`) and top-left chamfered `<SignatureBadge />` with tri-color jewel bar (`#0F7B6C` Peacock Emerald · `#E5941A` Marigold Saffron · `#C0392B` Sindoor Vermilion)
  - Typography: `Playfair Display` (bold editorial serif) + `Albert Sans` (body) + `Fragment Mono` (uppercase metadata & specs)
  - Zero dark-to-light alternating sections, zero Olta references, zero Lenis scroll hijacking, zero generic gradients or rounded AI-template bubbles.
- **PWA Layer:** `src/app/manifest.ts`, `public/sw.js`, `src/components/pwa-register.tsx`, `public/icons/`
- **Agent Design Skills:** `.references/emilkowalski-skills/` (`pick-ui-library`, `ui-cheatsheet.md`, motion best practices)

## Token-Saving & Engineering Rules
1. **RTK Compression:** Reference `.references/rtk` and use concise `--json` / targeted CLI flags (`git status -s`, `rg -n`) to minimize noisy output.
2. **Next.js 16 Cache Components:** Never call `new Date()` or non-deterministic APIs in statically prerendered Server Components (see `LESSONS.md #4`).
3. **Verification Gate:** Every UI change must pass `npm run build` and be visually verified in a live browser (`localhost` and/or Vercel) with 0 console/network errors.
