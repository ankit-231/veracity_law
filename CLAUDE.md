# Veracity Law — Project Conventions

Single-page law firm website built with Nuxt 4. May later expand to include a blog (via `@nuxt/content`, added when needed — not scaffolded upfront).

## Conventions

### No magic strings/numbers
All site-specific data (firm name, contact number, email, address, social links, tagline, etc.) must live in a single config/constants file (e.g. `app/config/site.ts`), not hardcoded inline in components.

### Components — minimal but not overkill
Split into components only where the design has genuinely distinct sections. Baseline: `Navbar`, `Footer`, plus one component per real content section (e.g. `Hero`, `About`, `Services`, `Contact`) as the design dictates. Don't over-fragment a single page into many tiny components, and don't cram unrelated sections into one file.

### Git workflow
Claude must NOT run `git commit` or `git push`. Work should be organized into logical milestones; when a milestone is complete, stop and tell the user it's ready, and let the user run the commit/push themselves.

### Design source
Design is created externally via Claude Design and handed to Claude to implement. Keep this doc's guidance in sync with the current design/requirements as they evolve — update this file when the design changes materially.

Current design: "Modern Chambers" — premium, calm, credible. Handoff source:
`~/Downloads/Form response needed/design_handoff_veracity_law_landing/` (`Veracity Law.dc.html` + `README.md`).
It is a reference prototype (desktop 1440px + mobile 375px frames), not code to copy —
recreate pixel-close in Vue SFCs using the tokens below. All imagery in the prototype is
placeholder geometric SVG; real photography/icons come later.

**Colors**: `--charcoal:#232323` (primary dark surfaces), `--charcoal2:#151515` (darkest —
utility bar, footer), `--brass:#9C6B2E` (accent/CTAs/active states), `--brasslt:#E4C89A`
(light brass, utility bar text), `--bg:#F5F1EA` (warm ivory page bg), `--surface:#FFFFFF`
(cards/forms/nav), `--ink:#24211D` (default text), `--line:#DDD5C6` (hairlines/grid gutters).

**Typography**: Headings — Zilla Slab (500/600/700), H1 34–50px, H2 34px, H3 17px. Body —
Work Sans (400/500/600), 13–17px depending on context. Both via Google Fonts.

**Spacing**: section padding 100px vertical / 64px horizontal on desktop, 32–48px / 20px on
mobile. Card/grid gap 24px (practice-area cards use 2px grid-line gaps by design).

**Shape**: sharp/minimal radius throughout (0–4px) — "crisp legal chambers" character, do not
round beyond what's shown.

**Motion**: pulsing CTA `box-shadow` animation (2.4s ease-in-out infinite, brass glow,
`prefers-reduced-motion` must disable it), hero crossfade/slide ~300–400ms ease.

### SEO — extremely high priority
This site must be built SEO-first. Concretely:
- Use `useSeoMeta`/`useHead` for full meta tags (title, description, canonical, Open Graph, Twitter card) on the page, sourced from the central site config — no hardcoded/duplicated copy.
- Semantic HTML throughout (proper heading hierarchy starting at one `h1`, `nav`, `main`, `footer`, `address` for contact info, etc.) — not divs everywhere.
- Add structured data (JSON-LD) for `LegalService`/`Attorney`/`LocalBusiness` schema (name, address, phone, geo, opening hours) so the firm can appear correctly in search and maps results.
- Generate `robots.txt` and `sitemap.xml` (e.g. via `@nuxtjs/robots` and `@nuxtjs/sitemap` modules, or Nuxt's built-in equivalents).
- Optimize images (proper `alt` text, appropriately sized/compressed, use `<NuxtImg>` if `@nuxt/image` is added) and ensure fast load/Core Web Vitals (minimal JS, no layout shift).
- Prefer SSR/static generation (`nuxt generate`) over client-only rendering so content is crawlable.
- Use descriptive, keyword-relevant copy and URLs/anchors for sections.
