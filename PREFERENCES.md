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
