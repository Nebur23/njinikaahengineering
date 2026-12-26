---
name: performance-static
description: Image/font/bundle budgets and Core Web Vitals for a static Vite build. Load for perf, images, fonts, or bundle work.
---
# Performance — Static Build

## Targets
LCP < 2.5s · CLS < 0.1 · INP < 200ms · JS initial bundle < ~150KB gz (excluding framework).

## Images
- Serve WebP/AVIF; hero <= ~200KB, others <= ~120KB (run through Squoosh/sharp at build).
- `loading="lazy"` + `decoding="async"` below the fold; hero = `loading="eager"` + `fetchpriority="high"`.
- Always set `width`/`height` or `aspect-ratio` to prevent CLS.
- Use `<picture>`/`srcset` for responsive sizes.

## Fonts
- Self-host via `@fontsource/playfair-display`, `@fontsource/inter`, `@fontsource/caveat` (subset to latin).
- `font-display: swap`; preload the two critical fonts (Inter body + Playfair h1) in `<head>`.
- `preconnect` to any third-party origin (none expected — assets are local).

## Bundle
- `manualChunks` to split `framer-motion` and `lucide-react` from the app chunk.
- Import icons individually (`import { Plane } from 'lucide-react'`), never the whole set.
- Tree-shake Tailwind (content globs correct); no `safelist` bloat.
- No moment.js / lodash full / heavy carousels — use Framer + native scroll.

## Misc
- Lazy-load below-the-fold sections/components with `React.lazy` + `<Suspense>`.
- Add `<meta name="viewport">`; enable Vercel edge caching headers for hashed assets.

## Checklist
- [ ] Hero optimized + eager + fetchpriority; others lazy with dimensions.
- [ ] Fonts self-hosted, swapped, critical ones preloaded.
- [ ] framer-motion/lucide split into own chunk; icons imported individually.
- [ ] No CLS from images/fonts; budgets met.