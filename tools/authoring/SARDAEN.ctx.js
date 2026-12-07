// Sarda Energy & Minerals initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD (construction as in JSWSTEEL.ctx.js / JSL.ctx.js) ==================================================
// Primary: EV/EBITDA, the way the only verifiable broker note values Sarda (HDFC Securities, 11x FY28E, consolidated):
//   consolidated EBITDA on Sep-28E (½ FY28E + ½ FY29E, Screener basis = sum of segment EBITDA less the other-income
//   bridge) × one derived multiple, plus net cash at Sep-27E (cash and investments at book less borrowings incl. leases;
//   loans to related parties not counted), less minorities at book (₹106 cr).
// Multiple: own ONE-YEAR-FORWARD EV/EBITDA since Apr-2021 on every weekly close plus the 30-Sep-2026 close. EV = price ×
//   35.24 cr shares (Screener prices are adjusted for the Aug-2023 10-for-1 split) + borrowings − cash − investments at the
//   latest published book (FY results public by ~end-May); EBITDA = next full year's consolidated operating profit
//   (Screener; our FY27E/FY28E for recent dates). Trough years: forward EBITDA below half the highest of the previous
//   three (none). REGIME BREAK: the SKS Power deal (600 MW, closed 21-Aug-2024) turned a steel and ferro-alloy company into
//   one that earns two-thirds of EBITDA from power, and the multiple went from 3-7x to 8-10x. It is not a turnaround (no
//   loss or near-zero EPS before), so per the GAM decision of 1-Dec-2026 we publish on the rule as written and show the
//   post-deal window (since 1-Sep-2024) × the peers' move over the same window as a sensitivity row, flagged in the report.
// Sector move: EV/EBITDA analogue of the house factor: peers' trailing EV/EBITDA at the 30-Sep-2026 close vs their
//   five-year medians (Screener, from 30-Sep-2021, positive values). Set = steel + power, because Sarda is both: the steel
//   set of JSWSTEEL.ctx.js (JSWSTEEL, TATASTEEL, SAIL, JSL usable; JINDALSTEL and LLOYDSME excluded as distorted, the
//   JSWSTEEL reasons) plus NTPC, JSWENERGY, CESC. Base = median of all seven usable names; steel-only and power-only are
//   sensitivity rows. Base = own median × (1 + move); bull = own median or base if larger; bear = own 25th percentile ×
//   (1 + move); nearest half-turn. P/E cross-check: same construction on EPS with the P/E move of the same set.
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SARDAEN', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SARDAEN.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'SARDAEN', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', BREAK = '2024-09-01', SHARES = 35.24;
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

// 1) Segment build vs the model (sum of segments less the bridge = EBITDA on Screener's basis)
const SEGK = ['power', 'steel', 'ferro'];
const segE = i => SEGK.reduce((s, k) => s + F.seg[k].adjEbitda[i], 0);
F.years.forEach((y, i) => { if (Math.abs(segE(i) + F.unalloc[i] - F.ebitda[i]) > 1) throw new Error(`SARDAEN build check failed ${y}`); });
const segSep = Object.fromEntries(SEGK.map(k => [k, sep(F.seg[k].adjEbitda)]));
const powerShare = F.years.map((_, i) => F.seg.power.adjEbitda[i] / segE(i) * 100);

// 2) Own one-year-forward EV/EBITDA since Apr-2021 (every weekly close + the 30-Sep close)
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'];
const opBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p.slice(-4) <= '2026') bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p] }; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF).concat([[ASOF, CL.SARDAEN]]);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * SHARES + q.debt - q.cash - q.inv; return { d, fy, p, ev, m: ev / opBy[fy], t: troughEb(fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length };
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy] }]));
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv, evCoreNow = mcap + netDebt26;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0];
const postRows = evKept.filter(r => r.d >= BREAK), POST = { med: pct(postRows.map(r => r.m), 0.5), p25: pct(postRows.map(r => r.m), 0.25), n: postRows.length };
const preRows = evKept.filter(r => r.d < BREAK), PRE = { med: pct(preRows.map(r => r.m), 0.5), n: preRows.length };

// 3) Sector move (EV/EBITDA and P/E) vs five-year medians, and vs medians since the break, at the 30-Sep-2026 close
const STEEL = D.peers.steel, POWER = D.peers.power, EXCL = Object.keys(D.peers.excluded);
const USED_S = STEEL.filter(s => !EXCL.includes(s)), USED = [...USED_S, ...POWER], ALL = ['SARDAEN', ...STEEL, ...POWER];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const mvMap = (ch, k, f, from) => Object.fromEntries(ALL.map(s => { const m = medFrom(s, ch, k, from); return [s, P[s]?.[f] && m ? (P[s][f] / m - 1) * 100 : null]; }));
const evMove = mvMap('evEbitda', 'EV Multiple', 'evEbitda', '2021-09-30'), peMove = mvMap('pe', 'Price to Earning', 'pe', '2021-09-30');
const evMoveB = mvMap('evEbitda', 'EV Multiple', 'evEbitda', BREAK);
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const SENSMV = { steel: mvOf(USED_S), power: mvOf(POWER), all: mvOf([...STEEL, ...POWER]), pe: mvOf(USED, peMove), post: mvOf(USED, evMoveB) };
const shortName = s => ({ JSWSTEEL: 'JSW Steel', TATASTEEL: 'Tata Steel', JINDALSTEL: 'Jindal Steel', SAIL: 'SAIL', JSL: 'Jindal Stainless', LLOYDSME: 'Lloyds Metals', NTPC: 'NTPC', JSWENERGY: 'JSW Energy', CESC: 'CESC', SARDAEN: 'Sarda Energy' }[s] || s);

// 4) Multiples (nearest half-turn); P/E cross-check on Screener EPS with the P/E move of the same set
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const kB = 1 + SENSMV.post / 100, POSTMULT = half(POST.med * kB), POSTBEAR = half(POST.p25 * kB);
const epsBy = {}; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughEps = fy => { const pk = Math.max(epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]); return !(epsBy[fy] > 0) || epsBy[fy] < 0.5 * pk; };
const peRows = weekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsBy[fyOf(d)], t: troughEps(fyOf(d)) }));
const peKept = peRows.filter(r => !r.t), PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length };
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
const FM = forwardMedian('SARDAEN', M); // house function: reference

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const nc27 = SP.find(p => /Net cash/.test(p.name)).metric, MINOR = 106;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));
const fwdPe = price / F.eps[1];
const r5 = v => Math.round(v / 5) * 5;
const atMult = (m, eb = ebSep, nc = nc27) => r5((eb * m + nc - MINOR) / shares);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, BREAK, SHARES, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, QS, Q1, b, price, shares, mcap, sep, ix,
  SEGK, segE, segSep, powerShare, evRows, evKept, OWN, POST, PRE, POSTMULT, POSTBEAR, kB, evTroughFy, evByFy, netDebt26, evCoreNow, fwdEvNow, fwdEv27, q26,
  STEEL, POWER, EXCL, USED, USED_S, PEERS, P, evMove, peMove, evMoveB, sectorMv, k, SENSMV, shortName, MULT,
  epsBy, peRows, PEOWN, kPe, PEMULT, FM, BM, mv, SP, ebSep, epsSep, nc27, MINOR, rating, buyBelow, sellAbove, ST, medTp, fwdPe, r5, atMult };
