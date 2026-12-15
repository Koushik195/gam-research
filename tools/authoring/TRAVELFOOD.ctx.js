// Travel Food Services (TRAVELFOOD) initiation: shared context for the Part B files. Loads the research JSONs and the built model,
// checks the revenue build (Delhi T3 + the rest) against the model, and computes the valuation inputs once: own one-year-forward
// P/E (primary) and EV/EBITDA (cross-check) since 1-Oct-2025 on every weekly close, and the peers' moves over the same window
// (TRAVELFOOD.ctx2.js). As of 30-Sep-2026 (Q1FY27).
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: P/E on Sep-28E EPS, the street's method (ICICI Securities 42x Sep-27E, B&K 40x FY27-28E, MNCL 40x FY28E, Kotak 33x
// Sep-28E; no broker uses EV/EBITDA as its main method). EV/EBITDA (post-Ind AS 116, leases in EV) and DCF are cross-checks.
// WINDOW: listed 14-Jul-2025 (IPO Rs1,100); no earlier price. Recently-listed rule (PLAYBOOK 7c, THELEELA/HYUNDAI precedent): skip
// the listing months and the first results (Q1FY26, 11-Aug-2025), and start on 1-Oct-2025, the first full month after the first
// anchor lock-in (30 days) and close to the second (90 days, ~8-Oct-2025): exactly 12 months to 30-Sep-2026, the rule's minimum.
// Since listing and from 1-Nov-2025 are sensitivity rows. The peers' moves are measured over the same window.
// TROUGH YEARS: none (forward EPS FY27E-FY28E is positive and above half of FY24-26 EPS).
// PEERS (P/E): the natural set is the QSR set of JUBLFOOD.ctx.js (JUBLFOOD, DEVYANI, WESTLIFE, SAPPHIRE, RBA; the set brokers
// show, e.g. MNCL Apr-2026), but none has a usable P/E over the window (DEVYANI/WESTLIFE/SAPPHIRE above 1,000x or nil, RBA loss,
// JUBLFOOD up to 154x, above the 100x distortion line). Thin-peer rule: widen to the next-closest group GAM already uses for
// consumer-services P/E, the retail set of DMART.ctx.js (DMART, TRENT, METROBRAND, BATAINDIA, PAGEIND), exactly as the JUBLFOOD
// report's P/E cross-check did. Sensitivity rows: the QSR set's EV/EBITDA move, JUBLFOOD alone, the hotel set, IRCTC, retail + VMM.
// PEERS (EV/EBITDA cross-check): the QSR set, all five (RBA's EBITDA is positive through this window; its five-year exclusion does
// not apply, as ITC Hotels in THELEELA); ex-RBA shown.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TRAVELFOOD', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TRAVELFOOD.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2025-07-14', WIN = '2025-10-01', WIN11 = '2025-11-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27, FY26 = C.fy26, ann = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1, YRS = F.years, yi = y => YRS.indexOf(y);
const sep = a => (a[yi('FY28E')] + a[yi('FY29E')]) / 2;
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const stat = arr => { const v = arr.slice().sort((a, c) => a - c); return { med: median(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const half = v => Math.round(v * 2) / 2;

// 1) Revenue build: Delhi T3 (consolidated until 30-Sep-2026) + everything else must equal the model
const BL = AS.businessLines; let ex = BL.base.exT3;
const build = YRS.map((y, i) => { ex *= 1 + BL.growth.exT3[i] / 100; const tot = ex + BL.t3[i]; if (Math.abs(tot / F.sales[i] - 1) > 0.002) throw new Error(`TRAVELFOOD build ${y}: ${n0(tot)} != model ${n0(F.sales[i])}`); return { y, exT3: ex, t3: BL.t3[i], tot }; });

// 2) Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = sep(F.eps), ebitdaSep28 = sep(F.ebitda), netSep28 = sep(F.treasury);

// 3) Own one-year-forward history on every weekly close (forwardSeries keeps every 5th point; too few here). Forward = next full
//    fiscal year (FY27E from Oct-2025 to Mar-2026, FY28E from Apr-2026), our forecasts. EV = market value - cash and mutual funds
//    (latest company figure published by that date) + lease liabilities - joint ventures at book (latest March, from the RHP / AR).
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const NET = [ // from = publication date; cash = cash + mutual funds; leases and JV book from the latest annual accounts public then
  { from: '2025-07-01', cash: 626.9, leases: 333.1, jv: 279.1, src: 'RHP (Mar-2025): cash Rs38 cr + investments Rs868 cr less JV book Rs279 cr' },
  { from: '2025-08-11', cash: 680.2, leases: 333.1, jv: 279.1, src: 'Q1FY26 deck' }, { from: '2025-11-12', cash: 749.0, leases: 333.1, jv: 279.1, src: 'Q2FY26 deck' },
  { from: '2026-02-12', cash: 792.6, leases: 333.1, jv: 279.1, src: 'Q3FY26 deck' }, { from: '2026-05-25', cash: 835.6, leases: 244.8, jv: 346.8, src: 'Q4FY26 deck; AR FY26' },
  { from: '2026-08-13', cash: 969.8, leases: 244.8, jv: 346.8, src: 'Q1FY27 deck' },
];
const netAt = d => NET.filter(x => x.from <= d).at(-1), evAdj = x => x.leases - x.cash - x.jv;
const epsBy = {}, ebBy = {}; YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBy[fy] = F.eps[i]; ebBy[fy] = F.ebitda[i]; });
const series = M.price.series.filter(([d]) => d >= LISTED && d <= ASOF);
const row = ([d, p]) => { const fy = fyOf(d); return { d, p, fy, pe: p / epsBy[fy], ev: (p * sh + evAdj(netAt(d))) / ebBy[fy] }; };
const all = series.map(row), win = all.filter(x => x.d >= WIN);
const HPE = stat(win.map(x => x.pe)), HPElist = stat(all.map(x => x.pe)), HPE11 = stat(all.filter(x => x.d >= WIN11).map(x => x.pe));
const HEV = stat(win.map(x => x.ev)), HEVlist = stat(all.map(x => x.ev));
const HPEy = (a, z) => stat(win.filter(x => x.d >= a && x.d <= z).map(x => x.pe));
const now = all.at(-1), peNow = now.pe, evNow = now.ev, peSep = price / epsSep28;
const fwdPeChart = all.map(x => [x.d, Math.round(x.pe * 10) / 10]);
const FM = forwardMedian('TRAVELFOOD', M, { from: WIN }); // the house function (every 5th weekly point), shown for reference
const trailingPe = price / A.eps[b];

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, WIN, WIN11, n0, n1, n2, pc, pc1, shortDate, SA, SQ, Q1, FY26, ann, b, YRS, yi, sep, median, stat, half,
  BL, build, price, sh, mcap, BM, mv, epsSep28, ebitdaSep28, netSep28, fyOf, NET, netAt, evAdj, epsBy, ebBy, all, win, HPE, HPElist, HPE11, HEV, HEVlist, HPEy, now, peNow, evNow, peSep, fwdPeChart, FM, trailingPe };
Object.assign(module.exports, require('./TRAVELFOOD.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor, ruleText }));
