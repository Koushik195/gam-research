// ITC: own one-year-forward P/E since 1-Apr-2021 (house rule, PLAYBOOK §4) on a consistent basis through the hotels
// demerger (effective 1-Jan-2025; record date 6-Jan-2025). Used for the whole-company P/E cross-check (the primary method
// is the SOTP, ITC.val.js), as own median x (1 + FMCG factor -27.4%, ITC excluded), nearest half-turn.
//   Prices: Screener's weekly series is demerger-adjusted before 6-Jan-2025 (3-Jan-2025: Screener Rs451.45 vs the NSE
//   close Rs481.6), so we undo that factor (x 481.6/451.45) and keep hotels in both price and EPS before the demerger.
//   For pre-demerger dates whose forward year is FY26 (Apr-2024 to 3-Jan-2025) we deduct Rs26, the value of the 60% of
//   ITC Hotels handed to shareholders (NSE special pre-open: Rs481.6 -> Rs455.6), because FY26 EPS holds only ITC's 39.85%.
//   EPS: before exceptional items (base). FY25 strips the Rs14,653 cr after-tax demerger gain (Screener, Mar-2025 quarter);
//   FY22-FY24 and FY26 strip Screener's after-tax exceptional items; FY27E-FY28E are ours (no exceptional items).
//   Sensitivities: reported EPS on Screener prices (forwardMedian, valuation-blend.js); EPS before exceptional items on
//   Screener's adjusted prices; the last three years.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..'), ASOF = '2026-09-30';
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ITC', 'screener.json'), 'utf8'));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ITC.json'), 'utf8'));
const CLOSE = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes.ITC;
const K = 451.45 / 481.6, EX = '2025-01-06', HOTEL60 = 26, FACTOR = -27.4;
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : null; };
const half = x => Math.round(x * 2) / 2;
const pl = S.tables['profit-loss'], sch = S.schedules['profit-loss']['Net Profit'];
const eps = Object.fromEntries(pl.periods.map((p, i) => [p, pl.rows['EPS in Rs'][i]]).filter(([p]) => /^Mar \d{4}$/.test(p)).map(([p, v]) => [+p.slice(-4), v]));
const bei = {};
for (const y of [2021, 2022, 2023, 2024, 2026]) { const p = `Mar ${y}`, pfe = sch['Profit for EPS'][p], ex = sch['Exceptional items AT'][p]; bei[y] = eps[y] * (pfe - ex) / pfe; }
bei[2025] = eps[2025] * (sch['Profit for EPS']['Mar 2025'] - 14653) / sch['Profit for EPS']['Mar 2025'];
const F = M.forecast.F; F.years.forEach((y, i) => { bei[2000 + +y.slice(2, 4)] = F.eps[i]; });
const rep = { ...eps }; F.years.forEach((y, i) => { rep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const px = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF);
if ((px.at(-1)?.[0] || '') < ASOF) px.push([ASOF, CLOSE]);
const actual = (d, p) => (d < EX ? p / K - (fyOf(d) >= 2026 ? HOTEL60 : 0) : p);
const trough = (E, fy) => { const prev = [E[fy - 1], E[fy - 2], E[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(E[fy] > 0) || (pk > 0 && E[fy] < 0.5 * pk); };
const series = (E, adj) => px.map(([d, p]) => [d, fyOf(d), (adj ? actual(d, p) : p) / E[fyOf(d)]]).filter(([, fy]) => E[fy] != null);
const run = (E, adj, from = '2021-04-01') => { const all = series(E, adj).filter(([d]) => d >= from), kept = all.filter(([, fy]) => !trough(E, fy));
  return { median: med(kept.map(x => x[2])), medianAll: med(all.map(x => x[2])), troughYears: [...new Set(all.filter(([, fy]) => trough(E, fy)).map(([, fy]) => `FY${String(fy).slice(2)}`))], n: kept.length, series: kept }; };
const base = run(bei, true), screenerBei = run(bei, false), last3 = run(bei, true, '2023-10-01'), reported = forwardMedian('ITC', M);
const byYear = {}; base.series.forEach(([d, fy, x]) => (byYear[d.slice(0, 4)] ||= []).push(x));
const yearMed = Object.fromEntries(Object.entries(byYear).map(([y, a]) => [y, med(a)]));
const fwdNow = CLOSE / F.eps[1];
const mult = { base: half(base.median * (1 + FACTOR / 100)) };
module.exports = { K, EX, HOTEL60, FACTOR, bei, rep, base, screenerBei, last3, reported, yearMed, fwdNow, mult, chart: base.series.filter((_, i) => i % 2 === 0 || i === base.series.length - 1).map(([d, , x]) => [d, Math.round(x * 10) / 10]) };

if (require.main === module) {
  console.log('EPS bei', Object.fromEntries(Object.entries(bei).map(([k, v]) => [k, +v.toFixed(2)])));
  console.log(`base median ${base.median?.toFixed(2)} (all ${base.medianAll?.toFixed(2)}, troughs ${base.troughYears.join(',') || 'none'}, n ${base.n})`);
  console.log(`screener prices + EPS bei ${screenerBei.median?.toFixed(2)} | last 3 yrs ${last3.median?.toFixed(2)} | reported (forwardMedian) ${reported.median?.toFixed(2)} troughs ${reported.troughYears}`);
  console.log('by calendar year', Object.fromEntries(Object.entries(yearMed).map(([k, v]) => [k, +v.toFixed(1)])), 'fwd P/E now (FY28E)', fwdNow.toFixed(1), 'multiple', mult.base);
}
