Closes #11

## Type
- [x] New feature

## Summary
- Home page UI improvements for better engagement and ad revenue
- Site renamed from "Quini 6 Estadísticas" to "Info Quini 6"

## Changes
| File | Change |
|------|--------|
| `src/components/draws/NumberBall.tsx` | Added `xl` and `2xl` size variants |
| `src/pages/index.astro` | Último sorteo: size=xl, modality titles text-3xl, gap-10; Sorteos recientes: single column list; ad slot; Ver todos as Button |
| `src/config/site.ts` | SITE_NAME → Info Quini 6 |
| `src/layouts/Layout.astro` | Title suffix, OG site_name, JSON-LD Organization/WebSite |
| `src/components/layout/Header.astro` | Logo text → Info Quini 6 |
| `src/components/layout/Footer.astro` | Brand text and copyright |
| `public/manifest.json` | PWA name → Info Quini 6 |
| `public/og-default.svg` | OG image text → Info Quini 6 |
| `src/pages/robots.txt.ts` | Comment updated |
| `tests/unit/site.test.ts` | Test updated for new SITE_NAME |

## Test Plan
- [x] `npm run build` passes
- [x] `npm test` - 534 tests pass
- [x] Manual verification of home page layout changes