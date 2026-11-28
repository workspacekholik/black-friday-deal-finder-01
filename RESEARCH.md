# RESEARCH.md — The Deal Ledger

How the board was built, what was checked, and what was thrown out.
All research was done on **Saturday, November 28, 2026**, after the
competition opened (2026-11-27T00:42Z). Nothing on the board comes from
before the opening.

## Method

1. Read live Black Friday roundups updated on Nov 27–28, 2026, and the
   stores they name. Every deal on the board was checked on Nov 28, 2026
   (timestamps in `app/data.js`, all `2026-11-28T09:30:00Z`, the time the
   research session verified them).
2. A deal only made the board if a source that names the store reported
   the price, and the "usual" price could be verified. Marketplace-seller
   prices and open-box prices were not counted (e.g. we did not use the
   $989.10 MacBook Air sold by a Walmart marketplace seller, nor the
   open-box Pixel 11 prices).
3. Every card prints: sale price, usual price, store, check time, the
   source that reported it, a link to the source, and the evidence for its
   verdict. Every discount is computed from the two prices by code
   (`app/score.js`) — never typed.
4. The same product was compared across stores wherever a second price
   could be verified (11 of 50 deals have 2–3 verified store prices).
5. Deals that failed the check are listed under "Refused" below — and on
   the site's About page — with the reason.

## Sources read on Nov 28, 2026

| Source | What it gave us |
|---|---|
| CNN Underscored — best Black Friday deals (Nov 27) | AirPods Pro 3, Shark TurboBlade, Dyson Hot+Cool, Sonicare 4100, AirTag 2nd Gen |
| CNN Underscored — LEGO Black Friday (Nov 27) | 8 LEGO sets, incl. multi-store prices |
| CNN Underscored — editor's 12 favorite deals (Nov 27) | The North Face Minoqua jacket |
| 9to5Toys — Best of Black Friday edition (Nov 21, updated) | MacBook Air M5 $989 |
| 9to5Google — Pixel 11 deals | Pixel 11 $699 at Best Buy |
| WIRED — best Black Friday deals | LG C6 OLED 65" $1,400 |
| Mashable — 175+ deals still live | Insignia 55" QLED $169.99 |
| SVR Deals — Walmart Black Friday, 122 deals verified live on product pages (published Nov 27) | 13 Walmart deals + the "judge carefully" list that produced 2 of the 3 refusals |
| Hunt4Freebies — Black Friday live list (updated Nov 28, 00:44) | Tools, kitchen, Kohl's vacuums, Ring, YETI, Traeger |
| DealNews — LEGO Black Friday at Walmart | LEGO Koenigsegg ($25, 90-day avg $44) and F1 6-Pack ($19 verified) |
| Best Buy Black Friday release (Nov 17), via beebulletin | TCL 65" Fire TV $229.99, Sony WH-1000XM5 $169, HP OmniBook 5 $449.99 |

Full URLs are in `app/data.js` (`sourceUrl` on every deal).

## The board in numbers

- 50 deals, 11 categories, 10 headline stores (Amazon, Walmart, Best Buy,
  Target, Home Depot, Lowe's, Kohl's, Belk, The North Face, Dick's Sporting
  Goods) plus Philips in one multi-store comparison — 11 stores in total.
- 14 NEW LOW, 33 STRONG, 3 ROUTINE, 0 INFLATED on the board.
- Total saving if you bought one of everything: $12,047.71.
- Biggest single saving: LG 83" C5 OLED, $2,610 off.
- Deepest cut: Tineco FloorWasher, 71% off.

## Refused — deals we found, checked, and would not list

1. **Cillso wireless earbuds — Walmart, $16.59 "was $159.99".**
   The $159.99 "usual" price cannot be verified anywhere for a no-name
   brand. SVR Deals flagged it in "the ones to judge carefully".
2. **VEAT00L 10.1-inch tablet — Walmart, $89.99 "was $399.97".**
   A $399.97 "usual" price for an unknown brand with no track record.
   At $89.99 the tablet is a gamble, not a deal.
3. **LEGO F1 Collectible Race Cars 6-Pack — claimed $3 (78% off).**
   An aggregator claimed $3. DealNews verified the real price the same
   morning: $19 at Amazon, down from $29.94. The $3 price does not exist.
   The real $19 deal is on the board; the false claim is listed as refused.

## Price history

One deal carries a cited price history: LEGO Technic Koenigsegg Jesko
Absolut — 90-day average $44 (DealNews), today $25, usual $50. Other
deals carry "lowest ever" evidence quoted from the source that tracked it
(CNN, 9to5Toys, WIRED), not a fabricated daily series — we print a history
only where a tracker actually published one.

## Limits, stated plainly

- Prices were verified on Nov 28, 2026 and can change; stock can run out.
  The site says so in the footer.
- Store links are search links to the product at the store, not deep
  product URLs — retailers rotate product URLs during sales, and a search
  link is the stable way to the same product page.
- We did not buy anything and did not scrape any store; all prices come
  from the named sources above.
