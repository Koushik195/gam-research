// Carborundum Universal context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset
// sensitivities, the PL-style segment SoTP check, street summary and rating. Called by CARBORUNIV.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, AS, OWN, OWNR, OWNW, OWNP, k, sectorP, sectorEv, subsets, half, medOf, weekly, fyOf, stat, FROM, shares, sep } = X;
  // 4) Multiples (nearest half-turn): base = forward-P/E median (EPS before exceptional items) since Apr-2021 x the peers'
  //    five-year move; bull / bear = own 75th / 25th percentile x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    reported: half(OWNR.med * k), allWeekly: half(OWNW.med * k), postBreak: half(OWNP.med * (1 + sectorP / 100)), noMove: half(OWN.med),
    grindwell: half(OWN.med * (1 + subsets.grindwell / 100)), capgoods: half(OWN.med * (1 + subsets.capgoods / 100)), exporters: half(OWN.med * (1 + subsets.exporters / 100)),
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
  const EVS = stat(fwdEv, FROM);
  const kEv = 1 + sectorEv / 100;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.p75 * kEv), bear: half(EVS.p25 * kEv) };

  // PL-style segment SoTP on our numbers: segment PBIT (Sep-28E) less a pro-rata share of unallocated cost, interest, plus
  // other income, taxed at the model rate, per share; PL's Mar-28E multiples (35x / 41x / 15x). A cross-check row only.
  const tax = sep(AS.taxRate) / 100;
  const segP = key => sep(F.seg[key].adjEbitda);
  const sumP = ['ab', 'ce', 'em'].reduce((s, key) => s + segP(key), 0);
  const pbtSep = sep(F.pbt);
  const segEps = Object.fromEntries(['ab', 'ce', 'em'].map(key => [key, segP(key) / sumP * pbtSep * (1 - tax) / shares]));
  const PLM = { ab: 35, ce: 41, em: 15 };
  const sotp = Math.round(['ab', 'ce', 'em'].reduce((s, key) => s + segEps[key] * PLM[key], 0) / 5) * 5;
  const sotpPe = sotp / epsSep.base;

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCoreB = X.epsCore[2026];
  const epsCagr = (Math.pow(F.eps[2] / epsCoreB, 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp && s.latest);
  const medTp = medOf(latest.map(s => s.tp));
  const nBuy = latest.filter(s => /Buy|Accumulate|Add|Outperform/i.test(s.rating)).length, nSell = latest.filter(s => /Sell|Reduce/i.test(s.rating)).length;
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, kEv, evMULT, segEps, PLM, sotp, sotpPe, BM, mv, rating, buyBelow, sellAbove, epsCoreB, epsCagr, ST, latest, medTp, nBuy, nSell };
};
