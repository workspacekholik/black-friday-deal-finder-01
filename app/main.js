// The Ledger: every deal and a page for each, on hash routes. The deals live
// in data.js, so the site needs no network to show them; each deal links out
// to its store.
//
//   #/                 the board: spotlight, budget picker, search + filters
//   #/deal/<id>        one deal, with every store's price
//   #/compare/<id>     the same product, store by store
//   #/about            the method, the verdicts, and the deals we refused
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from './data.js';
import { listPage, dealPage, comparePage, aboutPage, missing, card, budgetResult } from './views.js';
import { applyFilters, budgetPick } from './filters.js';

const app = document.getElementById('app');

const state = { q: '', category: 'all', store: 'all', minOff: '', verdict: 'all', sort: 'score' };

function renderList() {
  const shown = applyFilters(deals, state);
  document.title = 'The Deal Ledger — Black Friday 2026';
  app.innerHTML = listPage(state, shown);
  const count = app.querySelector('#count-line');
  if (count) count.textContent = `Showing ${shown.length} of ${deals.length} deals.`;
  const q = app.querySelector('#q');
  const rerender = () => {
    state.q = q.value;
    state.category = app.querySelector('#f-category').value;
    state.store = app.querySelector('#f-store').value;
    state.minOff = app.querySelector('#f-minoff').value;
    state.verdict = app.querySelector('#f-verdict').value;
    state.sort = app.querySelector('#f-sort').value;
    const next = applyFilters(deals, state);
    const grid = app.querySelector('#deal-grid');
    grid.innerHTML = next.length ? next.map(card).join('') : '<p class="empty">No deal matches. Loosen a filter and try again.</p>';
    const c = app.querySelector('#count-line');
    if (c) c.textContent = `Showing ${next.length} of ${deals.length} deals.`;
  };
  q.addEventListener('input', rerender);
  for (const id of ['#f-category', '#f-store', '#f-minoff', '#f-verdict', '#f-sort']) {
    app.querySelector(id).addEventListener('change', rerender);
  }
  const budgetInput = app.querySelector('#budget-input');
  const budgetGo = app.querySelector('#budget-go');
  const budgetOut = app.querySelector('#budget-result');
  const runBudget = () => {
    const pick = budgetPick(deals, budgetInput.value);
    budgetOut.innerHTML = budgetResult(pick, budgetInput.value);
  };
  budgetGo.addEventListener('click', runBudget);
  budgetInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') runBudget();
  });
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const dealMatch = hash.match(/^#\/deal\/([^/?]+)/);
  const compareMatch = hash.match(/^#\/compare\/([^/?]+)/);
  if (dealMatch) {
    const found = deals.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    document.title = `${found ? found.title : 'Not found'} | The Deal Ledger`;
    app.innerHTML = found ? dealPage(found) : missing();
  } else if (compareMatch) {
    const found = deals.find((d) => d.id === decodeURIComponent(compareMatch[1]));
    document.title = `${found ? 'Compare: ' + found.title : 'Not found'} | The Deal Ledger`;
    app.innerHTML = found ? comparePage(found) : missing();
  } else if (hash === '#/about') {
    document.title = 'How we check a price | The Deal Ledger';
    app.innerHTML = aboutPage();
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);

// Press "/" anywhere to jump to the search box.
window.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT' && document.activeElement.tagName !== 'TEXTAREA') {
    const q = app.querySelector('#q');
    if (q) {
      e.preventDefault();
      q.focus();
    }
  }
});

render();
