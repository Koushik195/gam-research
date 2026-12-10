// Honeywell Automation context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset sensitivities, street
// summary and rating. Called by HONAUT.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNP, OWN12, FM, k, sector5, sectorP, sector12, sectorEv, elec5, mnc5, half, medOf, weekly, fyOf, stat, FROM, shares, price } = X;
  // 4) Multiples (nearest half-turn): base = own forward P/E median since 1-Apr-2021 (house grid) x the peers' five-year move;
  //    bull / bear = own 75th / 25th percentile x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    postBreak: half(OWNP.med * (1 + sectorP / 100)), last12: half(OWN12.med * (1 + sector12 / 100)), noMove: half(OWN.med),
    electricalOnly: half(OWN.med * (1 + elec5 / 100)), mncOnly: half(OWN.med * (1 + mnc5 / 100)), street45: 45, street50: 50,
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
  const EVS = stat(fwdEv, FROM), EVP = stat(fwdEv, '2024-04-01');
  const kEv = 1 + sectorEv / 100;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.p75 * kEv), bear: half(EVS.p25 * kEv) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = latest.length ? medOf(latest.map(s => s.tp)) : null;
  const postQ1 = latest.filter(s => s.date >= '2026-07-29'), medTpPost = medOf(postQ1.map(s => s.tp));
  const nBuy = latest.filter(s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating)).length, nHold = latest.filter(s => /Hold|Neutral/i.test(s.rating)).length, nSell = latest.filter(s => /Sell|Reduce|Underweight/i.test(s.rating)).length;
  const streetEps28 = latest.filter(s => s.eps?.FY28E).map(s => s.eps.FY28E);
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, EVP, kEv, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, postQ1, medTpPost, nBuy, nHold, nSell, streetEps28 };
};
