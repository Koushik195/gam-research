// Ramco Cements initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
// Method and peer set match ULTRACEMCO.ctx.js (the cement house set): EV/EBITDA on Sep-28E; own one-year-forward
// EV/EBITDA median since Apr-2021 (weekly closes + the 30-Sep-2026 close; trough years out under the §4 rule on EBITDA)
// × the cement sector's EV/EBITDA move vs five-year medians. Set: ULTRACEMCO, SHREECEM, DALBHARAT, JKCEMENT, NUVOCO,
// JKLAKSHMI, BIRLACORPN, HEIDELBERG, STARCEMENT (Ramco itself excluded; UltraTech included as in SHREECEM/JKCEMENT);
// AMBUJACEM, ACC, ORIENTCEM (Adani restructuring) and INDIACEM (UltraTech subsidiary) excluded; JSWCEMENT too new.
// Ramco-specific: (a) trough rule applied to Ramco's own EBITDA: FY23-FY25 were weak but fell at most ~24% below the
// prior peak, so no year is left out (the rule needs a fall below half); a window without the weak forward years is a
// sensitivity row. (b) Land and investment gains are exceptional items (Screener nets them into other income, not into
// operating profit), so EBITDA is clean; the P/E cross-check uses EPS before exceptional items (Screener "Profit for PE").
// (c) Listed group stakes (Ramco Systems, Ramco Industries, Rajapalayam Mills) at market less 20% net of book (§7c).
// (d) Regime-break check (1-Dec decision): windows since Apr-2024 and the last 12 months shown as sensitivity rows.
// EV = price × 23.629 cr shares + Screener borrowings (incl. leases) − cash − investments (associates at book) + minorities.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { buildOf } = require('./RAMCOCEM.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RAMCOCEM', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RAMCOCEM.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'RAMCOCEM', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const SH = 23.629238; // 23,62,92,380 shares (AR FY26), 23.59 cr at Mar-21 (ESOS allotments since)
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

// 1) Business-line build vs the model
const CB = AS.cementBuild, B0 = buildOf(CB);
const bld = F.years.map((y, i) => ({ y, cv: CB.cementVol[i], cn: CB.cementNsr[i], kv: CB.ccVol[i], kr: CB.ccRpt[i], vol: B0[i].vol, ept: CB.ebitdaPerTonne[i], cement: B0[i].cement, cc: B0[i].cc, rev: B0[i].rev, ebitda: B0[i].ebitda, mRev: F.seg.cement.revenue[i], mE: F.seg.cement.adjEbitda[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.ebitda - 1) > 0.005 || Math.abs(F.ebitda[ix(r.y)] / r.ebitda - 1) > 0.005) throw new Error(`RAMCOCEM build check failed ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.ebitda)}`); });
const EPT = Object.fromEntries(SA.map(a => [a.fy, a.ebitdaPerT]));

// 2) Own one-year-forward EV/EBITDA since Apr-2021 (every weekly close + the 30-Sep close), trough years left out
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], sbs = S.schedules['balance-sheet'];
const cashS = sbs['Other Assets']['Cash Equivalents'], nciS = sbs['Other Liabilities']['Non controlling int'];
const opBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p] || 0, nci: nciS[p] || 0 }; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const ebDrop = fy => 1 - opBy[fy] / Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]);
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF).concat([[ASOF, CL.RAMCOCEM]]);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * SH + q.debt - q.cash - q.inv + q.nci; return { d, fy, p, ev, m: ev / opBy[fy], t: troughEb(fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, all: pct(evRows.map(r => r.m), 0.5) };
const winMed = from => pct(evKept.filter(r => r.d >= from).map(r => r.m), 0.5);
const OWN_POST = winMed('2024-04-01'), OWN_12M = winMed('2025-10-01'); // regime-break sensitivity rows (1-Dec decision)
const WEAK = [2023, 2025]; // forward years with the weakest EBITDA (FY23 fuel spike, FY25 price slump)
const OWN_XWEAK = pct(evKept.filter(r => !WEAK.includes(r.fy)).map(r => r.m), 0.5);
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, trough: troughEb(fy), drop: ebDrop(fy) }]));
const evNow = evRows[evRows.length - 1];
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv;
const evCoreNow = mcap + netDebt26 + q26.nci;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);

// 3) Sector move (EV/EBITDA and P/E) vs five-year medians, at the 30-Sep-2026 close
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s));
const PE_EXCL = Object.keys(D.peers.pe.excluded), USED_PE = USED.filter(s => !PE_EXCL.includes(s));
const ALL = ['RAMCOCEM', ...SET];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const med5 = (sym, ch, k) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]));
const EVMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const PEMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const evMove = Object.fromEntries(ALL.map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const peMove = Object.fromEntries(ALL.map(s => [s, P[s]?.pe && PEMED5[s] ? (P[s].pe / PEMED5[s] - 1) * 100 : null]));
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const BIG = ['ULTRACEMCO', 'SHREECEM', 'DALBHARAT', 'JKCEMENT'], SOUTH = ['ULTRACEMCO', 'DALBHARAT', 'JKCEMENT', 'NUVOCO'];
const SENSMV = { exUltra: mvOf(USED.filter(s => s !== 'ULTRACEMCO')), withAdani: mvOf([...USED, 'AMBUJACEM', 'ACC']), big: mvOf(BIG), south: mvOf(['ULTRACEMCO', 'DALBHARAT']), pe: mvOf(USED_PE, peMove), peAll: mvOf(USED, peMove) };
const shortName = s => ({ ULTRACEMCO: 'UltraTech', AMBUJACEM: 'Ambuja', ACC: 'ACC', SHREECEM: 'Shree Cement', DALBHARAT: 'Dalmia Bharat', JKCEMENT: 'JK Cement', RAMCOCEM: 'Ramco', NUVOCO: 'Nuvoco', JKLAKSHMI: 'JK Lakshmi', BIRLACORPN: 'Birla Corp', HEIDELBERG: 'Heidelberg', STARCEMENT: 'Star Cement', ORIENTCEM: 'Orient Cement', INDIACEM: 'India Cements' }[s] || s);

// 4) Multiples (nearest half-turn); P/E cross-check on EPS before exceptional items (Screener Profit for PE ÷ shares)
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const sch = S.schedules['profit-loss']['Net Profit'], epsBy = {}, epsRep = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const e = pl.rows['EPS in Rs'][i], sh = sch['Profit for EPS'][p] / e; epsRep[+p.slice(-4)] = e; epsBy[+p.slice(-4)] = sch['Profit for PE'][p] / sh; } });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughOf = E => fy => { const pk = Math.max(E[fy - 1], E[fy - 2], E[fy - 3]); return !(E[fy] > 0) || E[fy] < 0.5 * pk; };
const troughEps = troughOf(epsBy);
const peRows = weekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsBy[fyOf(d)], mr: p / epsRep[fyOf(d)], t: troughEps(fyOf(d)), tr: troughOf(epsRep)(fyOf(d)) }));
// (i) Rule as written on EPS before exceptional items: FY23-FY25 are troughs, but FY26 (₹11.0) and FY27E (₹11.6) pass the
//     test because the three years before them were troughs too, so the median (~80x) measures depressed EPS: not used.
// (ii) Used: reported EPS (the house function's basis); FY26's land gains lift that year's EPS to ₹29.6, which marks FY27E
//     as a trough and keeps FY26 at a normal-looking multiple. Imperfect, but the only reading that is not trough-driven.
const peKeptX = peRows.filter(r => !r.t), PEX = { med: pct(peKeptX.map(r => r.m), 0.5), n: peKeptX.length, trough: [...new Set(peRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))] };
const peKept = peRows.filter(r => !r.tr).map(r => r.mr), PEOWN = { med: pct(peKept, 0.5), p25: pct(peKept, 0.25), n: peKept.length, all: pct(peRows.map(r => r.mr), 0.5) };
const peTroughFy = [...new Set(peRows.filter(r => r.tr).map(r => `FY${String(r.fy).slice(2)}`))];
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
const FM = forwardMedian('RAMCOCEM', M); // house function on Screener's reported EPS: reference

// 5) Listed group stakes (AR FY26 consolidated note 12) at the 30-Sep-2026 close
const ST0 = C.stakes, STK = { px: { RAMCOSYS: CL.RAMCOSYS, RAMCOIND: CL.RAMCOIND, RAJPALAYAM: CL.RAJPALAYAM } };
STK.mv = ['RAMCOSYS', 'RAMCOIND', 'RAJPALAYAM'].reduce((s, x) => s + ST0[x].shares * CL[x], 0);
STK.book = ['RAMCOSYS', 'RAMCOIND', 'RAJPALAYAM'].reduce((s, x) => s + ST0[x].book, 0);
STK.sys = ST0.RAMCOSYS.shares * CL.RAMCOSYS;
STK.adj = { base: Math.round(STK.mv * 0.8 - STK.book), bull: Math.round(STK.mv - STK.book), bear: Math.round(STK.mv * 0.7 - STK.book) };

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const ndPart = SP.find(p => /net debt/.test(p.name)), nd27 = ndPart ? -ndPart.metric : 0;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), POSTQ1 = ST.filter(s => s.date >= '2026-08-01'), medPost = medOf(POSTQ1.map(s => s.tp));
const fwdPe = price / F.eps[1];
const atMult = (m, eb = ebSep) => Math.round((eb * m - nd27 + STK.adj.base) / shares / 10) * 10;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, SH, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, QS, Q1, price, shares, mcap, sep, ix,
  CB, bld, EPT, opBy, evRows, evKept, OWN, OWN_POST, OWN_12M, OWN_XWEAK, evTroughFy, evByFy, evNow, netDebt26, evCoreNow, fwdEvNow, fwdEv27, fwdEvSep, q26,
  SET, EXCL, USED, USED_PE, PE_EXCL, BIG, SOUTH, PEERS, P, EVMED5, PEMED5, evMove, peMove, sectorMv, k, SENSMV, shortName, MULT,
  epsBy, epsRep, peRows, PEOWN, PEX, peTroughFy, kPe, PEMULT, FM, STK, BM, mv, SP, ebSep, epsSep, nd27, rating, buyBelow, sellAbove, ST, medTp, POSTQ1, medPost, fwdPe, atMult };
