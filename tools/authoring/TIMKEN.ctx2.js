// Timken India context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset sensitivities, street
// summary and rating. Called by TIMKEN.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNR, OWNP, k, sector5, sectorP, sectorEv, cg5, auto5, half, medOf, weekly, fyOf, stat, FROM, POST, shares } = X;
  // 4) Multiples (nearest half-turn): base = own forward P/E median since 1-Apr-2021 (EPS before the FY25 one-off) x the peers'
  //    five-year move; bull / bear = own 75th / 25th percentile x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    reported: half(OWNR.med * k), postApr23: half(OWNP.med * (1 + sectorP / 100)), noMove: half(OWN.med),
    capGoodsOnly: half(OWN.med * (1 + cg5 / 100)), autoSet: half(OWN.med * (1 + auto5 / 100)), street55: 55, street40: 40,
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since 1-Apr-2021 (EV at each weekly close = price x shares + the last
  // reported year-end borrowings less cash and investments; forward-year EBITDA, Screener basis) x the peers' five-year move.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.shares[i]; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = weekly.filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM), EVP = stat(fwdEv, POST);
  const kEv = 1 + sectorEv / 100;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.p75 * kEv), bear: half(EVS.p25 * kEv) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsBase26 = A.eps[b];
  const epsCagr = (Math.pow(F.eps[2] / epsBase26, 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = latest.length ? medOf(latest.map(s => s.tp)) : null;
  const nBuy = latest.filter(s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating)).length, nHold = latest.filter(s => /Hold|Neutral/i.test(s.rating)).length, nSell = latest.filter(s => /Sell|Reduce|Underweight/i.test(s.rating)).length;
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, EVP, kEv, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, nBuy, nHold, nSell };
};
