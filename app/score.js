// Every number on the board is computed here from the two prices in data.js.
// Nothing is typed by hand, so a discount can never drift out of step with
// the prices it came from.
//
// Deal score, 0–100, printed on every card with its working shown:
//   score = min(100, min(percent off, 50) + verdict bonus + store bonus + history bonus)
//   verdict bonus: NEW LOW +30, STRONG +15, ROUTINE +0
//   store bonus:   +5 when the same product was verified at 2+ stores
//   history bonus: +5 when a 30/90-day price average is cited
// The formula is printed on the About page, so anyone can check our maths.

export function usd(n) {
  const v = Number(n);
  return '$' + v.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 });
}

export function percentOff(d) {
  if (!d.was || d.was <= d.price) return 0;
  return Math.round((1 - d.price / d.was) * 100);
}

export function saved(d) {
  return Math.max(0, +(d.was - d.price).toFixed(2));
}

export const VERDICT_BONUS = { 'NEW LOW': 30, STRONG: 15, ROUTINE: 0, INFLATED: 0 };

export const VERDICT_TEXT = {
  'NEW LOW': 'New low',
  STRONG: 'Strong price',
  ROUTINE: 'Routine sale',
  INFLATED: 'Inflated sale',
};

export const VERDICT_MEANING = {
  'NEW LOW': 'The lowest price we can verify for this product, ever.',
  STRONG: 'A deep, verified cut on a current product — not clearance.',
  ROUTINE: 'A real discount, but an ordinary one. It will likely return.',
  INFLATED: 'The “usual” price could not be verified, so the discount is not real.',
};

export function scoreParts(d) {
  const pct = percentOff(d);
  const depth = Math.min(pct, 50);
  const verdict = VERDICT_BONUS[d.verdict] || 0;
  const stores = d.prices && d.prices.length >= 2 ? 5 : 0;
  const history = d.history ? 5 : 0;
  return { depth, verdict, stores, history, total: Math.min(100, depth + verdict + stores + history) };
}

export function dealScore(d) {
  return scoreParts(d).total;
}

export function scoreLine(d) {
  const p = scoreParts(d);
  const bits = [`${p.depth} for ${percentOff(d)}% off`, `+${p.verdict} ${VERDICT_TEXT[d.verdict] || d.verdict}`];
  if (p.stores) bits.push('+5 verified at 2+ stores');
  if (p.history) bits.push('+5 price history cited');
  return bits.join(' · ');
}

export function cheapestPrice(d) {
  if (!d.prices || d.prices.length === 0) return { store: d.store, price: d.price, url: d.url };
  // Lowest price wins; ties break by store name so the result is stable.
  return d.prices.reduce((a, b) => (b.price < a.price || (b.price === a.price && b.store < a.store) ? b : a));
}

export function totalSaved(list) {
  return list.reduce((s, d) => s + saved(d), 0);
}

export function newLowCount(list) {
  return list.filter((d) => d.verdict === 'NEW LOW').length;
}
