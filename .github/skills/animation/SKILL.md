---
name: animation
description: Framer Motion patterns, scroll reveals, reduced-motion and timing caps. Load for any motion work.
---
# Animation

## Library
Framer Motion only. No GSAP unless explicitly requested.

## Core patterns
- Scroll reveal: `whileInView` + `viewport={{ once:true, margin:'-80px' }}`.
- Lists: stagger children via `variants` + `transition={{ staggerChildren:0.08 }}`.
- Hover lift: `whileHover={{ y:-4 }}` + `transition={{ duration: motion.fast }}`.
- Hero loop: subtle `animate={{ y:[0,-10,0] }}` `transition={{ repeat:Infinity, duration:6, ease:'easeInOut' }}`.
- Page transitions: wrap routes in `<AnimatePresence mode="wait">`.
- Scroll progress bar: `useScroll` + `useTransform` → `scaleX`.

## Reusable variants (import from src/lib/motion.ts)
export const fadeUp = { hidden:{opacity:0,y:24}, show:{opacity:1,y:0} }
export const stagger = { show:{ transition:{ staggerChildren:0.08 } } }
export const item = { hidden:{opacity:0,y:16}, show:{opacity:1,y:0} }

## Hero
- NO ambient float loop (that's travel energy). Hero = single crisp fade-up of headline +
  a subtle 1x scale-in (1.04 -> 1) on the product render. Duration <= 0.6s.

## Timing
- Durations: fast 0.18 / base 0.35 / slow 0.5 (snappier than travel = precision feel).
- Scroll reveal: whileInView once:true, y:16->0 only. No rotation, no bounce, no parallax.
- Respect useReducedMotion() -> static.

## Accessibility
- Gate ALL motion behind `const reduce = useReducedMotion();` → if true, render static
  (opacity 1, no transform) or set `transition={{ duration:0 }}`.
- Respect `prefers-reduced-motion` globally via a CSS fallback too.

## Do / Don't
- DON'T animate layout properties that cause reflow (use transform/opacity).
- DON'T animate more than one focal element per section.
- DON'T use parallax on text-heavy sections (hurts readability + CLS).

## Checklist
- [ ] Uses tokens for durations; nothing > 1s except hero loop.
- [ ] `useReducedMotion` respected.
- [ ] `viewport.once:true` so reveals don't re-fire on scroll back.
- [ ] Only transform/opacity animated (no layout thrash).