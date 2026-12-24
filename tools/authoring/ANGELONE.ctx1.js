// ANGELONE context, part 1 (loaded through ANGELONE.ctx.js, which carries the peer-set note): research JSONs, the built model,
// the revenue and cost builds, and the stock's own forward multiples since Apr-2021. Part 2 (ANGELONE.ctx2.js): peers, rating.
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: P/E on Sep-28E EPS, the street's method (MOSL 24x FY28E, 16-Jul-2026; JM 20x FY28E, 18-Apr-2026; the other notes we
// found do not disclose a method). P/B (book at Sep-28E) and DCF are cross-checks; EV/EBITDA is not used because Angel One's
// EBITDA includes interest earned on a borrowed-money client book (finance cost sits below EBITDA).
// WINDOW: own one-year-forward P/E since 1-Apr-2021 (forwardMedian, every 5th weekly point). Trough rule: FY26 EPS Rs10.05 is
// 75% of FY24's Rs13.40, above the half-of-peak line, so no year is excluded. Not a turnaround (EPS positive and rising from
// Rs3.63 in FY21). Regime break (1-Dec rule): SEBI's index-derivative rules (circular 1-Oct-2024, first phase 20-Nov-2024) cut
// F&O volumes; the post-rule window (from 1-Dec-2024) and the last 12 months are flagged sensitivity rows, not the base.
// ONE-OFFS: none material (Screener exceptional items Rs0.01 cr FY26; FY23 Rs10 cr). Base = reported EPS.
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardMedianPb } = require('./valuation-blend');
const SYM = 'ANGELONE';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BRK = '2024-12-01', L12 = '2025-10-01';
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
const RB = AS.revenueBuild, CB = AS.costBuild;
const buildRev = YRS.map((_, i) => RB.broking[i] + RB.interest[i] + RB.other[i]);
YRS.forEach((y, i) => { if (Math.abs(buildRev[i] / F.sales[i] - 1) > 0.005) throw new Error(`${SYM} revenue build ${y}: ${n0(buildRev[i])} vs model ${n0(F.sales[i])}`); });
const feesExp = YRS.map((_, i) => F.sales[i] * CB.feesPct / 100);
const costs = YRS.map((_, i) => feesExp[i] + CB.employee[i] + CB.otherExp[i] + CB.impairment[i]);
YRS.forEach((y, i) => { const e = F.sales[i] - costs[i]; if (Math.abs(e / F.ebitda[i] - 1) > 0.005) throw new Error(`${SYM} cost build ${y}: EBITDA ${n0(e)} vs model ${n0(F.ebitda[i])}`); });
const brokShare = YRS.map((_, i) => RB.broking[i] / buildRev[i] * 100), intShare = YRS.map((_, i) => RB.interest[i] / buildRev[i] * 100);

// 2) Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate})`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = sep(F.eps), bvSep28 = sep(F.bvps);

// 3) Own one-year-forward history. Base median: forwardMedian (every 5th weekly point, house rule). Sub-windows and P/B on every
//    weekly close. Forward = next full fiscal year (actual EPS / book to FY26, ours after).
const FM = forwardMedian(SYM, M), FMB = forwardMedianPb(SYM, M);
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const epsBy = {}, bvBy = {};
A.labels.forEach((l, i) => { const fy = 2000 + +l.slice(2, 4); epsBy[fy] = A.eps[i]; bvBy[fy] = A.bvps[i]; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBy[fy] = F.eps[i]; bvBy[fy] = F.bvps[i]; });
const TROUGH = new Set((FM.troughYears || []).map(l => 2000 + +l.slice(2, 4)));
const series = M.price.series.filter(([d]) => d >= FROM && d <= ASOF);
const allW = series.map(([d, p]) => { const fy = fyOf(d); return { d, p, fy, pe: p / epsBy[fy], pb: p / bvBy[fy] }; });
const all = allW.filter(x => !TROUGH.has(x.fy));
const win = (a, z = ASOF) => all.filter(x => x.d >= a && x.d <= z);
const HPEw = stat(all.map(x => x.pe)), HPEbrk = stat(win(BRK).map(x => x.pe)), HPE12 = stat(win(L12).map(x => x.pe)), HPEpre = stat(win(FROM, '2024-11-30').map(x => x.pe));
const fm5 = FM.series.map(x => x[1]).sort((a, c) => a - c);
const HPE = { med: FM.median, p25: fm5[Math.floor(fm5.length * 0.25)], p75: fm5[Math.floor(fm5.length * 0.75)], min: fm5[0], max: fm5.at(-1), n: fm5.length };
const fb5 = FMB.series.map(x => x[1]).sort((a, c) => a - c);
const HPB = { med: FMB.median, p25: fb5[Math.floor(fb5.length * 0.25)], p75: fb5[Math.floor(fb5.length * 0.75)], min: fb5[0], max: fb5.at(-1), n: fb5.length };
const now = allW.at(-1), peNow = now.pe, pbNow = now.pb, peSep = price / epsSep28, pbSep = price / bvSep28;
const fwdPeChart = allW.map(x => [x.d, Math.round(x.pe * 10) / 10]);
const ttmEps = A.eps[b] + Q1.eps - Q1.epsPrev, trailingPe = price / ttmEps; // FY26 + Q1FY27 - Q1FY26 (Screener EPS)

module.exports = { SYM, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BRK, L12, n0, n1, n2, pc, pc1, shortDate, SA, SQ, Q1, FY26, P, b, YRS, yi, sep, median, stat, half, tenth,
  RB, CB, buildRev, feesExp, costs, brokShare, intShare, price, sh, mcap, BM, mv, epsSep28, bvSep28, FM, FMB, fyOf, epsBy, bvBy, TROUGH, allW, all, win, HPE, HPB, HPEw, HPEbrk, HPE12, HPEpre, now, peNow, pbNow, peSep, pbSep, fwdPeChart, ttmEps, trailingPe };
Object.assign(module.exports, require('./ANGELONE.ctx2')(module.exports));
