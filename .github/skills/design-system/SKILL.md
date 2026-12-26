---
name: design-system
description: Njinikaah Engineering tokens and UI rules. Tailwind v4 + shadcn/ui.
---
# Design System

## Brand tokens (src/index.css)
@theme {
  --color-graphite: #16191D;
  --color-steel: #2A313A;
  --color-brand-blue: #1D5BE0;
  --color-bg: #F4F6F8;
  --color-surface: #FFFFFF;
  --color-text: #101418;
  --color-line: #DCE2EA;
  --color-spec: #0E7C5A;
  --font-heading: "Space Grotesk", sans-serif;
  --font-sans: "Inter", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
  --radius-card: 0.5rem;
  --radius-pill: 9999px;
}

## shadcn mapping (:root)
primary = brand-blue, primary-foreground = surface, background = bg,
foreground = text, card/popover = surface, secondary/accent/muted backgrounds =
line or bg, muted-foreground = #5B6672, border/input = line, ring = brand-blue.

## Usage
- Headings font-heading, body font-sans, specs font-mono tabular-nums.
- Primary CTA: brand-blue background, white text, rounded-full.
- Grey text: text-muted-foreground.
- Light surfaces: eyebrow text-brand-blue; spec badge bg-spec/10 text-spec.
- Dark surfaces: eyebrow text-bg/80; spec badge bg-spec text-white.
- Light hero eyebrow: sentence case, `text-xs font-semibold text-brand-blue`;
  no uppercase transformation or wide tracking.
- Fonts come from @fontsource. No font CDN.
- Hex only in src/index.css and src/styles/tokens.ts.
- Use shadcn/ui primitives before writing custom ones.