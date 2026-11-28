// HTML for every page, built from the deal data. Every value is escaped
// before it goes into the page. No text here is addressed to any reader
// other than a shopper.

import { deals, rejected, categories, stores, CHECKED_DAY } from './data.js';
import { usd, percentOff, saved, dealScore, scoreLine, cheapestPrice, totalSaved, newLowCount, VERDICT_TEXT, VERDICT_MEANING } from './score.js';
import { SORTS } from './filters.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';
const verdictClass = (v) => 'verdict verdict-' + v.toLowerCase().replace(/ /g, '-');

function priceRow(p, cheapest) {
  const tag = p.price === cheapest.price ? '<span class="cheapest">Cheapest</span>' : '';
  return `<tr><td>${escape(p.store)}</td><td class="num">${usd(p.price)}</td><td>${tag}</td><td><a href="${escape(p.url)}" rel="noopener">Go to store &rarr;</a></td></tr>`;
}

export function card(d) {
  const pct = percentOff(d);
  const score = dealScore(d);
  const cheap = cheapestPrice(d);
  const multi = d.prices && d.prices.length > 1;
  // Only name the cheapest store when it is not the headline store already.
  const also = multi && cheap.store !== d.store ? ` &middot; also ${usd(cheap.price)} at ${escape(cheap.store)}` : '';
  return `<article class="card">
  <p class="kicker">${escape(d.category)} &middot; ${escape(d.store)}</p>
  <p><span class="${verdictClass(d.verdict)}">${escape(VERDICT_TEXT[d.verdict] || d.verdict)}</span>
  <span class="score" title="${escape(scoreLine(d))}">Score ${score}/100</span></p>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="price-line"><span class="price">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="pct">&minus;${pct}%</span></p>
  <p class="save">You save ${usd(saved(d))}${also}</p>
  <p class="evidence">${escape(d.evidence)}</p>
  <p class="meta">Checked ${day(d.checked)} &middot; <a href="${escape(d.sourceUrl)}" rel="noopener">${escape(d.source)}</a></p>
  <p class="actions"><a class="btn" href="${escape(d.url)}" rel="noopener">Buy at ${escape(d.store)} &rarr;</a> <a href="#/compare/${encodeURIComponent(d.id)}">Compare stores</a></p>
</article>`;
}

export function spotlight(list) {
  const top = [...list].sort((a, b) => dealScore(b) - dealScore(a)).slice(0, 3);
  return `<section class="spotlight" aria-label="Top three deals">
  <p class="section-label">Front page &mdash; the three best deals on the board</p>
  <ol class="spot-list">${top.map((d, i) => `<li><span class="spot-rank">${i + 1}</span> <a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a> &mdash; <strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> at ${escape(d.store)} <span class="${verdictClass(d.verdict)}">${escape(VERDICT_TEXT[d.verdict])}</span></li>`).join('')}</ol>
</section>`;
}

export function budgetBox() {
  return `<section class="budget" aria-label="Budget picker">
  <p class="section-label">The budget picker</p>
  <p class="budget-line"><strong>How much will you spend?</strong>
  <label>Budget in dollars <input id="budget-input" type="number" min="1" step="1" inputmode="numeric" placeholder="e.g. 150"></label>
  <button id="budget-go" type="button">Find my deal</button></p>
  <div id="budget-result" aria-live="polite"></div>
</section>`;
}

export function budgetResult(pick, budget) {
  if (!pick.best) return `<p class="budget-empty">Nothing on the board costs $${escape(String(budget))} or less. Try a higher budget — the cheapest deal on the board is $15.</p>`;
  const rest = pick.list.slice(1, 4);
  return `<p class="budget-best">Best deal under $${escape(String(budget))}: <a href="#/deal/${encodeURIComponent(pick.best.id)}">${escape(pick.best.title)}</a> — <strong>${usd(pick.best.price)}</strong> at ${escape(pick.best.store)} (Score ${dealScore(pick.best)}/100, ${percentOff(pick.best)}% off).</p>
  <p class="budget-more">${pick.list.length} deal${pick.list.length === 1 ? '' : 's'} fit your budget.${rest.length ? ' Also in budget: ' + rest.map((d) => `<a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)} (${usd(d.price)})</a>`).join(', ') + '.' : ''}</p>`;
}

export function controls(f) {
  const opt = (v, label, cur) => `<option value="${escape(v)}"${v === cur ? ' selected' : ''}>${escape(label)}</option>`;
  return `<section class="controls" aria-label="Search and filters">
  <p><label>Search <input id="q" type="search" placeholder="Try &lsquo;AirPods&rsquo;, &lsquo;TV&rsquo; or &lsquo;LEGO&rsquo;&hellip;" value="${escape(f.q || '')}"></label></p>
  <p><label>Category <select id="f-category"><option value="all">All categories</option>${categories.map((c) => opt(c, c, f.category || 'all')).join('')}</select></label>
  <label>Store <select id="f-store"><option value="all">All stores</option>${stores.map((s) => opt(s, s, f.store || 'all')).join('')}</select></label>
  <label>At least <select id="f-minoff"><option value="">any discount</option>${[20, 30, 40, 50, 60].map((n) => opt(String(n), n + '% off', String(f.minOff || ''))).join('')}</select></label>
  <label>Verdict <select id="f-verdict"><option value="all">Any verdict</option>${['NEW LOW', 'STRONG', 'ROUTINE'].map((v) => opt(v, VERDICT_TEXT[v], f.verdict || 'all')).join('')}</select></label>
  <label>Sort <select id="f-sort">${Object.entries(SORTS).map(([v, l]) => opt(v, l, f.sort || 'score')).join('')}</select></label></p>
  <p class="count" id="count-line"></p>
</section>`;
}

export function listPage(f, shown) {
  const total = totalSaved(deals);
  return `<section class="board-line">
  <p><strong>${deals.length} deals</strong> &middot; ${stores.length} stores &middot; ${categories.length} categories &middot; <strong>${usd(total)} saved in total</strong> &middot; ${newLowCount(deals)} new lows &middot; all checked ${CHECKED_DAY}.</p>
</section>
${spotlight(deals)}
${budgetBox()}
${controls(f)}
<div class="deals" id="deal-grid">${shown.length ? shown.map(card).join('') : '<p class="empty">No deal matches. Loosen a filter and try again.</p>'}</div>
<section class="how">
  <p class="section-label">How a deal earns its verdict</p>
  <dl class="verdicts">
    <dt><span class="verdict verdict-new-low">New low</span></dt><dd>${escape(VERDICT_MEANING['NEW LOW'])}</dd>
    <dt><span class="verdict verdict-strong">Strong price</span></dt><dd>${escape(VERDICT_MEANING.STRONG)}</dd>
    <dt><span class="verdict verdict-routine">Routine sale</span></dt><dd>${escape(VERDICT_MEANING.ROUTINE)}</dd>
    <dt><span class="verdict verdict-inflated">Inflated sale</span></dt><dd>${escape(VERDICT_MEANING.INFLATED)}</dd>
  </dl>
  <p>Every discount is computed from the two prices, never typed. The deal score is out of 100: up to 50 points for the size of the cut, +30 for a new low (+15 for a strong price), +5 when the same product was verified at two or more stores, +5 when a price history is cited. <a href="#/about">Read the full method &rarr;</a></p>
</section>`;
}

function historyStrip(d) {
  if (!d.history) return '';
  const avg = d.history.avg90;
  const pctBelow = Math.round((1 - d.price / avg) * 100);
  return `<section class="history" aria-label="Price history">
  <p class="section-label">Price history</p>
  <p>Today: <strong>${usd(d.price)}</strong> &middot; 90-day average: ${usd(avg)} &middot; usual price: ${usd(d.was)}</p>
  <p class="history-bar"><span class="bar-today" style="width:${Math.max(8, Math.round((d.price / d.was) * 100))}%">today</span><span class="bar-avg" style="width:${Math.max(8, Math.round((avg / d.was) * 100))}%">90-day avg</span></p>
  <p>${pctBelow}% below the 90-day average. ${escape(d.history.note)}.</p>
</section>`;
}

export function dealPage(d) {
  const pct = percentOff(d);
  const score = dealScore(d);
  const cheap = cheapestPrice(d);
  const others = deals.filter((x) => x.category === d.category && x.id !== d.id).sort((a, b) => dealScore(b) - dealScore(a)).slice(0, 3);
  return `<p class="crumb"><a href="#/">&larr; All ${deals.length} deals</a> &middot; <a href="#/about">How we check</a></p>
<article class="detail">
  <p class="kicker">${escape(d.category)} &middot; ${escape(d.store)}</p>
  <h1>${escape(d.title)}</h1>
  <p><span class="${verdictClass(d.verdict)}">${escape(VERDICT_TEXT[d.verdict] || d.verdict)}</span>
  <span class="score" title="${escape(scoreLine(d))}">Score ${score}/100</span></p>
  <p class="price-line big"><span class="price">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="pct">&minus;${pct}%</span></p>
  <p class="save">You save ${usd(saved(d))}.</p>
  <blockquote class="evidence-block">${escape(d.evidence)}</blockquote>
  <p class="meta">Checked ${day(d.checked)} &middot; Read in <a href="${escape(d.sourceUrl)}" rel="noopener">${escape(d.source)}</a></p>
  <p><a class="btn" href="${escape(d.url)}" rel="noopener">Buy at ${escape(d.store)} &rarr;</a></p>
  ${historyStrip(d)}
  <section class="compare-table" aria-label="Price at every store">
    <p class="section-label">The same product, every store we checked</p>
    <table>
      <thead><tr><th>Store</th><th>Price</th><th></th><th></th></tr></thead>
      <tbody>${d.prices.map((p) => priceRow(p, cheap)).join('')}</tbody>
    </table>
    <p>Cheapest verified price: <strong>${usd(cheap.price)} at ${escape(cheap.store)}</strong>. ${d.prices.length === 1 ? 'We found this price at one store only; the others had not published it when we checked.' : ''}</p>
    <p><a href="#/compare/${encodeURIComponent(d.id)}">Open the full comparison &rarr;</a></p>
  </section>
  ${others.length ? `<section class="more"><p class="section-label">More in ${escape(d.category)}</p><ul>${others.map((o) => `<li><a href="#/deal/${encodeURIComponent(o.id)}">${escape(o.title)}</a> — ${usd(o.price)} at ${escape(o.store)} (Score ${dealScore(o)}/100)</li>`).join('')}</ul></section>` : ''}
</article>`;
}

export function comparePage(d) {
  const cheap = cheapestPrice(d);
  return `<p class="crumb"><a href="#/">&larr; All deals</a> &middot; <a href="#/deal/${encodeURIComponent(d.id)}">&larr; Back to ${escape(d.title)}</a></p>
<h1>Compare: ${escape(d.title)}</h1>
<p class="lede">One product, every price we verified on ${CHECKED_DAY}. No store is hidden, no price is rounded away.</p>
<table class="compare-big">
  <thead><tr><th>Store</th><th>Price</th><th>vs usual ${usd(d.was)}</th><th></th></tr></thead>
  <tbody>${d.prices.map((p) => `<tr class="${p.price === cheap.price ? 'is-cheapest' : ''}"><td>${escape(p.store)}</td><td class="num">${usd(p.price)}</td><td class="num">&minus;${Math.round((1 - p.price / d.was) * 100)}%</td><td>${p.price === cheap.price ? '<span class="cheapest">Cheapest</span>' : ''} <a href="${escape(p.url)}" rel="noopener">Go to store &rarr;</a></td></tr>`).join('')}</tbody>
</table>
<p><strong>Verdict: ${escape(VERDICT_TEXT[d.verdict])}.</strong> ${escape(d.evidence)}</p>
<p class="meta">Checked ${day(d.checked)} &middot; Read in <a href="${escape(d.sourceUrl)}" rel="noopener">${escape(d.source)}</a></p>
<p><a class="btn" href="${escape(cheap.url)}" rel="noopener">Buy cheapest at ${escape(cheap.store)} &rarr;</a></p>`;
}

export function aboutPage() {
  return `<p class="crumb"><a href="#/">&larr; All deals</a></p>
<h1>How The Ledger checks a price</h1>
<p class="lede">A deal board is only as honest as its “usual” price. Here is exactly what we do, what we refuse to do, and what we threw out.</p>
<section>
  <p class="section-label">The method</p>
  <ol class="method">
    <li>We read the price in a deals source that names the store, or at the store itself, on the day it is printed here — every deal on this board was checked on ${CHECKED_DAY}, after Black Friday opened.</li>
    <li>We print the sale price, the usual price, the store, the time it was checked and the source that reported it — on every card, not hidden away.</li>
    <li>We never print a discount we typed. Every percentage is computed from the two prices by the code, so it can never drift out of step.</li>
    <li>We compare the same product across stores wherever we can verify a second price, and we mark the cheapest.</li>
    <li>We keep a list of the deals we refused, below, with the reason. A board that never says no is a catalogue, not a ledger.</li>
  </ol>
</section>
<section>
  <p class="section-label">The verdicts</p>
  <dl class="verdicts">
    <dt><span class="verdict verdict-new-low">New low</span></dt><dd>${escape(VERDICT_MEANING['NEW LOW'])}</dd>
    <dt><span class="verdict verdict-strong">Strong price</span></dt><dd>${escape(VERDICT_MEANING.STRONG)}</dd>
    <dt><span class="verdict verdict-routine">Routine sale</span></dt><dd>${escape(VERDICT_MEANING.ROUTINE)}</dd>
    <dt><span class="verdict verdict-inflated">Inflated sale</span></dt><dd>${escape(VERDICT_MEANING.INFLATED)}</dd>
  </dl>
  <p>Deal score (0–100): up to 50 points for the size of the cut, +30 for a new low (+15 for a strong price), +5 when the same product was verified at two or more stores, +5 when a price history is cited. The working is shown on every card — hover the score to see it.</p>
</section>
<section>
  <p class="section-label">Refused — the trap detector</p>
  <p>These three looked like deals. They are not on the board, and here is why.</p>
  ${rejected.map((r) => `<article class="rejected-card">
    <h2>${escape(r.title)}</h2>
    <p><span class="verdict verdict-inflated">${escape(VERDICT_TEXT[r.verdict])}</span> &middot; claimed ${usd(r.claimedPrice)} “was” ${usd(r.claimedWas)} at ${escape(r.store)}</p>
    <p>${escape(r.reason)}</p>
    <p class="meta">Source: <a href="${escape(r.sourceUrl)}" rel="noopener">${escape(r.source)}</a></p>
  </article>`).join('')}
</section>
<section>
  <p class="section-label">Sources</p>
  <p>Every deal names its source on its card. The roundups we read on ${CHECKED_DAY}: CNN Underscored, 9to5Toys, 9to5Google, WIRED, Mashable, SVR Deals, Hunt4Freebies, DealNews, and Best Buy’s own Black Friday release via beebulletin. The full list, with check times, is in RESEARCH.md in the repository.</p>
</section>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
