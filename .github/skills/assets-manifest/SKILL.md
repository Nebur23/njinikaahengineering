---
name: assets-manifest
description: Maps every image/icon to its section, French alt text and focal point. Load before using ANY asset.
---
# Assets Manifest

## Rule
Before referencing an image, read this file. If the asset is not listed, **do not invent
one** — request it or pick a listed one. Every `<img>` uses the French `alt` defined here.

## Directory layout
src/assets/{hero,destinations,services,team,motors,partners,icons}/

## Format
file | section | alt (FR) | focal | notes

## Entries (extend as you add images)
hero/hero-airplane.jpg | Hero bg | Avion décollant vers le ciel au-dessus de Douala | center | primary hero, ~200KB webp
hero/dubai-skyline.jpg | Hero slide | Skyline de Dubaï au coucher du soleil | right
destinations/flag-tanzanie.png | Destinations grid | Drapeau de la Tanzanie | center | small flag, no alt needed if decorative
services/visa-passport.jpg | Visa section | Passeport avec vignette visa | left
team/ali-portrait.jpg | About | Ali, fondateur d'Ali Trans Travel | top | real client photo
motors/toyota-suv.jpg | Motors | SUV Toyota neuf en location | center
partners/air-france.png | Trust bar | Logo Air France | center | render grayscale in UI
partners/ethiopian.png | Trust bar | Logo Ethiopian Airlines | center | grayscale
partners/royal-air-maroc.png | Trust bar | Logo Royal Air Maroc | center | grayscale
partners/asky.png | Trust bar | Logo ASKY Airlines | center | grayscale

## Alt-text rules
- Decorative images (flags next to a visible name, partner logos next to text) → `alt=""` + `aria-hidden`.
- Content images → descriptive French alt, no "image de"/"photo de".
- Never leave `alt` empty on a meaningful image.

## File hygiene
- WebP/AVIF preferred; hero <= ~200KB, others <= ~120KB.
- Provide width/height or aspect-ratio to prevent CLS.
- Below-the-fold images: `loading="lazy"`.

## Checklist
- [ ] Every referenced asset exists in this manifest.
- [ ] alt text matches the manifest (or is correctly empty for decorative).
- [ ] File sizes within budget; lazy/aspect-ratio set.