// Nuvoco Vistas initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
// Method and peer set match ULTRACEMCO.ctx.js (the cement house set): EV/EBITDA on Sep-28E; own one-year-forward EV/EBITDA
// median (trough years out under the §4 rule on EBITDA) × the cement sector's EV/EBITDA move. Set: ULTRACEMCO, SHREECEM,
// DALBHARAT, JKCEMENT, RAMCOCEM, JKLAKSHMI, BIRLACORPN, HEIDELBERG, STARCEMENT (Nuvoco itself excluded; UltraTech included as
// in the Shree and JK reports); AMBUJACEM, ACC, ORIENTCEM, INDIACEM excluded; JSWCEMENT too new.
// Window (house rule for recent listings, §4 and §7c): Nuvoco listed on 23-Aug-2021, after Apr-2021, so the own window runs
// from listing, skipping the listing months (Aug-Nov 2021): 1-Dec-2021 to 30-Sep-2026, 4.8 years — nearly the full five,
// but shorter, so it pairs with the peers' move against their medians over the SAME window (from 1-Dec-2021). The standard
// five-year move (from 30-Sep-2021) is shown alongside; they differ by a fraction of a point.
// EV = price × 35.716 cr shares + Screener borrowings (incl. leases) − cash − investments + minorities (the Vadraj CCDs from
// Mar-26) at the latest published balance sheet; Mar-21 borrowings less the ₹1,500 cr IPO fresh issue (used to repay debt)
// for dates before the Mar-22 balance sheet was public.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { buildOf } = require('./NUVOCO.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NUVOCO', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NUVOCO.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'NUVOCO', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LIST = '2021-08-23', FROM = '2021-12-01', FIVE = '2021-09-30', BREAK = '2024-04-01';
const WIN_TXT = 'from 1-Dec-2021 (listed 23-Aug-2021; listing months skipped)';
const SH = 35.716; // 35,71,6x,xxx shares (₹357.16 cr of ₹10 shares, AR FY26), unchanged since the Aug-2021 IPO
const IPO_FRESH = 1500;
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
const bld = F.years.map((y, i) => ({ y, vol: CB.volume[i], rpt: CB.cementRpt[i], rmx: CB.rmxRevenue[i], ept: CB.ebitdaPerTonne[i], cement: B0[i].cement, rev: B0[i].rev, ebitda: B0[i].ebitda, mRev: F.seg.cement.revenue[i], mE: F.seg.cement.adjEbitda[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.ebitda - 1) > 0.005 || Math.abs(F.ebitda[ix(r.y)] / r.ebitda - 1) > 0.005) throw new Error(`NUVOCO build check failed ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.ebitda)}`); });
const EPT = Object.fromEntries(SA.filter(a => a.ebitdaPerT).map(a => [a.fy, a.ebitdaPerT]));

// 2) Own one-year-forward EV/EBITDA (every weekly close + the 30-Sep close), trough years left out
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], sbs = S.schedules['balance-sheet'];
const cashS = sbs['Other Assets']['Cash Equivalents'], nciS = sbs['Other Liabilities']['Non controlling int'];
const opBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') bsBy[+p.slice(-4)] = { nd: bs.rows.Borrowings[i] - cashS[p] - bs.rows.Investments[i], nci: nciS[p] || 0 }; });
bsBy[2021] = { ...bsBy[2021], nd: bsBy[2021].nd - IPO_FRESH }; // post-IPO pro forma: fresh issue repaid debt (FY22)
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d >= LIST && d < ASOF).concat([[ASOF, CL.NUVOCO]]);
const evAll = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * SH + q.nd + q.nci; return { d, fy, p, ev, m: ev / opBy[fy], t: troughEb(fy) }; });
const evRows = evAll.filter(r => r.d >= FROM);
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, all: pct(evRows.map(r => r.m), 0.5) };
const winMed = from => pct(evAll.filter(r => r.d >= from && !r.t).map(r => r.m), 0.5);
const OWN_LIST = winMed(LIST), OWN_POST = winMed(BREAK), OWN_12M = winMed('2025-10-01'); // sensitivity rows (incl. 1-Dec regime-break check)
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, trough: troughEb(fy) }]));
const evNow = evRows[evRows.length - 1];
const nd26 = bsBy[2026].nd, NCI = bsBy[2026].nci;
const evCoreNow = mcap + nd26 + NCI;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);

// 3) Sector move (EV/EBITDA and P/E) vs the peers' own medians over a window, at the 30-Sep-2026 close
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s));
const PE_EXCL = Object.keys(D.peers.pe.excluded), USED_PE = USED.filter(s => !PE_EXCL.includes(s));
const ALL = ['NUVOCO', ...SET];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const moveFrom = (from, ch, k, key) => Object.fromEntries(ALL.map(s => { const m = medFrom(s, ch, k, from); return [s, P[s]?.[key] && m ? (P[s][key] / m - 1) * 100 : null]; }));
const evMove = moveFrom(FROM, 'evEbitda', 'EV Multiple', 'evEbitda'), evMove5 = moveFrom(FIVE, 'evEbitda', 'EV Multiple', 'evEbitda');
const peMove5 = moveFrom(FIVE, 'pe', 'Price to Earning', 'pe'), peMoveBrk = moveFrom(BREAK, 'pe', 'Price to Earning', 'pe');
const evMoveBrk = moveFrom(BREAK, 'evEbitda', 'EV Multiple', 'evEbitda'), evMove12 = moveFrom('2025-10-01', 'evEbitda', 'EV Multiple', 'evEbitda');
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const BIG = ['ULTRACEMCO', 'SHREECEM', 'DALBHARAT', 'JKCEMENT', 'RAMCOCEM'];
const EAST = ['ULTRACEMCO', 'SHREECEM', 'DALBHARAT', 'STARCEMENT'];
const SENSMV = { five: mvOf(USED, evMove5), exUltra: mvOf(USED.filter(s => s !== 'ULTRACEMCO')), withAdani: mvOf([...USED, 'AMBUJACEM', 'ACC']), big: mvOf(BIG), east: mvOf(EAST),
  brk: mvOf(USED, evMoveBrk), m12: mvOf(USED, evMove12), pe: mvOf(USED_PE, peMoveBrk), pe5: mvOf(USED_PE, peMove5) };
const shortName = s => ({ ULTRACEMCO: 'UltraTech', AMBUJACEM: 'Ambuja', ACC: 'ACC', SHREECEM: 'Shree Cement', DALBHARAT: 'Dalmia Bharat', JKCEMENT: 'JK Cement', RAMCOCEM: 'Ramco', NUVOCO: 'Nuvoco', JKLAKSHMI: 'JK Lakshmi', BIRLACORPN: 'Birla Corp', HEIDELBERG: 'Heidelberg', STARCEMENT: 'Star Cement', ORIENTCEM: 'Orient Cement', INDIACEM: 'India Cements' }[s] || s);

// 4) Multiples (nearest half-turn); P/E cross-check on EPS since the Apr-2024 EPS break (same-window P/E move)
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const epsBy = {}; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughEps = fy => { const pk = Math.max(epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]); return !(epsBy[fy] > 0) || epsBy[fy] < 0.5 * pk; };
const peAll = evAll.map(({ d, p, fy }) => ({ d, fy, m: p / epsBy[fy], t: troughEps(fy) }));
const peRows = peAll.filter(r => r.d >= BREAK), peKept = peRows.filter(r => !r.t);
const PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length };
const peWin = peAll.filter(r => r.d >= FROM), peWinKept = peWin.filter(r => !r.t);
const PE_SINCE = { med: pct(peWinKept.map(r => r.m), 0.5), n: peWinKept.length, troughFy: [...new Set(peWin.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))], keptFy: [...new Set(peWinKept.map(r => `FY${String(r.fy).slice(2)}`))] };
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
let FM = null; try { FM = forwardMedian('NUVOCO', M); } catch (e) { FM = null; } // house function on Screener's reported EPS: reference

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const ndPart = SP.find(p => /net debt/.test(p.name)), nd27 = ndPart ? -ndPart.metric : 0;
const CCD_ADJ = -(AS.valuation.parts.find(p => /accretion/.test(p.name)).adj.base);
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));
const fwdPe = price / F.eps[1];
const atMult = (m, eb = ebSep) => Math.round((eb * m - nd27 - CCD_ADJ) / shares / 5) * 5;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LIST, FROM, FIVE, BREAK, WIN_TXT, SH, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, QS, Q1, price, shares, mcap, sep, ix,
  CB, bld, EPT, evAll, evRows, evKept, OWN, OWN_LIST, OWN_POST, OWN_12M, evTroughFy, evByFy, evNow, nd26, NCI, evCoreNow, fwdEvNow, fwdEv27, fwdEvSep,
  SET, EXCL, USED, USED_PE, PE_EXCL, BIG, EAST, PEERS, P, evMove, evMove5, peMove5, peMoveBrk, sectorMv, k, SENSMV, shortName, MULT,
  epsBy, peRows, PEOWN, PE_SINCE, kPe, PEMULT, FM, BM, mv, SP, ebSep, epsSep, nd27, CCD_ADJ, rating, buyBelow, sellAbove, ST, medTp, fwdPe, atMult };
