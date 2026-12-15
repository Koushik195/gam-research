// NSDL (app symbol 544467; BSE-only listing) initiation: shared context for the Part B files. Loads the research JSONs and the
// built model, checks the segment build against the model, and computes the valuation inputs once: own one-year-forward P/E
// (primary) and EV/EBITDA (cross-check) since 1-Oct-2025 on every weekly close, and the peers' moves over the same window
// (544467.ctx2.js). As of 30-Sep-2026 (Q1FY27).
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: consolidated P/E on Sep-28E EPS, the street's method (MOSL 40x FY28E on 1-Aug-2026; ICICI Securities 35x FY28E core
// EPS); the payments bank is inside group EPS, as every broker whose method we could see treats it. EV/EBITDA and DCF are
// cross-checks; a stand-alone value for the bank is a sensitivity only.
// WINDOW: listed on BSE on 6-Aug-2025 (IPO Rs800); no earlier price. Recently-listed rule (PLAYBOOK 7c; TRAVELFOOD, HYUNDAI,
// HDBFS precedents): skip the listing months (Aug-Sep 2025, the post-listing spike to Rs1,425 and the 30-day anchor lock-in) and
// start on 1-Oct-2025: exactly 12 months to 30-Sep-2026, the rule's minimum. Since listing and from 1-Nov-2025 (after the
// 90-day anchor lock-in) are sensitivity rows. The peers' moves are measured over the same window.
// TROUGH YEARS: none (forward EPS FY27E-FY28E positive and above half of FY24-26 EPS).
// PEERS: capital-market infrastructure, CDSL, BSE, MCX, CAMS, KFINTECH (deep.json peers.capMkt); none distorted over the window
// (no losses, no P/E above 100x). Sub-sets (CDSL alone; RTAs; without the exchanges) are sensitivity rows.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const SYM = '544467';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2025-08-06', WIN = '2025-10-01', WIN11 = '2025-11-01';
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

// 1) Segment build: the three segments less unallocated cost must equal the model's revenue and EBITDA
const SEG = F.seg, segKeys = Object.keys(SEG);
YRS.forEach((y, i) => {
  const rev = segKeys.reduce((s, k) => s + SEG[k].revenue[i], 0), eb = segKeys.reduce((s, k) => s + SEG[k].adjEbitda[i], 0) - AS.unallocated[i];
  if (Math.abs(rev / F.sales[i] - 1) > 0.001 || Math.abs(eb / F.ebitda[i] - 1) > 0.001) throw new Error(`${SYM} segment build ${y}: ${n0(rev)}/${n0(eb)} vs model ${n0(F.sales[i])}/${n0(F.ebitda[i])}`);
});
const segRev = k => SEG[k].revenue, segEb = k => SEG[k].adjEbitda;

// 2) Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF || Math.abs(price - 757.45) > 0.01) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate} ${price}); check 544467.patch.js`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = sep(F.eps), ebitdaSep28 = sep(F.ebitda), netSep28 = sep(F.treasury);

// 3) Own one-year-forward history on every weekly close (forwardSeries keeps every 5th point; too few here). Forward = next full
//    fiscal year (FY27E from listing to Mar-2026, FY28E from Apr-2026), our forecasts. EV = market value - net cash after
//    third-party money (latest audited March balance sheet public on that date).
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const NET = [
  { from: '2025-08-01', cash: 374 + 1996 - 10, thirdParty: 342.4 + 79.1 + 96.9 + 78.1, src: 'Mar-2025 (AR FY25 / AR FY26 comparatives): cash Rs374 cr + investments Rs1,996 cr - leases/borrowings Rs10 cr; third-party money Rs596.5 cr' },
  { from: '2026-04-30', cash: 508 + 2559 - 17, thirdParty: 938.5, src: 'Mar-2026 (results 30-Apr-2026; AR FY26 note 18)' },
];
const netAt = d => NET.filter(x => x.from <= d).at(-1), netOf = x => x.cash - x.thirdParty;
const epsBy = {}, ebBy = {}; YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBy[fy] = F.eps[i]; ebBy[fy] = F.ebitda[i]; });
const series = M.price.series.filter(([d]) => d >= LISTED && d <= ASOF);
const row = ([d, p]) => { const fy = fyOf(d); return { d, p, fy, pe: p / epsBy[fy], ev: (p * sh - netOf(netAt(d))) / ebBy[fy] }; };
const all = series.map(row), win = all.filter(x => x.d >= WIN);
const HPE = stat(win.map(x => x.pe)), HPElist = stat(all.map(x => x.pe)), HPE11 = stat(all.filter(x => x.d >= WIN11).map(x => x.pe));
const HEV = stat(win.map(x => x.ev)), HEVlist = stat(all.map(x => x.ev));
const HPEy = (a, z) => stat(win.filter(x => x.d >= a && x.d <= z).map(x => x.pe));
const now = all.at(-1), peNow = now.pe, evNow = now.ev, peSep = price / epsSep28;
const fwdPeChart = all.map(x => [x.d, Math.round(x.pe * 10) / 10]);
const FM = forwardMedian(SYM, M, { from: WIN }); // the house function (every 5th weekly point), shown for reference
const ttmEps = 19.43, trailingPe = price / ttmEps; // TTM to Jun-2026: FY26 Rs18.99 + Q1FY27 Rs4.92 - Q1FY26 Rs4.48 (company EPS)

module.exports = { SYM, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, WIN, WIN11, n0, n1, n2, pc, pc1, shortDate, SA, SQ, Q1, FY26, ann, b, YRS, yi, sep, median, stat, half,
  SEG, segRev, segEb, price, sh, mcap, BM, mv, epsSep28, ebitdaSep28, netSep28, fyOf, NET, netAt, netOf, epsBy, ebBy, all, win, HPE, HPElist, HPE11, HEV, HEVlist, HPEy, now, peNow, evNow, peSep, fwdPeChart, FM, ttmEps, trailingPe };
Object.assign(module.exports, require('./544467.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor, ruleText }));
