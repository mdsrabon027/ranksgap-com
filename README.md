# RanksGap.com — Astro site (demo / pre-launch)

Real Astro + Tailwind build of the approved `ranksgap-com` demo artifact.
Luminary-clean design, SmartBug proof ideas, deep navy `#0B2447` → royal blue
`#1E40AF` hero, gold `#FBBF24` CTA. No teal/emerald/coral, no Luminary
yellow-orange-purple.

## Status: DEMO — NOINDEX

- Every page carries `<meta name="robots" content="noindex, nofollow">`.
- `public/robots.txt` disallows all crawling.
- All results, testimonials and prices are labelled **demo/sample**.

Remove the noindex meta in `src/layouts/BaseLayout.astro` and update
`robots.txt` only when the site is ready to go live.

## Develop / build

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Adding blog posts (~5/week)

Add a Markdown file to `src/content/blog/` with frontmatter:

```yaml
---
title: "Post title"
description: "Short description for SEO."
pubDate: 2026-12-10
category: "SEO"
author: "Srabon"
---
```

Posts appear automatically at `/insights/` and `/insights/<slug>/`.

## Still needed from the user (real info)

- Full name + real photo + bio for the author page
- Real client results, case-study details and testimonials
- Real pricing / packages
- Logo (currently a text mark)
- GitHub / Cloudflare / DNS access — only when deploying live (not needed now)
