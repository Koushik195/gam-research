// Aditya Birla Sun Life AMC context, part 1 (loaded through ABSLAMC.ctx.js, which carries the peer-set note): research JSONs, the built
// model, the AUM x yield check, and the stock's own forward multiples. Part 2 (ABSLAMC.ctx2.js): peers, derivation, rating.
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: P/E on Sep-28E EPS, the street's method (MOSL 42x FY28E core EPS; Centrum 20x FY28E EPS; Emkay's DCF stated as 28.7x
// FY28E EPS). We follow the AMC set's treatment (HDFCAMC, NAM-INDIA): reported EPS is the base (the house forward median runs on it);
// core P/E is a sensitivity row. EV/EBITDA and DCF are cross-checks.
// WINDOW: listed 11-Oct-2021, so the house window starts at listing, not Apr-2021. Recently-listed rule (PLAYBOOK 7c; IGIL, MANKIND
// precedents): skip the IPO months and start six months after listing, 11-Apr-2022, pairing it with the AMC peers' move over the
// same window. The since-listing median with the five-year move (what ABSLAMC is given as a peer elsewhere) is a sensitivity row.
// TROUGH: none (FY23 EPS 20.71 vs 23.36 the year before: 89%, above the half-of-peak test). No turnaround (never loss-making).
// ONE-OFFS: FY26 exceptional Rs2.82 cr (labour codes), immaterial. Treasury income is recurring but volatile: core P/E row.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const SYM = 'ABSLAMC';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LIST = '2021-10-11', FROM = '2022-04-11', FIVE = '2021-09-30', W23 = '2023-04-01', W24 = '2024-04-01', L12 = '2025-10-01';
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

// 1) Revenue build: AAAUM x yield must equal the model's revenue (within 0.5%)
const RB = AS.revenueBuild, aaum = [], yld = RB.yieldBps;
YRS.forEach((y, i) => { aaum.push((i ? aaum[i - 1] : RB.baseFy26.aaumBn) * (1 + RB.aaumGrowthPct[i] / 100)); const rev = aaum[i] * 100 * yld[i] / 1e4; if (Math.abs(rev / F.sales[i] - 1) > 0.005) throw new Error(`${SYM} revenue build ${y}: ${n0(rev)} vs model ${n0(F.sales[i])}`); });
const opBps = YRS.map((_, i) => (F.ebitda[i] - F.dep[i] - F.interest[i]) / (aaum[i] * 100) * 1e4);

// 2) Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate})`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const t = 1 - AS.taxRate[1] / 100;
const coreEps = YRS.map((_, i) => (F.ebitda[i] - F.dep[i] - F.interest[i]) * (1 - AS.taxRate[i] / 100) / sh);
const epsSep28 = sep(F.eps), ebitdaSep28 = sep(F.ebitda), netSep28 = sep(F.treasury), coreSep28 = sep(coreEps);

// 3) Own one-year-forward history. Base median: forwardMedian from 11-Apr-2022 (every 5th weekly point, house rule). For the chart,
//    the sub-windows and EV/EBITDA we use every weekly close. Forward = next full fiscal year (actual EPS to FY26, ours after).
//    EV = market value (price x current shares; no bonus or split since listing) - cash and investments at the latest March year-end
//    public on that date (results in mid/late April). Core EPS history: MOSL core EPS (21-Jul-2026 p.10).
const FM = forwardMedian(SYM, M, { from: FROM }), FMlist = forwardMedian(SYM, M, { from: LIST });
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const epsBy = {}, ebBy = {}, coreBy = { 2021: 14.6, 2022: 20.3, 2023: 17.3, 2024: 19.3, 2025: 24.4, 2026: 28.1 };
A.labels.forEach((l, i) => { const fy = 2000 + +l.slice(2, 4); epsBy[fy] = A.eps[i]; ebBy[fy] = A.ebitda[i]; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBy[fy] = F.eps[i]; ebBy[fy] = F.ebitda[i]; coreBy[fy] = coreEps[i]; });
const trAt = d => { const y = +d.slice(0, 4) - (d.slice(5) < '04-25' ? 1 : 0); const i = A.labels.indexOf(`FY${String(y).slice(2)}`); return i >= 0 ? (A.cash[i] || 0) + A.investments[i] : A.investments[0]; };
const series = M.price.series.filter(([d]) => d >= LIST && d <= ASOF);
const all = series.map(([d, p]) => { const fy = fyOf(d); return { d, p, fy, pe: p / epsBy[fy], core: p / coreBy[fy], ev: (p * sh - trAt(d)) / ebBy[fy] }; });
const win = (a, z = ASOF) => all.filter(x => x.d >= a && x.d <= z);
const base = win(FROM);
const HPEw = stat(base.map(x => x.pe)), HPElist = stat(all.map(x => x.pe)), HPE23 = stat(win(W23).map(x => x.pe)), HPE24 = stat(win(W24).map(x => x.pe)), HPE12 = stat(win(L12).map(x => x.pe));
const HPEpre = stat(win(FROM, '2024-03-31').map(x => x.pe)), HCORE = stat(base.map(x => x.core)), HEV = stat(base.map(x => x.ev));
const fm5 = FM.series.map(x => x[1]).sort((a, c) => a - c);
const HPE = { med: FM.median, p25: fm5[Math.floor(fm5.length * 0.25)], p75: fm5[Math.floor(fm5.length * 0.75)], min: fm5[0], max: fm5.at(-1), n: fm5.length };
const now = all.at(-1), peNow = now.pe, evNow = now.ev, coreNow = now.core, peSep = price / epsSep28;
const fwdPeChart = all.map(x => [x.d, Math.round(x.pe * 10) / 10]);
const ttmEps = A.eps[b] + Q1.eps - Q1.epsPrev, trailingPe = price / ttmEps; // FY26 + Q1FY27 - Q1FY26 (Screener quarterly EPS)

module.exports = { SYM, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, LIST, FROM, FIVE, W23, W24, L12, n0, n1, n2, pc, pc1, shortDate, SA, SQ, Q1, FY26, ann, b, YRS, yi, sep, median, stat, half,
  aaum, yld, opBps, price, sh, mcap, BM, mv, t, coreEps, epsSep28, ebitdaSep28, netSep28, coreSep28, FM, FMlist, fyOf, epsBy, ebBy, coreBy, all, win, HPE, HPEw, HPElist, HPE23, HPE24, HPE12, HPEpre, HCORE, HEV, now, peNow, evNow, coreNow, peSep, fwdPeChart, ttmEps, trailingPe };
Object.assign(module.exports, require('./ABSLAMC.ctx2')(module.exports));
