// Gallantt Ispat initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD (steel construction as in JSWSTEEL.ctx.js; mid-cap handling as in SHYAMMETL.ctx.js) ======================
// Primary: EV/EBITDA, the way the street values Indian steel (JSWSTEEL; every Shyam Metalics broker). Gallantt has no
//   institutional coverage we could date (deep.json street note), so the method follows the sector. Operating EBITDA on
//   Sep-28E (½ FY28E + ½ FY29E, Screener basis) × one derived multiple, plus net cash at Sep-27E (cash, investments and
//   the Rs297 cr of inter-corporate deposits at book, less borrowings). No minorities.
// Multiple: own ONE-YEAR-FORWARD EV/EBITDA on every weekly close from 1-Apr-2021 plus the 30-Sep-2026 close. EV = price ×
//   24.128 cr shares (the post-merger count throughout: old Gallantt Metal shares carried over one-for-one and the scheme
//   was approved in Kolkata in Sep-2021, so the price already reflected the merged company) + borrowings − cash −
//   investments at the latest published March book (merged FY21 book from AR FY22 until the Mar-22 book; ICDs netted from
//   the Mar-26 book). EBITDA = next full fiscal year's operating profit (Screener; our FY27E/FY28E for recent dates).
//   Trough years (forward EBITDA below half the best of the previous three): none - FY23-24 was a downturn for steel
//   prices but Gallantt's EBITDA rose (Rs296 / 364 / 448 cr in FY22-24).
// Sector move: EV/EBITDA analogue of the house factor, the steel set of JSWSTEEL.ctx.js (JSWSTEEL, TATASTEEL, SAIL, JSL;
//   JINDALSTEL and LLOYDSME excluded as distorted), trailing EV/EBITDA at the 30-Sep-2026 close vs five-year medians.
//   Mid-cap integrated names (SHYAMMETL, SARDAEN, GPIL) are a sensitivity row (SHYAMMETL treatment).
// Regime break (1-Dec rule): the stock re-rated from ~4-5x (2021-23) to 15-26x (2025-26) after the pellet plant started
//   (Jul-2023). EPS did not break up from a loss or near-zero (Rs5.84 in FY23), so the turnaround rule does not apply: we
//   publish on the rule as written (since Apr-2021) and show the post-break window (from 1-Jan-2024, paired with the same
//   set's move over that window) as a sensitivity row, flagged in the report.
// Base = own median × (1 + move); bull = the larger of base and own median; bear = own 25th percentile × (1 + move);
//   nearest half-turn. P/E cross-check: same window and construction on EPS (FY22 on 24.13 cr shares), P/E move of the set.
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GALLANTT', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GALLANTT.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'GALLANTT', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', BREAK = '2024-01-01', SH = 24.128;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), A25 = yr('FY25'), QS = SG.quarterly;
const b = A.labels.length - 1, price = M.price.last, shares = F.shares, mcap = price * SH;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ICD = AJ.otherTreasury.base;

// 1) One line = the model (no bridge)
F.years.forEach((y, i) => { if (Math.abs(F.seg.steel.adjEbitda[i] - F.ebitda[i]) > 1) throw new Error(`GALLANTT build check failed ${y}`); });

// 2) Own one-year-forward EV/EBITDA (every weekly close + the 30-Sep close), from 1-Apr-2021
const R21 = C.history.fy21Restated;
const opBy = { 2021: R21.ebitda }, bsBy = { 2021: { debt: 388.3, cash: 11.5, inv: 60.2, icd: 0 } }; // AR FY22 merged Mar-21 book
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); opBy[y] = A.ebitda[i]; bsBy[y] = { debt: A.borrowings[i], cash: A.cash[i] || 0, inv: A.investments[i] || 0, icd: y === 2026 ? ICD : 0 }; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsYear = d => Math.max(2021, d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const troughEb = fy => { const pk = Math.max(...[fy - 1, fy - 2, fy - 3].map(y => opBy[y] || 0)); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const allWeekly = S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF).concat([[ASOF, CL.GALLANTT]]);
const evRow = ([d, p]) => { const q = bsBy[bsYear(d)], fy = fyOf(d), ev = p * SH + q.debt - q.cash - q.inv - q.icd; return { d, fy, p, ev, m: ev / opBy[fy], t: troughEb(fy) }; };
const evRows = allWeekly.map(evRow), evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, min: Math.min(...evVals), max: Math.max(...evVals) };
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByCal = Object.fromEntries([...new Set(evRows.map(r => r.d.slice(0, 4)))].map(y => [y, medOf(evRows.filter(r => r.d.slice(0, 4) === y).map(r => r.m))]));
const postB = evKept.filter(r => r.d >= BREAK), POST = { med: pct(postB.map(r => r.m), 0.5), n: postB.length };
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv - q26.icd, evNow = mcap + netDebt26;
const fwdEvNow = evNow / F.ebitda[1], fwdEv27 = evNow / F.ebitda[0], fwdEvSep = evNow / sep(F.ebitda);

// 3) Sector move (EV/EBITDA and P/E) vs five-year medians, at the 30-Sep-2026 close
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s)), MID = D.peers.midcap;
const ALL = ['GALLANTT', ...SET, ...MID];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const mvMap = (ch, k, f, from) => Object.fromEntries(ALL.map(s => { const m = medFrom(s, ch, k, from); return [s, P[s]?.[f] && m ? (P[s][f] / m - 1) * 100 : null]; }));
const evMove = mvMap('evEbitda', 'EV Multiple', 'evEbitda', '2021-09-30'), peMove = mvMap('pe', 'Price to Earning', 'pe', '2021-09-30');
const evMoveB = mvMap('evEbitda', 'EV Multiple', 'evEbitda', BREAK);
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const SENSMV = { all: mvOf(SET), withMid: mvOf([...USED, ...MID]), mid: mvOf(MID), pe: mvOf(USED, peMove), brk: mvOf(USED, evMoveB) };
const shortName = s => ({ JSWSTEEL: 'JSW Steel', TATASTEEL: 'Tata Steel', JINDALSTEL: 'Jindal Steel', SAIL: 'SAIL', JSL: 'Jindal Stainless', LLOYDSME: 'Lloyds Metals', SARDAEN: 'Sarda Energy', GPIL: 'Godawari Power', SHYAMMETL: 'Shyam Metalics', GALLANTT: 'Gallantt Ispat' }[s] || s);

// 4) Multiples (nearest half-turn); P/E cross-check on EPS with the P/E move of the same set
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const POSTMULT = half(POST.med * (1 + SENSMV.brk / 100));
const epsBy = { 2021: R21.dilutedEps }; A.labels.forEach((l, i) => { epsBy[2000 + +l.slice(2, 4)] = A.eps[i]; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughEps = fy => { const pk = Math.max(...[fy - 1, fy - 2, fy - 3].map(y => epsBy[y] || 0)); return !(epsBy[fy] > 0) || epsBy[fy] < 0.5 * pk; };
const peRows = allWeekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsBy[fyOf(d)], t: troughEps(fyOf(d)) }));
const peKept = peRows.filter(r => !r.t), PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length };
const peTroughFy = [...new Set(peRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
const FM = forwardMedian('GALLANTT', M); // house function: reference

// Valuation outputs
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const nc27 = (SP.find(p => /Net cash/.test(p.name)) || {}).metric || 0;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const fwdPe = price / F.eps[1];
const r5 = v => Math.round(v / 5) * 5;
const atMult = (m, eb = ebSep, nc = nc27) => r5((eb * m + nc) / shares);

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, SC, ASOF, ASOF_TXT, FROM, BREAK, SH, ICD, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, A25, QS, b, price, shares, mcap, sep,
  evRows, evKept, OWN, POST, POSTMULT, evTroughFy, evByCal, netDebt26, evNow, fwdEvNow, fwdEv27, fwdEvSep, q26, opBy,
  SET, EXCL, USED, MID, PEERS, P, evMove, peMove, evMoveB, sectorMv, k, SENSMV, shortName, MULT,
  epsBy, peRows, PEOWN, peTroughFy, kPe, PEMULT, FM, BM, mv, SP, ebSep, epsSep, nc27, rating, buyBelow, sellAbove, fwdPe, r5, atMult };
