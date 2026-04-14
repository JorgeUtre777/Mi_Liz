# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Mi Liz Real Estate — a Spanish-language luxury property listing site (Venezuelan market). The repo is a monorepo with two independent sub-projects:

- `frontend/` — Next.js 16 app (the public-facing website)
- `studio-property/` — Sanity v5 Studio (the CMS backend)

---

## Commands

### Frontend (`cd frontend` first)

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run lint     # ESLint check
```

### Sanity Studio (`cd studio-property` first)

```bash
npm run dev      # Start Sanity Studio (localhost:3333)
npm run build    # Build the Studio
npm run deploy   # Deploy Studio to sanity.io hosting
```

---

## Architecture

### Data Flow (Current State)

The frontend currently uses **mock data** from `frontend/lib/mockData.ts` instead of live Sanity queries. Both `app/page.tsx` (home) and `app/properties/[slug]/page.tsx` (detail) import `mockProperties` directly. The Sanity client (`frontend/lib/sanity.client.ts`) and image URL builder (`frontend/lib/image.ts`) are already wired up but not yet used in pages — the migration to live Sanity data is pending.

### Frontend Key Files

- `lib/mockData.ts` — `Property` TypeScript interface + mock property array matching the Sanity schema exactly. This is the source of truth for data shape until Sanity is wired in.
- `lib/sanity.client.ts` — Sanity client using env vars `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION`. Falls back to hardcoded defaults.
- `lib/image.ts` — `urlForImage()` helper using `@sanity/image-url` to resolve Sanity image assets to CDN URLs.
- `app/page.tsx` — Client Component (`'use client'`). Handles search and venta/alquiler filter state client-side over the mock array.
- `app/properties/[slug]/page.tsx` — Server Component. Property detail with sticky sidebar CTA (desktop) and floating CTA (mobile), both linking to WhatsApp. The advisor's WhatsApp number is hardcoded as `584247092095`.

### Sanity Schema

Defined in `studio-property/schemaTypes/property.ts`. The single `property` document type has: `title`, `slug` (auto-generated from title), `operationType` (`'venta'` | `'alquiler'`), `price`, `bedrooms`, `bathrooms`, `parking`, `area`, `mainImage` (with hotspot), `description` (Portable Text array).

### Styling

Tailwind CSS v4 with dark theme (`bg-zinc-950`) and amber accent (`amber-500`). Next.js `Image` component allows `images.unsplash.com` and `cdn.sanity.io` as remote patterns.

### Pending Work

When migrating from mock data to Sanity:
1. Write GROQ queries using `client` from `lib/sanity.client.ts`
2. Replace `mockProperties` imports in both page files
3. Use `urlForImage()` from `lib/image.ts` for `mainImage` assets
4. Set env vars in `.env.local` (Sanity project ID: `s1syzdzl`, dataset: `production`)
