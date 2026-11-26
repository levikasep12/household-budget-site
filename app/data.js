// AnggaranKu — household data for Keluarga Pratama, November 2026.
//
// One job: hold the seed ledger and the saved state. Every rupiah shown on
// the site comes from here; the views only read it, they never invent a
// figure. Category spending is always computed from the transactions below,
// so the totals on the dashboard, budget page and report can never drift
// apart. Amounts are whole rupiah (integers).

export const MONTH_LABEL = 'November 2026';
export const STORAGE_KEY = 'anggaranku-v1';

// Monthly income, by source.
export const INCOME_SOURCES = [
  { source: 'Gaji — Budi Pratama', amount: 9500000 },
  { source: 'Freelance desain — Ani Pratama', amount: 3000000 },
];

// Monthly budget limits per category. "Tabungan" is money set aside, not
// spending, but it is part of the plan so the family can see it beside the
// rest of the budget.
export const CATEGORIES = [
  { id: 'belanja',    name: 'Belanja Harian',    color: '#166534', budget: 3000000 },
  { id: 'listrik',    name: 'Listrik & Air',     color: '#0e7490', budget: 650000 },
  { id: 'transport',  name: 'Transportasi',      color: '#d97706', budget: 1200000 },
  { id: 'pendidikan', name: 'Pendidikan',        color: '#7c3aed', budget: 1500000 },
  { id: 'kesehatan',  name: 'Kesehatan',         color: '#db2777', budget: 500000 },
  { id: 'hiburan',    name: 'Hiburan & Makan Luar', color: '#65a30d', budget: 800000 },
  { id: 'cicilan',    name: 'Cicilan Rumah',     color: '#334155', budget: 2500000 },
  { id: 'tabungan',   name: 'Tabungan',          color: '#b45309', budget: 1500000 },
  { id: 'lainnya',    name: 'Lainnya',           color: '#6b7280', budget: 350000 },
];

// The full November ledger. Category totals below are the exact sums of
// these rows: Belanja 2.435.000, Listrik & Air 512.000, Transportasi
// 986.500, Pendidikan 1.500.000, Kesehatan 275.000, Hiburan 742.000,
// Cicilan 2.500.000, Lainnya 218.750. Total pengeluaran: Rp 9.169.250.
export const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', desc: 'SPP anak — November', category: 'pendidikan', amount: 1200000 },
  { id: 't02', date: '2026-11-02', desc: 'Indomaret — belanja mingguan', category: 'belanja', amount: 486500 },
  { id: 't03', date: '2026-11-03', desc: 'Bensin Pertalite', category: 'transport', amount: 150000 },
  { id: 't04', date: '2026-11-04', desc: 'GoFood — makan malam', category: 'hiburan', amount: 128000 },
  { id: 't05', date: '2026-11-05', desc: 'Cicilan KPR', category: 'cicilan', amount: 2500000 },
  { id: 't06', date: '2026-11-05', desc: 'Pasar tradisional — sayur & buah', category: 'belanja', amount: 212000 },
  { id: 't07', date: '2026-11-06', desc: 'Grab — ke kantor', category: 'transport', amount: 84500 },
  { id: 't08', date: '2026-11-07', desc: 'Apotek — obat flu', category: 'kesehatan', amount: 86000 },
  { id: 't09', date: '2026-11-08', desc: 'Buku & alat tulis anak', category: 'pendidikan', amount: 185000 },
  { id: 't10', date: '2026-11-09', desc: 'Indomaret — belanja mingguan', category: 'belanja', amount: 512750 },
  { id: 't11', date: '2026-11-10', desc: 'Token listrik PLN', category: 'listrik', amount: 300000 },
  { id: 't12', date: '2026-11-10', desc: 'Bensin Pertalite', category: 'transport', amount: 150000 },
  { id: 't13', date: '2026-11-11', desc: 'Bioskop — film keluarga', category: 'hiburan', amount: 176000 },
  { id: 't14', date: '2026-11-12', desc: 'Alfamart — kebutuhan dapur', category: 'belanja', amount: 168250 },
  { id: 't15', date: '2026-11-13', desc: 'Pulsa & paket data', category: 'lainnya', amount: 125000 },
  { id: 't16', date: '2026-11-14', desc: 'Tol — perjalanan luar kota', category: 'transport', amount: 96000 },
  { id: 't17', date: '2026-11-15', desc: 'Les bahasa Inggris anak', category: 'pendidikan', amount: 115000 },
  { id: 't18', date: '2026-11-16', desc: 'Pasar tradisional — sayur & buah', category: 'belanja', amount: 198500 },
  { id: 't19', date: '2026-11-16', desc: 'GoFood — makan siang', category: 'hiburan', amount: 96500 },
  { id: 't20', date: '2026-11-17', desc: 'Bensin Pertalite', category: 'transport', amount: 150000 },
  { id: 't21', date: '2026-11-18', desc: 'PDAM — tagihan air', category: 'listrik', amount: 212000 },
  { id: 't22', date: '2026-11-19', desc: 'Super Indo — belanja bulanan', category: 'belanja', amount: 524000 },
  { id: 't23', date: '2026-11-19', desc: 'Perawatan rumah — ganti keran', category: 'lainnya', amount: 93750 },
  { id: 't24', date: '2026-11-20', desc: 'Gojek — antar anak les', category: 'transport', amount: 62000 },
  { id: 't25', date: '2026-11-21', desc: 'Dokter gigi — kontrol', category: 'kesehatan', amount: 189000 },
  { id: 't26', date: '2026-11-22', desc: 'Makan di luar — keluarga', category: 'hiburan', amount: 248000 },
  { id: 't27', date: '2026-11-23', desc: 'Indomaret — belanja mingguan', category: 'belanja', amount: 189000 },
  { id: 't28', date: '2026-11-24', desc: 'Bensin Pertalite', category: 'transport', amount: 150000 },
  { id: 't29', date: '2026-11-24', desc: 'Langganan streaming', category: 'hiburan', amount: 93500 },
  { id: 't30', date: '2026-11-25', desc: 'Sayur keliling', category: 'belanja', amount: 144000 },
  { id: 't31', date: '2026-11-26', desc: 'Parkir & tol', category: 'transport', amount: 144000 },
];

// Recurring bills. "lunas" means paid this month; "menunggu" is still due.
export const SEED_BILLS = [
  { id: 'b1', name: 'Internet IndiHome', amount: 350000, due: '2026-11-15', status: 'lunas' },
  { id: 'b2', name: 'Token listrik PLN', amount: 300000, due: '2026-11-20', status: 'lunas' },
  { id: 'b3', name: 'PDAM — air', amount: 212000, due: '2026-11-25', status: 'lunas' },
  { id: 'b4', name: 'Langganan streaming', amount: 93500, due: '2026-11-24', status: 'lunas' },
  { id: 'b5', name: 'Asuransi jiwa', amount: 450000, due: '2026-11-28', status: 'menunggu' },
  { id: 'b6', name: 'SPP anak — Desember', amount: 1200000, due: '2026-12-01', status: 'menunggu' },
  { id: 'b7', name: 'Cicilan KPR — Desember', amount: 2500000, due: '2026-12-05', status: 'menunggu' },
  { id: 'b8', name: 'BPJS Kesehatan', amount: 210000, due: '2026-12-10', status: 'menunggu' },
];

// Savings goals.
export const SEED_GOALS = [
  { id: 'g1', name: 'Dana Darurat', target: 25000000, saved: 18400000, note: 'Target 6 bulan pengeluaran pokok.' },
  { id: 'g2', name: 'DP Motor Baru', target: 6000000, saved: 4800000, note: 'Rencana beli awal 2027.' },
  { id: 'g3', name: 'Liburan Keluarga', target: 8000000, saved: 3250000, note: 'Liburan sekolah, Juni 2027.' },
  { id: 'g4', name: 'Pendidikan Anak', target: 50000000, saved: 12000000, note: 'Dana masuk SMA, 2029.' },
];

// Income vs total outflow (pengeluaran + tabungan) for the last six months.
export const MONTHLY_HISTORY = [
  { month: 'Jun 26', income: 12500000, outflow: 10240000 },
  { month: 'Jul 26', income: 12500000, outflow: 11080000 },
  { month: 'Agu 26', income: 13200000, outflow: 10860000 },
  { month: 'Sep 26', income: 12500000, outflow: 9940000 },
  { month: 'Okt 26', income: 12500000, outflow: 10520000 },
  { month: 'Nov 26', income: 12500000, outflow: 10669250 },
];

// ---- state: load the saved copy, or seed a fresh one -----------------------
function freshState() {
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    bills: SEED_BILLS.map((b) => ({ ...b })),
    goals: SEED_GOALS.map((g) => ({ ...g })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.bills)) return freshState();
    return { ...freshState(), ...parsed };
  } catch {
    return freshState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable (private mode): the site still works
    // for this visit, it just does not remember the change.
  }
}

export function resetState() {
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
  return freshState();
}

// ---- derived figures -------------------------------------------------------
export function totalIncome() {
  return INCOME_SOURCES.reduce((sum, s) => sum + s.amount, 0);
}

export function spentByCategory(state) {
  const spent = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]));
  for (const t of state.transactions) {
    if (t.category in spent) spent[t.category] += t.amount;
  }
  return spent;
}

export function totalSpent(state) {
  return Object.values(spentByCategory(state)).reduce((a, b) => a + b, 0);
}

export function totalBudget(state) {
  return Object.values(state.budgets).reduce((a, b) => a + b, 0);
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1];
}

// ---- formatting ------------------------------------------------------------
export function rupiah(n) {
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

export function shortRupiah(n) {
  if (n >= 1000000) return 'Rp ' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' jt';
  if (n >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return rupiah(n);
}

export function formatDate(iso) {
  const [, m, d] = iso.split('-').map(Number);
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return `${d} ${names[m - 1]}`;
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

export function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
