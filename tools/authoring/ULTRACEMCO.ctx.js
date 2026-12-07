// UltraTech Cement initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== CEMENT PEER SET AND METHOD (set here first; GRASIM, AMBUJACEM, SHREECEM, JKCEMENT, DALBHARAT, ACC, RAMCOCEM, =====
// =====  JSWCEMENT, NUVOCO and later cement names should match) ===================================================
// Primary method: EV/EBITDA, the way the street values Indian cement (EV/EBITDA on FY28E; some brokers cross-check on
//   EV per tonne of capacity): consolidated EBITDA on Sep-28E (½ FY28E + ½ FY29E, Screener basis: operating profit before
//   other income) × one derived multiple, less net debt at Sep-27E (borrowings incl. leases − cash − investments at book),
//   less minorities at book, plus/minus listed stakes that are not consolidated at market less 20% (PLAYBOOK §7c), net of
//   their book value already inside net debt.
// Multiple: own ONE-YEAR-FORWARD EV/EBITDA since Apr-2021 on every weekly close plus the 30-Sep-2026 NSE close. EV = price ×
//   shares on that date + borrowings incl. leases − cash − investments + minorities, all at the latest published balance sheet
//   (FY results public by ~end-May); EBITDA = the next full year's consolidated operating profit (Screener; our FY27E/FY28E
//   for recent dates). Trough years left out: forward EBITDA below half the highest of the previous three years (the §4 rule
//   on EBITDA). Cement troughs are shallow: UltraTech's worst year, FY23 (fuel-cost spike), was 8% below FY21-22, so no year
//   is left out; a cement name whose EBITDA halved (e.g. RAMCOCEM, NUVOCO in FY23-25) must apply the rule to its own history.
// Sector move: EV/EBITDA analogue of the house factor: each peer's trailing EV/EBITDA at the 30-Sep-2026 close vs its own
//   five-year median (Screener, from 30-Sep-2021, positive values; tools/authoring/sector-factor.js --metric ev), median of
//   the cement set: SHREECEM, DALBHARAT, JKCEMENT, RAMCOCEM, NUVOCO, JKLAKSHMI, BIRLACORPN, HEIDELBERG, STARCEMENT
//   (listed cement makers with five years of Screener history), EXCLUDING the company itself and distorted peers:
//   AMBUJACEM and ACC (Adani took control in Sep-2022 and has since folded Sanghi, Penna and Orient into Ambuja and set out
//   to merge ACC into it: their EV and EBITDA bases change with each step), ORIENTCEM (acquired by Ambuja, being merged),
//   INDIACEM (UltraTech's own subsidiary since Dec-2024), JSWCEMENT (listed Aug-2025: no five-year history). Penna and
//   Sanghi are no longer listed. Each cement report excludes itself from this set. Sensitivity rows: the full set incl.
//   Ambuja/ACC, and the P/E-based move. Base = own median × (1 + move); bull = the own median (no sector move) or base if
//   larger; bear = own 25th percentile × (1 + move); nearest half-turn. P/E cross-check: same construction on EPS to owners,
//   P/E move excluding names whose trailing EPS is trough-depressed (RAMCOCEM, NUVOCO).
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ULTRACEMCO', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ULTRACEMCO.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ULTRACEMCO', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
// Shares: 28,86,92,005 before the Kesoram allotment (scheme record date 13-Mar-2025), 29,46,79,171 at Mar-26 (AR FY26 note 15)
const SH_OLD = 28.8692005, SH_NEW = 29.4679171, KESORAM_DATE = '2025-03-15';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const price = M.price.last, shares = F.shares, mcap = price * SH_NEW;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);

// 1) Cement build (volume × revenue per tonne; volume × EBITDA per tonne) vs the model
const CB = AS.cementBuild, bld = F.years.map((y, i) => ({ y, vol: CB.volume[i], nsr: CB.nsr[i], ept: CB.ebitdaPerTonne[i], rev: CB.volume[i] * CB.nsr[i] / 10, ebitda: CB.volume[i] * CB.ebitdaPerTonne[i] / 10, mRev: F.seg.cement.revenue[i], mE: F.seg.cement.adjEbitda[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.ebitda - 1) > 0.005 || Math.abs(F.ebitda[ix(r.y)] / r.ebitda - 1) > 0.005) throw new Error(`ULTRACEMCO build check failed ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.ebitda)}`); });
const EPT = Object.fromEntries(SA.map(a => [a.fy, a.ebitdaPerT]));
const eptAvg = k => { const v = k.map(f => EPT[f]); return v.reduce((s, x) => s + x, 0) / v.length; };

// 2) Own one-year-forward EV/EBITDA since Apr-2021 (every weekly close + the 30-Sep close), trough years left out
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], sbs = S.schedules['balance-sheet'];
const cashS = sbs['Other Assets']['Cash Equivalents'], nciS = sbs['Other Liabilities']['Non controlling int'];
const opBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p], nci: nciS[p] || 0 }; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const shAt = d => (d >= KESORAM_DATE ? SH_NEW : SH_OLD);
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF).concat([[ASOF, CL.ULTRACEMCO]]);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * shAt(d) + q.debt - q.cash - q.inv + q.nci; return { d, fy, p, ev, m: ev / opBy[fy], t: troughEb(fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, all: pct(evRows.map(r => r.m), 0.5) };
const OWN_POST = pct(evKept.filter(r => r.d >= '2024-04-01').map(r => r.m), 0.5); // sensitivity: since the acquisition phase
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, trough: troughEb(fy) }]));
const evNow = evRows[evRows.length - 1];
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv;
const evCoreNow = mcap + netDebt26 + q26.nci;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);

// 3) Sector move (EV/EBITDA and P/E) vs five-year medians, at the 30-Sep-2026 close
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s));
const PE_EXCL = Object.keys(D.peers.pe.excluded), USED_PE = USED.filter(s => !PE_EXCL.includes(s));
const ALL = ['ULTRACEMCO', ...SET];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const med5 = (sym, ch, k) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]));
const EVMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const PEMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const evMove = Object.fromEntries(ALL.map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const peMove = Object.fromEntries(ALL.map(s => [s, P[s]?.pe && PEMED5[s] ? (P[s].pe / PEMED5[s] - 1) * 100 : null]));
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const BIG = ['SHREECEM', 'DALBHARAT', 'JKCEMENT', 'RAMCOCEM'];
const SENSMV = { all: mvOf(SET.filter(s => s !== 'INDIACEM')), withAdani: mvOf([...USED, 'AMBUJACEM', 'ACC']), big: mvOf(BIG), pe: mvOf(USED_PE, peMove), peAll: mvOf(USED, peMove) };
const shortName = s => ({ ULTRACEMCO: 'UltraTech', AMBUJACEM: 'Ambuja', ACC: 'ACC', SHREECEM: 'Shree Cement', DALBHARAT: 'Dalmia Bharat', JKCEMENT: 'JK Cement', RAMCOCEM: 'Ramco', NUVOCO: 'Nuvoco', JKLAKSHMI: 'JK Lakshmi', BIRLACORPN: 'Birla Corp', HEIDELBERG: 'Heidelberg', STARCEMENT: 'Star Cement', ORIENTCEM: 'Orient Cement', INDIACEM: 'India Cements' }[s] || s);

// 4) Multiples (nearest half-turn); P/E cross-check on EPS to owners (every weekly close) with the P/E move
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const epsBy = {}; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughEps = fy => { const pk = Math.max(epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]); return !(epsBy[fy] > 0) || epsBy[fy] < 0.5 * pk; };
const peRows = weekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsBy[fyOf(d)], t: troughEps(fyOf(d)) }));
const peKept = peRows.filter(r => !r.t), PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length, all: pct(peRows.map(r => r.m), 0.5) };
const peTroughFy = [...new Set(peRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
const FM = forwardMedian('ULTRACEMCO', M); // house function on Screener's reported EPS: reference

// 5) Listed stake not consolidated: Star Cement (AR FY26 note 5: 3,40,27,714 shares, FVOCI ₹692.46 cr at Mar-26)
const STAR = { sym: 'STARCEMENT', shares: 3.4027714, book: 692.46 };
STAR.mv = STAR.shares * CL.STARCEMENT; STAR.adj = { base: Math.round(STAR.mv * 0.8 - STAR.book), bull: Math.round(STAR.mv - STAR.book), bear: Math.round(STAR.mv * 0.7 - STAR.book) };
const NCI = q26.nci;

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const ndPart = SP.find(p => /net debt/.test(p.name)), nd27 = ndPart ? -ndPart.metric : 0;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), POSTQ1 = ST.filter(s => s.date >= '2026-07-20'), medPost = POSTQ1.length ? medOf(POSTQ1.map(s => s.tp)) : null;
const fwdPe = price / F.eps[1];
const perShare = cr => cr / shares;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, SH_OLD, SH_NEW, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, QS, Q1, price, shares, mcap, sep, ix,
  CB, bld, EPT, eptAvg, evRows, evKept, OWN, OWN_POST, evTroughFy, evByFy, evNow, netDebt26, evCoreNow, fwdEvNow, fwdEv27, fwdEvSep, q26,
  SET, EXCL, USED, USED_PE, PE_EXCL, BIG, PEERS, P, EVMED5, PEMED5, evMove, peMove, sectorMv, k, SENSMV, shortName, MULT,
  epsBy, peRows, PEOWN, peTroughFy, kPe, PEMULT, FM, STAR, NCI, BM, mv, SP, ebSep, epsSep, nd27, rating, buyBelow, sellAbove, ST, medTp, POSTQ1, medPost, fwdPe, perShare };
