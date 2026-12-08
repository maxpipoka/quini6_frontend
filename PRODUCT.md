# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 5 + React + Tailwind + TypeScript, deployed on Vercel. Backend API separate (JWT auth, REST endpoints for draws and admin).

## Users

**Primary**: Players of Quini 6 (Argentina's national lottery) who want to check results, search if their number combinations have ever won, and view historical statistics.

**Situation**: Just after a draw occurs, or when reviewing past draws.

**Job to be done**: "Did my numbers win?", "When did this combination last hit?", "Which numbers appear most frequently?"

**Secondary**: Lottery administrators who manage draws via the admin panel (create/edit draws, bulk import from CSV/XLSX).

## Product Purpose

Provide a fast, accessible, official-source frontend for Quini 6 results and statistics. Enable users to:
- View the latest draw across all 4 modalities (Tradicional, La Segunda, Revancha, Siempre Sale)
- Search any 6-number combination across historical draws with modality and date results
- Browse paginated draw history
- Analyze number frequency statistics

**Success means**: Users find their answer in <3 seconds, trust the data as official, and return for every draw.

## Positioning

The only frontend that combines: official data source + combination search (6 numbers across all modalities + dates) + frequency statistics + accessible, performant UX. Neighboring products (official site, aggregators) lack one or more of: combination search, multi-modality view, or modern web performance.

## Operating Context

- **Draw schedule**: Official draws occur on fixed days; data published shortly after
- **Data source**: Backend API with REST endpoints (`/api/draws/*`, `/admin/*`)
- **Auth**: JWT with HttpOnly cookies + refresh tokens; admin routes protected
- **Admin workflows**: Create/edit individual draws; bulk import CSV/XLSX via 4-step wizard (upload → preview → confirm → progress/result)
- **Locale**: Spanish (Argentina) — date formatting, number formatting, currency
- **Ads**: Ad slots present on home page (collapsible when empty)

## Capabilities and Constraints

**Confirmed functionality**:
- Public: Home (hero, latest draw, recent draws, CTA), Search (`/buscar`), Draw detail (`/sorteos/[id]`), History (`/sorteos`), Legal pages
- Admin: Login, Draws CRUD (`/admin/draws`), Bulk import (`/admin/import` — wizard with Web Worker parsing, duplicate policy SKIP/REPLACE/ABORT, progress polling), Health check
- Technical: SSR with Astro, React islands for interactive components, Web Worker for large file parsing, MSW for API mocking in tests, Playwright for E2E/a11y/visual, Storybook for component docs

**Technical constraints**:
- Backend API is separate; frontend cannot change API contracts
- JWT auth via HttpOnly cookies (cross-domain considerations in prod)
- Vercel deployment with `@astrojs/vercel` adapter
- Node >= 22.23.4

**Terminology**:
- "Sorteo" = draw (officialNumber, date, 4 modalities × 6 numbers)
- "Modalidad" = Tradicional | La Segunda | Revancha | Siempre Sale
- "Combinación" = 6 user-selected numbers to search

**Undecided / open**:
- Whether bulk import supports XLSX (adds ~200KB sheetjs) or CSV-only MVP
- Duplicate detection key: `officialNumber` only, or `officialNumber + drawDate`
- Retry failed imports (deferred to Phase 4)

## Brand Commitments

- **Name**: "Info Quini 6" / "Quini 6 Frontend"
- **Voice**: Clear, trustworthy, utilitarian — not promotional
- **Official data**: All results sourced from official lottery data; "OFICIAL" badge shown on latest draw
- **No gambling features**: Pure information/reference; no betting, predictions, or number generation

## Evidence on Hand

- **Real data structure**: 4 modalities, 6 numbers each, numbers 1–46, officialNumber sequential
- **API contracts**: Zod schemas in `src/lib/schemas.ts` (DrawSummary, DrawDetail, ImportPreview, ImportStatus, ImportResult)
- **Component library**: Button, Input, Select, Modal, Progress, FileDropzone, Toast, Table, Pagination, NumberBall, DrawCard, PrizeTable, NumberFrequency
- **Admin components**: ImportWizard (4 steps), ImportPreviewTable, ImportProgress, ImportHistoryTable, ImportErrorDetails, DrawFormWizard
- **Visual regression fixtures**: Storybook stories + Playwright visual tests for all UI components
- **Mock data**: 30 draws of mock data for build-time static generation fallback
- **Absences**: No real testimonials, case studies, press assets — future work must not fabricate these

## Product Principles

1. **Official first** — Data accuracy and source trustworthiness outweigh visual flair
2. **Speed to answer** — User reaches their result (latest draw, search hit, frequency) in minimal clicks and milliseconds
3. **Accessible by default** — ARIA roles, semantic HTML, keyboard navigation, color contrast are not optional
4. **Resilient to API failure** — Mock fallback at build time; graceful degradation at runtime
5. **Admin efficiency** — Bulk operations (import) must handle 50MB files without blocking UI

## Accessibility & Inclusion

- WCAG 2.1 AA target (tested via `@axe-core/playwright` in CI)
- Spanish (Argentina) locale for dates, numbers, currency
- Keyboard-navigable all interactive components
- Semantic HTML structure (main, section, article, header, footer, nav)
- ARIA labels on icon-only buttons, status regions for loading/polling
- Reduced motion respected (CSS `prefers-reduced-motion`)