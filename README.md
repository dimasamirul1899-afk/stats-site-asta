# Statistik Indonesia — make.fun entry

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![country](https://img.shields.io/badge/country-Indonesia-red)](https://www.bps.go.id)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

A static national statistics site for **Indonesia**, built for the make.fun
bounty ["Make the best national statistics site"](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

Every figure on the site is real and was checked against a named source
during the build: **BPS — Statistics Indonesia** (population, GDP, inflation,
labour, poverty, HDI, provincial data), **Bank Indonesia** (inflation target),
**Kementerian Keuangan / BPS** (trade), and the **World Bank** (WDI 2024).
Each figure shows its source and reference period next to it, and the
Sources page lists all 13 releases used, with method notes and an honest
list of what the site does *not* cover.

## What is inside

- **Ringkasan (Overview)** — 8 headline indicators, GDP-growth and inflation charts, top-5 provinces, latest official releases.
- **Penduduk** — population, generations (SUPAS 2025), age structure, 10 largest provinces.
- **Ekonomi** — GDP 2021–2025, sector shares, exports/imports and trade balance 2021–2024, top export commodities.
- **Harga** — CPI, monthly inflation 2025, components, annual series, BI target.
- **Tenaga Kerja** — unemployment (TPT), labour force, formal/informal split, provincial extremes.
- **Kemiskinan** — poverty rate and trend, extreme poverty, Gini ratio, poverty line, poverty by island.
- **Kesehatan** — life expectancy, HDI 2020–2025 and its four components, provincial HDI gap.
- **Pendidikan** — expected and mean years of schooling.
- **Daerah** — comparison table for all **38 provinces** (poverty Mar 2025 + HDI 2024, both complete) with live search, island filter, and sorting. Filter state lives in the URL hash, so a filtered view is shareable.
- **Sumber Data** — every source with the figures taken from it, method notes, and coverage gaps (e.g. provincial populations shown only for the 10 largest, as published).

## Tech

Plain static files, no build step, nothing loaded over the network:

- `app/index.html` — shell, header, nav, footer
- `app/style.css` — statistics-office styling, responsive down to 390 px
- `app/data.js` — all verified figures + sources
- `app/charts.js` — hand-built SVG line / bar / column charts
- `app/filters.js` — pure filter/sort functions for the province table
- `app/views.js` — one renderer per section
- `app/main.js` — hash router and control wiring

Run locally: `node serve.ts`, then open http://localhost:8080.

## Screenshots

1. `1-overview.png` — overview dashboard, 1280×800
2. `2-regions-filtered.png` — province table with search "papua" + sort by poverty, 1280×800
3. `3-economy.png` — economy section, 1280×800
4. `4-overview-phone.png` — overview on a phone, 390×844

## License

MIT — see [LICENSE](LICENSE).
