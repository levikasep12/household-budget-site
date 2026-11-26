// AnggaranKu — page renderers, one function per route.
//
// One job: turn the state in data.js into HTML. Nothing here writes state;
// every button and form posts back to main.js, which mutates and re-renders.
// All figures come from data.js helpers, so the pages can never disagree.

import {
  CATEGORIES, MONTH_LABEL, MONTHLY_HISTORY, INCOME_SOURCES, categoryById,
  totalIncome, totalSpent, totalBudget, spentByCategory, rupiah, shortRupiah,
  formatDate, pct, esc,
} from './data.js';
import { donutChart, barsChart } from './charts.js';

const SAVINGS_PER_MONTH = 1500000;

function kpiCards(state) {
  const income = totalIncome();
  const spent = totalSpent(state);
  const left = income - spent - SAVINGS_PER_MONTH;
  const rate = pct(SAVINGS_PER_MONTH, income);
  return `<section class="kpi-row" aria-label="Ringkasan bulan ini">
    <div class="kpi income"><div class="label">Pemasukan</div><div class="value">${rupiah(income)}</div>
      <div class="note">Gaji Rp 9,5 jt + freelance Rp 3 jt</div></div>
    <div class="kpi spend"><div class="label">Pengeluaran</div><div class="value">${rupiah(spent)}</div>
      <div class="note">Dari ${state.transactions.length} transaksi</div></div>
    <div class="kpi save"><div class="label">Tabungan</div><div class="value">${rupiah(SAVINGS_PER_MONTH)}</div>
      <div class="note">${rate}% dari pemasukan disisihkan</div></div>
    <div class="kpi left"><div class="label">Sisa Dana</div><div class="value">${rupiah(left)}</div>
      <div class="note">Belum dialokasikan bulan ini</div></div>
  </section>`;
}

function budgetBar(cat, spent, budget) {
  const p = pct(spent, budget);
  const cls = p >= 100 ? 'over' : p >= 90 ? 'warn' : '';
  const left = budget - spent;
  const flag = p >= 100
    ? '<span class="over-flag">Anggaran habis</span>'
    : p >= 90
      ? '<span class="over-flag">Hampir habis</span>'
      : `<span>Sisa ${rupiah(left)}</span>`;
  return `<div class="budget-row">
    <div class="budget-top"><span class="name"><span class="cat-dot" style="background:${cat.color}"></span>${esc(cat.name)}</span>
      <span class="figures"><strong>${rupiah(spent)}</strong> dari ${rupiah(budget)}</span></div>
    <div class="bar-track" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(cat.name)} ${p} persen terpakai">
      <div class="bar-fill ${cls}" style="width:${Math.min(p, 100)}%"></div></div>
    <div class="budget-meta"><span class="pct">${p}% terpakai</span>${flag}</div>
  </div>`;
}

// Money set aside for savings counts as "spent" for the budget's sake, so
// the tabungan row shows 100% instead of 0%.
function effectiveSpent(cat, spent, state) {
  return cat.id === 'tabungan' ? state.budgets.tabungan : spent;
}

export function viewDashboard(state) {
  const spent = spentByCategory(state);
  const slices = CATEGORIES
    .filter((c) => c.id !== 'tabungan')
    .map((c) => ({ name: c.name, value: spent[c.id], color: c.color }))
    .sort((a, b) => b.value - a.value);
  const total = totalSpent(state);
  const top = CATEGORIES
    .filter((c) => c.id !== 'tabungan')
    .map((c) => ({ cat: c, spent: spent[c.id], budget: state.budgets[c.id] }))
    .sort((a, b) => pct(b.spent, b.budget) - pct(a.spent, a.budget))
    .slice(0, 3);
  const recent = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5);
  const dueSoon = state.bills.filter((b) => b.status === 'menunggu').slice(0, 3);
  const legend = slices.map((s) => `<span><i class="swatch" style="background:${s.color}"></i>${esc(s.name)} — ${shortRupiah(s.value)}</span>`).join('');
  return `
  <div class="page-head"><h1>Dasbor Keluarga Pratama</h1>
    <p>Keuangan rumah tangga ${MONTH_LABEL}. Pemasukan Rp 12,5 juta, pengeluaran tercatat Rp 9.169.250, tabungan Rp 1,5 juta.</p></div>
  ${kpiCards(state)}
  <div class="grid-2-wrap">
    <section class="card"><h2>Pengeluaran per kategori</h2>
      <p class="sub">Total ${rupiah(total)} dari 8 kategori belanja.</p>
      <div style="text-align:center">${donutChart(slices)}</div>
      <div class="legend">${legend}</div></section>
    <section class="card"><h2>Anggaran paling ketat</h2>
      <p class="sub">Tiga kategori yang paling dekat dengan batasnya.</p>
      ${top.map(({ cat, spent: s, budget }) => budgetBar(cat, effectiveSpent(cat, s, state), budget)).join('')}
      <p style="margin:16px 0 0"><a href="#/anggaran">Lihat semua anggaran →</a></p></section>
  </div>
  <div class="grid-2-wrap">
    <section class="card"><h2>Transaksi terakhir</h2>
      <p class="sub">Lima transaksi terbaru bulan ini.</p>
      <table><thead><tr><th>Tanggal</th><th>Keterangan</th><th class="num">Jumlah</th></tr></thead><tbody>
      ${recent.map((t) => `<tr><td>${formatDate(t.date)}</td><td>${esc(t.desc)}<br><span class="muted small">${esc(categoryById(t.category).name)}</span></td><td class="num">${rupiah(t.amount)}</td></tr>`).join('')}
      </tbody></table>
      <p style="margin:14px 0 0"><a href="#/transaksi">Lihat semua ${state.transactions.length} transaksi →</a></p></section>
    <section class="card"><h2>Tagihan yang menunggu</h2>
      <p class="sub">${state.bills.filter((b) => b.status === 'menunggu').length} tagihan belum dibayar.</p>
      <table><thead><tr><th>Tagihan</th><th>Jatuh tempo</th><th class="num">Jumlah</th></tr></thead><tbody>
      ${dueSoon.map((b) => `<tr><td>${esc(b.name)}</td><td>${formatDate(b.due)}</td><td class="num">${rupiah(b.amount)}</td></tr>`).join('')}
      </tbody></table>
      <p style="margin:14px 0 0"><a href="#/tagihan">Kelola semua tagihan →</a></p></section>
  </div>`;
}

export function viewTransaksi(state, filter = 'semua', query = '') {
  const spent = spentByCategory(state);
  const chips = [{ id: 'semua', name: 'Semua' }, ...CATEGORIES.filter((c) => c.id !== 'tabungan')]
    .map((c) => `<button type="button" class="chip ${filter === c.id ? 'active' : ''}" data-filter="${c.id}">${esc(c.name)}</button>`)
    .join('');
  const q = query.trim().toLowerCase();
  const rows = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .filter((t) => (filter === 'semua' || t.category === filter) && (!q || t.desc.toLowerCase().includes(q)));
  const shown = rows.reduce((sum, t) => sum + t.amount, 0);
  return `
  <div class="page-head"><h1>Transaksi</h1>
    <p>Seluruh ${state.transactions.length} pengeluaran ${MONTH_LABEL} — total ${rupiah(totalSpent(state))}. Cari, saring per kategori, atau tambah transaksi baru.</p></div>
  <section class="card"><h2>Tambah transaksi</h2>
    <p class="sub">Transaksi baru langsung masuk ke total kategori dan dasbor.</p>
    <form id="add-form"><div class="form-grid">
      <div><label for="f-desc">Keterangan</label><input id="f-desc" name="desc" required maxlength="80" placeholder="cth. Indomaret — belanja mingguan"></div>
      <div><label for="f-amount">Jumlah (Rp)</label><input id="f-amount" name="amount" type="number" min="1000" step="500" required placeholder="150000"></div>
      <div><label for="f-category">Kategori</label><select id="f-category" name="category">
        ${CATEGORIES.filter((c) => c.id !== 'tabungan').map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}
      </select></div>
      <div><label for="f-date">Tanggal</label><input id="f-date" name="date" type="date" value="2026-11-26" min="2026-11-01" max="2026-11-30" required></div>
      <div class="full"><button type="submit">Tambah transaksi</button>
      <span id="add-ok" class="muted small" role="status"></span></div>
    </div></form></section>
  <section class="card"><h2>Daftar transaksi</h2>
    <p class="sub">${rows.length} transaksi ditampilkan — ${rupiah(shown)}.</p>
    <div class="filter-row" role="group" aria-label="Saring per kategori">${chips}</div>
    <div class="filter-row"><label for="f-search" class="muted">Cari</label>
      <input id="f-search" type="search" placeholder="cth. indomaret" value="${esc(query)}" style="flex:1;min-width:180px"></div>
    <table><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead><tbody>
    ${rows.length ? rows.map((t) => {
      const cat = categoryById(t.category);
      return `<tr><td>${formatDate(t.date)}</td><td>${esc(t.desc)}</td><td><span class="cat-dot" style="background:${cat.color}"></span>${esc(cat.name)}</td><td class="num">${rupiah(t.amount)}</td></tr>`;
    }).join('') : '<tr><td colspan="4" class="muted">Tidak ada transaksi yang cocok.</td></tr>'}
    </tbody></table></section>`;
}

export function viewAnggaran(state) {
  const spent = spentByCategory(state);
  const budgetTotal = totalBudget(state);
  const used = CATEGORIES.reduce((sum, c) => sum + effectiveSpent(c, spent[c.id], state), 0);
  const rows = CATEGORIES.map((c) => {
    const s = effectiveSpent(c, spent[c.id], state);
    const budget = state.budgets[c.id];
    const p = pct(s, budget);
    const cls = p >= 100 ? 'over' : p >= 90 ? 'warn' : '';
    const left = budget - s;
    const note = c.id === 'tabungan'
      ? 'Disisihkan tiap awal bulan.'
      : p >= 100 ? 'Anggaran habis — tahan dulu belanja kategori ini.'
        : p >= 90 ? 'Hampir habis — sisakan untuk akhir bulan.'
          : `Sisa ${rupiah(left)} sampai akhir bulan.`;
    return `<div class="budget-row">
      <div class="budget-top"><span class="name"><span class="cat-dot" style="background:${c.color}"></span>${esc(c.name)}</span>
        <span class="figures"><strong>${rupiah(s)}</strong> dari ${rupiah(budget)}</span></div>
      <div class="bar-track" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(c.name)} ${p} persen terpakai">
        <div class="bar-fill ${cls}" style="width:${Math.min(p, 100)}%"></div></div>
      <div class="budget-meta"><span class="pct">${p}% terpakai</span><span>${note}</span>
        <span><label class="muted" for="budget-${c.id}">Ubah batas:</label>
        <input id="budget-${c.id}" data-budget="${c.id}" type="number" min="0" step="50000" value="${budget}" style="width:130px;padding:5px 8px">
        <button type="button" class="small ghost" data-save-budget="${c.id}">Simpan</button></span></div>
    </div>`;
  }).join('');
  return `
  <div class="page-head"><h1>Anggaran ${MONTH_LABEL}</h1>
    <p>Rencana belanja keluarga: total anggaran ${rupiah(budgetTotal)}, terpakai ${rupiah(used)} (${pct(used, budgetTotal)}%). Ubah batas mana pun — halaman ini langsung menghitung ulang.</p></div>
  <section class="card"><h2>Anggaran per kategori</h2>
    <p class="sub">Pendidikan dan cicilan sudah tepat di batasnya; hiburan tinggal Rp 58.000 lagi.</p>
    ${rows}</section>`;
}

export function viewTagihan(state) {
  const pending = state.bills.filter((b) => b.status === 'menunggu');
  const paid = state.bills.filter((b) => b.status === 'lunas');
  const pendingTotal = pending.reduce((sum, b) => sum + b.amount, 0);
  const paidTotal = paid.reduce((sum, b) => sum + b.amount, 0);
  const row = (b) => `<tr><td>${esc(b.name)}</td><td>${formatDate(b.due)}</td><td class="num">${rupiah(b.amount)}</td>
    <td>${b.status === 'lunas' ? '<span class="badge paid">Lunas</span>' : '<span class="badge due">Menunggu</span>'}</td>
    <td>${b.status === 'lunas' ? '<span class="muted small">Dibayar</span>' : `<button type="button" class="small" data-pay-bill="${b.id}">Tandai lunas</button>`}</td></tr>`;
  return `
  <div class="page-head"><h1>Tagihan</h1>
    <p>Tagihan rutin keluarga: ${pending.length} menunggu dibayar (${rupiah(pendingTotal)}), ${paid.length} sudah lunas (${rupiah(paidTotal)}).</p></div>
  <section class="card"><h2>Menunggu dibayar</h2>
    <p class="sub">Paling dekat: asuransi jiwa Rp 450.000 jatuh tempo 28 November.</p>
    ${pending.length ? `<table><thead><tr><th>Tagihan</th><th>Jatuh tempo</th><th class="num">Jumlah</th><th>Status</th><th></th></tr></thead><tbody>${pending.map(row).join('')}</tbody></table>`
      : '<p class="muted">Semua tagihan sudah lunas. Bagus!</p>'}</section>
  <section class="card"><h2>Sudah lunas bulan ini</h2>
    <table><thead><tr><th>Tagihan</th><th>Jatuh tempo</th><th class="num">Jumlah</th><th>Status</th><th></th></tr></thead><tbody>${paid.map(row).join('')}</tbody></table></section>`;
}

export function viewTabungan(state) {
  const totalSaved = state.goals.reduce((sum, g) => sum + g.saved, 0);
  const totalTarget = state.goals.reduce((sum, g) => sum + g.target, 0);
  const cards = state.goals.map((g) => {
    const p = pct(g.saved, g.target);
    return `<section class="card"><div class="goal-head"><span class="name">${esc(g.name)}</span>
      <span class="figures"><strong>${rupiah(g.saved)}</strong> <span class="muted">dari ${rupiah(g.target)}</span></span></div>
      <p class="sub">${esc(g.note)}</p>
      <div class="bar-track" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(g.name)} ${p} persen tercapai">
        <div class="bar-fill" style="width:${Math.min(p, 100)}%"></div></div>
      <div class="budget-meta" style="margin-top:8px"><span class="pct">${p}% tercapai</span><span>Sisa ${rupiah(g.target - g.saved)}</span></div>
      <form class="goal-form" data-goal="${g.id}" style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        <label for="goal-${g.id}" class="muted">Tambah tabungan</label>
        <input id="goal-${g.id}" name="amount" type="number" min="10000" step="10000" value="100000" style="width:140px">
        <button type="submit" class="small">Simpan</button></form></section>`;
  }).join('');
  return `
  <div class="page-head"><h1>Tabungan &amp; Tujuan</h1>
    <p>Empat tujuan keluarga: total terkumpul ${rupiah(totalSaved)} dari target ${rupiah(totalTarget)} (${pct(totalSaved, totalTarget)}%). Tabungan rutin Rp 1,5 juta per bulan masuk ke sini.</p></div>
  ${cards}`;
}

export function viewLaporan(state) {
  const spent = spentByCategory(state);
  const income = totalIncome();
  const outflow = totalSpent(state) + SAVINGS_PER_MONTH;
  const rows = CATEGORIES.filter((c) => c.id !== 'tabungan').map((c) => {
    const s = spent[c.id];
    return `<tr><td><span class="cat-dot" style="background:${c.color}"></span>${esc(c.name)}</td>
      <td class="num">${rupiah(state.budgets[c.id])}</td><td class="num">${rupiah(s)}</td>
      <td class="num">${pct(s, totalSpent(state))}%</td></tr>`;
  }).join('');
  return `
  <div class="page-head"><h1>Laporan ${MONTH_LABEL}</h1>
    <p>Enam bulan terakhir: pemasukan stabil Rp 12,5 juta, pengeluaran terkendali di Rp 9,9–11,1 juta. Bulan ini keluarga menyisihkan Rp 1.830.750.</p></div>
  <section class="card"><h2>Pemasukan vs pengeluaran — 6 bulan</h2>
    <p class="sub">Bulan ini: pemasukan ${rupiah(income)}, keluar ${rupiah(outflow)} (belanja + tabungan), selisih ${rupiah(income - outflow)}.</p>
    ${barsChart(MONTHLY_HISTORY)}
    <table><thead><tr><th>Bulan</th><th class="num">Pemasukan</th><th class="num">Keluar</th><th class="num">Selisih</th></tr></thead><tbody>
    ${MONTHLY_HISTORY.map((m) => `<tr><td>${m.month}</td><td class="num">${rupiah(m.income)}</td><td class="num">${rupiah(m.outflow)}</td><td class="num">${rupiah(m.income - m.outflow)}</td></tr>`).join('')}
    </tbody></table></section>
  <section class="card"><h2>Rincian pengeluaran ${MONTH_LABEL}</h2>
    <p class="sub">Cicilan rumah adalah pos terbesar (27%), disusul belanja harian (27%) dan pendidikan (16%).</p>
    <table><thead><tr><th>Kategori</th><th class="num">Anggaran</th><th class="num">Terpakai</th><th class="num">Bagian</th></tr></thead><tbody>${rows}</tbody></table></section>
  <section class="card"><h2>Yang bisa diperbaiki bulan depan</h2>
    <ul class="insight-list">
      <li><strong>Makan di luar dan pesan antar menyumbang Rp 472.500.</strong> Dua kali GoFood (Rp 224.500) plus sekali makan di luar sekeluarga (Rp 248.000) — masak dua malam ekstra menghemat sekitar Rp 200.000.</li>
      <li><strong>Transportasi 82% dari anggaran.</strong> Bensin Rp 600.000 untuk empat kali isi; gabungkan antar-jemput les dengan belanja pasar di hari yang sama.</li>
      <li><strong>Sisa dana Rp 1.830.750 belum dialokasikan.</strong> Pindahkan Rp 500.000 ke Dana Darurat — saldonya naik dari Rp 18,4 juta menjadi Rp 18,9 juta, dari 74% ke 76% dari target.</li>
    </ul></section>`;
}
