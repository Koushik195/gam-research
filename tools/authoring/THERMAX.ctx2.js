// Thermax context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset sensitivities, the
// Green Solutions SOTP check, street summary and rating. Called by THERMAX.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, AS, C, OWN, OWNC, OWNW, OWNP, FM, k, sector5, sectorP, sectorEv, subsets, half, medOf, weekly, fyOf, stat, FROM, shares, price } = X;
  // 4) Multiples (nearest half-turn): base = house forward-P/E median since Apr-2021 x the peers' five-year move;
  //    bull / bear = own 75th / 25th percentile x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    core: half(OWNC.med * k), allWeekly: half(OWNW.med * k), postRerating: half(OWNP.med * (1 + sectorP / 100)),
    noMove: half(OWN.med), electrical: half(OWN.med * (1 + subsets.electrical / 100)), withBhel: half(OWN.med * (1 + subsets.withBhel / 100)), exCg: half(OWN.med * (1 + subsets.exCg / 100)),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021 (EV at each weekly close using the last reported
  // year-end net debt incl. long bank deposits for FY26, and share count; forward-year EBITDA, Screener basis), x the peers'
  // five-year EV/EBITDA move.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0) - (y === 2026 ? AS.otherTreasury.base : 0); shBy[y] = A.shares[i]; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = weekly.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM);
  const kEv = 1 + sectorEv / 100;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.p75 * kEv), bear: half(EVS.p25 * kEv) };

  // Green Solutions SOTP check (PL and MOSL value the core business on P/E and Green Solutions separately). Green earned
  // ~zero segment PBT in FY26 (after its allocated interest), so consolidated EPS is close to core EPS; the check adds Green
  // at its FY26 segment net assets (book, 1x; PL uses 5x P/B on its Mar-28E book) to the P/E value of the rest.
  const greenBook = C.green.segAssets - C.green.segLiab, greenPs = greenBook / shares;
  const GREEN = { book: Math.round(greenBook), ps: greenPs, value: Math.round((MULT.base * epsSep.base + greenPs) / 5) * 5, pl5x: Math.round((MULT.base * epsSep.base + 5 * greenPs) / 5) * 5 };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = medOf(latest.map(s => s.tp));
  const postQ1 = latest.filter(s => s.date >= '2026-07-30'), medTpPost = medOf(postQ1.map(s => s.tp));
  const nBuy = latest.filter(s => /Buy|Accumulate|Add|Outperform/i.test(s.rating)).length, nSell = latest.filter(s => /Sell|Reduce/i.test(s.rating)).length;
  const streetEps28 = latest.filter(s => s.eps?.FY28E).map(s => s.eps.FY28E);
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, kEv, evMULT, GREEN, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, postQ1, medTpPost, nBuy, nSell, streetEps28 };
};
