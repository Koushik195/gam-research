// Usha Martin context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset sensitivities, street
// summary and rating. Called by USHAMART.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, SC, D, OWN, OWNR, OWNW, OWNP, k, sectorP, sectorEv, subsets, half, medOf, weekly, fyOf, stat, FROM, POST, shares, price } = X;
  // 4) Multiples (nearest half-turn): base = forward-P/E median (EPS before one-offs) since Apr-2021 x the peers' five-year move;
  //    bull / bear = own 75th / 25th percentile x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    reported: half(OWNR.med * k), allWeekly: half(OWNW.med * k), postBreak: half(OWNP.med * (1 + sectorP / 100)), noMove: half(OWN.med),
    pipes: half(OWN.med * (1 + subsets.pipes / 100)), bharat: half(OWN.med * (1 + subsets.bharat / 100)), capgoods: half(OWN.med * (1 + subsets.capgoods / 100)), exporters: half(OWN.med * (1 + subsets.exporters / 100)),
    street: 25,
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021 (EV at each weekly close using the last reported
  // year-end net debt and share count; forward-year EBITDA, Screener basis), x the peers' five-year EV/EBITDA move.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.shares[i]; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = weekly.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM), EVP = stat(fwdEv, POST);
  const kEv = 1 + sectorEv / 100;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.p75 * kEv), bear: half(EVS.p25 * kEv) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCoreB = X.epsCore[2026];
  const epsCagr = (Math.pow(F.eps[2] / epsCoreB, 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp && s.latest);
  const medTp = medOf(latest.map(s => s.tp));
  const nBuy = latest.filter(s => /Buy|Accumulate|Add|Outperform/i.test(s.rating)).length, nSell = latest.filter(s => /Sell|Reduce/i.test(s.rating)).length;
  // Implied multiple: what the street's 25x pays for, and what our target implies on PL's own Sep-28E EPS
  const plEpsSep = 594 / 25;
  const impliedPe = V.tp / epsSep.base, pricePe = price / epsSep.base;
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, EVP, kEv, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCoreB, epsCagr, ST, latest, medTp, nBuy, nSell, plEpsSep, impliedPe, pricePe };
};
