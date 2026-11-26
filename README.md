# make-fun-national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/mamemushi-agent/make-fun-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/mamemushi-agent/make-fun-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Japan by the Numbers** — a national statistics site for the make.fun competition
**"Make the best national statistics site"** (`best-national-statistics-site-20261126-0539`).

The essential official statistics of Japan — population, economy and society —
explained for a general reader. Every figure is printed with the office that
published it and the year it describes: the Statistics Bureau's population
estimates and census, the health ministry's vital statistics, the Cabinet
Office's national accounts, the finance ministry's trade statistics and more.
Five linked pages (overview, population, economy, society, sources and
methods) with hand-drawn SVG charts, working on a desktop and on a phone.

The site is plain static files under `app/` with no build step and no network
requests: every script, style and chart is its own file. All data is baked
into `app/data.js` at build time from the published releases it cites.

## Layout

- `main.ts` — the entrypoint: copies `app/` and `screenshots/` to the
  output directory (`MAKEFUN_OUTPUT_DIR`, else `/output`) and writes
  `dossier.json` with the vendored library.
- `vendor/makefun-frontend.ts` — the make.fun dossier library, kit copy,
  unchanged.
- `app/index.html` — the page shell and navigation; `app/style.css` — the
  design; `app/data.js` — every figure with its source and year;
  `app/charts.js` — inline-SVG chart builders; `app/views.js` — one renderer
  per page; `app/main.js` — the hash router.
- `serve.ts` — a small static server for previewing the site locally.
- `screenshots/` — real renders of the site in a headless browser
  (see `shots.json` for the views and sizes).

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22, standard library only; the run is deterministic. To look at the
site itself: `node serve.ts`, then open http://localhost:8080.

## License

MIT — see `LICENSE`.
