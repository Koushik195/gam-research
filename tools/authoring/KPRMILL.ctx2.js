// K.P.R. Mill initiation: derived multiples, EV/EBITDA history and the street (second half of the shared context).
// Everything in KPRMILL.ctx.js is re-exported, so the Part B files require only this file.
const X = require('./KPRMILL.ctx');
const { D, M, S, F, V, A, SC, ASOF, half, medOf, pct, n0, n1, price, shares, sep, HA, FM, POST12, POST25, POSTRE, PRERE, DR12, DR25, DRRE, k, SUB, own5, sectorEv, fyOf, ratingFor, buyAt, sellAt } = X;

// 4) Multiples (nearest half-turn): base = own median × sector move; bull = 75th percentile × move; bear = 25th percentile × move.
//    (The sector move is upward here, so "no sector move" would sit below the base and cannot be the bull case.)
const MULT = { base: half(FM.median * k), bull: half(HA.p75 * k), bear: half(HA.p25 * k) };
const ALT = {
  post12: half(POST12.med * (1 + DR12.med / 100)), post25: half(POST25.med * (1 + DR25.med / 100)), postRe: half(POSTRE.med * (1 + DRRE.med / 100)), preRe: half(PRERE.med * k),
  ownMove: half(FM.median * (1 + own5 / 100)), noMove: half(FM.median),
  all5: half(FM.median * (1 + SUB.all5 / 100)), withPage: half(FM.median * (1 + SUB.withPage / 100)), withLoss: half(FM.median * (1 + SUB.withLoss / 100)), gokex: half(FM.median * (1 + SUB.gokex / 100)) };
const peM = bl => bl.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
const tpRaw = m => m * epsSep.base;                       // unrounded value at a multiple
const tpAt = m => n0(Math.round(tpRaw(m) / 5) * 5);       // engine rounding (nearest ₹5)
const upAt = m => (Math.round(tpRaw(m) / 5) * 5 / price - 1) * 100;

// EPS before treasury income (sensitivity): strip other income after tax from Sep-28E EPS and add net cash per share back
const AS = M.forecast.assumptions;
const oiSep = sep(F.otherIncome), taxSep = sep(AS.taxRate) / 100;
const coreEpsSep = epsSep.base - oiSep * (1 - taxSep) / shares;
const cashPerShareSep = sep(F.treasury) / shares;         // net cash at Sep-28E (average of Mar-28E and Mar-29E)

// EV/EBITDA cross-check, built like the P/E: one-year-forward EV/EBITDA since Apr-2021 (EV = price × shares less net cash at
// the last March, Screener basis; EBITDA of the next full year before other income, our estimates for FY27-28E), every
// fifth weekly close, × the peers' five-year EV/EBITDA move.
const ebitdaFy = {}, treasFy = {}, sharesFy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebitdaFy[y] = A.ebitda[i]; treasFy[y] = (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0); sharesFy[y] = A.shares[i]; });
F.years.forEach((y, i) => (ebitdaFy[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const lastMar = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() : dt.getFullYear() - 1; };
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0);
const evSeries = weekly.filter(([d]) => d >= '2021-04-01').map(([d, p]) => [d, Math.round((p * sharesFy[lastMar(d)] - treasFy[lastMar(d)]) / ebitdaFy[fyOf(d)] * 10) / 10]).filter(x => x[1] > 0);
const evHist = evSeries.map(x => x[1]), evMed = medOf(evHist), evP25 = pct(evHist, 0.25), evP75 = pct(evHist, 0.75);
const ke = 1 + sectorEv / 100;
const evMULT = { base: half(evMed * ke), bull: half(evP75 * ke), bear: half(evP25 * ke) };
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda);
const evNow = (price * shares - X.treas0) / F.ebitda[1];

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const multUnrounded = FM.median * k;
const tpUnrounded = tpRaw(multUnrounded), upUnrounded = (tpUnrounded / price - 1) * 100;       // unrounded multiple, unrounded value
const tpRoundedMult = tpRaw(MULT.base), upRoundedMult = (tpRoundedMult / price - 1) * 100;     // rounded multiple, value before ₹5 rounding

// Street as it stood on 30-Sep-2026 (latest note per broker, read by us)
const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
const medTp = medOf(latest.map(s => s.tp));
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr), lo52 = Math.min(...pxYr);
const pxAt = d => { let v = null; for (const x of px) { if (x[0] > d) break; v = x[1]; } return v; };

module.exports = { ...X, MULT, ALT, epsSep, tpRaw, tpAt, upAt, oiSep, coreEpsSep, cashPerShareSep, evSeries, evMed, evP25, evP75, evMULT, ttmEbitda, ebitdaSep28, evNow,
  BM, mv, rating, buyBelow, sellAbove, multUnrounded, tpUnrounded, upUnrounded, tpRoundedMult, upRoundedMult, ST, latest, medTp, hi52, lo52, pxAt };

if (require.main === module) {
  const { LINES, medByFy, fwdNow, sepNow, trailPe, dr5, P, MED5, sector, ev5, KEYS } = X;
  console.log('lines', [...KEYS, 'total'].map(x => x + ' ' + LINES[x].map(n0).join('/')).join(' | '), 'F.sales', F.sales, 'treas0', n0(X.treas0), 'OI', F.otherIncome.map(n1));
  console.log('FM', FM.median, FM.medianAll, FM.troughYears, 'HA', HA, 'byFy', medByFy, 'now', n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('POST12', POST12, 'POST25', POST25, 'POSTRE', POSTRE, 'PRERE', PRERE);
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)} (pe ${P[s]?.pe}, med ${MED5[s] && MED5[s].toFixed(1)})`).join(', '));
  console.log('ev5', Object.entries(ev5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '));
  console.log('sector', sector.toFixed(2), 'ev', sectorEv.toFixed(2), 'SUB', SUB, 'DR12', DR12.med.toFixed(2), 'DR25', DR25.med.toFixed(2), 'DRRE', DRRE.med.toFixed(2), 'own5', own5.toFixed(1));
  console.log('MULT', MULT, 'ALT', ALT, 'ev', evMed, evP25, evP75, evMULT, 'evNow', n1(evNow), 'ebitdaSep28', n0(ebitdaSep28), 'epsSep', epsSep, 'core', n1(coreEpsSep), n0(cashPerShareSep));
  console.log('tp', V.tp, 'up', V.upside.toFixed(1), rating, 'unrounded', multUnrounded.toFixed(2), tpUnrounded.toFixed(1), upUnrounded.toFixed(2), 'roundedMult', tpRoundedMult.toFixed(1), upRoundedMult.toFixed(2), 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'medTp', medTp, 'buy<', buyBelow, 'sell>', sellAbove, 'hi/lo', hi52, lo52, 'F.eps', F.eps.map(n1));
}
