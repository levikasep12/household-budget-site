// AnggaranKu — charts as plain inline SVG, no library.
//
// One job: turn numbers into pictures the household can read at a glance.
// Both builders return an SVG string; views.js drops it into the page.

import { shortRupiah } from './data.js';

// Donut of spending by category (tabungan is money set aside, not spending,
// so it never appears here). Slices are drawn as stroke-dasharray arcs on a
// circle, which keeps the markup tiny and the picture crisp at any size.
export function donutChart(slices, size = 220) {
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  if (total <= 0) return '<p class="muted">Belum ada pengeluaran bulan ini.</p>';
  const r = 80;
  const cx = size / 2;
  const cy = size / 2;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  let arcs = '';
  for (const s of slices) {
    const frac = s.value / total;
    const len = Math.max(frac * circ - 2, 0.5);
    arcs += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" `
      + `stroke-width="34" stroke-dasharray="${len.toFixed(1)} ${(circ - len).toFixed(1)}" `
      + `stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`;
    offset += frac * circ;
  }
  const pct = Math.round((slices[0].value / total) * 100);
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" `
    + `aria-label="Donat pengeluaran per kategori, total ${shortRupiah(total)}">`
    + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#ece7db" stroke-width="34"/>`
    + arcs
    + `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="800" fill="#1f2937">${pct}%</text>`
    + `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="#6b7280">kategori terbesar</text>`
    + `</svg>`;
}

// Grouped bars: income (green) vs outflow (amber) per month.
export function barsChart(rows, width = 640, height = 260) {
  const padL = 8;
  const padB = 26;
  const padT = 14;
  const max = Math.max(...rows.map((r) => Math.max(r.income, r.outflow)), 1);
  const innerH = height - padT - padB;
  const slot = (width - padL * 2) / rows.length;
  const barW = Math.min(26, slot * 0.32);
  let bars = '';
  let labels = '';
  rows.forEach((row, i) => {
    const x = padL + i * slot + slot / 2;
    const hIn = (row.income / max) * innerH;
    const hOut = (row.outflow / max) * innerH;
    bars += `<rect x="${(x - barW - 3).toFixed(1)}" y="${(padT + innerH - hIn).toFixed(1)}" `
      + `width="${barW}" height="${hIn.toFixed(1)}" rx="3" fill="#166534">`
      + `<title>${row.month} — pemasukan ${shortRupiah(row.income)}</title></rect>`;
    bars += `<rect x="${(x + 3).toFixed(1)}" y="${(padT + innerH - hOut).toFixed(1)}" `
      + `width="${barW}" height="${hOut.toFixed(1)}" rx="3" fill="#d97706">`
      + `<title>${row.month} — keluar ${shortRupiah(row.outflow)}</title></rect>`;
    labels += `<text x="${x.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="12" fill="#6b7280">${row.month}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" `
    + `aria-label="Grafik batang pemasukan dan pengeluaran enam bulan terakhir">`
    + `<line x1="${padL}" y1="${padT + innerH}" x2="${width - padL}" y2="${padT + innerH}" stroke="#e5e0d5"/>`
    + bars + labels + `</svg>`
    + `<p class="legend"><span><i class="swatch" style="background:#166534"></i>Pemasukan</span>`
    + `<span><i class="swatch" style="background:#d97706"></i>Keluar (belanja + tabungan)</span></p>`;
}
