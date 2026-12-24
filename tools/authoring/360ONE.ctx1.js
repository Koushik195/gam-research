// 360 ONE WAM context, part 1 (loaded through 360ONE.ctx.js, which carries the peer-set note): research JSONs, the built model,
// the deck-to-Screener bridge check, and the stock's own forward multiples since Apr-2021. Part 2 (360ONE.ctx2.js): peers,
// derivation, rating, sensitivity rows.
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: P/E on Sep-28E EPS, the street's method (MOSL: SOTP of P/E multiples on FY28E profit; JM 29x FY28E EPS; the note
// reported as UBS's 32x FY28E). P/B and DCF are cross-checks; EV/EBITDA is not used (Screener's EBITDA includes the lending
// book's gross interest income, so it is not comparable across years or with peers).
// WINDOW: own one-year-forward P/E since 1-Apr-2021 from forwardMedian (house function). No trough years (EPS rose every year
// FY21-FY26) and no turnaround. The stock re-rated from ~20x (2022) to ~30-40x (2024-25) and back to ~25x: post-Apr-2024 and
// last-12-month windows are flagged sensitivity rows (1-Dec rule), not the base.
// ONE-OFFS: FY25 carries an exceptional charge of Rs87.63 cr (AR FY26 p.294; basic EPS Rs29.49 before vs Rs27.14 after). The
// base uses reported EPS; a pre-exceptional median is a sensitivity row (KANSAINER practice). No other exceptional items FY21-26.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const SYM = '360ONE';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', W23 = '2023-04-01', W24 = '2024-04-01', L12 = '2025-10-01';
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

// 1) Deck-basis bridge: the model's PBT must equal the bridge build within Rs2 cr (assumptions.json bridge; synced by 360ONE.val.js)
const BR = AS.bridge, bridge = { avg: [], arrEx: [], rev: [], tot: [], costs: [], pbt: [] };
let avg = BR.baseFy26.avgArrAum;
YRS.forEach((y, i) => {
  avg *= 1 + BR.avgArrGrowthPct[i] / 100;
  const arrEx = avg * BR.retExCarryPct[i] / 100, rev = arrEx + BR.carry[i] + BR.tbr[i], tot = rev + BR.otherIncome[i], costs = tot * BR.costIncomePct[i] / 100;
  Object.entries({ avg, arrEx, rev, tot, costs, pbt: tot - costs }).forEach(([k, v]) => bridge[k].push(v));
  if (process.env.SYM360_NOCHECK !== '1' && Math.abs(bridge.pbt[i] - F.pbt[i]) > 2) throw new Error(`${SYM} bridge ${y}: PBT ${n0(bridge.pbt[i])} vs model ${n0(F.pbt[i])} (run 360ONE.val.js)`);
});

// 2) Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate})`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = sep(F.eps), bvSep28 = sep(F.bvps), patSep28 = sep(F.pat);

// 3) Own one-year-forward history. Base median: forwardMedian (every 5th weekly point, house rule). For the chart and sub-windows
//    we use every weekly close. Forward = next full fiscal year (actual EPS to FY26, ours after). P/B on the book at the end of the
//    same fiscal year (actual to FY26, ours after), price x current-basis shares (Screener prices are split- and bonus-adjusted).
const FM = forwardMedian(SYM, M);
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const epsBy = {}, bvBy = {}, epsPre = {};
A.labels.forEach((l, i) => { const fy = 2000 + +l.slice(2, 4); epsBy[fy] = A.eps[i]; bvBy[fy] = A.netWorth[i] / A.shares[i]; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBy[fy] = F.eps[i]; bvBy[fy] = F.bvps[i]; });
Object.assign(epsPre, epsBy, { 2025: epsBy[2025] * 29.49 / 27.14 }); // FY25 before the Rs87.63 cr exceptional (basic EPS ratio, AR FY26)
const series = M.price.series.filter(([d]) => d >= FROM && d <= ASOF);
const all = series.map(([d, p]) => { const fy = fyOf(d); return { d, p, fy, pe: p / epsBy[fy], pre: p / epsPre[fy], pb: p / bvBy[fy] }; });
const win = (a, z = ASOF) => all.filter(x => x.d >= a && x.d <= z);
const HPEw = stat(all.map(x => x.pe)), HPE23 = stat(win(W23).map(x => x.pe)), HPE24 = stat(win(W24).map(x => x.pe)), HPE12 = stat(win(L12).map(x => x.pe));
const HPEpre = stat(win(FROM, '2024-03-31').map(x => x.pe)), HPRE = stat(all.map(x => x.pre)), HPB = stat(all.map(x => x.pb));
const fm5 = FM.series.map(x => x[1]).sort((a, c) => a - c);
const HPE = { med: FM.median, p25: fm5[Math.floor(fm5.length * 0.25)], p75: fm5[Math.floor(fm5.length * 0.75)], min: fm5[0], max: fm5.at(-1), n: fm5.length };
const now = all.at(-1), peNow = now.pe, pbNow = now.pb, peSep = price / epsSep28, pbSep = price / bvSep28;
const fwdPeChart = all.map(x => [x.d, tenth(x.pe)]);
const ttmEps = A.eps[b] + Q1.eps - Q1.epsPrev, trailingPe = price / ttmEps; // FY26 + Q1FY27 - Q1FY26 (Screener quarterly EPS)
// Warrants (UBS Rs1,030, Murarka Rs1,174.76) and the fully diluted target: shares + warrants, value + balance proceeds
const WR = C.warrants, wShares = WR.reduce((s, w) => s + w.number, 0) / 1e7, wCash = WR.reduce((s, w) => s + w.balanceCr, 0);
const ubs = WR[0], ubsShares = ubs.number / 1e7;

module.exports = { SYM, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, W23, W24, L12, n0, n1, n2, pc, pc1, shortDate, SA, SQ, Q1, FY26, b, YRS, yi, sep, median, stat, half, tenth,
  BR, bridge, price, sh, mcap, BM, mv, epsSep28, bvSep28, patSep28, FM, fyOf, epsBy, bvBy, all, win, HPE, HPEw, HPE23, HPE24, HPE12, HPEpre, HPRE, HPB, now, peNow, pbNow, peSep, pbSep, fwdPeChart, ttmEps, trailingPe,
  WR, wShares, wCash, ubs, ubsShares };
Object.assign(module.exports, require('./360ONE.ctx2')(module.exports));
