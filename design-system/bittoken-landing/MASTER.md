# Design System — BitToken Landing Page

- **Product & Purpose:** Promotional landing page for BitToken ("Learn. Create. Earn."), a digital platform within CTC where users participate in eligible activities, engage with community features, and earn reward points according to platform rules.
- **Primary Visitor Task:** Understand BitToken in under 5 seconds, explore how it works, inspect platform pillars/features, and either click **Get Started** (placeholder awaiting official destination) or **Join WhatsApp Community**.
- **Audience & Devices:** Prospective digital learners, creators, and CTC community members across mobile (`375px`), tablet (`768px`), laptop (`1024px`), and desktop (`1440px`).
- **Stack:** React 18, Vite 6, Tailwind CSS v4, Lucide React, GSAP 3.
- **Tone & Signature Element:** Restraint-led dark fintech/creator editorial tone (`#101827` canvas, `#172235` cards, `#FF7900` / `#FFA126` accents); signature visual focus is the 3-depth animated 3D BitToken coin backdrop behind the hero headline.
- **Dials:** Variance `5/10` · Motion `5/10` · Density `3/10`
- **Anti-Patterns (Avoid):** Coinwise branding/copy, generic Bitcoin SVGs, investment-return promises, guaranteed-reward claims, raw emoji UI chrome, oversized cards, horizontal overflow.

## Colour Tokens (60-30-10)
- Primary Background (60%): `--bg-primary: #101827`
- Secondary Surface (30%): `--bg-surface: #172235`
- Subtle Border / Divider: `--border-subtle: rgba(255, 255, 255, 0.09)`
- Primary Text: `--text-primary: #FFFFFF` (17.4:1 on `#101827`)
- Secondary Text: `--text-secondary: #B8C2D1` (9.8:1 on `#101827`)
- Action Accent (10%): `--accent-primary: #FF7900` (with `#101827` button text for 6.5:1 contrast)
- Bright Highlight: `--accent-bright: #FFA126`

## Typography & Spacing
- Heading Font: `'Space Grotesk', system-ui, sans-serif` (`font-display: swap`)
- Body Font: `'Plus Jakarta Sans', system-ui, sans-serif` (`16px` base, `1.6` line-height, `font-display: swap`)
- Spacing Scale: `8px, 16px, 24px, 32px, 48px, 64px, 96px`
- Touch Targets: Minimum `44×44px` on all interactive buttons, links, and mobile menu controls.
