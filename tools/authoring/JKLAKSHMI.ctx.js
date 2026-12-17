// JK Lakshmi Cement initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
// Method and peer set match ULTRACEMCO.ctx.js (the cement house set): EV/EBITDA on Sep-28E; own one-year-forward
// EV/EBITDA median since Apr-2021 (trough years out under the §4 rule on EBITDA) × the cement sector's EV/EBITDA move vs
// five-year medians. Set: ULTRACEMCO, SHREECEM, DALBHARAT, JKCEMENT, RAMCOCEM, NUVOCO, BIRLACORPN, HEIDELBERG, STARCEMENT
// (JK Lakshmi itself excluded); AMBUJACEM, ACC, ORIENTCEM (Adani restructuring) and INDIACEM (UltraTech subsidiary)
// excluded; JSWCEMENT has no five-year history.
// EV here = price × shares on that date (11.767 cr until the UCWL merger shares were allotted on the 25-Aug-2025 record
// date, 12.414 cr after) + consolidated net debt on Screener's basis (borrowings incl. leases − cash − investments; latest
// published balance sheet) + minorities at book (UCWL's public shareholders until FY23; nil after the merger restatement).
// Book understates the market value of the old UCWL minority, so pre-merger multiples are, if anything, a little low.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { buildOf } = require('./JKLAKSHMI.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JKLAKSHMI', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JKLAKSHMI.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'JKLAKSHMI', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const SH = 12.4144426, SH_OLD = 11.7670066, SH_FROM = '2025-08-25'; // AR FY26 note 19: 6,474,360 shares allotted to UCWL holders
const shAt = d => (d >= SH_FROM ? SH : SH_OLD);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const price = M.price.last, shares = F.shares, mcap = price * shares; // engine share count (FY26 profit ÷ EPS = 12.413 cr; AR 12.414 cr)
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);

// 1) Business-line build vs the model
const CB = AS.cementBuild, B0 = buildOf(CB);
const bld = F.years.map((y, i) => ({ y, vol: CB.vol[i], nsr: CB.nsr[i], nc: CB.nonCement[i], ept: CB.ebitdaPerTonne[i], cement: B0[i].cement, rev: B0[i].rev, ebitda: B0[i].ebitda, mRev: F.seg.cement.revenue[i], mE: F.seg.cement.adjEbitda[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.ebitda - 1) > 0.005 || Math.abs(F.ebitda[ix(r.y)] / r.ebitda - 1) > 0.005) throw new Error(`JKLAKSHMI build check failed ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.ebitda)}`); });
const EPT = Object.fromEntries(SA.map(a => [a.fy, a.ebitdaPerT]));

// 2) Own one-year-forward EV/EBITDA since Apr-2021 (every weekly close + the 30-Sep close), trough years left out
const pl = S.tables['profit-loss'], sbs = S.schedules['balance-sheet'], bsT = S.tables['balance-sheet'];
const nciS = sbs['Other Liabilities']['Non controlling int'];
const ND = {}, opBy = {}, ndBy = {}, NDY = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
NDY.forEach(f => { const p = `Mar 20${f.slice(2)}`, i = bsT.periods.indexOf(p); ND[f] = bsT.rows.Borrowings[i] - sbs['Other Assets']['Cash Equivalents'][p] - bsT.rows.Investments[i]; });
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
NDY.forEach(f => { const y = 2000 + +f.slice(2); ndBy[y] = { nd: ND[f], nci: Math.max(nciS[`Mar ${y}`] || 0, 0) }; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => ndBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF).concat([[ASOF, CL.JKLAKSHMI]]);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * shAt(d) + q.nd + q.nci; return { d, fy, p, ev, m: ev / opBy[fy], t: troughEb(fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, all: pct(evRows.map(r => r.m), 0.5) };
const winMed = from => pct(evKept.filter(r => r.d >= from).map(r => r.m), 0.5);
const OWN_POST = winMed('2024-04-01'), OWN_12M = winMed('2025-10-01'); // regime-break sensitivity rows (1-Dec decision)
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, trough: troughEb(fy) }]));
const evNow = evRows[evRows.length - 1];
const nd26 = ND.FY26, NCI = 0; // minorities −₹2.5 cr at Mar-26: nil
const evCoreNow = mcap + nd26 + NCI;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);

// 3) Sector move (EV/EBITDA and P/E) vs five-year medians, at the 30-Sep-2026 close
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s));
const PE_EXCL = Object.keys(D.peers.pe.excluded), USED_PE = USED.filter(s => !PE_EXCL.includes(s));
const ALL = ['JKLAKSHMI', ...SET];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const med5 = (sym, ch, k) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]));
const EVMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const PEMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const evMove = Object.fromEntries(ALL.map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const peMove = Object.fromEntries(ALL.map(s => [s, P[s]?.pe && PEMED5[s] ? (P[s].pe / PEMED5[s] - 1) * 100 : null]));
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const BIG = ['ULTRACEMCO', 'SHREECEM', 'DALBHARAT', 'JKCEMENT'], MID = ['RAMCOCEM', 'NUVOCO', 'BIRLACORPN', 'HEIDELBERG', 'STARCEMENT'];
const SENSMV = { exUltra: mvOf(USED.filter(s => s !== 'ULTRACEMCO')), withAdani: mvOf([...USED, 'AMBUJACEM', 'ACC']), big: mvOf(BIG), mid: mvOf(MID), pe: mvOf(USED_PE, peMove), peAll: mvOf(USED, peMove) };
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
const FM = forwardMedian('JKLAKSHMI', M); // house function on Screener's reported EPS: reference

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const ndPart = SP.find(p => /net debt/.test(p.name)), nd27 = ndPart ? -ndPart.metric : 0;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));
const fwdPe = price / F.eps[1];
const atMult = (m, eb = ebSep) => Math.round((eb * m - nd27 - NCI) / shares / 5) * 5;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, SH, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, QS, Q1, price, shares, mcap, sep, ix,
  CB, bld, EPT, ND, NDY, MID, shAt, SH_OLD, evRows, evKept, OWN, OWN_POST, OWN_12M, evTroughFy, evByFy, evNow, nd26, evCoreNow, fwdEvNow, fwdEv27, fwdEvSep, NCI,
  SET, EXCL, USED, USED_PE, PE_EXCL, BIG, PEERS, P, EVMED5, PEMED5, evMove, peMove, sectorMv, k, SENSMV, shortName, MULT,
  epsBy, peRows, PEOWN, peTroughFy, kPe, PEMULT, FM, BM, mv, SP, ebSep, epsSep, nd27, rating, buyBelow, sellAbove, ST, medTp, fwdPe, atMult };
