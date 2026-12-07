// JSW Cement initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
// Method and peer set follow ULTRACEMCO.ctx.js (the cement house set): EV/EBITDA on Sep-28E. JSW Cement listed on
// 14-Aug-2025, so the recently-listed rule applies (PLAYBOOK §7c; HYUNDAI, HDBFS, ANTHEM): own one-year-forward EV/EBITDA
// median over the 12 months from 1-Oct-2025 (IPO months Aug-Sep 2025 skipped), computed on EVERY weekly close plus the
// 30-Sep-2026 NSE close (forwardSeries would keep only every 5th point), × the cement set's trailing EV/EBITDA move against
// the peers' own medians over the SAME 12 months. Set: ULTRACEMCO, SHREECEM, DALBHARAT, JKCEMENT, RAMCOCEM, NUVOCO,
// JKLAKSHMI, BIRLACORPN, HEIDELBERG, STARCEMENT (JSW Cement itself excluded; AMBUJACEM, ACC, ORIENTCEM for the Adani
// restructuring and INDIACEM as UltraTech's subsidiary excluded, as in the house set). The five-year move is a sensitivity.
// EV = price × 136.34 cr shares + company net debt (borrowings ex-leases − cash and bank) at the latest quarter-end
// published by that date (pro forma for the IPO before the Q2FY26 results) + leases − investments at book (Screener, latest
// March) + Shiva Cement's minorities at the 30-Sep-2026 market value. Forward EBITDA = the next full fiscal year (our
// FY27E for Oct-25 to Mar-26 dates, FY28E for Apr-26 to Sep-26).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { buildOf } = require('./JSWCEMENT.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JSWCEMENT', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JSWCEMENT.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'JSWCEMENT', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2025-08-14', R12 = '2025-10-01', WIN_TXT = '1-Oct-2025 to 30-Sep-2026';
const SH = 136.3364936; // issued shares (crore), AR FY26 note 19
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const price = M.price.last, shares = F.shares, mcap = price * SH;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);

// 1) Business-line build vs the model
const CB = AS.cementBuild, B0 = buildOf(CB);
const bld = F.years.map((y, i) => ({ y, cv: CB.cementVol[i], cn: CB.cementNsr[i], gv: CB.ggbsVol[i], gn: CB.ggbsNsr[i], kv: CB.clinkerVol[i], rmc: CB.rmc[i], other: CB.other[i], ept: CB.ebitdaPerTonne[i], ...B0[i], mRev: F.seg.cement.revenue[i], mE: F.seg.cement.adjEbitda[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.ebitda - 1) > 0.005 || Math.abs(F.ebitda[ix(r.y)] / r.ebitda - 1) > 0.005) throw new Error(`JSWCEMENT build check failed ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.ebitda)}`); });
const EPT = Object.fromEntries(SA.map(a => [a.fy, a.opEbitdaPerT]));

// 2) Own one-year-forward EV/EBITDA, every weekly close from listing + the 30-Sep close; window from 1-Oct-2025
const pl = S.tables['profit-loss'], opBy = {}, epsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; } });
A.labels.forEach((l, i) => { epsBy[2000 + +l.slice(2)] = A.eps[i]; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const ND = C.netDebtHistory, IPO_NET = 1546.8;
const ndAt = d => { const pub = ND.published; const k = ['Jun-26', 'Mar-26', 'Dec-25', 'Sep-25'].find(q => d >= pub[q]); return k ? { q: k, nd: ND[k] } : { q: 'Jun-25 pro forma', nd: ND['Jun-25'] - IPO_NET }; };
const leaseInv = d => (d >= ND.published['Mar-26'] ? 383 - 290 : 396 - 345);
const NCI_MV = Math.round((C.shiva.jswShares / (C.shiva.stake / 100) - C.shiva.jswShares) / 1e7 * CL.SHIVACEM); // ₹ cr
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d >= LISTED && d < ASOF).concat([[ASOF, CL.JSWCEMENT]]);
const evRows = weekly.map(([d, p]) => { const q = ndAt(d), fy = fyOf(d), ev = p * SH + q.nd + leaseInv(d) + NCI_MV; return { d, fy, p, ev, nd: q.nd, ndq: q.q, m: ev / opBy[fy], pe: p / epsBy[fy], t: troughEb(fy) }; });
const inWin = (from, to = '9999') => evRows.filter(r => r.d >= from && r.d <= to && !r.t);
const statOf = rows => { const v = rows.map(r => r.m); return { med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const OWN = statOf(inWin(R12)), OWN_L = statOf(inWin(LISTED)), OWN_6 = statOf(inWin('2026-04-01'));
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evNow = evRows[evRows.length - 1];
const fwdEvNow = evNow.m, evCoreNow = evNow.ev, fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);
const peWin = rows => { const v = rows.map(r => r.pe); return { med: pct(v, 0.5), p25: pct(v, 0.25), n: v.length }; };
const PEOWN = peWin(inWin(R12)), PEOWN_L = peWin(inWin(LISTED));
const FM = forwardMedian('JSWCEMENT', M, { from: R12 }); // house function (every 5th week): reference only

// 3) Sector move: peers' trailing EV/EBITDA (and P/E) at the 30-Sep close vs their own medians over the same 12 months
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s));
const PE_EXCL = Object.keys(D.peers.pe.excluded), USED_PE = USED.filter(s => !PE_EXCL.includes(s));
const ALL = ['JSWCEMENT', ...SET];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const mk = (ch, k, from, key) => Object.fromEntries(ALL.map(s => { const m = medFrom(s, ch, k, from); return [s, P[s]?.[key] && m ? (P[s][key] / m - 1) * 100 : null]; }));
const evMove12 = mk('evEbitda', 'EV Multiple', R12, 'evEbitda'), evMove5 = mk('evEbitda', 'EV Multiple', '2021-09-30', 'evEbitda');
const peMove12 = mk('pe', 'Price to Earning', R12, 'pe'), peMove5 = mk('pe', 'Price to Earning', '2021-09-30', 'pe');
const EVMED12 = Object.fromEntries(ALL.map(s => [s, medFrom(s, 'evEbitda', 'EV Multiple', R12)]));
const mvOf = (list, mv = evMove12) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const BIG = ['ULTRACEMCO', 'SHREECEM', 'DALBHARAT', 'JKCEMENT', 'RAMCOCEM'], SOUTH_EAST = ['ULTRACEMCO', 'DALBHARAT', 'RAMCOCEM', 'NUVOCO', 'STARCEMENT'];
const SENSMV = { five: mvOf(USED, evMove5), withAdani: mvOf([...USED, 'AMBUJACEM', 'ACC']), big: mvOf(BIG), southEast: mvOf(SOUTH_EAST), exUltra: mvOf(USED.filter(s => s !== 'ULTRACEMCO')), pe: mvOf(USED_PE, peMove12), pe5: mvOf(USED_PE, peMove5) };
const shortName = s => ({ ULTRACEMCO: 'UltraTech', AMBUJACEM: 'Ambuja', ACC: 'ACC', SHREECEM: 'Shree Cement', DALBHARAT: 'Dalmia Bharat', JKCEMENT: 'JK Cement', RAMCOCEM: 'Ramco', NUVOCO: 'Nuvoco', JKLAKSHMI: 'JK Lakshmi', BIRLACORPN: 'Birla Corp', HEIDELBERG: 'Heidelberg', STARCEMENT: 'Star Cement', ORIENTCEM: 'Orient Cement', INDIACEM: 'India Cements', JSWCEMENT: 'JSW Cement' }[s] || s);

// 4) Multiples (nearest half-turn)
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const ndPart = SP.find(p => /net debt/.test(p.name)), nd27 = ndPart ? -ndPart.metric : 0;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));
const fwdPe = price / F.eps[1];
const atMult = (m, eb = ebSep) => Math.round((eb * m - nd27 - NCI_MV) / shares);
const nd26 = A.borrowings[A.labels.length - 1] - A.cash[A.labels.length - 1] - A.investments[A.labels.length - 1];

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, R12, WIN_TXT, SH, n0, n1, n2, pc, pc1, half, medOf, pct, SA, yr, A26, QS, Q1, price, shares, mcap, sep, ix,
  CB, bld, EPT, evRows, OWN, OWN_L, OWN_6, evTroughFy, evNow, fwdEvNow, evCoreNow, fwdEv27, fwdEvSep, PEOWN, PEOWN_L, FM, NCI_MV, ndAt, opBy, epsBy,
  SET, EXCL, USED, USED_PE, PE_EXCL, BIG, SOUTH_EAST, PEERS, P, EVMED12, evMove12, evMove5, peMove12, peMove5, sectorMv, k, SENSMV, shortName, MULT, kPe, PEMULT,
  BM, mv, SP, ebSep, epsSep, nd27, nd26, rating, buyBelow, sellAbove, ST, medTp, fwdPe, atMult };
