// KFin Technologies (KFINTECH) initiation: shared context for the Part B files. Loads the research JSONs and the built model, checks
// the revenue build against the model, and computes the valuation inputs once: own one-year-forward P/E (primary) and EV/EBITDA
// (cross-check) on every weekly close of the own window, and the peers' moves over the same window (KFINTECH.ctx2.js).
// As of 30-Sep-2026 (Q1FY27).
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: consolidated P/E on Sep-28E EPS, the street's method (MOSL 39x FY28E, 27-Jul-2026; Emkay's DCF target implies 38.4x
// FY28E, 28-Jul-2026). Ascent is inside group EPS (100% consolidated, no minority), as every broker treats it. EV/EBITDA and DCF are
// cross-checks; the Rs619 cr liability for Ascent's remaining 49% is deducted in those (otherTreasury) and shown as a P/E sensitivity.
// WINDOW: listed 29-Dec-2022 (first weekly close 30-Dec-2022). Recently-listed rule (PLAYBOOK 7c; NSDL, HDBFS precedents): skip the
// listing quarter (to the end of the 90-day anchor lock-in, Mar-2023) and start on 1-Apr-2023, the first day of FY24: 3.5 years.
// Since listing, from 1-Jul-2023 (after the six-month pre-IPO lock-in) and the post-re-rating windows (from Apr-2024; last 12 months)
// are sensitivity rows, each with the peers' move over its own window. The stock re-rated from ~15-20x forward EPS in 2023 to 50x+
// in FY25 and back to ~29x: a regime-break case under the 1-Dec rule (publish on the rule, post-break windows flagged).
// TROUGH YEARS: none (forward EPS FY25-FY28E all positive and above half of the prior three years' peak).
// PEERS: as CAMS.ctx.js (written first): capital-market set less the names that fail the distortion test over our window (BSE,
// MCX), widened under the thin-peer rule to the listed AMCs. Base = CDSL, CAMS, NAM-INDIA, UTIAMC, ABSLAMC (deep.json peers.base).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const SYM = 'KFINTECH';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2022-12-29', WIN = '2023-04-01', WIN_LOCK = '2023-07-01', WIN_BRK = '2024-04-01', WIN12 = '2025-10-01';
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

// 1) Revenue build: the four lines must equal the model's revenue (within 0.5%; the model grows Screener's rounded Rs1,301 cr)
const RB = AS.revenueBuild, LINES = ['dmf', 'issuer', 'intl', 'ope'];
YRS.forEach((y, i) => {
  const s = LINES.reduce((t, k) => t + RB[k].revenue[i], 0);
  if (Math.abs(s / F.sales[i] - 1) > 0.005) throw new Error(`${SYM} revenue build ${y}: ${n0(s)} vs model ${n0(F.sales[i])}`);
});
const line = k => RB[k].revenue;

// 2) Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF || Math.abs(price - 840) > 0.01) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate} ${price})`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = sep(F.eps), ebitdaSep28 = sep(F.ebitda), netSep28 = sep(F.treasury);

// 3) Own one-year-forward history on every weekly close (forwardSeries keeps every 5th point). Forward = next full fiscal year
//    (realised EPS FY24-FY26, our forecasts FY27E-FY28E). EV = market value - net cash (latest audited March balance sheet public on
//    that date; from Mar-2026 also less the Ascent liability and stamp duty held for the states, as in the model).
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const NET = [
  { from: '2022-12-01', net: 45 + 93 - 160, src: 'Mar-2022 (Screener): cash Rs45 cr + investments Rs93 cr - borrowings Rs160 cr (incl. preference shares)' },
  { from: '2023-05-01', net: 87 + 229 - 160, src: 'Mar-2023 (Screener)' },
  { from: '2024-05-01', net: 252 + 150 - 49, src: 'Mar-2024 (Screener; borrowings = leases)' },
  { from: '2025-05-01', net: 170 + 462 - 47, src: 'Mar-2025 (Screener)' },
  { from: '2026-04-30', net: 212 + 239 - 55 - 640.3, src: 'Mar-2026 (results 29-Apr-2026): Screener cash and investments less leases, less the Rs619 cr Ascent liability and Rs21 cr stamp duty' },
];
const netAt = d => NET.filter(x => x.from <= d).at(-1).net;
const epsBy = {}, ebBy = {};
A.labels.forEach((l, i) => { epsBy[2000 + +l.slice(2, 4)] = A.eps[i]; ebBy[2000 + +l.slice(2, 4)] = A.ebitda[i]; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBy[fy] = F.eps[i]; ebBy[fy] = F.ebitda[i]; });
const series = M.price.series.filter(([d]) => d >= LISTED && d <= ASOF);
const row = ([d, p]) => { const fy = fyOf(d); return { d, p, fy, pe: p / epsBy[fy], ev: (p * sh - netAt(d)) / ebBy[fy] }; };
const all = series.map(row), win = all.filter(x => x.d >= WIN);
const from = d => all.filter(x => x.d >= d);
const HPE = stat(win.map(x => x.pe)), HPElist = stat(all.map(x => x.pe)), HPElock = stat(from(WIN_LOCK).map(x => x.pe)), HPEbrk = stat(from(WIN_BRK).map(x => x.pe)), HPE12 = stat(from(WIN12).map(x => x.pe));
const HEV = stat(win.map(x => x.ev));
const HPEy = (a, z) => stat(all.filter(x => x.d >= a && x.d <= z).map(x => x.pe));
const now = all.at(-1), peNow = price / F.eps[yi('FY28E')], evNow = (mcap - netAt(ASOF)) / F.ebitda[yi('FY28E')], peSep = price / epsSep28;
const fwdPeChart = all.map(x => [x.d, Math.round(x.pe * 10) / 10]);
const FM = forwardMedian(SYM, M, { from: WIN }); // the house function (every 5th weekly point), shown for reference
const ttmEps = 19.92 + 4.35 - 4.49, trailingPe = price / ttmEps; // TTM to Jun-2026: FY26 + Q1FY27 - Q1FY26 (Screener quarterly EPS)

module.exports = { SYM, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, WIN, WIN_LOCK, WIN_BRK, WIN12, n0, n1, n2, pc, pc1, shortDate, SA, SQ, Q1, FY26, ann, b, YRS, yi, sep, median, stat, half,
  RB, LINES, line, price, sh, mcap, BM, mv, epsSep28, ebitdaSep28, netSep28, fyOf, NET, netAt, epsBy, ebBy, all, win, HPE, HPElist, HPElock, HPEbrk, HPE12, HEV, HPEy, now, peNow, evNow, peSep, fwdPeChart, FM, ttmEps, trailingPe };
Object.assign(module.exports, require('./KFINTECH.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor, ruleText }));
