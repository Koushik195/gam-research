// RADICO: own one-year-forward P/E (house forwardMedian, PLAYBOOK §4) and EV/EBITDA history, the derived target multiples
// and the sensitivity set (PLAYBOOK §7c, FMCG rules of 1-Dec-2026).
//   P/E: tools/authoring/valuation-blend.js forwardMedian('RADICO', M): every 5th weekly close from 1-Apr-2021 to 30-Sep-2026,
//        price / the next full April-March year's EPS (Screener reported EPS FY23-FY26, then our FY27E-FY28E); trough years
//        (forward EPS a loss or below half the highest EPS of the previous three years): none. Median = sorted[floor(n/2)]
//        (house); 25th / 75th percentile = sorted[floor(n x p)] for bear / bull.
//   Exceptional items are not material (FY26 -Rs10 cr after tax, 1.7% of profit; FY23 +Rs1 cr; FY22, FY24, FY25 nil), so the
//        base uses reported EPS (A18 practice applies only where material) and the EPS-before-exceptionals median is a sensitivity.
//   EV/EBITDA (cross-check): EV = price x 13.38 cr shares + net debt (Screener borrowings incl. leases - cash; JV stakes are
//        not cash) at the latest March public by then (from 15-May), over the next full year's EBITDA (Screener FY23-FY26, then
//        ours). Acceptances (Rs300-352 cr at Mar-25/26) are not in the history (not shown separately before FY25): <1% of EV.
// Factor: the alcobev set excluding Radico is UNITDSPR and UBL only (two names, below three), so under the thin-peer-set rule
//   the base takes the FMCG factor for names outside the set: P/E -28.3%, EV/EBITDA -27.9% (sector-factor.js, five-year).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RADICO.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'RADICO', 'screener.json'), 'utf8')); // unpatched; cut at ASOF
const F = M.forecast.F, ASOF = '2026-09-30', FROM = '2021-04-01', POST = '2024-04-01', SHARES = 13.381;
const FACTOR = { pe: -28.3, ev: -27.9, alcoPe: -18.7, alcoEv: -24.7, alco3Pe: -14.4, alco3Ev: -12.8, post24Pe: -29.0, post24Ev: -31.1, alcoPost24Pe: -19.2, ownScrPe: 0.6, ownScrEv: 11.4 };
const half = x => Math.round(x * 2) / 2;
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; }; // house median = s[floor(n/2)]
const stat = a => ({ med: pctl(a, 0.5), p25: pctl(a, 0.25), p75: pctl(a, 0.75), min: Math.min(...a), max: Math.max(...a), n: a.length });
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const r1 = x => Math.round(x * 10) / 10;

// ---- EPS bases (number = FY end year)
const pl = S.tables['profit-loss'], idx = y => pl.periods.indexOf(`Mar ${y}`);
const rep = {}, exExc = {}, pexe = S.schedules['profit-loss']['Net Profit']['Profit excl Excep'];
for (let y = 2016; y <= 2026; y++) { const i = idx(y); if (i < 0) continue; rep[y] = pl.rows['EPS in Rs'][i]; exExc[y] = pexe[`Mar ${y}`] / (pl.rows['Net Profit'][i] / rep[y]); }
F.years.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); rep[fy] = exExc[fy] = F.eps[i]; });
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const troughYears = [2023, 2024, 2025, 2026, 2027, 2028].filter(fy => trough(rep, fy));

// ---- P/E series
const FM = forwardMedian('RADICO', M); // house series (every 5th weekly close)
const sBase = FM.series, HB = stat(sBase.map(x => x[1]));
const PXF = S.charts.price.Price.filter(([d]) => d <= ASOF), PX = PXF.slice(); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, M.price.last]);
const ser = (pts, by) => pts.filter(([d]) => d >= FROM && !trough(by, fyOf(d))).map(([d, p]) => [d, r1(p / by[fyOf(d)])]);
const px5 = PXF.filter((_, i) => i % 5 === 0);
const sExc = ser(px5, exExc), sAll = ser(PX, rep), sPost = sBase.filter(([d]) => d >= POST), s12 = ser(PX.filter(([d]) => d >= '2025-10-01'), rep);
const HEXC = stat(sExc.map(x => x[1])), HALL = stat(sAll.map(x => x[1])), HPOST = stat(sPost.map(x => x[1])), H12 = stat(s12.map(x => x[1]));
const byFy = {}; sBase.forEach(([d, x]) => (byFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: pctl(byFy[fy], 0.5), n: byFy[fy].length, eps: rep[fy] }));
const byCal = {}; sBase.forEach(([d, x]) => (byCal[d.slice(0, 4)] ||= []).push(x));
const CAL = Object.keys(byCal).sort().map(y => ({ y, med: pctl(byCal[y], 0.5) }));

// ---- EV/EBITDA series (forward)
const bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'];
const ND = {}; for (let y = 2016; y <= 2026; y++) { const j = bs.periods.indexOf(`Mar ${y}`); if (j >= 0) ND[y] = bs.rows.Borrowings[j] - (cashS[`Mar ${y}`] || 0); }
const EB = {}; for (let y = 2016; y <= 2026; y++) { const i = idx(y); if (i >= 0) EB[y] = pl.rows['Operating Profit'][i]; }
F.years.forEach((y, i) => (EB[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const ndAt = d => { let v = null; for (const y of Object.keys(ND).map(Number).sort()) if (`${y}-05-15` <= d) v = ND[y]; return v; };
const evS = px5.filter(([d]) => d >= FROM && !trough(EB, fyOf(d))).map(([d, p]) => [d, r1((p * SHARES + ndAt(d)) / EB[fyOf(d)])]);
const HEV = stat(evS.map(x => x[1])), HEVP = stat(evS.filter(([d]) => d >= POST).map(x => x[1]));
const scrEv = (S.charts.evEbitda?.['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0), HEVS = stat(scrEv.map(x => x[1]));

// ---- derived multiples (base on the rule as written; everything else is a sensitivity)
const k = f => 1 + f / 100;
const MULT = {
  pe: { base: half(HB.med * k(FACTOR.pe)), bull: half(HB.p75 * k(FACTOR.pe)), bear: half(HB.p25 * k(FACTOR.pe)) },
  ev: { base: half(HEV.med * k(FACTOR.ev)), bull: half(HEV.p75 * k(FACTOR.ev)), bear: half(HEV.p25 * k(FACTOR.ev)) },
};
const SENS = { alco: half(HB.med * k(FACTOR.alcoPe)), alco3: half(HB.med * k(FACTOR.alco3Pe)), own: half(HB.med * k(FACTOR.ownScrPe)), noFactor: half(HB.med),
  mid: half(HB.med * k((FACTOR.pe + FACTOR.ownScrPe) / 2)), exExc: half(HEXC.med * k(FACTOR.pe)), allWeeks: half(HALL.med * k(FACTOR.pe)),
  post24: half(HPOST.med * k(FACTOR.post24Pe)), post24alco: half(HPOST.med * k(FACTOR.alcoPost24Pe)), last12m: half(H12.med * k(FACTOR.pe)), houseAll: half(FM.medianAll * k(FACTOR.pe)) };
const chart = sAll.filter((_, i, a) => i % 2 === 0 || i === a.length - 1);
module.exports = { FACTOR, SHARES, rep, exExc, troughYears, FM, HB, HEXC, HALL, HPOST, H12, HEV, HEVP, HEVS, MULT, SENS, FWDFY, CAL, sBase, sAll, chart, evS, ND, EB, trough, fyOf, FROM, POST, ASOF, half, pctl, stat };

if (require.main === module) {
  const r2 = o => Object.fromEntries(Object.entries(o).map(([a, b]) => [a, Math.round(b * 100) / 100]));
  console.log('EPS rep', JSON.stringify(r2(rep)), '\nEPS exExc', JSON.stringify(r2(exExc)), '\ntroughs', troughYears, 'house', FM.median, FM.medianAll, FM.troughYears);
  console.log('HB', JSON.stringify(HB), '\nexExc', HEXC.med, 'all', HALL.med, 'post24', JSON.stringify(HPOST), '12m', H12.med);
  console.log('by fwd FY', FWDFY.map(f => `${f.fy} ${f.med}x n${f.n}`).join(', '), '\nby cal', CAL.map(c => `${c.y} ${c.med}x`).join(', '));
  console.log('ND', JSON.stringify(ND), '\nEV', JSON.stringify(HEV), 'post', HEVP.med, 'scr', HEVS.med, '\nMULT', JSON.stringify(MULT), '\nSENS', JSON.stringify(SENS));
  console.log('last pts', sBase.slice(-6).map(x => x.join(':')).join(' '), '| now FY28E', (M.price.last / F.eps[1]).toFixed(1));
}
