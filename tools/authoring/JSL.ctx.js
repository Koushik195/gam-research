// Jindal Stainless initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD (steel set and construction as in JSWSTEEL.ctx.js; JSW Steel is a peer, JSL itself is excluded) ============
// Primary: EV/EBITDA, the way the street values JSL (9-11x FY28E / Mar-28E: ICICI Direct, Motilal Oswal, PL): consolidated
//   EBITDA on Sep-28E (½ FY28E + ½ FY29E, Screener basis) × one derived multiple, less net debt at Sep-27E (borrowings incl.
//   leases, less cash and investments at book, which hold the Indonesian associates). Minorities ~₹91 cr: ignored (₹1/share).
// Multiple: own ONE-YEAR-FORWARD EV/EBITDA since Apr-2021 on every weekly close plus the 30-Sep-2026 close. EV = price ×
//   82.395 cr shares (the post-merger count; the JSL Hisar swap of 195:100 was announced on 29-Dec-2020, before the window,
//   so JSL's price already carried the merged company) + borrowings − cash − investments at the latest published book
//   (FY results public by ~end-May; for dates before 30-May-2022 the restated merged Mar-2022 balance sheet, because
//   Screener's Mar-2021 one is JSL alone); EBITDA = next full year's consolidated operating profit (Screener, restated merged
//   from FY22; our FY27E/FY28E for recent dates). Trough years: forward EBITDA below half the highest of the previous three
//   (none for JSL). Regime break: the stock re-rated after the merger (2.5-6x forward in 2021-23, 9-13x since 2024). GAM
//   decision 1-Dec-2026: publish on the rule as written and show the post-break window (since 1-Apr-2023, the first month
//   after the merger took effect) × the peers' move over the same window as a sensitivity row, flagged in the report.
// Sector move: EV/EBITDA analogue of the house factor: peers' trailing EV/EBITDA at the 30-Sep-2026 close vs their five-year
//   medians (Screener, from 30-Sep-2021, positive values), median of the steel set JSWSTEEL, TATASTEEL, SAIL (JSL excluded as
//   itself; JINDALSTEL and LLOYDSME excluded as distorted, the JSWSTEEL reasons). Three names = minimum, no widening.
//   Base = own median × (1 + move); bull = own median or base if larger; bear = own 25th percentile × (1 + move); nearest
//   half-turn. P/E cross-check: same construction on EPS (FY22 restated ₹38.70), P/E move ex JSW (BPSL gain), as SAIL.
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JSL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JSL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'JSL', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', BREAK = '2023-04-01', SHARES = 82.395;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const b = A.labels.length - 1, price = M.price.last, shares = F.shares, mcap = price * SHARES;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);

// 1) Stainless build (volume × revenue per tonne; volume × EBITDA per tonne) vs the model
const SB = AS.steelBuild, bld = F.years.map((y, i) => ({ y, vol: SB.volume[i], nsr: SB.nsr[i], ept: SB.ebitdaPerTonne[i], rev: SB.volume[i] * SB.nsr[i] / 10, ebitda: SB.volume[i] * SB.ebitdaPerTonne[i] / 10, mRev: F.seg.steel.revenue[i], mE: F.seg.steel.adjEbitda[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.ebitda - 1) > 0.005 || Math.abs(F.ebitda[ix(r.y)] / r.ebitda - 1) > 0.005) throw new Error(`JSL build check failed ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.ebitda)}`); });
const EPT = Object.fromEntries(SA.map(a => [a.fy, a.ebitdaPerT]));
const eptAvg = k => { const v = k.map(f => EPT[f]); return v.reduce((s, x) => s + x, 0) / v.length; };

// 2) Own one-year-forward EV/EBITDA since Apr-2021 (every weekly close + the 30-Sep close)
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'];
const opBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p] }; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[Math.max(2022, d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1)];
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF).concat([[ASOF, CL.JSL]]);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * SHARES + q.debt - q.cash - q.inv; return { d, fy, p, ev, m: ev / opBy[fy], t: troughEb(fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, all: pct(evRows.map(r => r.m), 0.5) };
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, trough: troughEb(fy) }]));
const evNow = evRows[evRows.length - 1];
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv;
const evCoreNow = mcap + netDebt26;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);
const postRows = evKept.filter(r => r.d >= BREAK), POST = { med: pct(postRows.map(r => r.m), 0.5), p25: pct(postRows.map(r => r.m), 0.25), n: postRows.length };
const preRows = evKept.filter(r => r.d < BREAK), PRE = { med: pct(preRows.map(r => r.m), 0.5), n: preRows.length };

// 3) Sector move (EV/EBITDA and P/E) vs five-year medians (and vs medians since the break), at the 30-Sep-2026 close
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s)), WIDE = D.peers.widened;
const PE_EXCL = Object.keys(D.peers.pe.excluded), USED_PE = USED.filter(s => !PE_EXCL.includes(s));
const ALL = ['JSL', ...SET, ...WIDE];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const EVMED5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, 'evEbitda', 'EV Multiple', '2021-09-30')]));
const PEMED5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, 'pe', 'Price to Earning', '2021-09-30')]));
const EVMEDB = Object.fromEntries(ALL.map(s => [s, medFrom(s, 'evEbitda', 'EV Multiple', BREAK)]));
const evMove = Object.fromEntries(ALL.map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const peMove = Object.fromEntries(ALL.map(s => [s, P[s]?.pe && PEMED5[s] ? (P[s].pe / PEMED5[s] - 1) * 100 : null]));
const evMoveB = Object.fromEntries(ALL.map(s => [s, P[s]?.evEbitda && EVMEDB[s] ? (P[s].evEbitda / EVMEDB[s] - 1) * 100 : null]));
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const SENSMV = { all: mvOf(SET), withJspl: mvOf([...USED, 'JINDALSTEL']), withLloyds: mvOf([...USED, 'LLOYDSME']), wide: mvOf([...USED, ...WIDE]), pe: mvOf(USED_PE, peMove), peWithJsw: mvOf(USED, peMove), post: mvOf(USED, evMoveB) };
const shortName = s => ({ JSWSTEEL: 'JSW Steel', TATASTEEL: 'Tata Steel', JINDALSTEL: 'Jindal Steel', SAIL: 'SAIL', JSL: 'Jindal Stainless', LLOYDSME: 'Lloyds Metals', HINDALCO: 'Hindalco', VEDL: 'Vedanta', NATIONALUM: 'NALCO', HINDZINC: 'Hindustan Zinc', NMDC: 'NMDC' }[s] || s);

// 4) Multiples (nearest half-turn); P/E cross-check on EPS (FY22 restated) with the P/E move
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const POSTMULT = half(POST.med * (1 + SENSMV.post / 100));
const epsBy = {}; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
epsBy[2022] = 38.70; // restated consolidated EPS on the merged share count (AR FY23); Screener shows ₹58.59 on pre-merger shares
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughEps = fy => { const pk = Math.max(epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]); return !(epsBy[fy] > 0) || epsBy[fy] < 0.5 * pk; };
const peRows = weekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsBy[fyOf(d)], t: troughEps(fyOf(d)) }));
const peKept = peRows.filter(r => !r.t), PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length, all: pct(peRows.map(r => r.m), 0.5) };
const peTroughFy = [...new Set(peRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
const FM = forwardMedian('JSL', M); // house function on Screener's EPS (FY22 on pre-merger shares): reference only

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const nd27 = -SP.find(p => /net debt/.test(p.name)).metric;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));
const fwdPe = price / F.eps[1];
const perShare = cr => cr / shares;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, BREAK, SHARES, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, QS, Q1, b, price, shares, mcap, sep, ix,
  SB, bld, EPT, eptAvg, evRows, evKept, OWN, POST, PRE, POSTMULT, evTroughFy, evByFy, evNow, netDebt26, evCoreNow, fwdEvNow, fwdEv27, fwdEvSep, q26,
  SET, EXCL, USED, USED_PE, PE_EXCL, WIDE, PEERS, P, EVMED5, PEMED5, EVMEDB, evMove, peMove, evMoveB, sectorMv, k, SENSMV, shortName, MULT,
  epsBy, peRows, PEOWN, peTroughFy, kPe, PEMULT, FM, BM, mv, SP, ebSep, epsSep, nd27, rating, buyBelow, sellAbove, ST, medTp, fwdPe, perShare };
