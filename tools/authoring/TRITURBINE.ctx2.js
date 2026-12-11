// Triveni Turbine context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset sensitivities,
// street summary and rating. Called by TRITURBINE.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, C, AS, OWN, OWNC, OWNW, OWNP, OWNPRE, k, sector5, sectorP, sectorEv, subsets, half, medOf, weekly, fyOf, stat, FROM, shares, price } = X;
  // 4) Multiples (nearest half-turn): base = house forward-P/E median since Apr-2021 x the peers' five-year move;
  //    bull / bear = own 75th / 25th percentile x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    core: half(OWNC.med * k), allWeekly: half(OWNW.med * k), postBreak: half(OWNP.med * (1 + sectorP / 100)), preBreak: half(OWNPRE.med * k),
    noMove: half(OWN.med), exCgCummins: half(OWN.med * (1 + subsets.exCgCummins / 100)), productCos: half(OWN.med * (1 + subsets.productCos / 100)),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021 (EV at each weekly close = market value less the
  // last reported year-end net treasury, incl. long bank deposits for FY26; forward-year EBITDA, Screener basis), x the
  // peers' five-year EV/EBITDA move.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0) - (y === 2026 ? AS.otherTreasury.base : 0); shBy[y] = A.shares[i]; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = weekly.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM);
  const kEv = 1 + sectorEv / 100;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.p75 * kEv), bear: half(EVS.p25 * kEv) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const epsAdj26 = C.fy26.patAdj / shares, epsCagrAdj = (Math.pow(F.eps[2] / epsAdj26, 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp && !s.superseded);
  const medTp = medOf(latest.map(s => s.tp));
  const postQ1 = latest.filter(s => s.date >= '2026-08-10'), medTpPost = medOf(postQ1.map(s => s.tp));
  const nBuy = latest.filter(s => /Buy|Accumulate|Add|Outperform/i.test(s.rating)).length, nHold = latest.filter(s => /Hold|Neutral/i.test(s.rating)).length, nSell = latest.filter(s => /Sell|Reduce/i.test(s.rating)).length;
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, kEv, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCagr, epsAdj26, epsCagrAdj, ST, latest, medTp, postQ1, medTpPost, nBuy, nHold, nSell };
};
