// TD Power Systems context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset sensitivities,
// street summary and rating. Called by TDPOWERSYS.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNC, OWNW, OWNP, OWN12, OWNPRE, k, sectorP, sector12, sectorEv, subsets, half, medOf, weekly, fyOf, stat, FROM, shares, price } = X;
  // 4) Multiples (nearest half-turn): base = house forward-P/E median since Apr-2021 x the peers' five-year move;
  //    bull / bear = own 75th / 25th percentile x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    core: half(OWNC.med * k), allWeekly: half(OWNW.med * k), postBreak: half(OWNP.med * (1 + sectorP / 100)), last12: half(OWN12.med * (1 + sector12 / 100)),
    preBreak: half(OWNPRE.med * k), noMove: half(OWN.med), closest: half(OWN.med * (1 + subsets.closest / 100)), exLtKpil: half(OWN.med * (1 + subsets.exLtKpil / 100)),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021 (EV at each weekly close = market value plus the
  // last reported year-end net debt (borrowings less cash and investments); forward-year EBITDA, Screener basis), x the
  // peers' five-year EV/EBITDA move.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.shares[i]; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = weekly.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM);
  const kEv = 1 + sectorEv / 100;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.p75 * kEv), bear: half(EVS.p25 * kEv) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp && !s.superseded);
  const medTp = medOf(latest.map(s => s.tp)), minTp = Math.min(...latest.map(s => s.tp)), maxTp = Math.max(...latest.map(s => s.tp));
  const nBuy = latest.filter(s => /Buy|Accumulate|Add|Outperform/i.test(s.rating)).length, nHold = latest.filter(s => /Hold|Neutral/i.test(s.rating)).length, nSell = latest.filter(s => /Sell|Reduce/i.test(s.rating)).length;
  // Dilution sensitivity: the Rs600 cr QIP approved at the 10-Sep-2026 EGM but allotted only in Oct-2026 (after the as-of date).
  const qipShares = 600 / price; // crore shares if issued at the 30-Sep close
  const qipDil = qipShares / shares * 100;
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, kEv, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, minTp, maxTp, nBuy, nHold, nSell, qipShares, qipDil };
};
