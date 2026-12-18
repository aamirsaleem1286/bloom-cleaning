# MK Bloom Enterprise – Premium Cleaning Services Website

A premium, production-ready marketing website for **MK Bloom Enterprise**, a professional cleaning services business based in Kuala Lumpur, Malaysia. Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and a real React Three Fiber 3D hero scene.

## Tech Stack

- **Next.js 16** (App Router, TypeScript)
- **React 19**
- **Tailwind CSS v4**
- **Framer Motion** (animations & reveals)
- **Three.js + React Three Fiber + Drei** (interactive 3D hero/experience scenes)
- **React Hook Form + Zod** (validated forms)
- **Lucide React** (icons)

## Features

- Premium responsive UI (desktop, tablet, mobile)
- Interactive 3D hero scene (floating bubbles/sparkles) with mobile/reduced-motion fallback
- Animated sections, counters, hover interactions, FAQ accordion
- Service pages for all 10 services + services index
- Functional quote/contact form with validation and API route (`/api/quote`)
- WhatsApp prefilled booking CTA, click-to-call, email links
- SEO metadata, Open Graph image, sitemap, robots, manifest, LocalBusiness JSON-LD
- Clean component-based architecture

## Pages

- `/` Home
- `/about` About Us
- `/services` Services index
- `/services/home-cleaning`
- `/services/office-cleaning`
- `/services/deep-cleaning`
- `/services/carpet-cleaning`
- `/services/sofa-cleaning`
- `/services/mattress-cleaning`
- `/services/curtain-cleaning`
- `/services/floor-scrubbing`
- `/services/post-renovation-cleaning`
- `/services/move-in-move-out-cleaning`
- `/contact` Contact / Quote
- `/privacy-policy`
- `/terms-and-conditions`

## Business Info (used in site)

- **Business:** MK Bloom Enterprise
- **Location:** Kuala Lumpur, Malaysia
- **Phone:** +60 11-6083 6781
- **Email:** info@mkbloomcleaning.com
- **Hours:** Monday–Sunday, 9 AM–6 PM
- **Highlights:** SSM Registered, 5+ Years Experience, Professional Cleaning Staff, Eco-Friendly Cleaning Products, No Upfront Payment, Customer Satisfaction Guarantee

## Getting Started

### Prerequisites
- Node.js 18+ (Node 20+ recommended)
- npm

### Install
```bash
npm install
```

### Environment variables
Copy the example file and adjust if needed:

```bash
# Windows PowerShell
Copy-Item .env.example .env.local
```

```bash
# macOS/Linux
cp .env.example .env.local
```

`.env.example`:
```env
# Optional: forward quote form submissions to an external endpoint
# (e.g. Formspree, Make.com webhook, Zapier webhook, or your own CRM)
CONTACT_WEBHOOK_URL=

# Public site URL
NEXT_PUBLIC_SITE_URL=https://mkbloomcleaning.com
```

> The quote form works without a webhook (submissions are accepted by the API route and logged server-side). Set `CONTACT_WEBHOOK_URL` to forward leads to your CRM/form inbox.

### Run locally (development)
```bash
npm run dev
```
Open http://localhost:3000.

### Lint
```bash
npm run lint
```

### Production build
```bash
npm run build
npm run start
```

## Project Structure

```text
src/
  app/                  # App Router pages, layout, API routes, metadata routes
    api/quote/          # Quote form POST endpoint
    services/[slug]/    # Dynamic service detail pages
  components/
    3d/                 # React Three Fiber scenes (HeroScene, BubblesScene)
    layout/             # Navbar, Footer, PageHero, WhatsApp float
    sections/           # Page sections (Hero, Services, FAQ, QuoteForm, etc.)
    ui/                 # Reusable UI primitives (Button, Reveal, Accordion)
  config/               # Site/business config, image references
  lib/                  # Utilities
public/                 # Static assets
```

## Form Handling / Lead Delivery

The quote form posts to `POST /api/quote` and is validated with Zod.
- Default: accepts and logs the request (safe server-side handling).
- Optional: set `CONTACT_WEBHOOK_URL` to forward submissions to Formspree/Make/Zapier/your backend.

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Go to [Vercel](https://vercel.com) and import the GitHub repo.
3. Framework preset: **Next.js** (auto-detected).
4. Add environment variables from `.env.example` (optional).
5. Deploy.

Vercel will run `npm install` and `npm run build` automatically.

## Notes

- 3D scenes load client-side and fall back to a lightweight animated/static visual on small screens and for `prefers-reduced-motion`.
- Remote images are loaded from Unsplash (configured in `next.config.ts`).
- No secrets are committed; use `.env.local` for local secrets.
