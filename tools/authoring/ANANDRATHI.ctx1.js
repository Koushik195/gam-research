// Anand Rathi Wealth context, part 1 (loaded through ANANDRATHI.ctx.js, which carries the peer-set note): research JSONs, the built
// model, the margin-build check, and the stock's own forward multiples. Part 2 (ANANDRATHI.ctx2.js): peers, derivation, rating, rows.
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: P/E on Sep-28E EPS, the street's method (MOSL 50x FY28E EPS, the only broker that discloses one). EPS is REPORTED-basis:
// after the ESOP 2025 charge (a real cost of paying the two top executives, ₹388 cr over FY26-30) and without fair-value gains on the
// ARGFL stake (unrealised revaluations of a related-party holding; one-off rule: forecasts carry none). MOSL's EPS is also after ESOP.
// The company's 'adjusted' PAT (before ESOP and fair-value gains) is a sensitivity row. P/B and DCF are cross-checks.
// WINDOW: recently-listed rule (listed 14-Dec-2021): own one-year-forward P/E from 14-Jun-2022 (six months after listing) to the
// as-of date, forwardMedian (house function, every 5th weekly point), paired with the set's move over the same window. No trough years
// (EPS rose every year to FY26; FY27E dips 13% on the ESOP charge, well above the half-of-peak test). The stock re-rated from
// ~12-25x forward (2022-23) to 50-70x (2024-26): post-Apr-2024 and last-12-month windows are flagged sensitivity rows (1-Dec rule).
// ONE-OFFS IN HISTORY: FY26 reported EPS includes a ₹54.6 cr fair-value gain and a ₹39.3 cr ESOP charge (net ~₹12 cr before tax,
// ~3% of profit): too small to change the median, so the base uses Screener's reported EPS.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const SYM = 'ANANDRATHI';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LIST = '2021-12-14', FROM = '2022-06-14', FIVE = '2021-09-30', W23 = '2023-04-01', W24 = '2024-04-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27, FY26 = C.fy26, ES = C.esopSchedule;
const b = A.labels.length - 1, YRS = F.years, yi = y => YRS.indexOf(y);
const sep = a => (a[yi('FY28E')] + a[yi('FY29E')]) / 2;
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const stat = arr => { const v = arr.slice().sort((a, c) => a - c); return { med: median(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const half = v => Math.round(v * 2) / 2;
const tenth = v => Math.round(v * 10) / 10;

// 1) Margin build: the model's EBITDA must equal revenue x core margin - ESOP charge within Rs1 cr (val.js writes ebitdaMargin)
const CB = AS.coreBuild, core = { ebitdaCore: [], esop: CB.esopCharge, ebitda: [] };
YRS.forEach((y, i) => {
  const ec = F.sales[i] * CB.coreMarginPct[i] / 100; core.ebitdaCore.push(ec); core.ebitda.push(ec - CB.esopCharge[i]);
  if (process.env.ARW_NOCHECK !== '1' && Math.abs(core.ebitda[i] - F.ebitda[i]) > 1) throw new Error(`${SYM} core build ${y}: ${n0(core.ebitda[i])} vs model ${n0(F.ebitda[i])} (run ANANDRATHI.val.js)`);
});
const esopAfterTax = YRS.map((y, i) => CB.esopCharge[i] * (1 - AS.taxRate[i] / 100));
const patPreEsop = F.pat.map((p, i) => p + esopAfterTax[i]);

// 2) Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate})`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = sep(F.eps), bvSep28 = sep(F.bvps), patSep28 = sep(F.pat), epsPreSep28 = sep(patPreEsop) / sh;

// 3) Own one-year-forward history. Base median: forwardMedian from FROM (every 5th weekly point, house rule). Chart and sub-windows use
//    every weekly close. Forward = next full fiscal year (actual EPS to FY26, ours after). P/B on the book at the end of the same fiscal
//    year. Screener prices are bonus-adjusted (Mar-2025 and Jun-2026 bonuses).
const FM = forwardMedian(SYM, M, { from: FROM }), FMlist = forwardMedian(SYM, M, { from: LIST });
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const epsBy = {}, bvBy = {};
A.labels.forEach((l, i) => { const fy = 2000 + +l.slice(2, 4); epsBy[fy] = A.eps[i]; bvBy[fy] = A.netWorth[i] / A.shares[i]; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBy[fy] = F.eps[i]; bvBy[fy] = F.bvps[i]; });
const series = M.price.series.filter(([d]) => d >= LIST && d <= ASOF);
const all = series.map(([d, p]) => { const fy = fyOf(d); return { d, p, fy, pe: p / epsBy[fy], pb: p / bvBy[fy] }; });
const win = (a, z = ASOF) => all.filter(x => x.d >= a && x.d <= z);
const HPEw = stat(win(FROM).map(x => x.pe)), HPEl = stat(all.map(x => x.pe)), HPE23 = stat(win(W23).map(x => x.pe)), HPE24 = stat(win(W24).map(x => x.pe)), HPE12 = stat(win(L12).map(x => x.pe));
const HPEpre = stat(win(FROM, '2024-03-31').map(x => x.pe)), HPB = stat(win(FROM).map(x => x.pb));
const fm5 = FM.series.map(x => x[1]).sort((a, c) => a - c);
const HPE = { med: FM.median, p25: fm5[Math.floor(fm5.length * 0.25)], p75: fm5[Math.floor(fm5.length * 0.75)], min: fm5[0], max: fm5.at(-1), n: fm5.length };
const now = all.at(-1), peNow = now.pe, pbNow = now.pb, peSep = price / epsSep28, pbSep = price / bvSep28;
const fwdPeChart = all.map(x => [x.d, tenth(x.pe)]);
const ttmEps = A.eps[b] + Q1.eps - Q1.epsPrev, trailingPe = price / ttmEps; // FY26 + Q1FY27 - Q1FY26 (Screener quarterly EPS)
const esopShares = ES.dilutedShares; // cr, after the bonus

module.exports = { SYM, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, LIST, FROM, FIVE, W23, W24, L12, n0, n1, n2, pc, pc1, shortDate, SA, SQ, Q1, FY26, ES, b, YRS, yi, sep, median, stat, half, tenth,
  CB, core, esopAfterTax, patPreEsop, price, sh, mcap, BM, mv, epsSep28, bvSep28, patSep28, epsPreSep28, FM, FMlist, fyOf, epsBy, bvBy, all, win, HPE, HPEw, HPEl, HPE23, HPE24, HPE12, HPEpre, HPB, now, peNow, pbNow, peSep, pbSep, fwdPeChart, ttmEps, trailingPe, esopShares };
Object.assign(module.exports, require('./ANANDRATHI.ctx2')(module.exports));
