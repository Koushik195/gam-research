// Blue Dart Express initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). Consolidated.
//
// LOGISTICS PEER SET (set by BLUEDART, 15-Dec-2026; later logistics reports should match it):
//   USED: CONCOR, TCI, VRLLOG (five-year P/E and EV/EBITDA history, profitable throughout).
//   EXCLUDED: TCIEXP (Screener P/E / EV/EBITDA series blank before 26-May-2023: no five-year median, NESTLEIND precedent;
//     sensitivity row on its own window), DELHIVERY (losses FY21-24, listed May-2022, P/E up to 922x), MAHLOG (losses FY24-25,
//     P/E up to 663x), ALLCARGO (EPS Rs9.4 FY22 -> Rs0.05 FY26: distorted), GATI (no Screener page). Each report excludes itself.
//   Three usable names, so no widening; sub-sets are sensitivity rows. Five-year window from 30-Sep-2021 (sector-factor.js).
// PRIMARY METHOD: EV/EBITDA on Sep-28E EBITDA (MOSL 15x FY28E standalone; Emkay's DCF implies 11x FY28E consolidated). P/E and DCF
//   are cross-checks. LEASES (Ind AS 116) count as debt throughout: EV = market value + borrowings (incl. lease liabilities) - cash
//   and investments; EBITDA is after Ind AS 116 (rents excluded). New right-of-use assets are in the capex line.
// ONE-OFFS: exceptional items FY26 Rs44.0 cr (Labour Codes). Screener nets them into other income, so EBITDA is unaffected; the
//   P/E cross-check uses EPS before them (reported-EPS median = sensitivity, KANSAINER practice).
// TROUGH TEST (forward EPS < half the prior three-year peak): FY23-FY28 none (FY25 106 vs FY22 161: 66%). EBITDA never fell more than
//   9%. Not a turnaround. REGIME BREAK (1-Dec): the de-rating since 2024 is shared by the peers (own EV/EBITDA move ~-36% vs peers
//   ~-26%); the post-Apr-2025 and last-12-month windows are sensitivity rows.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BLUEDART', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BLUEDART.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BLUEDART', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', L12 = '2025-10-01', BRK = '2025-04-01', TCIX = '2023-05-26';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, SHARES = 2.3727934, shares = F.shares, mcap = price * SHARES;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, BS = C.balanceMar26, OI26 = C.otherIncomeFY26, CF = C.cashflow;
const leaseCash = y => CF[y].leasePrincipal + CF[y].leaseInterest;
const fcfAfterLeases = y => CF[y].cfo - CF[y].capex - leaseCash(y) - CF[y].interestPaid;
const cashMar26 = BS.cash + BS.investments + BS.otherBank, netDebtMar26 = BS.leaseTotal + BS.dhlLoan - cashMar26;

// 1) Tonnage x realisation build reproduces model revenue
const BL = AJ.build;
const build = (() => { let t = BL.base.tonnes, r = BL.base.revPerKg;
  return F.years.map((y, i) => { t *= 1 + BL.tonnageGrowth[i] / 100; r *= 1 + BL.revPerKgGrowth[i] / 100; return { y, t, r, rev: t * 1000 * r / 1e7 }; }); })();
build.forEach((x, i) => { if (Math.abs(x.rev / F.sales[i] - 1) > 0.003) throw new Error(`BLUEDART build ${x.y}: ${n0(x.rev)} vs model ${n0(F.sales[i])}`); });

// 2) Own one-year-forward series on every weekly close plus the as-of close
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}, epsAdj = {};
const pl = S.tables['profit-loss']; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
Object.assign(epsAdj, epsRep);
const exAdj = FY26.exceptional * (1 - 0.2517) / SHARES; // FY26 exceptional after tax at the statutory rate, per share
epsAdj[2026] = epsRep[2026] + exAdj;
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; epsAdj[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = M.price.series.filter(([d]) => d <= ASOF);
if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const ser = (pts, by) => pts.map(([d, p]) => [d, by[fyOf(d)] > 0 ? Math.round(p / by[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null);
const fwdAll = ser(weekly, epsAdj), fwd = fwdAll.filter(x => x[0] >= FROM), fwdRep = ser(weekly, epsRep).filter(x => x[0] >= FROM);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNREP = stat(fwdRep, FROM), OWN12 = stat(fwd, L12), POST = stat(fwd, BRK), OWNT = stat(fwd, TCIX);
const FM = forwardMedian('BLUEDART', M, { from: FROM });
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); return !(by[fy] > 0) || by[fy] < 0.5 * Math.max(...prev); };
const troughYears = [2023, 2024, 2025, 2026, 2027, 2028].filter(fy => trough(epsAdj, fy));

// EV/EBITDA: EV = price x shares + net debt (borrowings incl. leases - cash - investments) at the last reported year-end; ÷ next FY EBITDA
const ebBy = {}, ndBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fwdEvAll = weekly.map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * SHARES + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
const fwdEv = fwdEvAll.filter(x => x[0] >= FROM);
const EVS = stat(fwdEv, FROM), EV12 = stat(fwdEv, L12), EVPOST = stat(fwdEv, BRK), EVT = stat(fwdEv, TCIX);
const byFY = (s, fy) => stat(s, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // weeks whose forward year is fy
const ebTrough = [2023, 2024, 2025, 2026, 2027, 2028].filter(fy => trough(ebBy, fy));
const evNow = (mcap + ndBy[2026]) / F.ebitda[1], evSepNow = (mcap + ndBy[2026]) / sep(F.ebitda);
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);

// 3) Sector moves: peers' multiple at the 30-Sep close vs their own medians (Screener series, positive points), sector-factor.js method
const SET = D.peers.set, USED = D.peers.used, EXCL = Object.keys(D.peers.excluded).filter(s => SET.includes(s));
const ALLS = ['BLUEDART', ...SET];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const raw = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts;
const series = (sym, kind) => (kind === 'ev' ? raw(sym)?.evEbitda?.['EV Multiple'] : raw(sym)?.pe?.['Price to Earning']) || [];
const medFrom = (sym, from, kind) => { const v = series(sym, kind).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const cur = (s, kind) => (kind === 'ev' ? P[s]?.evEbitda : P[s]?.pe);
const mvFrom = (from, kind) => Object.fromEntries(ALLS.map(s => { const m = medFrom(s, from, kind); return [s, cur(s, kind) && m ? (cur(s, kind) / m - 1) * 100 : null]; }));
const ev5 = mvFrom(FIVE, 'ev'), pe5 = mvFrom(FIVE, 'pe'), ev12 = mvFrom(L12, 'ev'), pe12 = mvFrom(L12, 'pe'), evB = mvFrom(BRK, 'ev'), peB = mvFrom(BRK, 'pe'), evT = mvFrom(TCIX, 'ev'), peT = mvFrom(TCIX, 'pe');
const medEv = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FIVE, 'ev')])), medPe = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FIVE, 'pe')]));
const secEv = qmed(USED.map(s => ev5[s])), secPe = qmed(USED.map(s => pe5[s])), kEv = 1 + secEv / 100, kPe = 1 + secPe / 100;
const WT = [...USED, 'TCIEXP'], EXC = USED.filter(s => s !== 'CONCOR');
const subsets = { ev12: qmed(USED.map(s => ev12[s])), pe12: qmed(USED.map(s => pe12[s])), evPost: qmed(USED.map(s => evB[s])), pePost: qmed(USED.map(s => peB[s])),
  evTci: qmed(WT.map(s => evT[s])), peTci: qmed(WT.map(s => peT[s])), evExConcor: qmed(EXC.map(s => ev5[s])), evWithDel: qmed([...USED, 'DELHIVERY', 'MAHLOG'].map(s => ev5[s])) };
const ownEv = ev5.BLUEDART, ownPe = pe5.BLUEDART;
const shortName = s => ({ BLUEDART: 'Blue Dart', CONCOR: 'Container Corp', TCI: 'Transport Corp of India', VRLLOG: 'VRL Logistics', TCIEXP: 'TCI Express', DELHIVERY: 'Delhivery', MAHLOG: 'Mahindra Logistics', ALLCARGO: 'Allcargo' }[s] || s);
const cagr = sym => { const T = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables['profit-loss'];
  const v = p => { const i = T.periods.indexOf(p); return i >= 0 ? (T.rows.Sales || T.rows.Revenue)[i] : null; }; const a = v('Mar 2023'), z = v('Mar 2026'); return a && z ? (Math.pow(z / a, 1 / 3) - 1) * 100 : null; };
const CAGR = Object.fromEntries(ALLS.map(s => [s, cagr(s)]));

// 4) Multiples (nearest half-turn): base = own median since Apr-2021 x five-year sector move; bull = no move; bear = p25 x move
const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };
const MULT = { base: half(OWN.med * kPe), bull: half(OWN.med), bear: half(OWN.p25 * kPe) };
const ebSep = { base: sep(F.ebitda) }, ndSep = -sep(F.treasury);
const peM = (blend, key) => blend.methods.find(m => m.key === key).metric;
const epsSep = { base: peM(V.blend, 'pe'), bull: peM(SC.bull.blend, 'pe'), bear: peM(SC.bear.blend, 'pe') };
const tpEv = m => Math.round((m * ebSep.base - ndSep) / shares / 5) * 5, tpPe = m => Math.round(m * epsSep.base / 5) * 5;
const ALT = { ev12: half(EV12.med * (1 + subsets.ev12 / 100)), evPost: half(EVPOST.med * (1 + subsets.evPost / 100)), evTci: half(EVT.med * (1 + subsets.evTci / 100)),
  evExConcor: half(EVS.med * (1 + subsets.evExConcor / 100)), evWithDel: half(EVS.med * (1 + subsets.evWithDel / 100)), evOwn: half(EVS.med * (1 + ownEv / 100)),
  peRep: half(OWNREP.med * kPe), peHouse: half(FM.median * kPe), pe12: half(OWN12.med * (1 + subsets.pe12 / 100)), pePost: half(POST.med * (1 + subsets.pePost / 100)) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagr = (Math.pow(F.eps[2] / epsAdj[2026], 1 / 3) - 1) * 100;
const ST = D.street.brokers, current = ST.filter(s => !s.pre && s.tp), medTp = medOf(current.map(s => s.tp));
const mo = ST.find(s => s.broker === 'Motilal Oswal' && !s.pre), em = ST.find(s => s.broker === 'Emkay Global');
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr, price), lo52 = Math.min(...pxYr, price); // series is weekly; the as-of close is included

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, L12, BRK, TCIX, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, sa, sq, b, price, SHARES, shares, mcap, sep,
  Q1, FY26, BS, OI26, CF, leaseCash, fcfAfterLeases, cashMar26, netDebtMar26, BL, build, fyOf, epsRep, epsAdj, exAdj, fwd, fwdAll, fwdRep, OWN, OWNREP, OWN12, POST, OWNT, FM, troughYears, ebTrough,
  ebBy, ndBy, fwdEv, fwdEvAll, EVS, EV12, EVPOST, EVT, byFY, evNow, evSepNow, fwdNow, sepNow, SET, USED, EXCL, PEERS, P, ev5, pe5, ev12, pe12, evB, peB, evT, peT, medEv, medPe, secEv, secPe, kEv, kPe,
  subsets, ownEv, ownPe, shortName, CAGR, evMULT, MULT, ebSep, ndSep, epsSep, tpEv, tpPe, ALT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, current, medTp, mo, em, hi52, lo52 };

if (require.main === module) {
  console.log('build', build.map(r => `${r.y} t ${n0(r.t)} r ${n2(r.r)} rev ${n0(r.rev)}`).join(' | '), 'model', F.sales.map(n0).join('/'), 'cash', n1(cashMar26), 'ND', n1(netDebtMar26));
  console.log('EVS', EVS, 'EV12', EV12.med, 'EVPOST', EVPOST.med, 'EVT', EVT.med, 'byFY', [2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000}:${byFY(fwdEv, y).med}`).join(' '), 'now', n1(evNow), n1(evSepNow));
  console.log('PE', OWN, 'rep', OWNREP.med, 'house', FM.median, FM.troughYears, '12m', OWN12.med, 'post', POST.med, 'tci', OWNT.med, 'troughs', troughYears, ebTrough, 'exAdj', n2(exAdj), 'fwdNow', n1(fwdNow), n1(sepNow));
  console.log('ev5', JSON.stringify(Object.fromEntries(Object.entries(ev5).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'pe5', JSON.stringify(Object.fromEntries(Object.entries(pe5).map(([s, v]) => [s, v && +v.toFixed(1)]))));
  console.log('secEv', secEv.toFixed(2), 'secPe', secPe.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v && +v.toFixed(1)]))));
  console.log('evMULT', evMULT, 'MULT', MULT, 'ALT', ALT, 'ebSep', n0(ebSep.base), 'ndSep', n0(ndSep), 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'hi/lo', hi52, lo52);
}
