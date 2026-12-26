# Repository Agent Instructions

This repository is a **static bilingual marketing site (site vitrine)** for Njinikaah Engineering,
built with **React 18 + Vite + TypeScript + Tailwind + Framer Motion**, using a
**hybrid component system** (shadcn/ui for interactive primitives, custom components
for brand/marketing visuals). It is client-only: **no SSR, no server, no database,
no authentication.** It is deployed as static assets to Vercel/Cloudflare Pages.

## Component and guidance rules

- This project uses Bun only. Do not use npm or npx.
- Never install or add packages or shadcn components. Package/component work
  is performed by the user.
- Do not use the shadcn MCP server.
- Use the shadcn skill for composition and styling and use components already
  present in `src/components/ui`.
- Never hand-write a substitute for a registry component.
- Before coding a phase, list every missing component or package with the exact
  Bun command, then wait. If nothing is missing, continue.
- When guidance conflicts, priority is:
  1. Current phase prompt
  2. design-system
  3. brand-voice
  4. Other general skills

Before beginning a task, scan the routing table below and load every matching skill;
after finishing, run each loaded skill's checklist. Use only the skills relevant to
the task. All user-facing copy is in **French and English** (bilingual).

## Non-negotiables

- **Design tokens are the single source of truth.** Import colors/spacing/fonts from
  `src/styles/tokens.ts` and use Tailwind theme classes. NEVER hardcode a hex color or
  arbitrary px value in a component.
- **Semantic + accessible HTML.** One `<h1>` per page; `<header><nav><main><section><footer>`;
  every `<img>` has descriptive alt text (matches `assets-manifest`); every interactive
  element is keyboard-focusable with a visible focus ring; contrast >= 4.5:1 body / 3:1 UI.
- **Mobile-first Tailwind.** Write base styles for mobile, then `md:`/`lg:` upward.
- **No secrets in client code.** API keys for forms/email live in `import.meta.env.VITE_*`
  only if they are public-by-design (e.g. a Formspree endpoint ID); never put a private
  secret in the bundle.
- **Performance budget.** Hero image <= ~200KB optimized, lazy-load below-the-fold images,
  self-host fonts via `@fontsource`, respect Core Web Vitals (LCP < 2.5s, CLS < 0.1).
- **Motion guides attention, never distracts.** Animate on scroll with Framer Motion,
  honor `prefers-reduced-motion`, no animation > 0.6s, no playful loops (this is an
  engineering site, not a travel site). The single approved looping animation is the
  MeshingGears illustration; it must be user-pausable.
- **Split large or mixed-responsibility components.** When editing an already-large
  component, propose a responsibility-based split before expanding it.

## Skill routing

| When doing X | Load skill(s) |
| --- | --- |
| Any visual/marketing section (Hero, Capabilities, Process, Catalog, Footer) | [design-system](.github/skills/design-system/SKILL.md), [brand-voice](.github/skills/brand-voice/SKILL.md), [component-system](.github/skills/component-system/SKILL.md), [frontend-design](.github/skills/frontend-design/SKILL.md) |
| Any text content, bilingual toggle, translation, or dictionary work | [i18n-bilingual](.github/skills/i18n-bilingual/SKILL.md) and [frontend-internationalization-best-practices](.github/skills/frontend-internationalization-best-practices/SKILL.md) |
| Adding, placing, or describing an image/asset | [assets-manifest](.github/skills/assets-manifest/SKILL.md), [performance-static](.github/skills/performance-static/SKILL.md), [frontend-accessibility-best-practices](.github/skills/frontend-accessibility-best-practices/SKILL.md) |
| Styling with Tailwind / tokens | [design-system](.github/skills/design-system/SKILL.md), [frontend-tailwind-best-practices](.github/skills/frontend-tailwind-best-practices/SKILL.md) |
| Adding animation or scroll motion | [animation](.github/skills/animation/SKILL.md) |
| Building or reviewing a shadcn primitive (Dialog, Tabs, Accordion, Dropdown, Toast, Form) | [shadcn](.github/skills/shadcn/SKILL.md) + the configured shadcn MCP; do NOT use shadcn for marketing visuals |
| Contact/quote form, validation, or async submit | [static-security](.github/skills/static-security/SKILL.md), [component-system](.github/skills/component-system/SKILL.md), [frontend-react-best-practices](.github/skills/frontend-react-best-practices/SKILL.md) |
| Titles, meta, Open Graph, JSON-LD, sitemap/robots, prerender | [seo-local-business](.github/skills/seo-local-business/SKILL.md) |
| Image/font/bundle performance or Core Web Vitals | [performance-static](.github/skills/performance-static/SKILL.md), [vercel-react-best-practices](.github/skills/vercel-react-best-practices/SKILL.md) |
| Building or reviewing accessible UI | [frontend-accessibility-best-practices](.github/skills/frontend-accessibility-best-practices/SKILL.md) |
| Component boundaries, large components, feature colocation | [component-architecture](.github/skills/component-architecture/SKILL.md), [vercel-composition-patterns](.github/skills/vercel-composition-patterns/SKILL.md) |
| React state/hooks (mobile menu, language toggle, form state) | [react-hooks-and-state](.github/skills/react-hooks-and-state/SKILL.md), [frontend-react-best-practices](.github/skills/frontend-react-best-practices/SKILL.md) |
| Client-side routing (react-router v6 SPA) | [frontend-react-best-practices](.github/skills/frontend-react-best-practices/SKILL.md) |
| TypeScript types, props, contracts | [typescript-conventions](.github/skills/typescript-conventions/SKILL.md) |
| New UI visual direction or design review | [frontend-design](.github/skills/frontend-design/SKILL.md); for a Web Interface Guidelines audit also load [web-design-guidelines](.github/skills/web-design-guidelines/SKILL.md) |
| Page/route transitions | [vercel-react-view-transitions](.github/skills/vercel-react-view-transitions/SKILL.md); verify APIs against installed React version |
| Deployment to Vercel/Cloudflare | [deploy-to-vercel](.github/skills/deploy-to-vercel/SKILL.md); use [vercel-cli-with-tokens](.github/skills/vercel-cli-with-tokens/SKILL.md) when authenticating with a token |
| Writing or reviewing prose/docs | [writing-guidelines](.github/skills/writing-guidelines/SKILL.md) |
| Creating or updating agent skills | [skill-writing-best-practices](.github/skills/skill-writing-best-practices/SKILL.md) |
| **Before declaring any task done** | [qa-checklist](.github/skills/qa-checklist/SKILL.md) |

## Configured MCP servers

`shadcn` MCP (`npx shadcn@latest mcp`) for matching UI primitives. No Better Auth MCP,
no browser/Chrome DevTools MCP is configured (a static site does not need them). Do not
duplicate installed community skill or MCP documentation inside project skills.

## Framework and project facts

- Stack: React 18 + Vite + TypeScript + Tailwind + Framer Motion + lucide-react.
- Routing: client-side `react-router` (SPA mode). No loaders/actions/SSR.
- No database, no auth, no server code. Form submissions go to a third-party endpoint
  (Formspree/EmailJS) configured via `VITE_*` env vars.
- **Bilingual requirement:** The site is FR/EN from Day 1. All copy lives in `src/content/{fr,en}.ts`. Default is French.
- Design tokens live in `src/styles/tokens.ts` and are mirrored into the Tailwind theme.
- Assets live in `src/assets/` grouped by section; the filename→usage→alt mapping lives in
  the `assets-manifest` skill.
- Build output is static; for SEO the landing routes are prerendered at build time
  (see `seo-local-business`).

## Maintenance

When a convention changes or a new recurring pattern appears, propose an update to the
relevant skill and this routing table. Keep guidance concise and avoid duplicating
installed community skill or MCP documentation.