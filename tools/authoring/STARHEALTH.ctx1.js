// Star Health context, part 1 (loaded through STARHEALTH.ctx.js, which carries the non-life set note): research JSONs, the built
// model, and the stock's own one-year-forward P/E since 1-Jul-2022. Part 2 (STARHEALTH.ctx2.js): peers, multiples, rating, rows.
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: P/E on Sep-28E EPS on Ind AS, the street's method (MOSL 25x FY28E Ind AS PAT, 30-Jul-2026; JM 29x IGAAP = 22x Ind AS FY28E,
//   29-Apr-2026; Emkay's residual income implies 22.4x FY28E, 31-Jul-2026). Residual income is the cross-check.
// BASIS: Star Health reports on Ind AS 117 from Q1FY27 and restated FY25-FY26 (and gave FY24 Ind AS profit). Screener's annual EPS is
//   IGAAP (FY26 Rs9.47 vs Ind AS Rs15.49), so forwardMedian (which reads Screener) mixes IGAAP history with Ind AS forecasts. The own
//   median is therefore built here on a consistent Ind AS series: forward EPS = company Ind AS profit / Screener's year-end share
//   count for FY24-FY26, our Ind AS forecasts after.
// ONE-OFFS (PLAYBOOK 4, KANSAINER): under Ind AS the equity book's mark-to-market runs through profit (FY26 -Rs127 cr, Q4FY26 -Rs558
//   cr, Q1FY27 +Rs296 cr). Base = the company's NORMALISED profit (8% portfolio yield: FY24 Rs1,034 cr, FY25 Rs840 cr, FY26 Rs1,222 cr)
//   because our FY28E-FY29E forecasts already assume an 8% yield, so the multiple and the EPS it is applied to are on the same footing;
//   FY27E is normalised the same way. Reported Ind AS and the rule as written (forwardMedian on Screener's IGAAP EPS) are sensitivity rows.
// WINDOW: listed 10-Dec-2021; recently-listed rule, own window from 1-Jul-2022 (first quarter-start six months after listing) to
//   30-Sep-2026, every weekly close (223 points). FY21-FY22 losses fall before the first forward year used (FY24).
// TROUGH YEARS: none (forward EPS FY24-FY29E all positive; FY25 normalised Rs14.3 is above half of FY24's Rs17.7).
// REGIME BREAK (1-Dec rule): the forward P/E fell from 35-40x (FY23-FY25) to 17-19x from Apr-2025: publish on the rule; the windows from
//   Apr-2024 and the last 12 months are flagged sensitivity rows.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const SYM = 'STARHEALTH';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), GV = rd('governance.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LIST = '2021-12-10', FROM = '2022-07-01', P24 = '2024-04-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const K = Object.fromEntries(C.annualKpis.map(r => [r.fy, r])), Q1 = C.q1fy27;
const YRS = F.years, yi = y => YRS.indexOf(y), b = A.labels.length - 1;
const sep = a => (a[yi('FY28E')] + a[yi('FY29E')]) / 2;
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const stat = arr => { const v = arr.slice().sort((a, c) => a - c); return { med: median(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const half = v => Math.round(v * 2) / 2;
const tenth = v => Math.round(v * 10) / 10;

// Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate})`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = sep(F.eps), bvSep28 = sep(F.bvps), patSep28 = sep(F.pat);

// FY27E normalised: our FY27E yield (Q1 actual incl. Rs296 cr MTM) brought back to the 8% the company normalises at.
const avgAum27 = (AS.base.aum + F.aum[0]) / 2, t = AS.taxRate / 100;
const patNorm27 = F.pat[0] - (AS.investmentYield[0] - 8) / 100 * avgAum27 * (1 - t), epsNorm27 = patNorm27 / sh;

// Forward EPS by fiscal year (2024 = FY24). Shares: Screener's year-end count (profit / EPS).
const shOf = fy => A.shares[A.labels.indexOf(`FY${String(fy).slice(2)}`)];
const EPS = { norm: {}, rep: {}, igaap: {} };
[2024, 2025, 2026].forEach(fy => { const k = K[`FY${String(fy).slice(2)}`]; EPS.norm[fy] = k.patNorm / shOf(fy); EPS.rep[fy] = k.pat / shOf(fy); });
A.labels.forEach((l, i) => (EPS.igaap[2000 + +l.slice(2, 4)] = A.eps[i]));
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); EPS.rep[fy] = F.eps[i]; EPS.igaap[fy] = F.eps[i]; EPS.norm[fy] = i === 0 ? epsNorm27 : F.eps[i]; });
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const series = M.price.series.filter(([d]) => d >= LIST && d <= ASOF);
const pts = (basis, from = FROM, to = ASOF) => series.filter(([d]) => d >= from && d <= to).map(([d, p]) => ({ d, p, fy: fyOf(d), pe: p / EPS[basis][fyOf(d)] })).filter(x => x.pe > 0);
const H = { norm: stat(pts('norm').map(x => x.pe)), rep: stat(pts('rep').map(x => x.pe)), igaap: stat(pts('igaap').map(x => x.pe)),
  p24: stat(pts('norm', P24).map(x => x.pe)), l12: stat(pts('norm', L12).map(x => x.pe)) };
const HPE = H.norm;
const byYear = {}; pts('norm').forEach(x => (byYear[x.fy] = byYear[x.fy] || []).push(x.pe));
const BYFY = Object.entries(byYear).map(([fy, a]) => ({ fy: `FY${fy.slice(2)}`, n: a.length, med: median(a) }));
const FM = forwardMedian(SYM, M, { from: FROM }); // rule as written (Screener IGAAP EPS; every 5th weekly point)
const now = pts('norm').at(-1), peNow = now.pe, peSep = price / epsSep28, pbNow = price / (K.FY26.netWorth / sh), pbSep = price / bvSep28;
const fwdPeChart = pts('norm').map(x => [x.d, tenth(x.pe)]);
// Trailing (Ind AS reported): FY26 + Q1FY27 - Q1FY26
const ttmPat = K.FY26.pat + Q1.pat - Q1.patPrev, ttmEps = ttmPat / sh, trailingPe = price / ttmEps;

module.exports = { SYM, ROOT, RD, C, D, SG, GV, M, F, V, A, AS, SC, ASOF, ASOF_TXT, LIST, FROM, P24, L12, n0, n1, n2, pc, pc1, shortDate, K, Q1, YRS, yi, b, sep, median, stat, half, tenth,
  price, sh, mcap, BM, mv, epsSep28, bvSep28, patSep28, patNorm27, epsNorm27, EPS, fyOf, pts, H, HPE, BYFY, FM, now, peNow, peSep, pbNow, pbSep, fwdPeChart, ttmPat, ttmEps, trailingPe };
Object.assign(module.exports, require('./STARHEALTH.ctx2')(module.exports));
