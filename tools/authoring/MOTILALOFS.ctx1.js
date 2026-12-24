// MOFSL context, part 1 (loaded through MOTILALOFS.ctx.js, which carries the method and peer-set note): research JSONs, the built
// model, the build check, the stock's own forward ex-treasury P/E history since Apr-2021 and the reported-EPS forward median.
// Part 2 (MOTILALOFS.ctx2.js): peers, derived multiples, sum of the parts, rating, sensitivity rows.
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// WINDOW: since 1-Apr-2021 (house rule). Trough test on forward operating PAT ex-HFC (FY22 998, FY23 981, FY24 1,406, FY25 1,902,
//   FY26 2,201 cr): no year below half the previous three years' best, so no trough years; no turnaround. The stock re-rated in
//   2023-24 (price ~4x): the post-Apr-2024 and last-12-month windows are flagged sensitivity rows (1-Dec rule).
// SERIES: every weekly close (Screener, bonus-adjusted) from 1-Apr-2021 to 30-Sep-2026 plus the 30-Sep close. Treasury book and HFC
//   net worth at the latest March before each date (Jun-2026 figures from 23-Jul-2026, when the Q1 deck was published). Shares: the
//   year's EPS-implied count (Screener).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const SYM = 'MOTILALOFS';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => { try { return JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8')); } catch { return {}; } };
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', W24 = '2024-04-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const b = A.labels.length - 1, YRS = F.years, yi = y => YRS.indexOf(y);
const sep = a => (a[yi('FY28E')] + a[yi('FY29E')]) / 2;
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const stat = arr => { const v = arr.slice().sort((a, c) => a - c); return { med: median(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const half = v => Math.round(v * 2) / 2;
const tenth = v => Math.round(v * 10) / 10;

// 1) Operating build (val.js) and the model must agree: PAT within Rs2 cr
const { build } = require('./MOTILALOFS.val');
const BU = build(AS), BUbull = build(AS, 10), BUbear = build(AS, -15);
YRS.forEach((y, i) => { if (process.env.MOFSL_NOCHECK !== '1' && Math.abs(BU.pat[i] - F.pat[i]) > 2) throw new Error(`${SYM} build ${y}: PAT ${n0(BU.pat[i])} vs model ${n0(F.pat[i])} (run MOTILALOFS.val.js)`); });

// 2) Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate})`);
const opSep = sep(BU.opPatExHfc), opSepBull = sep(BUbull.opPatExHfc), opSepBear = sep(BUbear.opPatExHfc);
const hfcBookSep = (BU.hfcBookEnd[yi('FY28E')] + BU.hfcBookEnd[yi('FY29E')]) / 2;
const TR = AS.build.treasury, trBookTarget = TR.bookJun26 * Math.pow(1 + TR.postTaxReturnPct / 100, 15 / 12);
const epsSep28 = sep(F.eps), coreEpsSep28 = sep(BU.opPat) / sh, bvSep28 = sep(F.bvps);

// 3) Own forward ex-treasury, ex-HFC P/E history
const SA = SG.annual || [], byFy = {}; SA.forEach(a => (byFy[2000 + +a.fy.slice(2)] = a));
const fwdOp = {}; SA.forEach(a => (fwdOp[2000 + +a.fy.slice(2)] = a.opPat - a.hfcPat));
YRS.forEach((y, i) => (fwdOp[2000 + +y.slice(2, 4)] = BU.opPatExHfc[i]));
const shBy = {}; A.labels.forEach((l, i) => (shBy[2000 + +l.slice(2, 4)] = A.shares[i]));
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; }; // forward FY
const curFy = d => fyOf(d) - 1;
const Q1 = SG.q1fy27 || {};
const bookAt = d => (d >= '2026-07-23' ? { tr: Q1.treasuryBook, hfc: Q1.segNw.hfc } : (() => { const a = byFy[curFy(d) - 1]; return { tr: a.treasuryBook, hfc: a.hfcNw }; })());
const HFC_PB = 1.2;
const series = M.price.series.filter(([d]) => d >= FROM && d <= ASOF);
if (series.at(-1)[0] !== ASOF) series.push([ASOF, price]);
const all = series.map(([d, p]) => {
  const fy = fyOf(d), s = shBy[Math.min(curFy(d), 2026)] || sh, bk = bookAt(d), mc = p * s, ex = mc - bk.tr - HFC_PB * bk.hfc;
  return { d, p, fy, mc, ex, pe: ex / fwdOp[fy], trShare: bk.tr / mc * 100 };
});
const win = (a, z = ASOF) => all.filter(x => x.d >= a && x.d <= z);
const HPE = stat(all.map(x => x.pe)), HPE24 = stat(win(W24).map(x => x.pe)), HPE12 = stat(win(L12).map(x => x.pe)), HPEpre = stat(win(FROM, '2024-03-31').map(x => x.pe));
const ev5 = all.filter((_, i) => i % 5 === 0).map(x => x.pe), HPE5 = stat(ev5);
const now = all.at(-1), peNow = now.pe, exNow = now.ex;
const peSepNow = (mcap - trBookTarget - HFC_PB * hfcBookSep) / opSep; // what the 30-Sep price pays on Sep-28E, same build as the target
const fwdPeChart = all.map(x => [x.d, tenth(x.pe)]);
// Reported-EPS forward P/E (house function, every 5th weekly point) for the cross-check
const FM = forwardMedian(SYM, M), fm5 = FM.series.map(x => x[1]).sort((a, c) => a - c);
const HRE = { med: FM.median, p25: fm5[Math.floor(fm5.length * 0.25)], p75: fm5[Math.floor(fm5.length * 0.75)], n: fm5.length };
const ttmEps = A.eps[b] + (M.quarterly.eps.at(-1) - M.quarterly.eps.at(-5)), trailingPe = price / ttmEps;

module.exports = { SYM, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, W24, L12, n0, n1, n2, pc, pc1, shortDate, SA, Q1, b, YRS, yi, sep, median, stat, half, tenth,
  BU, BUbull, BUbear, price, sh, mcap, opSep, opSepBull, opSepBear, hfcBookSep, TR, trBookTarget, epsSep28, coreEpsSep28, bvSep28, fwdOp, fyOf, all, win, HPE, HPE24, HPE12, HPEpre, HPE5, now, peNow, exNow, peSepNow, fwdPeChart, FM, HRE, ttmEps, trailingPe, HFC_PB };
Object.assign(module.exports, require('./MOTILALOFS.ctx2')(module.exports));
