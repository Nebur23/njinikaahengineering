---
name: component-system
description: Hybrid rules — shadcn for primitives, custom for marketing. Naming, file layout, props. Load for any component work.
---
# Component System

## The hybrid matrix
| Need | Use |
| --- | --- |
| Modal, Dialog, Tabs, Accordion, Dropdown, Toast, Form fields, Tooltip | **shadcn/ui** (Radix-based) |
| Navbar, Hero, ServiceCard, DestinationCard, TrustBar, Testimonials, Footer, CTA blocks | **Custom** |
| Button/Input/Badge | shadcn, then **restyled** to our tokens |

Rule of thumb: *if a user interacts with it as a control → shadcn; if it presents brand
content → custom.* Never ship a marketing section that looks like an unmodified shadcn
default (reads as a template).

## File layout
src/components/ui/      # shadcn primitives (copied, owned, restyled)
src/components/<domain>/ # custom reusable pieces (ServiceCard, DestinationCard)
src/sections/           # page sections (Hero, Services, Destinations, Contact, Footer)
src/lib/motion.ts       # shared Framer variants
src/styles/tokens.ts    # design tokens

## Conventions
- Functional components, named exports, `interface Props` with explicit types.
- Props are typed; no `any`. Default props via destructuring, not defaultProps.
- Composition over inheritance: sections compose small components + tokens.
- A section owns its layout; a card owns its content. Keep responsibilities split.
- Split any component > ~150 lines or mixing layout+logic; propose the split first.

## Styling
- Tailwind classes referencing theme tokens only (see design-system).
- Variants via `cva` (class-variance-authority) when a component has states (size, tone).

## Do / Don't
- DON'T hand-roll a focus-trapped modal — use shadcn Dialog.
- DON'T use shadcn `Button` default styling on the hero CTA — restyle to amber/navy.
- DON'T duplicate a card's logic across sections — extract to components/<domain>.

## Checklist
- [ ] Primitive vs custom decision matches the matrix.
- [ ] File placed in correct folder; named export + typed props.
- [ ] No hardcoded styles (tokens only); cva used for variants.
- [ ] Component is single-responsibility and < ~150 lines.