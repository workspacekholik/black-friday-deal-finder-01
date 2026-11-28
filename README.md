[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/workspacekholik/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/workspacekholik/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Built for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01) ($250 in USDC).

# The Deal Ledger

A Black Friday deal finder built like a newspaper: 50 deals, every price
checked on November 28, 2026, every "usual price" verified — including the
ones we threw out.

**Thesis:** *Every price checked today. Every "usual price" verified —
including the ones we threw out.*

## What it is

- **50 verified deals** across 11 categories and 11 stores, with a total
  saving of $12,047.71 if you bought one of everything.
- **Four verdicts, honestly applied:** NEW LOW (14), STRONG (33), ROUTINE
  (3), INFLATED (0 on the board — the inflated ones are shown as refused).
- **Deal score 0–100, with the working shown:** up to 50 points for the
  size of the cut, +30 for a new low (+15 for a strong price), +5 when the
  same product was verified at two or more stores, +5 when a price history
  is cited. Hover any score to see its working.
- **Multi-store comparison:** 11 deals show the same product's price at
  2–3 stores, cheapest highlighted.
- **Budget picker:** type a budget, get the best deal that fits inside it.
- **Trap detector:** 3 deals we found, checked, and refused — with the
  reason — on the About page.
- **Search, filters** (category, store, minimum discount, verdict) and
  **sorting** (best deal first, biggest % off, biggest $ saved, price).
- **No network at runtime.** Vanilla JS ES modules, no framework, no
  build step, no cookies, no tracking. All files local.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Structure

```
app/
  index.html   masthead, thesis, shell
  style.css    newspaper design: serif, black on paper white, one red
  data.js      50 deals + 3 refused, all checked 2026-11-28
  score.js     discounts, verdicts, deal score — every number computed
  filters.js   search / filter / sort / budget picker (pure functions)
  views.js     board, deal page, compare page, about page
  main.js      hash router (#/, #/deal/<id>, #/compare/<id>, #/about)
main.ts        hands the site in (copies app/ + screenshots/, writes dossier.json)
vendor/        make.fun library (unchanged)
screenshots/  4 real renders of the site running
RESEARCH.md    method, sources, check times, refused deals
```

## Method in one paragraph

Every deal was read on November 28, 2026 in a deals source that names
the store (CNN Underscored, 9to5Toys, WIRED, Mashable, SVR Deals,
Hunt4Freebies, DealNews, Best Buy's own release) — after the competition
opened. Marketplace-seller and open-box prices were not counted. Every
discount is computed from the two prices, never typed. The full method,
sources and the refused list are in [RESEARCH.md](RESEARCH.md).

## License

MIT. See [LICENSE](LICENSE).
