// UBL (United Breweries): own one-year-forward P/E and EV/EBITDA since Apr-2021, and the derived target multiples
// (PLAYBOOK §4 and §7c). Done in our own file because the house forwardMedian reads Screener's reported EPS, which carries
// material exceptional items (FY23 -Rs23 cr, FY25 -Rs18 cr, FY26 +Rs39 cr after tax: 7%, 4% and 10% of profit). Basis:
//   dates: every 5th weekly close from Screener's price series (house sampling, as forwardSeries), 1-Apr-2021 to 30-Sep-2026;
//   forward year of a date = the next full April-March year (house rule: Apr-2021..Mar-2022 -> FY23, ..., Apr-2026.. -> FY28E);
//   forward EPS = EPS before exceptional items (Screener "Profit excl Excep" / 26.44 cr shares); FY27E-FY28E = our forecasts;
//   trough years = forward EPS a loss or below half the highest EPS of the previous three years. The COVID year FY21 (EPS
//     Rs4.5, 21% of FY19's Rs21.3) IS a trough year but is never a forward year inside the window; FY23 (Rs12.4, the input-cost
//     squeeze) is 76% of FY20's Rs16.2, so it is NOT a trough year. Result: no years removed.
// EV/EBITDA (cross-check): EV = price x 26.44 cr shares + net debt (borrowings incl. leases - cash) at the latest March public
//   by then (from 15-May) over next full year's EBITDA excl. other income (Screener operating profit; FY27E-28E ours). Same
//   trough test on EBITDA (FY23 Rs616 cr vs FY20 Rs876 cr: not a trough).
// Factor: names outside the FMCG set take the median of all eleven (PLAYBOOK §7c, 1-Dec-2026): P/E -28.3%, EV/EBITDA -27.9%.
// The natural alcobev set excluding UBL is UNITDSPR and RADICO only (two names, below three): thin-peer-set rule; the alcobev
// move (-6.9% P/E, -0.7% EV/EBITDA) is a sensitivity row.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const rd = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const M = rd('data/models/UBL.json'), S = rd('data/raw/UBL/screener.json');
const F = M.forecast.F, ASOF = '2026-09-30', FROM = '2021-04-01', SHARES = 26.441;
const FACTOR = { pe: -28.3, ev: -27.9, alcoPe: -6.9, alcoEv: -0.7, alco3Pe: -14.4, alco3Ev: -12.8, ownScrPe: -23.0, ownScrEv: -36.6 };
const half = x => Math.round(x * 2) / 2;
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; }; // house median = s[floor(n/2)]
const stat = a => ({ med: pctl(a, 0.5), p25: pctl(a, 0.25), p75: pctl(a, 0.75), min: Math.min(...a), max: Math.max(...a), n: a.length });
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const y2 = fy => 2000 + +String(fy).replace(/\D/g, '').slice(0, 2);

// ---- EPS bases by fiscal year (number = FY end year), Screener consolidated schedules (cut at Mar-2026)
const PL = S.tables['profit-loss'], NP = S.schedules['profit-loss']['Net Profit'];
const pre = {}, rep = {}, ebitda = {};
PL.periods.forEach((p, i) => { if (!/^Mar \d{4}$/.test(p) || +p.slice(-4) > 2026) return; const y = +p.slice(-4);
  pre[y] = NP['Profit excl Excep'][p] / SHARES; rep[y] = PL.rows['EPS in Rs'][i]; ebitda[y] = PL.rows['Operating Profit'][i]; });
F.years.forEach((y, i) => { pre[y2(y)] = rep[y2(y)] = F.eps[i]; ebitda[y2(y)] = F.ebitda[i]; });
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };

// ---- prices
const PXF = S.charts.price.Price.filter(([d]) => d <= ASOF);
const px5 = PXF.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM);
const PX = PXF.slice(); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, M.price.last]);
const pxAll = PX.filter(([d]) => d >= FROM);
const series = (pts, by = pre) => pts.filter(([d]) => !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const sBase = series(px5), sAll = series(pxAll), sRep = series(px5, rep);
const sPost22 = sBase.filter(([d]) => d >= '2022-04-01'), s12m = series(pxAll.filter(([d]) => d >= '2025-10-01'));
const HB = stat(sBase.map(x => x[1])), HALL = stat(sAll.map(x => x[1])), HREP = stat(sRep.map(x => x[1])), HP22 = stat(sPost22.map(x => x[1])), H12 = stat(s12m.map(x => x[1]));
const troughYears = [2023, 2024, 2025, 2026, 2027, 2028].filter(fy => trough(pre, fy)), troughAll = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028].filter(fy => trough(pre, fy));
const byFy = {}; sBase.forEach(([d, x]) => (byFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: pctl(byFy[fy], 0.5), n: byFy[fy].length, eps: pre[fy] }));

// ---- EV/EBITDA (forward)
const BS = S.schedules['balance-sheet'], borr = BS.Borrowings, cashS = BS['Other Assets']['Cash Equivalents'];
const ND = {}; for (let y = 2020; y <= 2026; y++) { const p = `Mar ${y}`; ND[y] = ['Long term Borrowings', 'Short term Borrowings', 'Lease Liabilities', 'Other Borrowings'].reduce((t, k) => t + (borr[k]?.[p] || 0), 0) - (cashS[p] || 0); }
const ndAt = d => { let v = null; for (const y of Object.keys(ND).map(Number).sort()) if (`${y}-05-15` <= d) v = ND[y]; return v ?? ND[2020]; };
const evAt = ([d, p]) => (p * SHARES + ndAt(d)) / ebitda[fyOf(d)];
const evS = px5.filter(([d]) => !trough(ebitda, fyOf(d))).map(([d, p]) => [d, Math.round(evAt([d, p]) * 10) / 10]);
const HEV = stat(evS.map(x => x[1]));
const scrEv = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0), HEVS = stat(scrEv.map(x => x[1]));

// ---- derived multiples
const k = f => 1 + f / 100;
const MULT = {
  pe: { base: half(HB.med * k(FACTOR.pe)), bull: half(HB.p75 * k(FACTOR.pe)), bear: half(HB.p25 * k(FACTOR.pe)) },
  ev: { base: half(HEV.med * k(FACTOR.ev)), bull: half(HEV.p75 * k(FACTOR.ev)), bear: half(HEV.p25 * k(FACTOR.ev)) },
};
const SENS = { alco: half(HB.med * k(FACTOR.alcoPe)), alco3: half(HB.med * k(FACTOR.alco3Pe)), own: half(HB.med * k(FACTOR.ownScrPe)), mid: half(HB.med * k((FACTOR.pe + FACTOR.ownScrPe) / 2)), noFactor: half(HB.med),
  reported: half(HREP.med * k(FACTOR.pe)), allWeeks: half(HALL.med * k(FACTOR.pe)), post22: half(HP22.med * k(FACTOR.pe)), last12m: half(H12.med * k(FACTOR.pe)), last12mOwn: half(H12.med) };
const chart = sAll.filter((_, i, a) => i % 2 === 0 || i === a.length - 1);
module.exports = { FACTOR, SHARES, pre, rep, ebitda, ND, HB, HALL, HREP, HP22, H12, HEV, HEVS, MULT, SENS, troughYears, troughAll, FWDFY, sBase, sAll, chart, evS, trough, fyOf, FROM, ASOF, half, pctl, stat };

if (require.main === module) {
  const r2 = o => Object.fromEntries(Object.entries(o).map(([a, b]) => [a, Math.round(b * 100) / 100]));
  console.log('pre', JSON.stringify(r2(pre)), '\nrep', JSON.stringify(r2(rep)), '\nebitda', JSON.stringify(ebitda), '\nND', JSON.stringify(ND));
  console.log('HB', JSON.stringify(HB), '\nall', HALL.med, 'rep', HREP.med, 'post22', HP22.med, '12m', H12.med, 'troughs in window', troughYears, 'all troughs', troughAll);
  console.log('by fwd FY', FWDFY.map(f => `${f.fy} ${f.med}x n${f.n} eps ${f.eps.toFixed(2)}`).join(', '));
  console.log('EV', JSON.stringify(HEV), 'scr', HEVS.med, 'MULT', JSON.stringify(MULT), '\nSENS', JSON.stringify(SENS));
  console.log('last pts', sBase.slice(-6).map(x => x.join(':')).join(' '), '| now', (M.price.last / F.eps[1]).toFixed(1), 'ev last', evS.slice(-3).map(x => x.join(':')).join(' '));
}
