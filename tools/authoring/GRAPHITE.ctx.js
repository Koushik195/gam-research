// Graphite India initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD ======================================================================================================
// Primary: EV/EBITDA, the street's method (Emkay 13.5x Sep-27E EBITDA plus net cash plus the GrafTech stake; Jefferies
//   does not disclose): consolidated operating EBITDA on Sep-28E (½ FY28E + ½ FY29E) × one derived multiple, plus net
//   cash at Sep-27E (cash and investments at book less borrowings), plus the GrafTech stake re-marked to market less 20%
//   (PLAYBOOK §7c listed stake inside an operating company; it sits at book inside net cash, so the line is the difference).
// Multiple: own ONE-YEAR-FORWARD EV/EBITDA since 1-Apr-2021 on every weekly close plus the 30-Sep-2026 close.
//   EV = price × 19.538 cr shares + borrowings − cash − investments at the latest published March book (results public by
//   ~end-May); the Bengaluru land-sale cash (~Rs790 cr after tax, received from Aug-2023) is netted until the Mar-24 book.
//   EBITDA = next full year's operating EBITDA BEFORE inventory write-downs and their release (PLAYBOOK §4 one-offs, as
//   KANSAINER): GIL wrote inventory down to net realisable value by Rs292 cr in FY24 and released Rs215 cr in FY25 and
//   Rs66 cr in FY26, so reported EBITDA (FY25 Rs253 cr, FY26 Rs202 cr) overstates those years' spread earnings (Rs38 cr,
//   Rs136 cr). Trough years (forward EBITDA a loss or below half the best of the previous three): on that basis FY24, FY25
//   and FY26. On reported EBITDA only FY24 is a trough and the median is ~24x (sensitivity row, flagged).
// Sector move: the steel set of JSWSTEEL.ctx.js (HEG is the only listed electrode peer: below three, so the thin-peer rule
//   widens to the EAF-steel customers' set the brokers file GIL under): trailing EV/EBITDA at the 30-Sep-2026 close vs
//   five-year medians, excluding JINDALSTEL and LLOYDSME as distorted (the JSWSTEEL reasons). HEG alone, the window since
//   Apr-2025 and the reported-EBITDA median are sensitivity rows. Base = own median × (1 + move); bull = the larger of base
//   and own median; bear = own 25th percentile × (1 + move); nearest half-turn. P/E cross-check: same window, EPS before
//   exceptional items (FY24 land gain), trough years out, steel set's P/E move.
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GRAPHITE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GRAPHITE.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'GRAPHITE', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', BREAK = '2025-04-01', SH = 19.538;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const b = A.labels.length - 1, price = M.price.last, shares = F.shares, mcap = price * SH;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);

// 1) Revenue build (segments) vs the model's one line
const RB = ASJ.revenueBuild, bld = F.years.map((y, i) => ({ y, ge: RB.ge[i], st: RB.steel[i], ot: RB.others[i], sum: RB.ge[i] + RB.steel[i] + RB.others[i], model: F.sales[i] }));
bld.forEach(r => { if (Math.abs(r.sum / r.model - 1) > 0.002) throw new Error(`GRAPHITE build check failed ${r.y}: build ${r.sum} vs model ${n0(r.model)}`); });

// 2) Own one-year-forward EV/EBITDA (every weekly close + the 30-Sep close) from 1-Apr-2021
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'];
const opRep = {}, opAdj = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opRep[+p.slice(-4)] = opAdj[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
SA.forEach(a => { opAdj[2000 + +a.fy.slice(2)] = a.ebitdaAdj; });
F.years.forEach((y, i) => { opRep[2000 + +y.slice(2, 4)] = opAdj[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p.slice(-4) <= '2026') bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p] }; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsYear = d => (d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const extraCash = d => (d >= '2023-08-07' && bsYear(d) < 2024 ? 790 : 0); // Bengaluru land proceeds after tax, before the Mar-24 book
const trough = op => fy => { const pk = Math.max(op[fy - 1], op[fy - 2], op[fy - 3]); return !(op[fy] > 0) || op[fy] < 0.5 * pk; };
const tAdj = trough(opAdj), tRep = trough(opRep);
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF).concat([[ASOF, CL.GRAPHITE]]);
const evRows = weekly.map(([d, p]) => { const q = bsBy[bsYear(d)], fy = fyOf(d), ev = p * SH + q.debt - q.cash - q.inv - extraCash(d); return { d, fy, p, ev, m: ev / opAdj[fy], mRep: ev / opRep[fy], t: tAdj(fy), tRep: tRep(fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, min: Math.min(...evVals), max: Math.max(...evVals) };
const REP = { med: pct(evRows.filter(r => !r.tRep).map(r => r.mRep), 0.5), n: evRows.filter(r => !r.tRep).length };
const brk = evKept.filter(r => r.d >= BREAK), BRK = { med: pct(brk.map(r => r.m), 0.5), n: brk.length };
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), medRep: medOf(evRows.filter(r => r.fy === fy).map(r => r.mRep)), eb: opAdj[fy], ebRep: opRep[fy], trough: tAdj(fy), n: evRows.filter(r => r.fy === fy).length }]));
const q26 = bsBy[2026], netCash26 = q26.cash + q26.inv - q26.debt, evNow = mcap - netCash26;
const fwdEvNow = evNow / F.ebitda[1], fwdEv27 = evNow / F.ebitda[0], fwdEvSep = evNow / sep(F.ebitda);

// 3) Sector move (EV/EBITDA and P/E) vs five-year medians at the 30-Sep-2026 close; same-window and HEG sensitivities
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s)), CLOSE = D.peers.close;
const ALL = ['GRAPHITE', ...SET, ...CLOSE];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const mvMap = (ch, k, f, from) => Object.fromEntries(ALL.map(s => { const m = medFrom(s, ch, k, from); return [s, P[s]?.[f] && m ? (P[s][f] / m - 1) * 100 : null]; }));
const evMove = mvMap('evEbitda', 'EV Multiple', 'evEbitda', '2021-09-30'), peMove = mvMap('pe', 'Price to Earning', 'pe', '2021-09-30');
const evMoveB = mvMap('evEbitda', 'EV Multiple', 'evEbitda', BREAK);
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const SENSMV = { all: mvOf(SET), heg: evMove.HEGAM, withHeg: mvOf([...USED, ...CLOSE]), pe: mvOf(USED, peMove), brk: mvOf(USED, evMoveB) };
const shortName = s => ({ JSWSTEEL: 'JSW Steel', TATASTEEL: 'Tata Steel', JINDALSTEL: 'Jindal Steel', SAIL: 'SAIL', JSL: 'Jindal Stainless', LLOYDSME: 'Lloyds Metals', HEGAM: 'HEG', GRAPHITE: 'Graphite India' }[s] || s);

// 4) Multiples (nearest half-turn); P/E cross-check on EPS before exceptional items
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const pfe = S.schedules['profit-loss']['Net Profit'];
const epsBy = {}; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = (pfe['Profit for EPS'][p] - (pfe['Exceptional items AT'][p] || 0)) / SH; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughEps = fy => { const pk = Math.max(epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]); return !(epsBy[fy] > 0) || epsBy[fy] < 0.5 * pk; };
const peRows = weekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsBy[fyOf(d)], t: troughEps(fyOf(d)) }));
const peKept = peRows.filter(r => !r.t), PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length };
const peTroughFy = [...new Set(peRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
const FM = forwardMedian('GRAPHITE', M); // house function on Screener's reported EPS: reference only

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const nc27 = (SP.find(p => /Net cash/.test(p.name)) || {}).metric || 0, GT = C.investments.graftech, GTADJ = Math.round(GT.emkayValue15Sep * 0.8 - GT.bookMar26);
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));
const fwdPe = price / F.eps[1];
const r5 = v => Math.round(v / 5) * 5;
const atMult = (m, eb = ebSep, nc = nc27) => r5((eb * m + nc + GTADJ) / shares);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, BREAK, SH, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, QS, Q1, b, price, shares, mcap, sep, ix,
  RB, bld, opRep, opAdj, evRows, evKept, OWN, REP, BRK, evTroughFy, evByFy, netCash26, evNow, fwdEvNow, fwdEv27, fwdEvSep, q26,
  SET, EXCL, USED, CLOSE, PEERS, P, evMove, peMove, evMoveB, sectorMv, k, SENSMV, shortName, MULT,
  epsBy, peRows, PEOWN, peTroughFy, kPe, PEMULT, FM, BM, mv, SP, ebSep, epsSep, nc27, GT, GTADJ, rating, buyBelow, sellAbove, ST, medTp, fwdPe, r5, atMult };
