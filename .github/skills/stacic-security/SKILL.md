---
name: static-security
description: Security rules for a client-only static site — secrets, forms, links, injection. Load for forms, env vars, or any data handling.
---
# Static Security

## Secrets
- `VITE_*` env vars are **public** (inlined into the bundle). Only put public-by-design
  values there (e.g. a Formspree endpoint ID, a public site key).
- **Never** place a private API key, token, or credential in client code or `VITE_*`.
  A static site has no server to hide secrets — if a feature needs a secret, it needs a
  backend (out of scope; flag to the user).

## Forms (contact / devis)
- Submissions go to a third-party endpoint (Formspree/EmailJS). Validate client-side
  (React Hook Form + Zod) AND rely on the provider's server-side checks.
- Sanitize/never `dangerouslySetInnerHTML` on user input.
- Add a consent checkbox + privacy link (data minimization: only ask what's needed).
- Rate-limit awareness: note to user that abuse protection is provider-side.

## Links & embeds
- All external links (`target="_blank"`) → `rel="noopener noreferrer"`.
- Google Maps embed via official iframe; no user-supplied URLs in `href`/`src`.
- No open redirects: never build a redirect from query params without an allowlist.

## Headers / hygiene
- Keep dependencies updated; no abandoned packages.
- Recommend a CSP meta/`vercel.json` header (script-src self + allowed hosts) — note it,
  don't block dev.
- No source maps in production build.

## Checklist
- [ ] No private secret in client/`VITE_*`.
- [ ] Form validated + consent + privacy link; no innerHTML of user data.
- [ ] External links have rel="noopener noreferrer"; no open redirect.
- [ ] CSP + no prod source maps noted/applied.