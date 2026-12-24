// IEX context, part 1 (loaded through IEX.ctx.js, which carries the peer-set note): research JSONs, the built model, the volume x
// revenue-per-unit check, and the stock's own forward multiples since Apr-2021. Part 2 (IEX.ctx2.js): peers, derivation, rating.
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: P/E on Sep-28E EPS, the street's method (PL 20x FY28E; JM 35x FY30E discounted; MOSL 28x FY27E in Aug-2025; Nuvama
// DCF). EV/EBITDA and DCF are cross-checks.
// WINDOW: own one-year-forward P/E since 1-Apr-2021 from forwardMedian (house function). No trough year (EPS rose every year
// FY21-FY26 except a flat FY23, 3.44 to 3.43) and no turnaround. REGIME BREAK (1-Dec decision): the CERC order of 23-Jul-2025 on
// market coupling (stock -29.6% the next day) changed what the market pays: forward P/E ~28-32x in FY24-early FY26, ~21x since.
// We publish on the rule as written and show the post-order window (from 24-Jul-2025, paired with the power set's move over the
// same window) as a flagged sensitivity, on the cover as the value we would underwrite (HAVELLS / KEC / HDFCAMC pattern).
// ONE-OFFS: none (no exceptional items in FY21-26 on Screener).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const SYM = 'IEX';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2025-07-24', W24 = '2024-04-01', L12 = '2025-10-01';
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

// 1) Revenue build: electricity units x revenue per unit must equal the model's revenue (within 0.5%)
const RB = AS.revenueBuild, vol = [], paise = [];
YRS.forEach((y, i) => {
  vol.push((i ? vol[i - 1] : RB.baseFy26.volumeBu) * (1 + RB.volumeGrowthPct[i] / 100));
  paise.push((i ? paise[i - 1] : RB.baseFy26.revenueCr * 1e7 / (RB.baseFy26.volumeBu * 1e9) * 100) * (1 + RB.paiseGrowthPct[i] / 100));
  const rev = vol[i] * 1e9 * paise[i] / 100 / 1e7;
  if (Math.abs(rev / F.sales[i] - 1) > 0.005) throw new Error(`${SYM} revenue build ${y}: ${n0(rev)} vs model ${n0(F.sales[i])}`);
});

// 2) Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF || Math.abs(price - 107) > 0.01) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate} ${price})`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const t = 1 - AS.taxRate[1] / 100;
const epsSep28 = sep(F.eps), ebitdaSep28 = sep(F.ebitda), netSep28 = sep(F.treasury);

// 3) Own one-year-forward history. Base median: forwardMedian (every 5th weekly point, house rule). For the chart, sub-windows and
//    EV/EBITDA we use every weekly close. Forward = next full fiscal year (actual EPS to FY26, ours after). EV = market value
//    (price x current shares; Screener prices are bonus-adjusted) - own net cash, proxied by net worth less fixed assets and CWIP
//    at the latest March year-end public on that date (results in late April; FY26: proxy Rs1,262 cr vs Rs1,268 cr from the notes).
const FM = forwardMedian(SYM, M);
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const epsBy = {}, ebBy = {};
A.labels.forEach((l, i) => { const fy = 2000 + +l.slice(2, 4); epsBy[fy] = A.eps[i]; ebBy[fy] = A.ebitda[i]; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBy[fy] = F.eps[i]; ebBy[fy] = F.ebitda[i]; });
const ownCash = i => A.netWorth[i] - A.fixedAssets[i] - (A.cwip[i] || 0);
const ncAt = d => { const y = +d.slice(0, 4) - (d.slice(5) < '04-30' ? 1 : 0); const i = A.labels.indexOf(`FY${String(y).slice(2)}`); return i >= 0 ? ownCash(i) : ownCash(0); };
const series = M.price.series.filter(([d]) => d >= FROM && d <= ASOF);
const all = series.map(([d, p]) => { const fy = fyOf(d); return { d, p, fy, pe: p / epsBy[fy], ev: (p * sh - ncAt(d)) / ebBy[fy] }; });
const win = (a, z = ASOF) => all.filter(x => x.d >= a && x.d <= z);
const HPEw = stat(all.map(x => x.pe)), HPEbrk = stat(win(BREAK).map(x => x.pe)), HPEpreBrk = stat(win(W24, '2025-07-23').map(x => x.pe)), HPE24 = stat(win(W24).map(x => x.pe)), HPE12 = stat(win(L12).map(x => x.pe));
const HPE21 = stat(win(FROM, '2022-03-31').map(x => x.pe)), HEV = stat(all.map(x => x.ev)), HEVbrk = stat(win(BREAK).map(x => x.ev));
const fm5 = FM.series.map(x => x[1]).sort((a, c) => a - c);
const HPE = { med: FM.median, p25: fm5[Math.floor(fm5.length * 0.25)], p75: fm5[Math.floor(fm5.length * 0.75)], min: fm5[0], max: fm5.at(-1), n: fm5.length };
const byFyMed = [2022, 2023, 2024, 2025, 2026, 2027].map(y => ({ fy: `FY${String(y).slice(2)}`, med: median(all.filter(x => fyOf(x.d) === y + 1).map(x => x.pe)) }));
const now = all.at(-1), peNow = now.pe, evNow = now.ev, peSep = price / epsSep28;
const fwdPeChart = all.map(x => [x.d, Math.round(x.pe * 10) / 10]);
const ttmEps = A.eps[b] + Q1.eps - Q1.epsPrev, trailingPe = price / ttmEps; // FY26 + Q1FY27 - Q1FY26 (Screener quarterly EPS)

module.exports = { SYM, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, W24, L12, n0, n1, n2, pc, pc1, shortDate, SA, SQ, Q1, FY26, ann, b, YRS, yi, sep, median, stat, half,
  vol, paise, price, sh, mcap, BM, mv, t, epsSep28, ebitdaSep28, netSep28, FM, fyOf, epsBy, ebBy, ownCash, all, win, HPE, HPEw, HPEbrk, HPEpreBrk, HPE24, HPE12, HPE21, HEV, HEVbrk, byFyMed, now, peNow, evNow, peSep, fwdPeChart, ttmEps, trailingPe };
Object.assign(module.exports, require('./IEX.ctx2')(module.exports));
