// India Cements initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
// Method and peer set match ULTRACEMCO.ctx.js (the cement house set): EV/EBITDA on Sep-28E (consolidated EBITDA, Screener
// basis) × one derived multiple, less net debt at Sep-27E, plus non-core assets held for sale at book. Set: ULTRACEMCO (the
// parent, included as the brief asks and as the Ramco/Dalmia/Nuvoco reports do), SHREECEM, DALBHARAT, JKCEMENT, RAMCOCEM,
// NUVOCO, JKLAKSHMI, BIRLACORPN, HEIDELBERG, STARCEMENT; AMBUJACEM, ACC, ORIENTCEM excluded (Adani restructuring); JSWCEMENT
// too new; India Cements itself out.
// Window — 24-Nov turnaround rule (PLAYBOOK §7c): EBITDA was negative or near zero in FY23-FY25 (−₹141 / +₹86 / −₹350 cr)
//   and broke structurally up after UltraTech took control (24-Dec-2024): ₹395 cr in FY26, ₹156 cr in Q1FY27 alone. The
//   §4 trough rule drops the FY23-FY25 forward years but keeps FY26 as a forward year (₹395 cr passes the half-of-peak test
//   against FY22's ₹486 cr), so dates in Apr-2024 to Mar-2025, when the price sat on the ₹390 open offer, are measured
//   against a transition-year EBITDA and run at 25-40x. The break is set at 1-Apr-2025: the first fiscal year under
//   UltraTech, the first positive quarter (Q1FY26 ₹83 cr after four negative ones), and after the open offer closed
//   (4-Feb-2025), so the price is a market price, not a deal price. Base = own forward median since the break × the
//   peers' EV/EBITDA move against their own medians over the same window. Sensitivities: since Apr-2021 (trough rule) ×
//   five-year move; since control (24-Dec-2024); last 12 months.
// EV = price × 30.99 cr shares + Screener borrowings (incl. leases) − cash − investments + minorities, at the latest
// published balance sheet (FY results public by ~end-May). Bank deposits are already in Screener's cash.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { buildOf } = require('./INDIACEM.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INDIACEM', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INDIACEM.json'), 'utf8'));
const MU = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ULTRACEMCO.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'INDIACEM', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2025-04-01', CONTROL = '2024-12-24', M12 = '2025-10-01';
const BREAK_TXT = '1-Apr-2025';
const SH = C.shares.count / 1e7; // 30.9897 crore, unchanged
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

// 1) Build vs the model
const CB = AS.cementBuild, B0 = buildOf(CB);
const bld = F.years.map((y, i) => ({ y, vol: CB.volume[i], nsr: CB.nsr[i], ept: CB.ebitdaPerTonne[i], rev: B0[i].rev, ebitda: B0[i].ebitda, mRev: F.seg.cement.revenue[i], mE: F.seg.cement.adjEbitda[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.ebitda - 1) > 0.005 || Math.abs(F.ebitda[ix(r.y)] / r.ebitda - 1) > 0.005) throw new Error(`INDIACEM build check failed ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.ebitda)}`); });
if (Math.abs(shares / SH - 1) > 0.002) throw new Error(`INDIACEM share count: model ${shares} vs ${SH}`);
const EPT = Object.fromEntries(SA.filter(a => a.ebitdaPerT != null).map(a => [a.fy, a.ebitdaPerT]));

// 2) Own one-year-forward EV/EBITDA on every weekly close + the 30-Sep close
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], sbs = S.schedules['balance-sheet'];
const cashS = sbs['Other Assets']['Cash Equivalents'], nciS = sbs['Other Liabilities']['Non controlling int'];
const opBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p] || 0, nci: nciS[p] || 0 }; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF).concat([[ASOF, CL.INDIACEM]]);
const evAll = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * SH + q.debt - q.cash - q.inv + q.nci; return { d, fy, p, ev, m: ev / opBy[fy], t: troughEb(fy) }; });
const winOf = from => evAll.filter(r => r.d >= from && !r.t).map(r => r.m);
const stat = v => ({ med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length });
const evRows = evAll.filter(r => r.d >= BREAK), evKept = evRows.filter(r => !r.t);
const OWN = stat(winOf(BREAK)), OWN21 = stat(winOf(FROM)), OWN_CTRL = stat(winOf(CONTROL)), OWN_12M = stat(winOf(M12));
const OWN_ALL21 = pct(evAll.filter(r => isFinite(r.m) && r.m > 0).map(r => r.m), 0.5); // no trough filter (loss years give negatives): reference
const evTroughFy = [...new Set(evAll.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evAll.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evAll.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evAll.filter(r => r.fy === fy).length, trough: troughEb(fy) }]));
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv;
const evCoreNow = mcap + netDebt26 + q26.nci;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);

// 3) Sector move (EV/EBITDA and P/E) vs the peers' own medians, same window as the own median (and five-year for reference)
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s));
const PE_EXCL = Object.keys(D.peers.pe.excluded), USED_PE = USED.filter(s => !PE_EXCL.includes(s));
const ALL = ['INDIACEM', ...SET];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const moveFrom = (from, ch, k, key) => Object.fromEntries(ALL.map(s => { const m = medFrom(s, ch, k, from); return [s, P[s]?.[key] && m ? (P[s][key] / m - 1) * 100 : null]; }));
const evMove = moveFrom(BREAK, 'evEbitda', 'EV Multiple', 'evEbitda'), evMove5 = moveFrom(FIVE, 'evEbitda', 'EV Multiple', 'evEbitda');
const evMoveCtrl = moveFrom(CONTROL, 'evEbitda', 'EV Multiple', 'evEbitda'), evMove12 = moveFrom(M12, 'evEbitda', 'EV Multiple', 'evEbitda');
const peMove = moveFrom(BREAK, 'pe', 'Price to Earning', 'pe'), peMove5 = moveFrom(FIVE, 'pe', 'Price to Earning', 'pe');
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const BIG = ['ULTRACEMCO', 'SHREECEM', 'DALBHARAT', 'JKCEMENT', 'RAMCOCEM'], SOUTH = ['ULTRACEMCO', 'DALBHARAT', 'RAMCOCEM'];
const SENSMV = { five: mvOf(USED, evMove5), ctrl: mvOf(USED, evMoveCtrl), m12: mvOf(USED, evMove12), exUltra: mvOf(USED.filter(s => s !== 'ULTRACEMCO')),
  withAdani: mvOf([...USED, 'AMBUJACEM', 'ACC']), big: mvOf(BIG), south: mvOf(SOUTH), pe: mvOf(USED_PE, peMove), pe5: mvOf(USED_PE, peMove5) };
const shortName = s => ({ ULTRACEMCO: 'UltraTech', AMBUJACEM: 'Ambuja', ACC: 'ACC', SHREECEM: 'Shree Cement', DALBHARAT: 'Dalmia Bharat', JKCEMENT: 'JK Cement', RAMCOCEM: 'Ramco', NUVOCO: 'Nuvoco', JKLAKSHMI: 'JK Lakshmi', BIRLACORPN: 'Birla Corp', HEIDELBERG: 'Heidelberg', STARCEMENT: 'Star Cement', ORIENTCEM: 'Orient Cement', INDIACEM: 'India Cements' }[s] || s);

// 4) Multiples (nearest half-turn)
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const MULT21 = half(OWN21.med * (1 + SENSMV.five / 100)), MULTCTRL = half(OWN_CTRL.med * (1 + SENSMV.ctrl / 100)), MULT12 = half(OWN_12M.med * (1 + SENSMV.m12 / 100));
// P/E cross-check: EPS before exceptional items (Screener Profit for PE ÷ shares) for actual years; our EPS for forecasts
const pfp = S.schedules['profit-loss']['Net Profit']['Profit for PE'], epsBy = {}, epsRep = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { epsBy[+p.slice(-4)] = pfp[p] / SH; epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; } });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughEps = fy => { const pk = Math.max(epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]); return !(epsBy[fy] > 0) || epsBy[fy] < 0.5 * pk; };
const peRows = evAll.filter(r => r.d >= BREAK).map(({ d, p, fy }) => ({ d, fy, m: p / epsBy[fy], t: troughEps(fy) })), peKept = peRows.filter(r => !r.t).map(r => r.m);
const PEOWN = { med: pct(peKept, 0.5), p25: pct(peKept, 0.25), n: peKept.length, min: Math.min(...peKept), max: Math.max(...peKept) };
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
let FM = null; try { FM = forwardMedian('INDIACEM', M); } catch (e) { FM = null; }

// 5) UltraTech context: the parent's forward EV/EBITDA at the 30-Sep close on our published UltraTech numbers
const UF = MU.forecast.F, UP = MU.forecast.dcf;
const ULT = { price: CL.ULTRACEMCO, tp: UP.tp, fwdEv: (MU.price.last * UF.shares - UF.treasury[0]) / UF.ebitda[1], mult: (MU.forecast.dcf.sotp?.parts || []).find(p => p.mult)?.mult };

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const ndPart = SP.find(p => /net debt/.test(p.name)), nd27 = ndPart ? -ndPart.metric : 0;
const AHFS = AS.valuation.parts.find(p => /held for sale/.test(p.name)).adj;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));
const fwdPe = price / F.eps[1];
const atMult = (m, eb = ebSep, extra = AHFS.base) => Math.round((eb * m - nd27 + extra) / shares / 10) * 10;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, BREAK_TXT, CONTROL, SH, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, QS, Q1, price, shares, mcap, sep, ix,
  CB, bld, EPT, opBy, evAll, evRows, evKept, OWN, OWN21, OWN_CTRL, OWN_12M, OWN_ALL21, evTroughFy, evByFy, netDebt26, evCoreNow, fwdEvNow, fwdEv27, fwdEvSep, q26, CL,
  SET, EXCL, USED, USED_PE, PE_EXCL, BIG, SOUTH, PEERS, P, evMove, evMove5, peMove, peMove5, sectorMv, k, SENSMV, shortName, MULT, MULT21, MULTCTRL, MULT12,
  epsBy, epsRep, peRows, PEOWN, kPe, PEMULT, FM, ULT, BM, mv, SP, ebSep, epsSep, nd27, AHFS, rating, buyBelow, sellAbove, ST, medTp, fwdPe, atMult };
