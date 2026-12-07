// NMDC Steel initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD (steel set and construction as in JSWSTEEL.ctx.js; NMDC Steel is not in the set, so SAIL is a peer) ======
// Primary: EV/EBITDA, the way the street values steel: EBITDA on Sep-28E (½ FY28E + ½ FY29E, Screener basis) × one derived
//   multiple, less ADJUSTED net debt at Sep-27E = bank borrowings − cash + dues to NMDC (ore dues ₹4,508 cr and demerger
//   liability ₹1,851 cr at Mar-26: money a buyer must repay) − the deferred tax asset (₹1,581 cr; the model charges full
//   cash tax, so the tax losses are counted once, at book). In the model this is `otherTreasury` (−₹4,779 cr).
// Multiple: own ONE-YEAR-FORWARD EV/EBITDA on every weekly close since listing (Feb-2023) plus the 30-Sep-2026 close,
//   same EV definition at each balance-sheet date (Mar-24, Mar-25, Mar-26; FY results public by ~end-May; Apr-May 2024 use
//   Mar-24 because the plant was not commissioned at Mar-23). Loss years left out (§4): forward FY24 and FY25 EBITDA were
//   losses, so the kept window starts on 1-Apr-2024 (forward FY26, the first profitable year; then our FY27E, FY28E).
//   This is also where the turnaround rule (§7c) would start the window. An own window shorter than five years pairs
//   with the peers' move over the SAME window (§7c): peers' trailing EV/EBITDA at the 30-Sep-2026 close vs their medians
//   since 1-Apr-2024, median of JSWSTEEL, TATASTEEL, SAIL, JSL (JINDALSTEL and LLOYDSME excluded as distorted, the
//   JSWSTEEL reasons). Base = own median × (1 + move); bull = own median; bear = own 25th percentile × (1 + move);
//   nearest half-turn. P/E is not usable (losses to FY25, EPS ₹0.2 in FY26).
// Cross-checks: (1) EV/EBITDA at the multiples our house rule gives the six steel names (median; bull = highest,
//   bear = lowest); (2) DCF; (3) EV per tonne of capacity against what the plant cost to build (table only).
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NSLNISP', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const rj = (...p) => JSON.parse(fs.readFileSync(path.join(ROOT, ...p), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = rj('data', 'models', 'NSLNISP.json'), S = rj('data', 'raw', 'NSLNISP', 'screener.json');
const CL = rj('data', 'market', 'closes', '2026-09-30.json').closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2024-04-01', SHARES = C.shares.issued, CAP_MT = 3;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const b = A.labels.length - 1, price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);
if (Math.abs(shares / SHARES - 1) > 0.001) throw new Error(`NSLNISP share count ${shares} vs ${SHARES}: patch not applied?`);

// 1) Steel build (HR coil volume × revenue per tonne; volume × EBITDA per tonne) vs the model's segment
const SB = AS.steelBuild, bld = F.years.map((y, i) => ({ y, vol: SB.volume[i], pig: SB.pigIronMt[i], nsr: SB.nsr[i], hrc: SB.hrcPerT[i], ept: SB.ebitdaPerTonne[i], rev: SB.volume[i] * SB.nsr[i] / 10, ebitda: SB.volume[i] * SB.ebitdaPerTonne[i] / 10, mRev: F.seg.steel.revenue[i], mE: F.seg.steel.adjEbitda[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.ebitda - 1) > 0.005 || Math.abs(F.ebitda[ix(r.y)] / r.ebitda - 1) > 0.005) throw new Error(`NSLNISP build check failed ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.ebitda)}`); });

// 2) Adjusted net debt and own one-year-forward EV/EBITDA (every weekly close + the 30-Sep close), loss years left out
const BSN = C.balanceSheet, DUES = BSN.nmdcDues, DTA = BSN.dta;
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'];
const opBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
[2024, 2025, 2026].forEach(y => { const i = bs.periods.indexOf(`Mar ${y}`), k = `mar${y - 2000}`; bsBy[y] = { debt: bs.rows.Borrowings[i], cash: cashS[`Mar ${y}`], dues: DUES[k].ore + DUES[k].demerger, dta: DTA[k] }; bsBy[y].bank = bsBy[y].debt - bsBy[y].cash; bsBy[y].adj = bsBy[y].bank + bsBy[y].dues - bsBy[y].dta; });
bsBy[2023] = bsBy[2024]; // Apr-May 2024 dates: Mar-24 balance sheet (plant not commissioned at Mar-23)
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[Math.max(2023, d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1)];
const lossFy = fy => !(opBy[fy] > 0);
const weekly = S.charts.price.Price.filter(([d]) => d < ASOF).concat([[ASOF, CL.NSLNISP]]);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d) || bsBy[2024], fy = fyOf(d), ev = p * SHARES + q.adj; return { d, fy, p, ev, m: lossFy(fy) ? null : ev / opBy[fy], t: lossFy(fy), bankOnly: lossFy(fy) ? null : (p * SHARES + q.bank) / opBy[fy] }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const stat = rows => ({ med: pct(rows.map(r => r.m), 0.5), p25: pct(rows.map(r => r.m), 0.25), p75: pct(rows.map(r => r.m), 0.75), n: rows.length, from: rows[0].d });
const OWN = stat(evKept), OWN25 = stat(evKept.filter(r => r.d >= '2025-04-01')), OWN26 = stat(evKept.filter(r => r.d >= '2026-04-01'));
const OWN_BANK = pct(evKept.map(r => r.bankOnly), 0.5), EVMED = pct(evKept.map(r => r.ev), 0.5);
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evKept.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evKept.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evKept.filter(r => r.fy === fy).length, ev: medOf(evKept.filter(r => r.fy === fy).map(r => r.ev)) }]));
const evNow = evRows[evRows.length - 1], q26 = bsBy[2026];
const evCoreNow = mcap + q26.adj, evBankNow = mcap + q26.bank;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda), trailEv = evCoreNow / A.ebitda[b];

// 3) Sector move over the same window (peers' trailing EV/EBITDA at the 30-Sep close vs medians since each start date)
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s)), WIDE = D.peers.widened;
const ALL = [...SET, ...WIDE];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => rj('data', 'raw', sym, 'screener.json').charts?.[ch]?.[k] || [];
const medFrom = (sym, from) => medOf(ser(sym, 'evEbitda', 'EV Multiple').filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const moveFrom = from => { const med = Object.fromEntries(ALL.map(s => [s, medFrom(s, from)])); return { med, mv: Object.fromEntries(ALL.map(s => [s, P[s]?.evEbitda && med[s] ? (P[s].evEbitda / med[s] - 1) * 100 : null])) }; };
const MV = moveFrom(FROM), MV5 = moveFrom('2021-09-30'), MV25 = moveFrom('2025-04-01'), MV26 = moveFrom('2026-04-01');
const EVMEDW = MV.med, evMove = MV.mv;
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const SENSMV = { all: mvOf(SET), wide: mvOf([...USED, ...WIDE]), five: mvOf(USED, MV5.mv), from25: mvOf(USED, MV25.mv), from26: mvOf(USED, MV26.mv) };
const shortName = s => ({ JSWSTEEL: 'JSW Steel', TATASTEEL: 'Tata Steel', JINDALSTEL: 'Jindal Steel', SAIL: 'SAIL', JSL: 'Jindal Stainless', LLOYDSME: 'Lloyds Metals', HINDALCO: 'Hindalco', VEDL: 'Vedanta', NATIONALUM: 'NALCO', HINDZINC: 'Hindustan Zinc', NMDC: 'NMDC' }[s] || s);

// 4) Multiples (nearest half-turn) and the peers' house multiples (cross-check)
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const SENSMULT = { from25: half(OWN25.med * (1 + SENSMV.from25 / 100)), from26: half(OWN26.med * (1 + SENSMV.from26 / 100)), five: half(OWN.med * (1 + SENSMV.five / 100)), all: half(OWN.med * (1 + SENSMV.all / 100)) };
const HOUSE = Object.fromEntries(D.peers.houseMultiples.map(s => [s, rj('data', 'raw', s, 'research', 'assumptions.json').valuation.parts.find(p => p.multiple).multiple.base]));
const hv = Object.values(HOUSE), PEERMULT = { base: half(medOf(hv)), bull: Math.max(...hv), bear: Math.min(...hv) };

// 5) Valuation outputs; value per share at any multiple; EV per tonne; DCF grid to the rupee (the engine rounds to ₹10)
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), nd27 = -SP.find(p => /net debt/.test(p.name)).metric, bank27 = nd27 + AS.otherTreasury.base;
const atMult = (x, eb = ebSep, nd = nd27) => (eb * x - nd) / shares;
const EVT = { now: evCoreNow / CAP_MT, target: (V.tp * shares + nd27) / CAP_MT, cost: [24000 / CAP_MT, 25000 / CAP_MT], median: EVMED / CAP_MT };
const dcfAt = (w, g) => { const R = V.rows, last = R[R.length - 1], pv = R.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0), tv = last.fcff * (1 + g / 100) / ((w - g) / 100) / Math.pow(1 + w / 100, R.length); return (pv + tv + V.netCash) / shares * Math.pow(1 + V.ke / 100, (AS.dcf.rollForwardMonths ?? 6) / 12); };
const DCFG = { waccs: V.sens.waccs, gs: V.sens.gs, grid: V.sens.waccs.map(w => V.sens.gs.map(g => dcfAt(w, g))) };
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const VIEWS = D.street.views, fwdPe = price / F.eps[1];

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, SHARES, CAP_MT, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, QS, Q1, b, price, shares, mcap, sep, ix,
  SB, bld, DUES, DTA, bsBy, opBy, evRows, evKept, OWN, OWN25, OWN26, OWN_BANK, EVMED, evTroughFy, evByFy, evNow, q26, evCoreNow, evBankNow, fwdEvNow, fwdEv27, fwdEvSep, trailEv,
  SET, EXCL, USED, WIDE, PEERS, P, EVMEDW, evMove, MV5, MV25, MV26, sectorMv, k, SENSMV, shortName, MULT, SENSMULT, HOUSE, PEERMULT,
  BM, mv, SP, ebSep, nd27, bank27, atMult, EVT, dcfAt, DCFG, rating, buyBelow, sellAbove, VIEWS, fwdPe };
