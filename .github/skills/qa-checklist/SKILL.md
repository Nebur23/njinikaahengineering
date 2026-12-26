---
name: qa-checklist
description: Definition of done. Load and run before declaring ANY task complete.
---
# QA Checklist — Definition of Done

Run after every task. A task is NOT done until every applicable box is checked. If you
cannot verify a box, state it explicitly instead of assuming.

## Accessibility
- [ ] One `<h1>`; logical heading order.
- [ ] Every meaningful `<img>` has French `alt` (matches assets-manifest); decorative ones `alt=""`.
- [ ] All controls keyboard-reachable; visible focus ring.
- [ ] Contrast >= 4.5:1 body, 3:1 large/UI.
- [ ] `prefers-reduced-motion` honored.

## Design / brand
- [ ] No hardcoded hex/px — tokens/Tailwind only.
- [ ] Correct fonts per role; CTA = amber-on-navy.
- [ ] Mobile-first, responsive at sm/md/lg.
- [ ] Copy French, matches brand-voice, no visa "garantie" claims.

## SEO
- [ ] Title/desc unique + within limits; lang="fr".
- [ ] OG + canonical present; og:image absolute.
- [ ] JSON-LD valid; sitemap/robots updated if routes changed.

## Performance
- [ ] Hero optimized/eager; others lazy with dimensions (no CLS).
- [ ] Fonts self-hosted + swapped; bundle chunks split as configured.

## Security
- [ ] No secret in client; form consent + safe links; no innerHTML of input.

## Code
- [ ] Typed props, no `any`, named exports, single-responsibility.
- [ ] No dead code, no TODOs left, no console.log.
- [ ] Build passes; no new TS/lint errors.

## Final
- [ ] State which skills were loaded and which rules were followed.
- [ ] List any open question or assumption made.