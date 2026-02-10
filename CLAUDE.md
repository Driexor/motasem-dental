# Dr. Motasem Al Basyouni Dental Clinic — Project Context

## What Is This

A bilingual (Arabic/English) dental clinic website for **Dr. Motasem Al Basyouni**, located in **Jabal Al-Taj, Amman, Jordan**. It's a marketing/brochure site — no backend, no database, no user accounts. The clinic operates 24/7 with emergency services.

**Live domain:** `motasembasyouni.com`

## Tech Stack

| Layer        | Technology                     |
| ------------ | ------------------------------ |
| Framework    | Next.js 16.1 (App Router)     |
| Language     | TypeScript 5 (strict)         |
| UI           | React 19                      |
| Styling      | Tailwind CSS v4 + CSS vars    |
| Icons        | lucide-react                  |
| i18n         | next-intl 4.6                 |
| Animations   | framer-motion (installed, barely used) |
| Carousel     | embla-carousel-react (installed, unused) |
| Utilities    | clsx + tailwind-merge → `cn()` helper |

**Path alias:** `@/*` → `./src/*`

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout (html/body shell)
│   ├── globals.css             # Tailwind imports + CSS color variables
│   ├── robots.ts               # SEO: robots.txt generator
│   ├── sitemap.ts              # SEO: XML sitemap (5 pages × 2 locales)
│   └── [locale]/               # ar | en — all routes live here
│       ├── layout.tsx          # Locale layout: fonts, dir, JSON-LD schemas
│       ├── page.tsx            # Home: Hero + ServicesOverview + AboutPreview + CTA
│       ├── services/page.tsx   # Detailed services (6 services with images)
│       ├── about/page.tsx      # Doctor profile, credentials, stats, values
│       ├── gallery/page.tsx    # Before/after case photos (5 cases)
│       └── contact/page.tsx    # Contact info, WhatsApp link, hours, map placeholder
│
├── components/
│   ├── layout/                 # Persistent shell components
│   │   ├── header.tsx          # Sticky nav + mobile hamburger menu
│   │   ├── footer.tsx          # 4-column footer grid
│   │   ├── language-switcher.tsx # AR ↔ EN toggle
│   │   ├── whatsapp-button.tsx # Fixed floating CTA (bottom corner)
│   │   └── index.ts            # Barrel export
│   ├── sections/               # Home page sections (reusable)
│   │   ├── hero.tsx            # Doctor photo + stats + dual CTAs
│   │   ├── services-overview.tsx # 6-card grid linking to /services
│   │   ├── about-preview.tsx   # Brief doctor intro + link to /about
│   │   ├── cta-section.tsx     # Full-width gradient CTA band
│   │   └── index.ts            # Barrel export
│   └── ui/
│       └── logo.tsx            # Tooth icon + clinic name (supports dark variant)
│
├── i18n/
│   ├── routing.ts              # Locales: ['ar','en'], default: 'ar', always prefix
│   └── request.ts              # Server-side translation loader
│
├── lib/
│   ├── constants.ts            # SITE_CONFIG + SERVICES — single source of truth
│   ├── seo.ts                  # JSON-LD schema generators (LocalBusiness, Medical, etc.)
│   └── utils.ts                # cn() classname merger
│
messages/
├── ar.json                     # Arabic translations (all UI text)
└── en.json                     # English translations

middleware.ts                   # next-intl locale routing middleware

public/images/
├── dr-motasem/                 # Doctor photos (profile.jpg, professional.jpg)
├── services/                   # One image per service (6 files)
├── gallery/                    # case1-5 before/after pairs (10 files)
├── clinic/                     # 3d-imaging.jpg
└── logo.svg
```

## Key Architectural Decisions

### Rendering
- **Pages = server components** (async, call `setRequestLocale()` + `getTranslations()`)
- **Interactive components = client** (`'use client'`) — header, footer, sections with translation hooks
- No API routes. No data fetching. All content is static/hardcoded.

### Internationalization
- Arabic is the **default locale** (locale detection disabled)
- URLs always include locale prefix: `/ar/services`, `/en/about`
- RTL/LTR set on `<html dir>` in locale layout
- Fonts switch per locale: **Tajawal** (Arabic) / **Inter** (English)
- Translations split by namespace: `Hero`, `Services`, `About`, `Contact`, etc.

### Styling
- **Color palette** defined as CSS variables in `globals.css`:
  - Primary: clinical teal (`--primary-500: #0D9488`)
  - Accent: gold (`--gold-500: #D4A527`)
  - Neutrals and semantic colors (success/warning/error)
- Mobile-first responsive design
- RTL handled via Tailwind utilities + `dir` attribute

### SEO
- Every page has `generateMetadata()` with locale-specific titles, descriptions, keywords
- JSON-LD schemas injected in locale layout: `LocalBusiness`, `MedicalOrganization`, `Website`, `Breadcrumb`
- Sitemap generates 10 URLs with hreflang alternates
- Keywords target local Amman dental searches in both languages
- Canonical URLs + language alternates on all pages

## How to Add/Modify Content

| Want to...                  | Edit this                           |
| --------------------------- | ----------------------------------- |
| Change clinic info/hours    | `src/lib/constants.ts` → `SITE_CONFIG` |
| Add/edit a service          | `src/lib/constants.ts` → `SERVICES` + translation keys in `messages/*.json` |
| Update page text            | `messages/ar.json` and `messages/en.json` |
| Add a gallery case          | Add images to `public/images/gallery/` + update gallery page component |
| Change colors               | CSS variables in `src/app/globals.css` |
| Modify SEO schemas          | `src/lib/seo.ts`                    |
| Update page metadata        | `generateMetadata()` in each page file |

## Commands

```bash
npm run dev      # Dev server (localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```

## Business Context

- **Doctor:** Dr. Motasem Al Basyouni (4+ years experience)
- **Location:** Jabal Al-Taj, above Al-Hanayen Restaurant, Amman, Jordan
- **Coordinates:** 31.9539, 35.9106
- **Phone:** +962 79 680 5069 (primary), +962 79 175 0967 (secondary)
- **WhatsApp:** +962796805069 (primary CTA throughout the site)
- **Hours:** 24/7, emergency services available
- **Instagram:** @motasem_albasyouni
- **Services:** General dentistry, cosmetic dentistry, dental implants, orthodontics, root canal, extractions

## Unused Dependencies

These are installed but not currently used in code:
- `framer-motion` — no animations implemented with it
- `embla-carousel-react` — no carousel components exist
- `class-variance-authority` — not imported anywhere
- `@tailwindcss/typography` — prose classes not used
