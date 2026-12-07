// Dalmia Bharat initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
// Method and peer set match ULTRACEMCO.ctx.js (the cement house set), as SHREECEM and JKCEMENT did: EV/EBITDA on Sep-28E;
// own one-year-forward EV/EBITDA median since Apr-2021 (trough years out under the §4 rule on EBITDA) × the cement sector's
// EV/EBITDA move vs five-year medians. Set: ULTRACEMCO, SHREECEM, JKCEMENT, RAMCOCEM, NUVOCO, JKLAKSHMI, BIRLACORPN,
// HEIDELBERG, STARCEMENT (Dalmia itself excluded; UltraTech and JK Cement included); AMBUJACEM, ACC, ORIENTCEM (Adani
// restructuring) and INDIACEM (UltraTech subsidiary) excluded; JSWCEMENT has no five-year history.
// EV = price × 18.76 cr shares + Screener borrowings incl. leases − cash − investments (incl. IEX and Dalmia Sugar at fair
// value) + minorities, at the latest published balance sheet (FY results public by ~end-May). From 29-May-2026 (central
// India assets bought for EV ₹2,850 cr) the Mar-26 net debt is moved up by the company-reported rise in net debt to Jun-26
// (₹1,428 → ₹4,431 cr), so that EV and forward EBITDA (which includes the new plants) are on the same footing.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { buildOf } = require('./DALBHARAT.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DALBHARAT', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DALBHARAT.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'DALBHARAT', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const SH = 18.7565953; // 18,75,65,953 shares (AR FY26 note 15); 18,75,47,629 at Apr-2024 (equity capital ₹37-38 cr since 2021)
const JAL_DATE = '2026-05-29', JAL_ND = C.netDebtHistory['Jun-26'] - C.netDebtHistory['Mar-26']; // +₹3,003 cr
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const price = M.price.last, shares = F.shares, mcap = price * SH;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);

// 1) Cement build (volume × revenue per tonne; volume × EBITDA per tonne) vs the model
const CB = AS.cementBuild, B0 = buildOf(CB);
const bld = F.years.map((y, i) => ({ y, vol: CB.volume[i], nsr: CB.nsr[i], ept: CB.ebitdaPerTonne[i], rev: B0[i].rev, ebitda: B0[i].ebitda, mRev: F.seg.cement.revenue[i], mE: F.seg.cement.adjEbitda[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.ebitda - 1) > 0.005 || Math.abs(F.ebitda[ix(r.y)] / r.ebitda - 1) > 0.005) throw new Error(`DALBHARAT build check failed ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.ebitda)}`); });
const EPT = Object.fromEntries(SA.map(a => [a.fy, a.ebitdaPerT]));

// 2) Own one-year-forward EV/EBITDA since Apr-2021 (every weekly close + the 30-Sep close), trough years left out
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], sbs = S.schedules['balance-sheet'];
const cashS = sbs['Other Assets']['Cash Equivalents'], nciS = sbs['Other Liabilities']['Non controlling int'];
const opBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p], nci: nciS[p] || 0 }; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const ndAt = d => { const q = bsAt(d); return q.debt - q.cash - q.inv + (d >= JAL_DATE ? JAL_ND : 0); };
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF).concat([[ASOF, CL.DALBHARAT]]);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * SH + ndAt(d) + q.nci; return { d, fy, p, ev, m: ev / opBy[fy], t: troughEb(fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, all: pct(evRows.map(r => r.m), 0.5) };
const winMed = from => pct(evKept.filter(r => r.d >= from).map(r => r.m), 0.5);
const OWN_POST = winMed('2024-04-01'), OWN_12M = winMed('2025-10-01'); // regime-break sensitivity rows (1-Dec decision)
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, trough: troughEb(fy) }]));
const evNow = evRows[evRows.length - 1];
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv, ndNow = netDebt26 + JAL_ND, NCI = q26.nci;
const evCoreNow = mcap + ndNow + NCI;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);

// 3) Sector move (EV/EBITDA and P/E) vs five-year medians, at the 30-Sep-2026 close
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s));
const PE_EXCL = Object.keys(D.peers.pe.excluded), USED_PE = USED.filter(s => !PE_EXCL.includes(s));
const ALL = ['DALBHARAT', ...SET];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const med5 = (sym, ch, k) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]));
const EVMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const PEMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const evMove = Object.fromEntries(ALL.map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const peMove = Object.fromEntries(ALL.map(s => [s, P[s]?.pe && PEMED5[s] ? (P[s].pe / PEMED5[s] - 1) * 100 : null]));
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const BIG = ['ULTRACEMCO', 'SHREECEM', 'JKCEMENT', 'RAMCOCEM'];
const SENSMV = { exUltra: mvOf(USED.filter(s => s !== 'ULTRACEMCO')), withAdani: mvOf([...USED, 'AMBUJACEM', 'ACC']), big: mvOf(BIG), eastSouth: mvOf(['ULTRACEMCO', 'SHREECEM', 'RAMCOCEM', 'NUVOCO', 'STARCEMENT']), pe: mvOf(USED_PE, peMove), peAll: mvOf(USED, peMove) };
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
const FM = forwardMedian('DALBHARAT', M); // house function on Screener's reported EPS: reference

// 5) Listed stakes not consolidated (FVOCI, inside investments at Mar-26 fair value): IEX and Dalmia Bharat Sugar
const stake = (label, sym, sh, book, pctTxt) => { const px = CL[sym], mv = sh * px; return { label, sym, shares: sh, book, pct: pctTxt, px, mv, adj: { base: Math.round(mv * 0.8 - book), bull: Math.round(mv - book), bear: Math.round(mv * 0.7 - book) } }; };
const STAKES = [stake('IEX', 'IEX', C.fy26.iexShares / 1e7, C.fy26.iexFairValue, '10.8%'), stake('Dalmia Bharat Sugar', 'DALMIASUG', C.fy26.dalmiaSugarShares / 1e7, C.fy26.dalmiaSugarFairValue, null)];

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const ndPart = SP.find(p => /net debt/.test(p.name)), nd27 = ndPart ? -ndPart.metric : 0;
const stakeAdj = STAKES.reduce((s, x) => s + x.adj.base, 0);
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));
const fwdPe = price / F.eps[1];
const atMult = (m, eb = ebSep) => Math.round((eb * m - nd27 - NCI + stakeAdj) / shares / 10) * 10;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, SH, JAL_ND, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, QS, Q1, price, shares, mcap, sep, ix,
  CB, bld, EPT, evRows, evKept, OWN, OWN_POST, OWN_12M, evTroughFy, evByFy, evNow, netDebt26, ndNow, evCoreNow, fwdEvNow, fwdEv27, fwdEvSep, NCI,
  SET, EXCL, USED, USED_PE, PE_EXCL, BIG, PEERS, P, EVMED5, PEMED5, evMove, peMove, sectorMv, k, SENSMV, shortName, MULT,
  epsBy, peRows, PEOWN, peTroughFy, kPe, PEMULT, FM, STAKES, stakeAdj, BM, mv, SP, ebSep, epsSep, nd27, rating, buyBelow, sellAbove, ST, medTp, fwdPe, atMult };
