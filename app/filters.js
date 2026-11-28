// Filtering, sorting and the budget picker. Pure functions over the deals
// in data.js — no DOM here, so the same rules drive the list, the counts
// and the budget picker.

import { dealScore, percentOff, saved } from './score.js';

export const SORTS = {
  score: 'Best deal first',
  discount: 'Biggest % off',
  savings: 'Biggest $ saved',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
};

export function applyFilters(list, f) {
  const q = (f.q || '').trim().toLowerCase();
  let out = list.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category} ${d.verdict}`.toLowerCase().includes(q)) return false;
    if (f.category && f.category !== 'all' && d.category !== f.category) return false;
    if (f.store && f.store !== 'all' && d.store !== f.store) return false;
    if (f.minOff && percentOff(d) < Number(f.minOff)) return false;
    if (f.verdict && f.verdict !== 'all' && d.verdict !== f.verdict) return false;
    return true;
  });
  switch (f.sort || 'score') {
    case 'discount':
      out = [...out].sort((a, b) => percentOff(b) - percentOff(a) || dealScore(b) - dealScore(a));
      break;
    case 'savings':
      out = [...out].sort((a, b) => saved(b) - saved(a) || dealScore(b) - dealScore(a));
      break;
    case 'price-asc':
      out = [...out].sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      out = [...out].sort((a, b) => b.price - a.price);
      break;
    case 'score':
    default:
      out = [...out].sort((a, b) => dealScore(b) - dealScore(a) || percentOff(b) - percentOff(a));
      break;
  }
  return out;
}

// Budget picker: everything at or under the budget, best deal first.
// Returns { list, best, count } — best is the single highest-scored deal
// in budget, count is how many deals fit.
export function budgetPick(list, budget) {
  const b = Number(budget);
  if (!b || b <= 0) return { list: [], best: null, count: 0 };
  const inBudget = list.filter((d) => d.price <= b);
  const sorted = [...inBudget].sort((a, b2) => dealScore(b2) - dealScore(a) || percentOff(b2) - percentOff(a));
  return { list: sorted, best: sorted[0] || null, count: sorted.length };
}

export function countShown(list) {
  return list.length;
}
