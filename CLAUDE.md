# Billboard Directory TW (AdBoard.tw)

Taiwan's first transparent OOH (Out-of-Home) billboard directory platform.

## Tech Stack

- **Framework**: Astro 6 (static site generation)
- **UI**: React + Tailwind CSS
- **Data**: JSON files (src/data/)
- **Map**: Leaflet.js
- **Forms**: Formspree
- **Testing**: Vitest + Testing Library
- **Validation**: Zod
- **Deploy**: Netlify / Cloudflare Pages

## Architecture

- Static site with client-side filtering
- JSON data → Astro static paths → HTML pages
- React islands for interactive components (calculator, map, forms)
- Programmatic SEO pages (city × type combinations)

## Commands

```bash
pnpm dev          # Dev server
pnpm build        # Static build
pnpm test         # Run tests
pnpm test:watch   # Watch mode
```

## Data Schema

See `src/lib/schema.ts` for Zod schemas. Key entities:
- Billboard: individual ad placement
- City: location with content and FAQs
- BillboardType: categorization (T-bar, wall, LED, bus shelter)

## SEO Strategy

- Every billboard has its own URL with schema.org markup
- City landing pages for "[city] 廣告看板出租"
- Type landing pages for "[type] 廣告費用"
- Pricing guide hub page
