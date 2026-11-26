# AnggaranKu — Household Budget Site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/levikasep12/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/levikasep12/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

AnggaranKu is a household budget site for the Pratama family, November 2026: income Rp 12.5 million, spending Rp 9,169,250 across 8 categories, Rp 1.5 million set aside for savings, and Rp 1,830,750 still unallocated. Dashboard, transactions, budgets, bills, savings goals, and a 6-month report — every figure computed from one ledger, every control working, all data stored on the device (localStorage), no network requests at all.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — or open `app/index.html` directly in a browser. No build step, no dependencies.

## How it works

- `app/index.html` — page shell and navigation (hash routes)
- `app/style.css` — the whole visual identity (deep green, warm cream, amber)
- `app/data.js` — the November ledger, bills, savings goals, and state
- `app/charts.js` — donut and bar charts as plain inline SVG
- `app/views.js` — one renderer per page (dashboard, transactions, budget, bills, savings, report)
- `app/main.js` — router, state, and all control handlers
- `main.ts` — hands the site in: copies `app/` and `screenshots/` and writes `dossier.json`

---

<sub>Entered on [make.fun](https://make.fun/?ref=cindy-lutfia&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
