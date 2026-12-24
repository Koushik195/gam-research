// SBI Funds Management context, part 1 (loaded through SBIFUNDS.ctx.js, which carries the method note): research JSONs, the built
// model, the AUM x yield check, and the stock's own (short) forward history. Part 2 (SBIFUNDS.ctx2.js): peers, multiples, rating.
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: P/E on Sep-28E EPS, the street's method (Emkay 39x FY28E EPS; MOSL 42x FY28E core EPS; Jefferies 40x Sep-28E operating PAT).
// MULTIPLE: listed 21-Jul-2026 (< ~3 months before the as-of date): median forward P/E of the AMC set on 30-Sep-2026 (tenth-batch rule).
// TROUGH / TURNAROUND: none (never loss-making). ONE-OFFS: none in FY26 P&L (the special dividend is a capital item).
const fs = require('fs');
const path = require('path');
const SYM = 'SBIFUNDS';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LIST = '2026-07-21';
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

// 1) Revenue build: AAAUM x yield must equal the model's revenue (within 0.5%)
const RB = AS.revenueBuild, aaum = [], yld = RB.yieldBps;
YRS.forEach((y, i) => { aaum.push((i ? aaum[i - 1] : RB.baseFy26.aaumBn) * (1 + RB.aaumGrowthPct[i] / 100)); const rev = aaum[i] * 100 * yld[i] / 1e4; if (Math.abs(rev / F.sales[i] - 1) > 0.005) throw new Error(`${SYM} revenue build ${y}: ${n0(rev)} vs model ${n0(F.sales[i])}`); });
const opBps = YRS.map((_, i) => (F.ebitda[i] - F.dep[i] - F.interest[i]) / (aaum[i] * 100) * 1e4);

// 2) Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate})`);
if (Math.abs(sh - 203.68) > 0.2) throw new Error(`${SYM}: share count ${sh} (expected ~203.68 cr after the bonus)`);
if (A.labels[b] !== 'FY26') throw new Error(`${SYM}: last actual year ${A.labels[b]}`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const t = 1 - AS.taxRate[1] / 100;
const coreEps = YRS.map((_, i) => (F.ebitda[i] - F.dep[i] - F.interest[i]) * (1 - AS.taxRate[i] / 100) / sh);
const epsSep28 = sep(F.eps), ebitdaSep28 = sep(F.ebitda), netSep28 = sep(F.treasury), coreSep28 = sep(coreEps);
const cashInv = (A.cash[b] || 0) + A.investments[b];

// 3) Own one-year-forward history since listing (every daily close, 21-Jul to 30-Sep-2026; IPO months kept because there is nothing
//    else). Forward year = FY28E throughout (house definition from Apr-2026), i.e. our own estimate. Sensitivity only.
const series = M.price.series.filter(([d]) => d >= LIST && d <= ASOF);
const all = series.map(([d, p]) => ({ d, p, pe: p / F.eps[yi('FY28E')], ev: (p * sh - cashInv) / F.ebitda[yi('FY28E')] }));
const HPElist = stat(all.map(x => x.pe));
const now = all.at(-1), peNow = now.pe, evNow = now.ev, peSep = price / epsSep28, coreNow = price / coreEps[yi('FY28E')];
const fwdPeChart = all.map(x => [x.d, Math.round(x.pe * 10) / 10]);
const ttmEps = A.eps[b] + Q1.eps - Q1.epsPrev, trailingPe = price / ttmEps; // FY26 + Q1FY27 - Q1FY26 (consolidated quarterly EPS)
const pxList = all[0].p, pxLow = Math.min(...all.map(x => x.p)), pxHigh = Math.max(...all.map(x => x.p));

module.exports = { SYM, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, LIST, n0, n1, n2, pc, pc1, shortDate, SA, SQ, Q1, FY26, P, b, YRS, yi, sep, median, stat, half,
  aaum, yld, opBps, price, sh, mcap, BM, mv, t, coreEps, epsSep28, ebitdaSep28, netSep28, coreSep28, cashInv, all, HPElist, now, peNow, evNow, peSep, coreNow, fwdPeChart, ttmEps, trailingPe, pxList, pxLow, pxHigh };
Object.assign(module.exports, require('./SBIFUNDS.ctx2')(module.exports));
