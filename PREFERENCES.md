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
