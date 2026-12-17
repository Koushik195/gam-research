// MedPlus Health Services initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). CONSOLIDATED.
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: EV/EBITDA on Sep-28E EBITDA, the street's method (Arete 15x Jun-28E, 24-Jul-2026; Keynote 17x FY27E, 28-Jul-2026; both
//   on EBITDA after Ind AS 116; Nomura's method not public). P/E and DCF are cross-checks. LEASES count as debt throughout (the
//   engine's treatment; ABLBL / BLUEDART precedents): EV = market value + lease liabilities + bank debt - cash and bank deposits;
//   EBITDA is Screener's (after Ind AS 116, before other income). Cash by year is the company's "cash, bank balances and bank
//   deposits" (company.json cashByYear), because Screener's cash line leaves out longer bank deposits (Rs623 cr of IPO money at Mar-22).
// PEER SET: the house retail set (DMART.ctx.js, as matched by MANYAVAR and ABLBL): DMART, TRENT, METROBRAND, BATAINDIA, PAGEIND.
//   ABFRL and SHOPERSTOP excluded (losses / distorted), VMM excluded (listed Dec-2024; sensitivity row). MedPlus is not a member.
//   APOLLOHOSP (owner of Apollo Pharmacy; mostly hospitals) = sensitivity row only.
// WINDOW: listed Dec-2021, so the own window is 1-Apr-2022 to 30-Sep-2026 (IPO months skipped; 4.5 years), on EVERY weekly close
//   plus the as-of close, and the sector move is the peers' multiple at the 30-Sep close vs their own medians over the SAME window.
// TROUGH TEST (forward EPS below half the best of the previous three years): FY23 Rs4.17 vs FY22 Rs8.03 (52%) and FY24 Rs5.48
//   (68%) both pass, narrowly for FY23; no trough years. EPS was low but positive, so the 24-Nov turnaround rule does not apply
//   (HBLENGINE / KIRLOSBROS precedents): the since-listing window is the base and later windows are flagged sensitivity rows.
// REGIME (1-Dec decision): forward EV/EBITDA fell from 25-35x (FY23-24) to ~10x at 30-Sep-2026, more than peers (stock-specific
//   de-rating: HAVELLS / BATAINDIA / MANYAVAR pattern). Published on the rule; post-break windows are sensitivity rows; flagged.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MEDPLUS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MEDPLUS.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'MEDPLUS', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2021-12-23', FROM = '2022-04-01', BRK = '2024-04-01', L12 = '2025-10-01', FIVE = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK 7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = half FY28E + half FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, BS = C.balanceMar26, CF = C.cashflow, PLAN = C.plan, HIST = C.history;
const leaseCash = y => CF[y].leasePrincipal + CF[y].leaseInterest;
const fcfAfterLeases = y => CF[y].cfo - CF[y].capex - leaseCash(y);
const netDebtMar26 = BS.leaseTotal + BS.bankDebt - BS.cashCo;

// 1) Segment build reproduces model revenue
const BL = AJ.build;
const build = (() => { let p = BL.base.pharmacy, d = BL.base.diagnostics, o = BL.base.others;
  return F.years.map((y, i) => { p *= 1 + BL.pharmacyGrowth[i] / 100; d *= 1 + BL.diagnosticsGrowth[i] / 100; o *= 1 + BL.othersGrowth[i] / 100; return { y, p, d, o, rev: p + d + o }; }); })();
build.forEach((r, i) => { if (Math.abs(r.rev / F.sales[i] - 1) > 0.002) throw new Error(`MEDPLUS build ${r.y}: ${n0(r.rev)} vs model ${n0(F.sales[i])}`); });
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);
const rentPct = FY26.rent / FY26.revenue * 100; // store rent as % of revenue: the gap between our EBITDA and the company's operating EBITDA
const opEbitdaF = F.ebitda.map((e, i) => e - F.sales[i] * (rentPct + 0.1 * (i + 1)) / 100); // rough company-basis operating EBITDA

// 2) Own one-year-forward EV/EBITDA and P/E on every weekly close plus the as-of close (realised figures, then ours)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsBy = {}, ebBy = {}, ndBy = {}, shBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); epsBy[y] = A.eps[i]; ebBy[y] = A.ebitda[i]; shBy[y] = A.shares[i];
  ndBy[y] = (A.borrowings[i] || 0) - (C.cashByYear[y] ?? ((A.cash[i] || 0) + (A.investments[i] || 0))); });
F.years.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBy[fy] = F.eps[i]; ebBy[fy] = F.ebitda[i]; });
const weekly = M.price.series.filter(([d]) => d <= ASOF);
if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const fwdEvAll = weekly.map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * (shBy[fy - 2] || shares) + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
const fwdPeAll = weekly.map(([d, p]) => [d, epsBy[fyOf(d)] > 0 ? Math.round(p / epsBy[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: qmed(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const fwdEv = fwdEvAll.filter(x => x[0] >= FROM), fwdPe = fwdPeAll.filter(x => x[0] >= FROM);
const EVS = stat(fwdEvAll, FROM), EVB = stat(fwdEvAll, BRK), EV12 = stat(fwdEvAll, L12), EVL = stat(fwdEvAll, LISTED), EVPRE = stat(fwdEvAll, FROM, '2024-03-31');
const PES = stat(fwdPeAll, FROM), PEB = stat(fwdPeAll, BRK), PE12 = stat(fwdPeAll, L12);
const FM = forwardMedian('MEDPLUS', M, { from: FROM });
const byFY = fy => ({ ev: stat(fwdEvAll, `${fy - 1}-04-01`, `${fy}-03-31`).med, pe: stat(fwdPeAll, `${fy - 1}-04-01`, `${fy}-03-31`).med });
const evNow = (mcap + ndBy[2026]) / F.ebitda[1], evSepNow = (mcap - sep(F.treasury)) / sep(F.ebitda), ev27 = (mcap + ndBy[2026]) / F.ebitda[0];
const peNow = price / F.eps[1], peSepNow = price / sep(F.eps), pe27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
const trailEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), trailEv = (mcap + ndBy[2026]) / trailEbitda;
const trough = fy => { const prev = [epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]].filter(v => v != null); return !(epsBy[fy] > 0) || (prev.length && epsBy[fy] < 0.5 * Math.max(...prev)); };
const troughYears = [2023, 2024, 2025, 2026, 2027, 2028].filter(trough);

// 3) Sector moves over the same window (peers' Screener series, positive points; current multiple from asof-peers.js)
const SET = D.peers.set, USED = D.peers.used, SENS = D.peers.sensitivity;
const ALLS = ['MEDPLUS', ...SET, ...SENS.filter(s => !SET.includes(s))];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const raw = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const series = (sym, kind) => (kind === 'ev' ? raw(sym).charts?.evEbitda?.['EV Multiple'] : raw(sym).charts?.pe?.['Price to Earning']) || [];
const medFrom = (sym, from, kind) => { const v = series(sym, kind).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const cur = (s, kind) => (kind === 'ev' ? P[s]?.evEbitda : P[s]?.pe);
const mvFrom = (from, kind) => Object.fromEntries(ALLS.map(s => { const m = medFrom(s, from, kind); return [s, cur(s, kind) > 0 && m ? (cur(s, kind) / m - 1) * 100 : null]; }));
const evW = mvFrom(FROM, 'ev'), peW = mvFrom(FROM, 'pe'), evB = mvFrom(BRK, 'ev'), peB = mvFrom(BRK, 'pe'), ev12 = mvFrom(L12, 'ev'), ev5 = mvFrom(FIVE, 'ev');
const medEv = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM, 'ev')])), medPe = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM, 'pe')]));
const secEv = qmed(USED.map(s => evW[s])), secPe = qmed(USED.map(s => peW[s])), kEv = 1 + secEv / 100, kPe = 1 + secPe / 100;
const subsets = { evPost: qmed(USED.map(s => evB[s])), pePost: qmed(USED.map(s => peB[s])), ev12: qmed(USED.map(s => ev12[s])), evFive: qmed(USED.map(s => ev5[s])),
  evVmm: qmed([...USED, 'VMM'].map(s => evW[s])), evExBata: qmed(USED.filter(s => s !== 'BATAINDIA').map(s => evW[s])), evApollo: evW.APOLLOHOSP };
const ownEv = evW.MEDPLUS, ownPe = peW.MEDPLUS;
const shortName = s => ({ MEDPLUS: 'MedPlus', DMART: 'DMart', TRENT: 'Trent', METROBRAND: 'Metro Brands', BATAINDIA: 'Bata India', PAGEIND: 'Page Industries', ABFRL: 'Aditya Birla Fashion', SHOPERSTOP: 'Shoppers Stop', VMM: 'Vishal Mega Mart', APOLLOHOSP: 'Apollo Hospitals' }[s] || s);
const cagr = sym => { const T = raw(sym).tables['profit-loss']; const v = p => { const i = T.periods.indexOf(p); return i >= 0 ? (T.rows.Sales || T.rows.Revenue)[i] : null; }; const a = v('Mar 2023'), z = v('Mar 2026'); return a && z ? (Math.pow(z / a, 1 / 3) - 1) * 100 : null; };
const CAGR = Object.fromEntries(['MEDPLUS', ...USED, 'VMM', 'APOLLOHOSP'].map(s => [s, cagr(s)]));

// 4) Multiples (nearest half-turn): base = own median since 1-Apr-2022 x same-window move; bull = no move; bear = p25 x move
const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };
const MULT = { base: half(PES.med * kPe), bull: half(PES.med), bear: half(PES.p25 * kPe) };
const ebSep = sep(F.ebitda), ndSep = -sep(F.treasury);
const met = (blend, key) => blend.methods.find(m => m.key === key).metric;
const epsSep = { base: met(V.blend, 'pe'), bull: met(SC.bull.blend, 'pe'), bear: met(SC.bear.blend, 'pe') };
const tpEv = m => Math.round((m * ebSep - ndSep) / shares / 5) * 5, tpPe = m => Math.round(m * epsSep.base / 5) * 5;
const ALT = { evPost: half(EVB.med * (1 + subsets.evPost / 100)), ev12: half(EV12.med * (1 + subsets.ev12 / 100)), evVmm: half(EVS.med * (1 + subsets.evVmm / 100)), evExBata: half(EVS.med * (1 + subsets.evExBata / 100)),
  evApollo: half(EVS.med * (1 + subsets.evApollo / 100)), evOwn: half(EVS.med * (1 + ownEv / 100)), evNoMove: half(EVS.med), evListed: half(EVL.med * kEv), pePost: half(PEB.med * (1 + subsets.pePost / 100)), peHouse: half(FM.median * kPe) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
const ST = D.street.brokers, current = ST.filter(s => !s.pre && s.tp), medTp = medOf(current.map(s => s.tp));
const kn = ST.find(s => s.broker === 'Keynote Capitals' && !s.pre), ar = ST.find(s => s.broker === 'Arete Securities' && !s.pre), nm = ST.find(s => s.broker === 'Nomura');
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr, price), lo52 = Math.min(...pxYr, price);

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, BRK, L12, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, sa, sq, b, price, shares, mcap, sep,
  Q1, FY26, BS, CF, PLAN, HIST, leaseCash, fcfAfterLeases, netDebtMar26, BL, build, ttmOI, rentPct, opEbitdaF, fyOf, epsBy, ebBy, ndBy, fwdEv, fwdPe, fwdEvAll, fwdPeAll, EVS, EVB, EV12, EVL, EVPRE, PES, PEB, PE12, FM, byFY,
  evNow, evSepNow, ev27, peNow, peSepNow, pe27, trailEps, trailPe, trailEbitda, trailEv, troughYears, SET, USED, SENS, ALLS, PEERS, P, evW, peW, evB, peB, medEv, medPe, secEv, secPe, kEv, kPe, subsets, ownEv, ownPe, shortName, CAGR,
  evMULT, MULT, ebSep, ndSep, epsSep, tpEv, tpPe, ALT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, current, medTp, kn, ar, nm, hi52, lo52 };

if (require.main === module) {
  console.log('build', build.map(r => `${r.y} ${n0(r.rev)}`).join(' | '), 'model', F.sales.map(n0).join('/'), 'ttmOI', ttmOI, 'ND26', n0(netDebtMar26), 'ndBy', JSON.stringify(ndBy), 'opE', opEbitdaF.map(n0).join('/'));
  console.log('EVS', EVS, 'post', EVB.med, '12m', EV12.med, 'listed', EVL.med, 'pre', EVPRE.med, '| PES', PES, 'post', PEB.med, 'house', FM.median, FM.troughYears, 'troughs', troughYears);
  console.log('byFY', [2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}: ${byFY(y).ev}/${byFY(y).pe}`).join('  '), 'now EV', n1(ev27), n1(evNow), n1(evSepNow), 'trail', n1(trailEv), 'PE', n1(pe27), n1(peNow), n1(peSepNow), 'trail', n1(trailPe));
  console.log('evW', Object.entries(evW).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| peW', Object.entries(peW).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '));
  console.log('secEv', secEv.toFixed(2), 'secPe', secPe.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))));
  console.log('evMULT', evMULT, 'MULT', MULT, 'ALT', ALT, 'ebSep', n0(ebSep), 'ndSep', n0(ndSep), 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'hi/lo', hi52, lo52);
}
