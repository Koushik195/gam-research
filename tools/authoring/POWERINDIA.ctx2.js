// Hitachi Energy India context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset sensitivities,
// street summary and rating. Called by POWERINDIA.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNW, OWNPRE, OWNT, OWN12, OWN21, OWN21x23, FM, k, k5, kEv, subsets, half, medOf, grid, fyOf, stat, BREAK, shares } = X;
  // 4) Multiples (derived, nearest half-turn). Base = own forward median since the 1-Apr-2024 break x the peers' move over the
  //    same window (turnaround rule). Bull = own median with no sector move; bear = own 25th percentile x the move (BHEL).
  const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
  const ALT = {
    since21: half(OWN21.med * k5), since21x23: half(OWN21x23.med * k5), house: half(FM.median * k5), weekly: half(OWNW.med * k),
    pre: half(OWNPRE.med * (1 + subsets.pre / 100)), trail: half(OWNT.med * (1 + subsets.trail / 100)), r12: half(OWN12.med * (1 + subsets.r12 / 100)),
    electrical: half(OWN.med * (1 + subsets.electricalB / 100)), capgoods: half(OWN.med * (1 + subsets.capgoodsB / 100)), withExcl: half(OWN.med * (1 + subsets.withExclB / 100)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = (m, e = epsSep.base) => Math.round(m * e / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since the break (EV at each grid close using the last reported
  // March year-end net cash and share count, ÷ next fiscal year's EBITDA, Screener basis), x the peers' EV/EBITDA move over the
  // same window (EV/EBITDA analogue of the factor, CGPOWER precedent).
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { if (!/^FY\d\d$/.test(l)) return; const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.shares[i]; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = grid.filter(([d]) => d >= BREAK).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, BREAK);
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = medOf(latest.map(s => s.tp)), postQ1 = latest.filter(s => s.date >= '2026-08-07'), medTpPost = medOf(postQ1.map(s => s.tp));
  const withEps = ST.filter(s => s.eps && s.eps.FY28E);
  const stMults = ST.filter(s => /P\/E/.test(s.method || '') && s.multiple).map(s => parseFloat(s.multiple)), stMult = medOf(stMults);
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating);
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nHold = latest.length - nBuy - nSell;
  const streetEps = k2 => medOf(withEps.filter(s => s.eps[k2]).map(s => s.eps[k2]));
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, postQ1, medTpPost, withEps, stMults, stMult, nBuy, nSell, nHold, streetEps };
};

if (require.main === module) {
  const X = require('./POWERINDIA.ctx');
  const r = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([s, v]) => [s, v == null ? null : +(+v).toFixed(1)])));
  console.log('trough', r(X.trough23), 'house', X.FM.median, X.FM.medianAll, X.FM.troughYears);
  console.log('OWN', r(X.OWN), 'weekly', X.OWNW.med, 'pre', X.OWNPRE.med, 'trail', X.OWNT.med, 'r12', X.OWN12.med, 'since21', X.OWN21.med, 'since21x23', X.OWN21x23.med);
  console.log('byFY', [2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000}:${X.byFY(y).med}`).join(' '), 'now fwd27', X.n1(X.fwd27), 'fy28', X.n1(X.fwdNow), 'sep', X.n1(X.sepNow), 'trail', X.n1(X.trailPe));
  console.log('drB', r(X.drB), '\nsectorB', X.sectorB.toFixed(2), '5y', X.sector5.toFixed(2), 'ev', X.sectorEv.toFixed(2), 'subsets', r(X.subsets));
  console.log('MULT', X.MULT, 'EV', X.EVS.med, X.evMULT, 'ALT', JSON.stringify(X.ALT), '\naltTp', JSON.stringify(X.altTp));
  console.log('epsSep', X.epsSep, 'tp', X.V.tp, 'up', X.V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'post', X.medTpPost, 'stMult', X.stMult, 'dcf', Math.round(X.mv('dcf').value), 'ev', Math.round(X.mv('ev').value));
}
