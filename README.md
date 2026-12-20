# Kumo Web Studio — Master Template

A Next.js site template for Kumo Web Studio clients. The first niche is UK Thai
massage businesses; the structure is generic enough to extend to restaurants,
cafés, etc. later.

## Core rule

**Components contain no client content.** Every name, text, price, colour,
photo, link and opening hour comes from one file: `src/config.ts`. Turning
this template into a real client site means editing `src/config.ts` and
replacing the photos in `public/images/` — nothing else should need to
change.

## Stack

- Next.js 16 (App Router), TypeScript (strict), Tailwind CSS v4
- No CMS, no database, no UI library
- Fully static pages (everything prerenders at build time, except
  `/sitemap.xml`)

## Project structure

```
src/
  types/site.ts          SiteConfig type — the shape config.ts must satisfy
  config.example.ts       Reference config, filled with fake data
  config.ts               THE LIVE CONFIG — edit this per client
  lib/                     Small helpers (hours, theme, fonts, SEO, formatting)
  components/
    layout/                Header, Footer, MobileStickyBar, mobile menu
    sections/<name>/        One folder per section type:
      <Name>Default.tsx     The layout component
      index.tsx              variants map — picks a layout by name, falls
                              back to "default" if unknown
  app/
    page.tsx                Loops config.sections and renders each one
    layout.tsx               <html>/<body>, fonts, theme vars, JSON-LD
    privacy/page.tsx         Generic UK privacy policy page
    robots.ts, sitemap.ts    Generated from config.noindex / SITE_URL
    icon.tsx, apple-icon.tsx Favicon generated from config.business.logo
    opengraph-image.tsx      OG image generated from business name + colours
public/images/            logo.png, hero.jpg, about.jpg, gallery-1..8.jpg
```

## Starting a new client site

1. **Use this repo as a GitHub template** → create a new repo for the client
   (e.g. `kumo-<client-name>`).
2. **Edit `src/config.ts`** with the client's real details — business info,
   theme colours, treatments/prices, reviews, contact details, hours, FAQ,
   vouchers, SEO title/description. Leave `noindex: true` until the site is
   ready to go live (see below).
3. **Replace the photos** in `public/images/`, keeping the same filenames:
   `logo.png`, `hero.jpg`, `about.jpg`, `gallery-1.jpg` … `gallery-8.jpg`.
   The gallery only shows files that are both listed in `config.gallery` and
   actually present, so you can ship with fewer than 8.
4. **Set the booking link, Instagram/Facebook, and Google Maps embed** in
   `config.contact` — get the maps embed URL from Google Maps → Share →
   Embed a map.
5. Run it locally:
   ```bash
   npm install
   npm run dev
   ```
6. **Deploy to Vercel**: import the new repo in Vercel, no build settings
   needed. Set the environment variable `NEXT_PUBLIC_SITE_URL` to the
   production domain (e.g. `https://clientname.co.uk`) — this is used to
   build absolute URLs for the Open Graph image and structured data.
7. **Connect the domain** in Vercel's project settings once the client has
   one.
8. **Go live**: set `noindex: false` in `config.ts` once the site is ready
   to be found by search engines, and redeploy.

## Pulling template updates into a client repo

Each client repo starts as a copy of this template but doesn't stay linked
to it automatically. To pull in later improvements to the template (not the
client's own `config.ts` or photos):

```bash
# once, in the client repo
git remote add template https://github.com/<you>/<master-template-repo>.git

# whenever you want to pull in template updates
git fetch template
git pull template main
# resolve any conflicts — config.ts and public/images/* are almost always
# client-specific and should be kept as the client repo's own version
```

## Notes

- `src/lib/agency.ts` holds Kumo Web Studio's own name/URL (same across every
  client repo) — set `AGENCY_URL` once; until then the footer shows the name
  without a link.
- The "Open now / Closed" badge and mobile menu are the only interactive
  client-side pieces; everything else is static HTML for speed and SEO.
- Font pairing is one of `"serif" | "sans" | "elegant"`, set in
  `config.theme.font`. Colours (`primary`, `accent`, `bg`) are plain hex
  values, applied as CSS variables.

## Assumptions / left out (see also the chat for the full list)

- Placeholder photos in `public/images/` are solid-colour PNGs (saved with
  `.jpg` extensions to match the spec's fixed filenames) since no real
  photography was provided — replace them before launch.
- The JSON-LD address is emitted as a single `streetAddress` line, since
  `config.contact.address` is one string rather than separate
  street/city/postcode fields.
- `next/image` optimisation needs the `sharp` package to run at full quality
  in production on some hosts; Vercel includes it automatically, so this
  only matters for self-hosting.
- No automated tests are included — the template has no business logic
  beyond hours parsing, which is small enough to review by hand.
