// Nuvama Wealth context, part 1 (loaded through NUVAMA.ctx.js, which carries the peer-set note): research JSONs, the built model,
// the deck-to-Screener bridge check, and the stock's own forward multiples since 1-Apr-2024. Part 2 (NUVAMA.ctx2.js): peers,
// derivation, rating, sensitivity rows.
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: P/E on Sep-28E EPS, the street's method (MOSL: SOTP of P/E multiples on FY28E, implied ~23x; Investec SOTP on FY28E). P/B
// and DCF are cross-checks; EV/EBITDA is not used (Screener's EBITDA includes gross interest on the loan book and on clients' margin).
// WINDOW: own one-year-forward P/E from 1-Apr-2024 (recently-listed rule; see NUVAMA.ctx.js). With ~2.5 years of history the base
// median uses EVERY weekly close (short-history precedent: forwardMedian keeps every 5th point, which leaves ~26 points); the
// every-5th figure is printed as a check. No trough years (EPS rose FY24-FY26) and no exceptional items on Screener's EPS
// (FY26 carries a net exceptional item of ~Rs8 cr inside reported PAT, under 1% of profit; the street values on reported EPS).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const SYM = 'NUVAMA';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LIST = '2023-09-29', FROM = '2024-04-01', FIVE = '2021-09-30', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27, FY26 = C.fy26;
const b = A.labels.length - 1, YRS = F.years, yi = y => YRS.indexOf(y);
const sep = a => (a[yi('FY28E')] + a[yi('FY29E')]) / 2;
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const stat = arr => { const v = arr.slice().sort((a, c) => a - c); return { med: median(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const half = v => Math.round(v * 2) / 2;
const tenth = v => Math.round(v * 10) / 10;

// 1) Deck-basis bridge: the model's PBT must equal the bridge build within Rs2 cr (assumptions.json bridge; synced by NUVAMA.val.js)
const BR = AS.bridge, KEYS = ['nw', 'np', 'am', 'as', 'cm'], bridge = { rev: [], costs: [], opbt: [], pbt: [], wm: [] };
YRS.forEach((y, i) => {
  const rev = KEYS.reduce((s, k) => s + BR[k][i], 0), costs = rev * BR.costIncomePct[i] / 100, opbt = rev - costs;
  Object.entries({ rev, costs, opbt, pbt: opbt + BR.associates[i], wm: BR.nw[i] + BR.np[i] }).forEach(([k, v]) => bridge[k].push(v));
  if (process.env.NUVAMA_NOCHECK !== '1' && Math.abs(bridge.pbt[i] - F.pbt[i]) > 2) throw new Error(`${SYM} bridge ${y}: PBT ${n0(bridge.pbt[i])} vs model ${n0(F.pbt[i])} (run NUVAMA.val.js)`);
});

// 2) Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate})`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = sep(F.eps), bvSep28 = sep(F.bvps), patSep28 = sep(F.pat);

// 3) Own one-year-forward history on every weekly close. Forward = next full fiscal year (Screener EPS to FY26, ours after); P/B on
//    the book at the end of the same fiscal year. Screener's prices and EPS are on the post-split basis (1:5, record 26-Dec-2025).
const FM = forwardMedian(SYM, M, { from: FROM });
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const epsBy = {}, bvBy = {};
A.labels.forEach((l, i) => { const fy = 2000 + +l.slice(2, 4); epsBy[fy] = A.eps[i]; bvBy[fy] = A.netWorth[i] / A.shares[i]; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBy[fy] = F.eps[i]; bvBy[fy] = F.bvps[i]; });
const series = M.price.series.filter(([d]) => d >= LIST && d <= ASOF);
const allL = series.map(([d, p]) => { const fy = fyOf(d); return { d, p, fy, pe: p / epsBy[fy], pb: p / bvBy[fy] }; });
const all = allL.filter(x => x.d >= FROM);
const win = (a, z = ASOF) => allL.filter(x => x.d >= a && x.d <= z);
const HPE = stat(all.map(x => x.pe)), HPEL = stat(allL.map(x => x.pe)), HPE12 = stat(win(L12).map(x => x.pe)), HPB = stat(all.map(x => x.pb));
const now = all.at(-1), peNow = now.pe, pbNow = now.pb, peSep = price / epsSep28, pbSep = price / bvSep28;
const fwdPeChart = allL.map(x => [x.d, tenth(x.pe)]);
const ttmEps = A.eps[b] + Q1.eps - Q1.epsPrev, trailingPe = price / ttmEps; // FY26 + Q1FY27 - Q1FY26 (post-split EPS)

module.exports = { SYM, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, LIST, FROM, FIVE, L12, n0, n1, n2, pc, pc1, shortDate, SA, SQ, Q1, FY26, b, YRS, yi, sep, median, stat, half, tenth,
  BR, KEYS, bridge, price, sh, mcap, BM, mv, epsSep28, bvSep28, patSep28, FM, fyOf, epsBy, bvBy, all, allL, win, HPE, HPEL, HPE12, HPB, now, peNow, pbNow, peSep, pbSep, fwdPeChart, ttmEps, trailingPe };
Object.assign(module.exports, require('./NUVAMA.ctx2')(module.exports));
