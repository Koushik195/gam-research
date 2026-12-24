// Fine Organic context, part 2: multiples (P/E target, EV/EBITDA cross-check), sensitivities, street summary and rating.
// Called by FINEORG.ctx.js.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNP, OWN12, k, kEv, subsets, half, medOf, sampled, fyOf, stat, FROM, shares, TROUGH } = X;
  // 4) Multiples (derived, nearest half-turn): base = own forward median x five-year sector move; bull = the higher of base
  //    and the own median; bear = own 25th percentile x the move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
  const ALT = {
    post: half(OWNP.med * (1 + subsets.usedPost / 100)), last12: half(OWN12.med * (1 + subsets.used12 / 100)),
    withAtul: half(OWN.med * (1 + subsets.withAtul / 100)), allNine: half(OWN.med * (1 + subsets.allNine / 100)), oleo: half(OWN.med * (1 + subsets.oleo / 100)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 10) * 10;

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021 (EV at each sampled close = price x shares + the last
  // reported year-end net debt, ÷ next fiscal year's EBITDA excl. other income).
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = sampled.filter(([d]) => d >= FROM && !TROUGH.includes(fyOf(d))).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM);
  const evMULT = { base: half(EVS.med * kEv), bull: Math.max(half(EVS.med * kEv), half(EVS.med)), bear: half(EVS.p25 * kEv) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
  const medTp = medOf(latest.map(s => s.tp)), withEps = ST.filter(s => s.current && s.eps && s.eps.FY28E);
  const stEps = y => medOf(withEps.filter(s => s.eps[y]).map(s => s.eps[y]));
  return { MULT, ALT, epsSep, tpAt, fwdEv, EVS, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, withEps, stEps };
};
