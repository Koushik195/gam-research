// Cera Sanitaryware initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET (building materials, set at the top of KAJARIACER.ctx.js; applied the same way as ASTRAL.ctx.js / SUPREMEIND.ctx.js):
//   Kajaria's full set is CERA, SOMANYCERA, ASTRAL, SUPREMEIND, CENTURYPLY, STYLAMIND, PRINCEPIPE, GREENPANEL, GREENLAM, with
//   PRINCEPIPE, GREENPANEL and GREENLAM excluded as distorted (house trough test on current EPS). For Cera: drop Cera itself and
//   add Kajaria: base = KAJARIACER, SOMANYCERA, ASTRAL, SUPREMEIND, CENTURYPLY, STYLAMIND.
//   HINDWAREAP, the closest product peer, made losses in FY25-26 and is not usable. Sensitivity rows: tiles (KAJARIACER,
//   SOMANYCERA); pipes (ASTRAL, SUPREMEIND); wood panels (CENTURYPLY, STYLAMIND); without CENTURYPLY; all nine.
//
// OWN MULTIPLE (PLAYBOOK §4/§7c): house forwardMedian since Apr-2021 on reported standalone EPS (Screener). No trough years
//   (FY26 EPS ₹158.32 is 83% of FY25's ₹191.11). One-offs: FY26 exceptional ₹7.8 cr (2.8% of profit before tax) and earlier
//   items are below 3% and left as reported. The Aug-2024 buyback cut shares by 0.8%: no adjustment needed. Treasury gains are
//   15-20% of profit before tax and sit inside EPS: the EV/EBITDA cross-check values the cash separately.
//   Base = own median × (1 + sector move), nearest half-turn.
// REGIME BREAK (GAM decision 1-Dec): forward P/E was 34-66x for dates from Apr-2023 to Mar-2025 (the realised FY25-FY26 EPS
//   came in flat to down) and has been 23-35x since Apr-2025. Cera's own trailing P/E sits further below its five-year median
//   than the peers' (HAVELLS / ASTRAL pattern). Published on the rule as written; the last-12-month and since-Apr-2025 windows,
//   each × the same peers' move over the same window, are flagged sensitivity rows.
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardSeries } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CERA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CERA.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CERA', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM5 = '2021-09-30', W12 = '2025-10-01', W25 = '2025-04-01';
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
const Q1 = C.q1fy27, FY26 = C.fy26, RC = C.revenueReclass, OI = C.otherIncomeFy26;

// 1) Product-line build on the comparable (new-presentation) FY26 base = model revenue; other income built
const BL = AJ.build, LINES = { sw: [], fw: [], tiles: [], well: [], total: [], growthComparable: [] };
{ let sw = BL.base.sanitaryware, fw = BL.base.faucetware, t = BL.base.tiles, w = BL.base.wellness, prev = BL.base.total;
  F.years.forEach((y, i) => {
    sw *= 1 + BL.sanitarywareGrowth[i] / 100; fw *= 1 + BL.faucetwareGrowth[i] / 100; t *= 1 + BL.tilesGrowth[i] / 100; w *= 1 + BL.wellnessGrowth[i] / 100;
    const tot = sw + fw + t + w; LINES.sw.push(sw); LINES.fw.push(fw); LINES.tiles.push(t); LINES.well.push(w); LINES.total.push(tot); LINES.growthComparable.push((tot / prev - 1) * 100); prev = tot;
    if (Math.abs(tot - F.sales[i]) > 3) throw new Error(`CERA product-line build ${y}: ${Math.round(tot)} vs model ${F.sales[i]}: run node tools/authoring/CERA.val.js`);
  }); }
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
F.years.forEach((y, i) => { const built = AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0) + AS.otherIncome[i]; if (Math.abs(built - F.otherIncome[i]) > 0.6) throw new Error(`CERA other income ${y}`); });

// 2) Own one-year-forward P/E since Apr-2021 (house series, reported EPS)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const FM = forwardMedian('CERA', M);
const house = forwardSeries('CERA', M, 'eps').filter(([d]) => d >= '2021-04-01');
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
const POST12 = stat(fwdAll.filter(x => x[0] >= W12)), POST25 = stat(fwdAll.filter(x => x[0] >= W25)), PRE25 = stat(house.filter(x => x[0] < W25));

// 3) Sector move: peers' trailing P/E (and EV/EBITDA) at the 30-Sep close vs their five-year medians
const PEER_SYMS = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const EXTRA = ['HINDWAREAP'];
const PEERS = peersAsOf(['CERA', ...PEER_SYMS, ...EXTRA], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, key) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
const medFrom = (sym, from, ch = 'pe', key = 'Price to Earning') => { const v = ser(sym, ch, key).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const ALLS = ['CERA', ...PEER_SYMS];
const MED5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM5)]));
const dr5 = Object.fromEntries(ALLS.map(s => [s, P[s]?.pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
const EVMED5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM5, 'evEbitda', 'EV Multiple')]));
const ev5 = Object.fromEntries(ALLS.map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const mv5 = set => medOf(set.map(s => dr5[s]));
const sector = mv5(USED), sectorEv = medOf(USED.map(s => ev5[s]));
const SUB = { tiles: mv5(['KAJARIACER', 'SOMANYCERA']), pipes: mv5(['ASTRAL', 'SUPREMEIND']), panels: mv5(['CENTURYPLY', 'STYLAMIND']), exCentury: mv5(USED.filter(s => s !== 'CENTURYPLY')), all9: mv5(PEER_SYMS) };
const k = 1 + sector / 100;
const drWin = from => { const o = Object.fromEntries(USED.map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; })); return { by: o, med: medOf(USED.map(s => o[s])) }; };
const DR12 = drWin(W12), DR25 = drWin(W25);
const own5 = dr5.CERA, ownMed5 = MED5.CERA;
const shortName = s => ({ KAJARIACER: 'Kajaria Ceramics', CERA: 'Cera Sanitaryware', SOMANYCERA: 'Somany Ceramics', ASTRAL: 'Astral', SUPREMEIND: 'Supreme Industries', CENTURYPLY: 'Century Plyboards', STYLAMIND: 'Stylam Industries', PRINCEPIPE: 'Prince Pipes', GREENPANEL: 'Greenpanel', GREENLAM: 'Greenlam', HINDWAREAP: 'Hindware Home Innovation' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, W12, W25, n0, n1, n2, pc, pc1, half, medOf, pct, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26, RC, OI,
  BL, LINES, treas0, fyOf, FM, house, stat, HA, medByFy, fwdNow, sepNow, trailEps, trailPe, fwdAll, POST12, POST25, PRE25, epsFy, lastWeek: weeklyAll.at(-1),
  PEER_SYMS, EXCL, USED, EXTRA, PEERS, P, MED5, dr5, EVMED5, ev5, sector, sectorEv, SUB, k, DR12, DR25, own5, ownMed5, shortName, buyAt, sellAt, ratingFor };
