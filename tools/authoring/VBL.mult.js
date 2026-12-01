// VBL: own one-year-forward P/E and EV/EBITDA history and the derived target multiples (PLAYBOOK 4 and 7c), done in our
// own file because the shared helpers assume a March year-end: forwardSeries/forwardMedian read only "Mar YYYY" EPS columns
// and map a date to the next April-March year, so for VBL (Jan-Dec) they find no history. Here:
//   forward year of a date in calendar year Y = CY(Y+1), the next full reporting year (PLAYBOOK 7c, non-March year-ends);
//   EPS = reported basic EPS restated to the Rs2 face value (model's patched annual EPS; CY24 = Rs7.95 on weighted shares),
//         then our CY26E-CY28E; all weekly closes from 1-Apr-2021 to the 30-Sep-2026 close (no every-5th thinning);
//   trough years = forward EPS a loss or below half the highest EPS of the previous three years (none for VBL);
//   EV = market value (324.8 cr shares before the 28-Nov-2024 QIP allotment, 338.1 cr after) + net debt (borrowings incl.
//        leases - cash - investments) from the latest December balance sheet public by then (results ~mid-February; the
//        Dec-24 figure from the QIP date) + book minorities; forward EBITDA = next calendar year's (Screener, then ours).
// Factor: FMCG set median at 30-Sep-2026 vs five-year medians (sector-factor.js; VBL is outside the set): P/E -28.3%, EV/EBITDA -27.9%.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'VBL.json'), 'utf8'));
const A = M.annual, F = M.forecast.F, ASOF = M.meta.asOf || '2026-09-30', FROM = '2021-04-01';
const FACTOR = { pe: -28.3, ev: -27.9, alcoPe: -14.4, alcoEv: -12.8 };
const half = x => Math.round(x * 2) / 2;
const medOf = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : null; };
const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(p * (s.length - 1))]; };
const stat = a => ({ med: medOf(a), p25: pct(a, 0.25), p75: pct(a, 0.75), p10: pct(a, 0.1), min: Math.min(...a), max: Math.max(...a), n: a.length });
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const EPS = {}, EBITDA = {};
A.labels.forEach((l, i) => { EPS[yr(l)] = A.eps[i]; EBITDA[yr(l)] = A.ebitda[i]; });
F.years.forEach((y, i) => { EPS[yr(y)] = F.eps[i]; EBITDA[yr(y)] = F.ebitda[i]; });
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const ND = {}; A.labels.forEach((l, i) => (ND[yr(l)] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0)));
const NCI = { 2020: 65, 2021: 117, 2022: 113, 2023: 148, 2024: 130, 2025: 162 }; // Screener balance-sheet schedule, Rs cr
const QIP = '2024-11-28', sharesOn = d => (d < QIP ? 324.8 : 338.1);
const bsYear = d => { const y = +d.slice(0, 4); if (d >= QIP && d < '2025-02-15') return 2024; return d.slice(5) >= '02-15' ? y - 1 : y - 2; };
const px = M.price.series.filter(([d]) => d >= FROM && d <= ASOF);
const rows = px.map(([d, p]) => { const fy = +d.slice(0, 4) + 1, b = bsYear(d);
  return { d, p, fy, pe: p / EPS[fy], ev: (p * sharesOn(d) + ND[b] + (NCI[b] || 0)) / EBITDA[fy], troughPe: trough(EPS, fy), troughEv: trough(EBITDA, fy) }; });
const keptPe = rows.filter(r => !r.troughPe), keptEv = rows.filter(r => !r.troughEv);
const HPE = stat(keptPe.map(r => r.pe)), HEV = stat(keptEv.map(r => r.ev));
const troughYears = [...new Set(rows.filter(r => r.troughPe).map(r => 'CY' + String(r.fy).slice(2)))];
// Sensitivities: Screener's CY24 EPS (year-end shares) and CY25 EPS before the Rs227.8 cr forex gain (after 23.6% tax)
const alt = (over) => stat(rows.map(r => r.p / (over[r.fy] ?? EPS[r.fy])));
const sens = { screenerEps: alt({ 2024: 7.67 }), exForex: alt({ 2025: EPS[2025] - 227.8 * (1 - 0.236) / 338.1 }), since2016: null,
  last12m: stat(rows.filter(r => r.d >= '2025-10-01').map(r => r.pe)), since2024: stat(rows.filter(r => r.d >= '2024-01-01').map(r => r.pe)) };
const k = f => 1 + f / 100;
const MULT = {
  pe: { base: half(HPE.med * k(FACTOR.pe)), bull: half(HPE.p75 * k(FACTOR.pe)), bear: half(HPE.p25 * k(FACTOR.pe)) },
  ev: { base: half(HEV.med * k(FACTOR.ev)), bull: half(HEV.p75 * k(FACTOR.ev)), bear: half(HEV.p25 * k(FACTOR.ev)) },
};
const ALT = { alcoPe: half(HPE.med * k(FACTOR.alcoPe)), noMove: half(HPE.med), exForex: half(sens.exForex.med * k(FACTOR.pe)), screenerEps: half(sens.screenerEps.med * k(FACTOR.pe)), last12m: half(sens.last12m.med * k(FACTOR.pe)) };
const chart = rows.filter((_, i, a) => i % 2 === 0 || i === a.length - 1).map(r => [r.d, Math.round(r.pe * 10) / 10]);
const chartEv = rows.filter((_, i, a) => i % 2 === 0 || i === a.length - 1).map(r => [r.d, Math.round(r.ev * 10) / 10]);
const byYear = y => stat(rows.filter(r => r.d.startsWith(String(y))).map(r => r.pe));
module.exports = { FACTOR, HPE, HEV, MULT, ALT, sens, troughYears, rows, chart, chartEv, byYear, EPS, EBITDA, ND, half, medOf, stat };
if (require.main === module) {
  console.log('EPS', JSON.stringify(EPS), '\nEBITDA', JSON.stringify(EBITDA), '\nND', JSON.stringify(ND));
  console.log('HPE', HPE, 'HEV', HEV, 'trough', troughYears, 'n', rows.length);
  console.log('MULT', JSON.stringify(MULT), 'ALT', JSON.stringify(ALT));
  console.log('sens', JSON.stringify(Object.fromEntries(Object.entries(sens).map(([a, b]) => [a, b && +b.med.toFixed(2)]))));
  for (const y of [2021, 2022, 2023, 2024, 2025, 2026]) { const s = byYear(y); console.log(y, s.med.toFixed(1), s.min.toFixed(1), s.max.toFixed(1)); }
  console.log('now', rows.at(-1));
}
