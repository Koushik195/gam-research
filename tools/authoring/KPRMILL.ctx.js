// K.P.R. Mill initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET (textiles, set at the top of ALOKINDS.ctx.js on 16-Dec-2026): KPRMILL, WELSPUNLIV, VTL, TRIDENT, ARVIND, FILATEX;
//   RSWM and INDORAMA excluded (loss years inside the window); PAGEIND sensitivity only.
//   For KPR Mill: drop KPR Mill itself. On P/E and EV/EBITDA we also exclude WELSPUNLIV as trough-distorted (house trough
//   test on current EPS, as KAJARIACER.ctx.js / CERA.ctx.js apply it: FY26 EPS Rs2.13 is below half of FY24's Rs7.01, so its
//   trailing P/E of 77x is 3.4 times its five-year median). Alok used the set on EV/Sales, where a profit trough does not
//   distort; a metric-specific exclusion follows the sugar-set precedent (TRIVENI kept on EV/EBITDA, excluded on P/E).
//   Base = VTL, TRIDENT, ARVIND, FILATEX. Sensitivity rows: all five (with Welspun Living); with Page Industries;
//   with RSWM and Indo Rama; Gokaldas Exports (the garment exporter brokers compare KPR with; one name, tariff-hit FY26).
//
// METHOD: P/E on Sep-28E EPS. Of six brokers whose method we read (notes to 30-Sep-2026), four use P/E (ICICI Direct, HDFC
//   Sky, JM Financial, Antique) and two EV/EBITDA (Motilal Oswal; PL Capital by segment). EV/EBITDA and DCF are cross-checks.
// OWN MULTIPLE (PLAYBOOK §4/§7c): house forwardMedian since Apr-2021 on reported consolidated EPS. No trough years (EPS
//   Rs23.56-25.35 in FY22-FY26). One-offs are small (Screener exceptional items 2-3% of profit before tax): left as reported.
//   Base = own median × (1 + sector move), nearest half-turn.
// REGIME BREAK (GAM decision 1-Dec): the forward P/E was 9-27x for dates to Mar-2023 and 30-40x from mid-2023, while EPS
//   stayed flat. KPR's own trailing P/E stands further above its five-year median than the peers' do. Published on the rule
//   as written; the last-12-month and since-Apr-2025 windows, each × the same peers' move over the same window, and the
//   pre-re-rating window are flagged sensitivity rows.
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardSeries } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KPRMILL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KPRMILL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'KPRMILL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM5 = '2021-09-30', W12 = '2025-10-01', W25 = '2025-04-01', WRE = '2023-07-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2;
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2;
const Q1 = C.q1fy27, FY26 = C.fy26;

// 1) Product-line build = model revenue; other income built
const BL = AJ.build, KEYS = ['garments', 'yarnFabric', 'sugar', 'ethanol', 'others'], LINES = Object.fromEntries([...KEYS, 'total'].map(k2 => [k2, []]));
{ const cur = Object.fromEntries(KEYS.map(k2 => [k2, BL.base[k2]]));
  F.years.forEach((y, i) => {
    KEYS.forEach(k2 => { cur[k2] *= 1 + BL[k2 + 'Growth'][i] / 100; LINES[k2].push(cur[k2]); });
    const tot = KEYS.reduce((s, k2) => s + cur[k2], 0); LINES.total.push(tot);
    if (Math.abs(tot - F.sales[i]) > 4) throw new Error(`KPRMILL product-line build ${y}: ${Math.round(tot)} vs model ${F.sales[i]}: run node tools/authoring/KPRMILL.val.js`);
  }); }
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
F.years.forEach((y, i) => { const built = AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0) + AS.otherIncome[i]; if (Math.abs(built - F.otherIncome[i]) > 0.6) throw new Error(`KPRMILL other income ${y}: built ${built} vs ${F.otherIncome[i]}`); });

// 2) Own one-year-forward P/E since Apr-2021 (house series, reported EPS)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const FM = forwardMedian('KPRMILL', M);
const house = forwardSeries('KPRMILL', M, 'eps').filter(([d]) => d >= '2021-04-01');
const stat = s => { const v = s.map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const HA = stat(house);
const byFy = {}; house.forEach(([d, x]) => (byFy[fyOf(d)] ||= []).push(x));
const medByFy = Object.fromEntries(Object.entries(byFy).map(([k2, v]) => [`FY${String(k2).slice(2)}`, medOf(v)]));
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
// all weekly closes for the short windows (the house series keeps every fifth point)
const epsFy = {}; A.labels.forEach((l, i) => (epsFy[2000 + +l.slice(2)] = A.eps[i])); F.years.forEach((y, i) => (epsFy[2000 + +y.slice(2, 4)] = F.eps[i]));
const weeklyAll = S.charts.price.Price.filter(([d]) => d <= ASOF && d >= '2021-04-01');
const fwdAll = weeklyAll.map(([d, p]) => [d, Math.round(p / epsFy[fyOf(d)] * 10) / 10]);
const POST12 = stat(fwdAll.filter(x => x[0] >= W12)), POST25 = stat(fwdAll.filter(x => x[0] >= W25)), POSTRE = stat(fwdAll.filter(x => x[0] >= WRE)), PRERE = stat(fwdAll.filter(x => x[0] < WRE));

// 3) Sector move: peers' trailing P/E (and EV/EBITDA) at the 30-Sep close vs their five-year medians
const PEER_SYMS = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const EXTRA = ['RSWM', 'INDORAMA', 'PAGEIND', 'GOKEX'];
const PEERS = peersAsOf(['KPRMILL', ...PEER_SYMS, ...EXTRA], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, key) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
const medFrom = (sym, from, ch = 'pe', key = 'Price to Earning') => { const v = ser(sym, ch, key).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const ALLS = ['KPRMILL', ...PEER_SYMS, ...EXTRA];
const MED5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM5)]));
const dr5 = Object.fromEntries(ALLS.map(s => [s, P[s]?.pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
const EVMED5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM5, 'evEbitda', 'EV Multiple')]));
const ev5 = Object.fromEntries(ALLS.map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const mv5 = set => medOf(set.map(s => dr5[s]));
const sector = mv5(USED), sectorEv = medOf(USED.map(s => ev5[s]));
const SUB = { all5: mv5(PEER_SYMS), withPage: mv5([...USED, 'PAGEIND']), withLoss: mv5([...USED, 'RSWM', 'INDORAMA']), gokex: dr5.GOKEX, ev5all: medOf(PEER_SYMS.map(s => ev5[s])) };
const k = 1 + sector / 100;
const drWin = from => { const o = Object.fromEntries(USED.map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; })); return { by: o, med: medOf(USED.map(s => o[s])) }; };
const DR12 = drWin(W12), DR25 = drWin(W25), DRRE = drWin(WRE);
const own5 = dr5.KPRMILL, ownMed5 = MED5.KPRMILL;
const shortName = s => ({ KPRMILL: 'K.P.R. Mill', WELSPUNLIV: 'Welspun Living', VTL: 'Vardhman Textiles', TRIDENT: 'Trident', ARVIND: 'Arvind', FILATEX: 'Filatex India', RSWM: 'RSWM', INDORAMA: 'Indo Rama Synthetics', PAGEIND: 'Page Industries', GOKEX: 'Gokaldas Exports' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, W12, W25, WRE, n0, n1, n2, pc, pc1, half, medOf, pct, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26,
  BL, KEYS, LINES, treas0, fyOf, FM, house, stat, HA, medByFy, fwdNow, sepNow, trailEps, trailPe, fwdAll, POST12, POST25, POSTRE, PRERE, epsFy, lastWeek: weeklyAll.at(-1),
  PEER_SYMS, EXCL, USED, EXTRA, PEERS, P, MED5, dr5, EVMED5, ev5, sector, sectorEv, SUB, k, DR12, DR25, DRRE, own5, ownMed5, shortName, buyAt, sellAt, ratingFor };
