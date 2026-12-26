---
name: i18n-bilingual
description: Enforces the FR/EN architecture, content separation, and translation rules for the bilingual vitrine. Load for any text content, toggle, or translation work.
---
# i18n — Bilingual (FR/EN)

## Architecture
- **Content separation:** NEVER hardcode user-facing text in JSX components. All copy must live in `src/content/{fr,en}.ts` (or a similar dictionary structure).
- **Default language:** French (`fr`). English (`en`) is the secondary toggle.
- **Implementation:** Use a simple React Context or a lightweight hook to swap the active dictionary. Do NOT use heavy libraries like `react-i18next` unless explicitly requested; a typed dictionary object is sufficient for a static vitrine.

## Rules
- **Technical consistency:** Technical terms must map 1:1.
  - *Example:* "Feed pelleting machine" ↔ "Machine à pellets".
  - *Example:* "Request a quote" ↔ "Demander un devis".
- **Specs are language-agnostic:** Numbers, units (kg/h, mm), and model codes (M40) remain identical in both languages. Do not translate "700-1000 kg/h".
- **SEO alignment:** The active language must update the `<html lang="...">` attribute and trigger the correct `hreflang` tags (see `seo-local-business` skill).

## Do / Don't
- DO use TypeScript interfaces for your content dictionaries to catch missing translations at build time.
- DO keep the UI layout stable when switching languages (English text is often longer; ensure containers have `min-height` or flex-wrap to prevent breaking).
- DON'T mix languages in the same component (e.g., a French heading with an English button).
- DON'T translate brand names or the tagline "Bringing Potentials for Excellence" unless a specific FR equivalent is provided in the manifest.

## Checklist
- [ ] No hardcoded strings in the component JSX.
- [ ] Both `fr` and `en` keys exist in the dictionary.
- [ ] Technical specs/units are untouched.
- [ ] Layout holds up when switching to the longer language (usually EN).