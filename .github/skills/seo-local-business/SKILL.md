---
name: seo-local-business
description: Static-SPA SEO — prerender, meta limits, Open Graph, JSON-LD LocalBusiness, sitemap/robots. Load for any page/meta work.
---
# SEO — Local Business (static SPA)

## The SPA problem
A client-rendered Vite app ships an empty `<body>` to crawlers. For a vitrine we must
**prerender** the landing route(s) at build time so HTML + meta + JSON-LD exist statically.
Approach: build-time prerender of `/` (and any added routes) into static HTML
(e.g. a small `react-dom/server` prerender script or `vite-plugin-prerender`). Keep it
simple: the single landing page prerendered is enough for this site.

## Per-page meta (set via react-helmet-async)
- `<html lang="fr">`.
- `<title>` <= 60 chars, unique, brand-suffixed: « Ali Trans Travel | Visa, Billets & Hôtels à Douala ».
- `<meta name="description">` <= 155 chars, benefit-led, includes "Douala" + "visa".
- Canonical URL (absolute, https).
- Open Graph + Twitter cards: og:title, og:description, og:image (absolute URL, 1200x630),
  og:locale `fr_FR`, og:type `website`.

## Languages (REQUIRED — bilingual site)
- <html lang="fr"> default; EN route lang="en". Add <link rel="alternate" hreflang="fr" ...>
  and hreflang="en" + hreflang="x-default" on every page.

## JSON-LD (Organization + Product)
{ "@context":"https://schema.org","@type":"Organization","name":"Njinikaah Engineering",
  "slogan":"Bringing Potentials for Excellence",
  "url":"https://njinikaahengineering.com","telephone":"+237641591565",
  "email":"njinikaheng@gmail.com",
  "address":{"@type":"PostalAddress","addressLocality":"Douala","addressCountry":"CM"},
  "openingHoursSpecification":{"@type":"OpeningHoursSpecification",
    "dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday"],"opens":"08:00","closes":"17:00"} }
# For each catalog item add a Product node:
{ "@type":"Product","name":"Feed pelleting machine","description":"...",
  "brand":{"@type":"Brand","name":"Njinikaah"},
  "additionalProperty":[{"@type":"PropertyValue","name":"Capacity","value":"700-1000 kg/h"}] }

## Keywords (B2B, not travel)
"machine fabrication Douala", "feed pellet machine Cameroon", "custom metal fabrication Cameroon",
"maize sheller machine". Write for a buyer, include "Douala/Cameroun" once naturally.


## Files
- `public/robots.txt`: allow all, point to sitemap.
- `public/sitemap.xml`: list prerendered routes with absolute URLs + lastmod.

## Do / Don't
- DON'T rely on runtime `document.title` only — prerender the meta.
- DON'T stuff keywords; write for a human, include "Douala"/"Cameroun" naturally once.
- DON'T forget og:image absolute URL (relative breaks social previews).

## Checklist
- [ ] Landing route prerendered with real HTML content.
- [ ] Unique title/desc within limits; lang="fr".
- [ ] OG + Twitter + canonical present; og:image absolute.
- [ ] Valid JSON-LD LocalBusiness/TravelAgency with NAP + hours + sameAs.
- [ ] robots.txt + sitemap.xml present with absolute URLs.