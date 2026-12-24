// Groww context, part 1 (loaded through GROWW.ctx.js, which carries the peer-set and window note): research JSONs, the built model,
// the revenue and cost builds, and the stock's own forward multiples since listing. Part 2 (GROWW.ctx2.js): peers, multiples, rating.
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: P/E on Sep-28E EPS, the street's method (see GROWW.ctx.js). P/B (book at Sep-28E) and DCF are cross-checks; EV/EBITDA is
// not used (EBITDA includes interest on a client-lending book).
// WINDOW: own one-year-forward P/E on every daily close from 12-May-2026 (six months after listing) to 30-Sep-2026. Forward = the
// next full fiscal year: FY27E EPS for closes in Nov-2025 to Mar-2026, FY28E for closes from Apr-2026 (ours, as for every
// recently listed name). Trough rule: no forward year is a loss or below half of a prior peak. Not a turnaround in the window
// (the FY24 loss is the one-off US exit tax, before listing).
// ONE-OFFS: none in the forward years. FY24's Rs1,340 cr exceptional tax (reverse flip) and FY25's Rs106 cr incentive reversal are
// before the window and never a forward year.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const SYM = 'GROWW';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LIST = '2025-11-12', FROM = '2026-05-12', JAN = '2026-01-01', FIVE = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27, FY26 = C.fy26, P = C.profile;
const b = A.labels.length - 1, YRS = F.years, yi = y => YRS.indexOf(y);
const sep = a => (a[yi('FY28E')] + a[yi('FY29E')]) / 2;
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const stat = arr => { const v = arr.slice().sort((a, c) => a - c); return { med: median(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const half = v => Math.round(v * 2) / 2;
const tenth = v => Math.round(v * 10) / 10;

// 1) Revenue and cost builds = model revenue and EBITDA (within 0.5%)
const RB = AS.revenueBuild, CB = AS.costBuild, LINES = ['broking', 'mtf', 'float', 'credit', 'other'];
const buildRev = YRS.map((_, i) => LINES.reduce((s, k) => s + RB[k][i], 0));
YRS.forEach((y, i) => { if (Math.abs(buildRev[i] / F.sales[i] - 1) > 0.005) throw new Error(`${SYM} revenue build ${y}: ${n0(buildRev[i])} vs model ${n0(F.sales[i])}`); });
const costs = YRS.map((_, i) => CB.employee[i] + CB.marketing[i] + CB.techTxn[i] + CB.other[i]);
YRS.forEach((y, i) => { const e = F.sales[i] - costs[i]; if (Math.abs(e / F.ebitda[i] - 1) > 0.005) throw new Error(`${SYM} cost build ${y}: EBITDA ${n0(e)} vs model ${n0(F.ebitda[i])}`); });
const share = k => YRS.map((_, i) => RB[k][i] / buildRev[i] * 100);
const brokShare = share('broking'), lendShare = YRS.map((_, i) => (RB.mtf[i] + RB.credit[i]) / buildRev[i] * 100);

// 2) Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate})`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = sep(F.eps), bvSep28 = sep(F.bvps), patSep28 = sep(F.pat);

// 3) Own one-year-forward history on EVERY daily close since listing (Screener's daily price chart, frozen at the as-of close).
const FM = forwardMedian(SYM, M, { from: FROM }); // house function, every 5th weekly point: shown as a check
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const epsBy = {}, bvBy = {};
A.labels.forEach((l, i) => { const fy = 2000 + +l.slice(2, 4); epsBy[fy] = A.eps[i]; bvBy[fy] = A.netWorth[i] / A.shares[i]; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBy[fy] = F.eps[i]; bvBy[fy] = F.bvps[i]; });
const daily = M.price.series.filter(([d]) => d >= LIST && d <= ASOF);
const allL = daily.map(([d, p]) => { const fy = fyOf(d); return { d, p, fy, pe: p / epsBy[fy], pb: p / bvBy[fy] }; });
const win = (a, z = ASOF) => allL.filter(x => x.d >= a && x.d <= z);
const all = win(FROM);
const weekly = all.filter((x, i, arr) => i === arr.length - 1 || new Date(arr[i + 1].d).getDay() < new Date(x.d).getDay()); // last close of each week
const HPE = stat(all.map(x => x.pe)), HPEL = stat(allL.map(x => x.pe)), HPEJ = stat(win(JAN).map(x => x.pe)), HPEW = stat(weekly.map(x => x.pe)), HPB = stat(all.map(x => x.pb));
const now = all.at(-1), peNow = now.pe, pbNow = now.pb, peSep = price / epsSep28, pbSep = price / bvSep28;
const fwdPeChart = allL.filter((x, i) => i % 2 === 0 || x.d === ASOF).map(x => [x.d, tenth(x.pe)]);
const ttmEps = A.eps[b] + Q1.eps - Q1.epsPrev, trailingPe = price / ttmEps; // FY26 + Q1FY27 - Q1FY26 (Screener EPS)
const listPop = { issue: 100, day1: allL[0].p, peak: Math.max(...win(LIST, '2025-11-30').map(x => x.p)), peakDate: win(LIST, '2025-11-30').reduce((a, x) => (x.p > a.p ? x : a)).d };

module.exports = { SYM, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, LIST, FROM, JAN, FIVE, n0, n1, n2, pc, pc1, shortDate, SA, SQ, Q1, FY26, P, b, YRS, yi, sep, median, stat, half, tenth,
  RB, CB, LINES, buildRev, costs, brokShare, lendShare, price, sh, mcap, BM, mv, epsSep28, bvSep28, patSep28, FM, fyOf, epsBy, bvBy, allL, all, weekly, win, HPE, HPEL, HPEJ, HPEW, HPB, now, peNow, pbNow, peSep, pbSep, fwdPeChart, ttmEps, trailingPe, listPop };
Object.assign(module.exports, require('./GROWW.ctx2')(module.exports));
