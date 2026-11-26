// AnggaranKu — router and interactions.
//
// One job: own the page lifecycle. It loads the saved state, renders the
// route from the URL hash, and wires every control (add a transaction, pay
// a bill, change a budget limit, add to a savings goal). Every change is
// saved to localStorage and the page re-renders, so the numbers on screen
// are always the numbers in storage.

import { loadState, saveState, rupiah, categoryById, formatDate } from './data.js';
import {
  viewDashboard, viewTransaksi, viewAnggaran, viewTagihan, viewTabungan, viewLaporan,
} from './views.js';

const app = document.querySelector('#app');
let state = loadState();
let txFilter = 'semua';
let txQuery = '';

const ROUTES = {
  dashboard: () => viewDashboard(state),
  transaksi: () => viewTransaksi(state, txFilter, txQuery),
  anggaran: () => viewAnggaran(state),
  tagihan: () => viewTagihan(state),
  tabungan: () => viewTabungan(state),
  laporan: () => viewLaporan(state),
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return ROUTES[hash] ? hash : 'dashboard';
}

function render() {
  const route = currentRoute();
  app.innerHTML = ROUTES[route]();
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === route);
  });
  document.title = `AnggaranKu — ${route[0].toUpperCase()}${route.slice(1)}`;
  window.scrollTo(0, 0);
}

function rerenderKeepingSearch() {
  const search = document.querySelector('#f-search');
  if (search) txQuery = search.value;
  render();
  const again = document.querySelector('#f-search');
  if (again) {
    again.value = txQuery;
    again.focus();
    again.setSelectionRange(again.value.length, again.value.length);
  }
}

// ---- event delegation: one listener for the whole app -----------------------
app.addEventListener('click', (event) => {
  const filterBtn = event.target.closest('[data-filter]');
  if (filterBtn) {
    txFilter = filterBtn.dataset.filter;
    render();
    return;
  }
  const payBtn = event.target.closest('[data-pay-bill]');
  if (payBtn) {
    const bill = state.bills.find((b) => b.id === payBtn.dataset.payBill);
    if (bill) {
      bill.status = 'lunas';
      saveState(state);
      render();
    }
    return;
  }
  const saveBtn = event.target.closest('[data-save-budget]');
  if (saveBtn) {
    const id = saveBtn.dataset.saveBudget;
    const input = document.querySelector(`[data-budget="${id}"]`);
    const value = Math.max(0, Math.round(Number(input.value) || 0));
    state.budgets[id] = value;
    saveState(state);
    render();
  }
});

app.addEventListener('input', (event) => {
  if (event.target.id === 'f-search') {
    txQuery = event.target.value;
    // Re-render the whole list (count included) without losing the caret.
    rerenderKeepingSearch();
  }
});

app.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.id === 'add-form') {
    const data = new FormData(form);
    const amount = Math.round(Number(data.get('amount')));
    const desc = String(data.get('desc')).trim();
    const category = String(data.get('category'));
    const date = String(data.get('date'));
    if (!desc || !(amount > 0) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
    state.transactions.push({
      id: `t${Date.now()}`,
      date,
      desc,
      category,
      amount,
    });
    saveState(state);
    render();
    const ok = document.querySelector('#add-ok');
    if (ok) ok.textContent = `Ditambahkan: ${desc} — ${rupiah(amount)}.`;
    return;
  }
  if (form.classList.contains('goal-form')) {
    const goal = state.goals.find((g) => g.id === form.dataset.goal);
    const amount = Math.round(Number(new FormData(form).get('amount')));
    if (goal && amount > 0) {
      goal.saved = Math.min(goal.target, goal.saved + amount);
      saveState(state);
      render();
    }
  }
});

window.addEventListener('hashchange', render);
render();
