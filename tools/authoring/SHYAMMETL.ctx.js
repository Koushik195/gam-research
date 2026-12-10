// Shyam Metalics and Energy initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD (steel construction as in JSWSTEEL.ctx.js; mid-cap handling as in SARDAEN.ctx.js) ====================
// Primary: EV/EBITDA, the way every broker that discloses a method values Shyam (JM Financial 7.5x FY28E; ICICI Securities
//   7.0x FY28E; Nuvama 6.5x FY27E; Jefferies ~10x FY27E): consolidated operating EBITDA on Sep-28E (½ FY28E + ½ FY29E,
//   Screener basis, the sum of our six product lines) × one derived multiple, plus net cash at Sep-27E (cash and
//   investments at book less borrowings incl. leases), less minorities at book (Rs834 cr, almost all Ramsarup's 40%).
// Multiple: own ONE-YEAR-FORWARD EV/EBITDA on every weekly close plus the 30-Sep-2026 close. Window: listed 24-Jun-2021,
//   so the IPO months are skipped (PLAYBOOK §7c, recently listed) and the window starts on 1-Oct-2021, the same window as
//   the peers' five-year medians (from 30-Sep-2021); the since-listing median is a sensitivity row. EV = price × shares
//   (25.51 cr until the QIP of 10-Jan-2024, 27.91 cr after) + borrowings − cash − investments at the latest published
//   March book (results public by ~end-May) + minorities at book (from Mar-23); IPO cash (Rs657 cr) is netted until the
//   Mar-22 book is out, QIP cash (Rs1,385 cr) until the Mar-24 book is out. EBITDA = next full fiscal year's operating
//   profit (Screener; our FY27E/FY28E for recent dates). Trough years: forward EBITDA below half the best of the previous
//   three: none.
// Sector move: EV/EBITDA analogue of the house factor: peers' trailing EV/EBITDA at the 30-Sep-2026 close vs their
//   five-year medians (Screener, from 30-Sep-2021, positive values). Set = the steel set of JSWSTEEL.ctx.js: JSWSTEEL,
//   TATASTEEL, SAIL, JSL usable; JINDALSTEL and LLOYDSME excluded as distorted (the JSWSTEEL reasons). Mid-cap integrated
//   names (SARDAEN, GPIL) are a sensitivity row. Base = own median × (1 + move); bull = the larger of base and own median;
//   bear = own 25th percentile × (1 + move); nearest half-turn. P/E cross-check: same window and construction on EPS to
//   owners with the P/E move of the same set (FY23 is a trough year on EPS and is left out).
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SHYAMMETL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SHYAMMETL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'SHYAMMETL', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2021-06-24', FROM = '2021-10-01', QIP = '2024-01-10';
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

// 1) Product-line build vs the model (the six lines add to operating EBITDA; no bridge)
const SEGK = ['carbon', 'crm', 'ss', 'alloys', 'al', 'oth'];
const SEGN = { carbon: 'Carbon steel', crm: 'CRM / coated', ss: 'Stainless steel', alloys: 'Specialty alloys', al: 'Aluminium', oth: 'Power, wagons, others' };
const segE = i => SEGK.reduce((s, k) => s + F.seg[k].adjEbitda[i], 0);
F.years.forEach((y, i) => { if (Math.abs(segE(i) + F.unalloc[i] - F.ebitda[i]) > 1) throw new Error(`SHYAMMETL build check failed ${y}`); });
const segSep = Object.fromEntries(SEGK.map(k => [k, sep(F.seg[k].adjEbitda)]));
const vaShare = i => (1 - F.seg.carbon.adjEbitda[i] / segE(i)) * 100; // EBITDA outside carbon steel
const vaShare26 = (1 - A26.carbonEbitda / A26.ebitdaScreener) * 100;

// 2) Own one-year-forward EV/EBITDA (every weekly close + the 30-Sep close), from 1-Oct-2021 (IPO months skipped)
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'];
const NCI = { 2023: C.nci.Mar23, 2024: C.nci.Mar24, 2025: C.nci.Mar25, 2026: C.nci.Mar26 };
const opBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p.slice(-4) <= '2026') bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p], nci: NCI[+p.slice(-4)] || 0 }; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsYear = d => (d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const shAt = d => (d >= QIP ? 27.91 : 25.51);
const extraCash = d => (bsYear(d) < 2022 ? 657 : 0) + (d >= QIP && bsYear(d) < 2024 ? 1385 : 0); // proceeds not yet in the published book
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const allWeekly = S.charts.price.Price.filter(([d]) => d >= LISTED && d < ASOF).concat([[ASOF, CL.SHYAMMETL]]);
const evRow = ([d, p]) => { const q = bsBy[bsYear(d)], fy = fyOf(d), ev = p * shAt(d) + q.debt - q.cash - q.inv + q.nci - extraCash(d); return { d, fy, p, ev, m: ev / opBy[fy], t: troughEb(fy) }; };
const evAll = allWeekly.map(evRow), evRows = evAll.filter(r => r.d >= FROM);
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, min: Math.min(...evVals), max: Math.max(...evVals) };
const SINCE_LIST = { med: pct(evAll.filter(r => !r.t).map(r => r.m), 0.5), n: evAll.length };
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy] }]));
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv, evCoreNow = mcap + netDebt26 + q26.nci;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);
const last2y = evKept.filter(r => r.d >= '2024-10-01'), L2 = { med: pct(last2y.map(r => r.m), 0.5), n: last2y.length };

// 3) Sector move (EV/EBITDA and P/E) vs five-year medians, at the 30-Sep-2026 close
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s)), MID = D.peers.midcap;
const ALL = ['SHYAMMETL', ...SET, ...MID];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const mvMap = (ch, k, f, from) => Object.fromEntries(ALL.map(s => { const m = medFrom(s, ch, k, from); return [s, P[s]?.[f] && m ? (P[s][f] / m - 1) * 100 : null]; }));
const evMove = mvMap('evEbitda', 'EV Multiple', 'evEbitda', '2021-09-30'), peMove = mvMap('pe', 'Price to Earning', 'pe', '2021-09-30');
const evMoveL = mvMap('evEbitda', 'EV Multiple', 'evEbitda', '2021-06-24');
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const SENSMV = { all: mvOf(SET), withMid: mvOf([...USED, ...MID]), mid: mvOf(MID), pe: mvOf(USED, peMove), list: mvOf(USED, evMoveL) };
const shortName = s => ({ JSWSTEEL: 'JSW Steel', TATASTEEL: 'Tata Steel', JINDALSTEL: 'Jindal Steel', SAIL: 'SAIL', JSL: 'Jindal Stainless', LLOYDSME: 'Lloyds Metals', SARDAEN: 'Sarda Energy', GPIL: 'Godawari Power', SHYAMMETL: 'Shyam Metalics' }[s] || s);

// 4) Multiples (nearest half-turn); P/E cross-check on EPS to owners with the P/E move of the same set
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const epsBy = {}; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughEps = fy => { const pk = Math.max(epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]); return !(epsBy[fy] > 0) || epsBy[fy] < 0.5 * pk; };
const peRows = allWeekly.filter(([d]) => d >= FROM).map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsBy[fyOf(d)], t: troughEps(fyOf(d)) }));
const peKept = peRows.filter(r => !r.t), PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length, all: pct(peRows.map(r => r.m), 0.5) };
const peTroughFy = [...new Set(peRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
const FM = forwardMedian('SHYAMMETL', M); // house function: reference

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const nc27 = (SP.find(p => /Net cash/.test(p.name)) || {}).metric || 0, MINOR = C.nci.Mar26;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), POSTQ1 = ST.filter(s => s.date >= '2026-07-21'), medPost = medOf(POSTQ1.map(s => s.tp));
const fwdPe = price / F.eps[1];
const r5 = v => Math.round(v / 5) * 5;
const atMult = (m, eb = ebSep, nc = nc27) => r5((eb * m + nc - MINOR) / shares);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, QIP, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, QS, Q1, b, price, shares, mcap, sep, ix,
  SEGK, SEGN, segE, segSep, vaShare, vaShare26, evRows, evAll, evKept, OWN, SINCE_LIST, L2, evTroughFy, evByFy, netDebt26, evCoreNow, fwdEvNow, fwdEv27, fwdEvSep, q26,
  SET, EXCL, USED, MID, PEERS, P, evMove, peMove, evMoveL, sectorMv, k, SENSMV, shortName, MULT,
  epsBy, peRows, PEOWN, peTroughFy, kPe, PEMULT, FM, BM, mv, SP, ebSep, epsSep, nc27, MINOR, rating, buyBelow, sellAbove, ST, medTp, POSTQ1, medPost, fwdPe, r5, atMult };
