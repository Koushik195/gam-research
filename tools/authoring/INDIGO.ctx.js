// IndiGo (InterGlobe Aviation) initiation: shared context for the Part B files. Loads the research JSONs and the built model,
// checks the capacity and cost builds, and derives the EV/EBITDA multiple once (PLAYBOOK §4 and §7c). As of 30-Sep-2026.
//
// PEER SET. No listed airline has a usable history (SpiceJet: losses and negative net worth through the window; not in our
// data), so the thin-peer rule applies. IndiGo's exchange industry is Services > Transport Services > Airline (CONCOR's group),
// and it sits in the Nifty Transportation & Logistics / Mobility / India Infrastructure & Logistics indices with ADANIPORTS,
// CONCOR and GMRAIRPORT; Kotak files it under Transportation, the others under Aviation. So the base is the settled
// TRANSPORT / INFRASTRUCTURE-ASSET SET at the top of ADANIPORTS.ctx.js, in full (13 names: ADANIPORTS, GPPL, CONCOR + the ten
// settled power names; GMRAIRPORT and JSWINFRA excluded there and here). Sensitivity rows: natural transport sub-set,
// power only, set with GMRAIRPORT, PVR INOX's leisure/consumer set (PL Capital covers IndiGo with hotels, PVR INOX and
// IRCTC) and hotels alone, and no sector factor. The leisure rows de-rated ~30% over the window: flagged in the report.
// METRIC: Screener trailing EV/EBITDA (leases in EV) at the 30-Sep-2026 close vs each peer's median over the SAME window as
//   the own median (§7c).
// OWN WINDOW (24-Nov turnaround rule): FY21-22 were Covid loss years with EBITDA near zero (Rs14 cr, Rs575 cr); FY23 was the
//   first full recovery year (revenue Rs54,446 cr, EBITDA before forex Rs9,491 cr, more than double pre-Covid FY20's Rs4,090
//   cr) although forex still left a small net loss; FY24 was the first profit year. Settled practice: 1 April after the first
//   full recovery year, so 1-Apr-2023. 1-Apr-2024 (after the first profit year) and since-Apr-2021 are sensitivity rows. The
//   trough rule alone would not catch the Covid years (forward FY23 EBITDA is above half the previous three-year high).
// BASIS: EV = price x shares + Screener net debt incl. lease liabilities and net of all cash and investments (latest March
//   balance sheet public at the date) ÷ the next full year's EBITDA BEFORE FOREX (Screener operating profit + the forex loss in
//   expenses; FY27E-28E ours). The forex line is the revaluation of dollar liabilities already in EV, and brokers forecast
//   none. Reported EBITDA (forex in) is the cross-check basis, derived the same way. P/E is not usable (losses FY20-23, FY26).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INDIGO', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INDIGO.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', WIN = '2023-04-01', WIN24 = '2024-04-01', WIN21 = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1).replace('-', '−');
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const stat = arr => { const v = [...arr].sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), b = A.labels.length - 1, YRS = F.years;
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, f26 = sa('FY26'), f25 = sa('FY25'), f24 = sa('FY24'), f23 = sa('FY23');
const exFx = F.seg.airline.adjEbitda, fxLoss = F.unalloc.map(v => -v);

// 1) Builds: ASK x revenue per ASK and fuel + non-fuel cost per ASK must reproduce the model's drivers
const BL = AS.businessLines, CBD = AS.costBuild;
const lines = (() => { let ask = BL.fy26.askBn, rpa = BL.fy26.revenue * 1e7 / (ask * 1e9), nf = CBD.nonFuelPerAskFy26, prev = BL.fy26.revenue;
  return YRS.map((y, i) => { ask *= 1 + BL.askGrowth[i] / 100; rpa *= 1 + BL.revPerAskGrowth[i] / 100; nf *= 1 + CBD.nonFuelGrowth[i] / 100;
    const fuel = CBD.fuelPerAsk[i], rev = ask * 1e9 * rpa / 1e7, gr = (rev / prev - 1) * 100, m = (1 - (nf + fuel) / rpa) * 100; prev = rev;
    if (Math.abs(gr - AS.segments[0].growth[i]) > 0.01) throw new Error(`INDIGO revenue build ${y}: ${gr.toFixed(3)}% vs ${AS.segments[0].growth[i]}%`);
    if (Math.abs(m - AS.segments[0].marginPct[i]) > 0.01) throw new Error(`INDIGO cost build ${y}: ${m.toFixed(3)}% vs ${AS.segments[0].marginPct[i]}%`);
    return { y, ask, rpa, nf, fuel, rev, gr, m, fuelCr: fuel * ask * 1e9 / 1e7, e: rev * m / 100 }; }); })();
if (Math.abs(F.sales[0] - lines[0].rev) > 1) throw new Error('INDIGO revenue does not match the build');

// 2) Own one-year-forward EV/EBITDA on every weekly close plus the as-of close
const ebFx = {}, ebRep = {}, ND = {}, SH = {};
SA.forEach(r => { const fy = 2000 + +r.fy.slice(2); ebFx[fy] = r.exFxEbitda; ebRep[fy] = r.ebitda; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); ebFx[fy] = exFx[i]; ebRep[fy] = F.ebitda[i]; });
A.labels.forEach((l, i) => { const fy = 2000 + +l.slice(2, 4); ND[fy] = A.borrowings[i] - (A.cash[i] || 0) - (A.investments[i] || 0); SH[fy] = A.shares[i]; });
const RESULTS = { 2021: '2021-06-30', 2022: '2022-05-31', 2023: '2023-05-18', 2024: '2024-05-23', 2025: '2025-05-21', 2026: '2026-05-29' }; // Q4 results (2021-22: month-end, see gaps)
const pubFy = d => { let fy = +d.slice(0, 4); if (d < RESULTS[fy]) fy -= 1; return fy; };
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const px = [...M.price.series.filter(([d]) => d < ASOF), [ASOF, price]];
const evRow = ([d, p]) => { const fy = fyOf(d), pf = pubFy(d), ev = p * SH[pf] + ND[pf]; return { d, fy, p, ev, fx: ev / ebFx[fy], rep: ev / ebRep[fy] }; };
const evAll = px.filter(([d]) => d >= WIN21).map(evRow), inWin = w => evAll.filter(x => x.d >= w);
const troughFy = fy => !(ebFx[fy] > 0) || ebFx[fy] < 0.5 * Math.max(...[ebFx[fy - 1], ebFx[fy - 2], ebFx[fy - 3]].filter(v => v != null));
const troughYears = [...new Set(evAll.map(x => x.fy))].filter(troughFy);
const HEV = stat(inWin(WIN).map(x => x.fx)), HEV24 = stat(inWin(WIN24).map(x => x.fx)), HEV21 = stat(inWin(WIN21).map(x => x.fx)), HREP = stat(inWin(WIN).map(x => x.rep));
const HEVfy = fy => stat(inWin(WIN).filter(x => x.fy === fy).map(x => x.fx)), evNow = evAll.at(-1), weeks = inWin(WIN).length;
const fwdEvChart = inWin(WIN21).filter((_, i, a) => i % 2 === 0 || i === a.length - 1).map(x => [x.d, Math.round(x.fx * 10) / 10]);
const fxSep28 = sep(exFx), repSep28 = sep(F.ebitda), ndSep28 = -sep(F.treasury), evSepNow = (mcap + ND[2026]) / fxSep28;
const ndJun26 = C.q1fy27.debt.total - C.q1fy27.cash.total;

// 3) P/E: the house forward-P/E function on reported EPS (shown, not used)
const FM = forwardMedian('INDIGO', M), peFy28 = price / F.eps[1], peSep = price / sep(F.eps);

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, WIN, WIN24, WIN21, n0, n1, n2, pc, pc1, half, medOf, stat, SA, SQ, sa, b, YRS, price, shares, mcap, sep, Q1, FY26, f26, f25, f24, f23,
  exFx, fxLoss, BL, CBD, lines, ebFx, ebRep, ND, SH, evAll, troughYears, HEV, HEV24, HEV21, HREP, HEVfy, evNow, weeks, fwdEvChart, fxSep28, repSep28, ndSep28, evSepNow, ndJun26, FM, peFy28, peSep };
Object.assign(module.exports, require('./INDIGO.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor }));
