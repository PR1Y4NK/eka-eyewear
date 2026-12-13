# PREFERENCES.md — User Design & Functionality Preferences

> Living record of the user's explicit choices for design, UX, tooling, and functionality.

## Visual & Design Philosophy
- **Anti-"AI Look":** Avoid generic AI template aesthetics. Customize radius, color tokens, typography, and spacing deliberately.
- **Motion & Polish:** High-craft motion design (kinetic typography, fluid transitions, micro-interactions, responsive gestures).
- **Sparing Hero Effects:** Use standout designed components (Magic UI / Aceternity UI / Rare UI / 21st.dev) sparingly—roughly one standout element per section/page so the site stays distinct and cohesive.
- **Custom Visuals:** Use `image-generator` when rich custom graphics or editorial photography enhance the UI/UX.
- **Modern International Luxury:** Complete revamp of `ekaeyewear.com` — does *not* need to resemble the old site; must feel state-of-the-art for an international clientele.

## Technical & Library Stack
- **Foundation:** `shadcn/ui`, `Base UI`, `Radix Primitives`
- **Micro-Interactions:** `sonner` (toasts), `vaul` (mobile-friendly drawers/bottom sheets), `cmdk` (`⌘K` command menu), `number-flow` (animated numbers/prices)
- **PWA Ready:** Include web app manifest, icons, and offline/service-worker support (PWABuilder / Workbox best practices).
- **Token Efficiency:** Use `rtk-ai/rtk` compression where applicable.
- **Hosting & VCS:** GitHub (`gh` CLI) + Vercel (`vercel-plugin_vercel` MCP).

## Visual Reference Preference (Updated)
- **Preferred Reference Site:** `https://www.olta-nachfolge.com/`
- **Directive:** Adopt the design language, styling, layout cadence, and motion design feel of `olta-nachfolge.com` for EKA Eyewear, and present an `image-generator` visual storyboard before coding the redesign.

## Confirmed Business & Feature Scope
- **Audience:** Both **B2B wholesale/OEM** (optical chains, distributors, private-label) and **D2C brand showcase**.
- **Required Features:**
  1. Interactive Sample Kit & B2B Quote Request (`vaul` drawer)
  2. Downloadable Digital Lookbook / Spec Sheet (PDF)
  3. WhatsApp Business Direct Inquiry button
  4. Multi-currency (`USD` / `EUR` / `GBP` / `INR`) live pricing (`NumberFlow`)
  5. International certifications (`ISO 9001` / `CE` / `FDA`) & Gujarat factory details

## Indo-Italian Atelier Direction (Confirmed Context)
- **Color Palette Fusion (Palette A + Palette C):**
  - Dark Acts (Hero & Footer): Deep Espresso (`#14100E`) / Midnight Ink (`#0D0C10`)
  - Light Acts (Manifesto, Collections, Atelier, Founders): Warm Alabaster (`#F7F3EC`)
  - Primary Accents: Gujarat Terracotta (`#B85D3B`) + Raw Amber Acetate (`#C87D32`) + Antique Brass (`#C59B5F`)
- **Manufacturing & Expansion Facts:**
  - Current Capacity: **20,000+ frames / month** (Gujarat, India)
  - Expansion Target (next 6 months): **50,000 – 60,000 frames / month**
  - International Milestone: **MIDO Eyewear Show, Milan — February 2028**
- **Brand Essence:** Made in India (cultural craft, manufacturing scale) + Styled in Italy (Italy-trained Design Director, European optical proportions) — built for global B2B clientele & orders.

## Confidentiality & IP Guardrails (Confirmed)
- **DO NOT display publicly:** MIDO Milan 2028 (unconfirmed), 20,000 → 60,000 frames/month capacity numbers (private), or public downloadable PDF lookbooks/technical spec sheets (design copyright protection).
- **DO include:**
  - Interactive **OEM / Private-Label Customizer** (safe visual preview of buyer's brand/temple engraving & finish without exposing CAD/IP)
  - **Direct Order & Sample Kit Drawer (`vaul`)** + **WhatsApp Business Trade Desk**
  - **Indo-Italian Provenance** (Palette A + C fusion + `olta-nachfolge.com` motion & layout)

## Final Confirmed Architecture & Page Split
- **Features Approved:** All 6 IP-safe features (OEM Private-Label Studio, Sample Kit + WhatsApp Trade Desk, Request-Only Private Catalog, Optometrist Fit & Ergonomics Guide, Tactile Acetate & Finish Explorer, Indo-Italian Provenance & Export Readiness).
- **Multi-Page Structure:** Keep pages cleanly separated (do NOT cram everything on `/`):
  - `/` — Clean 5-act `olta-nachfolge.com` editorial homepage (Hero, Manifesto, Curated Collections preview, Tactile Acetate Explorer, Dark Partner CTA/Footer)
  - `/collections` — Full 9-SKU catalog + `vaul` Quick-View + Request Private Catalog
  - `/oem-studio` — Interactive OEM / Private-Label Customizer (live temple laser-engraving preview)
  - `/atelier` — Optometrist Fit & Ergonomics Guide + 10-Step CNC Workflow + Export Readiness
  - `/our-story` — Dedicated Board of Directors (4 founders/partners) & Year-by-Year Factory History (2021 → 2025)
  - `/contact` — B2B Partner Inquiry + WhatsApp Business Trade Desk + Private Catalog Request
- **Strict NDA Rule:** Never mention any confidential Indian brand collaborations, NDA accounts, unconfirmed MIDO 2028 dates, or private 20k–60k production numbers.

## Vibrant Indian Heritage × Italian Design Direction (Confirmed)
- **Cultural Identity:** Unmistakably **Indian** — vibrant royal Indian colors and heritage architectural motifs (palace *jaali* latticework, heritage hotel floor-tile geometry, lotus filigree) woven subtly into dark and sandstone backgrounds so international visitors immediately feel Indian culture and hospitality.
- **Vibrant Indian Luxury Palette:**
  - Dark Luxury Acts: Royal Peacock-Obsidian (`#0E111B`) with subtle gold/saffron *jaali* tile filigree in the background
  - Light Editorial Acts: Warm Jaipur Sandstone Ivory (`#FBF6EE`) with subtle tile texture
  - Vibrant Accents: Saffron Marigold (`#E09132`), Sindoor Terracotta Crimson (`#B83B2E`), Peacock Emerald (`#136F63`), Royal Gold (`#D4A24C`)
- **Italian Essence:** Clean, finished modern product presentation, refined typography (`Albert Sans` + `Instrument Serif` + `Fragment Mono`), and `olta-nachfolge.com` motion discipline.
- **Logo Sub-line:** `GUJARAT, INDIA · EST. 2021` (authentic Indian origin; keep Italian design influence in editorial story copy, not as a co-origin in the logo).
- **Confirmed Hero Layout (Option B — Centered Editorial Stack):** Centered typography (`Made in India. Styled in Italy.`, `/ GUJARAT, INDIA · EST. 2021`, `Explore Collections →`) above a single unobstructed wide cellulose acetate focal photograph; limited `#0E111B` / `#FBF6EE` / `#E09132` palette with subtle *jaali* hairline; zero generic gradients or unnecessary cards.

## Confirmed Faceted Bevel UI System (Concept 1)
- **Geometry:** Embed the 45° chiseled bevels of EKA's thick-rim sculpted cellulose acetate frames across 100% of the UI using pure-CSS `clip-path` chamfered corners (`.chamfer-lg`, `.chamfer-md`, `.chamfer-sm`) with crisp 1px architectural hairline borders—zero soft rounded AI-template bubbles.
- **Palette (Concept 1):** Royal Peacock-Obsidian (`#0E111B`), Jaipur Sandstone (`#FBF6EE`), Marigold Saffron (`#F2992E`), Sindoor Vermilion (`#C83E2B`), Peacock Emerald (`#0F7B6C`).
