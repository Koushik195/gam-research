// HAL context, part 2: multiples (P/E target, EV/EBITDA cross-check), sensitivities, street summary and rating.
// Called by HAL.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNB, OWN12, OWNPRE, k, subsets, half, medOf, sampled, fyOf, stat, FROM, shares, price, dr5 } = X;
  // 3) Multiples (derived, nearest half-turn): base = own forward median x five-year sector move; bull / bear = own 75th /
  //    25th percentile x the move (house pattern). Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    postBreak: half(OWNB.med * (1 + subsets.setBreak / 100)), last12: half(OWN12.med * (1 + subsets.set12 / 100)), preBreak: half(OWNPRE.med * k),
    noShipyards: half(OWN.med * (1 + subsets.noShipyards / 100)), allTen: half(OWN.med * (1 + subsets.allTen / 100)),
    withDatapatterns: half(OWN.med * (1 + subsets.withDatapatterns / 100)), solarSet: half(OWN.med * (1 + subsets.solarSet / 100)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 10) * 10;

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021 (EV at each sampled close using the last reported
  // year-end net cash and shares, ÷ next fiscal year's operating EBITDA excluding other income).
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = sampled.filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM), EVB = stat(fwdEv, X.BREAK);
  const evMULT = { base: half(EVS.med * k), bull: half(EVS.p75 * k), bear: half(EVS.p25 * k) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
  const medTp = medOf(latest.map(s => s.tp)), withEps = ST.filter(s => s.current && s.eps && s.eps.FY28E);
  const nBuy = latest.filter(s => /BUY|ADD|OVERWEIGHT|ACCUMULATE|OUTPERFORM/i.test(s.rating)).length, nSell = latest.filter(s => /SELL|REDUCE|UNDERWEIGHT|UNDERPERFORM/i.test(s.rating)).length;
  const streetEps = y => { const v = withEps.map(s => s.eps[y]).filter(x => x); return v.length ? medOf(v) : null; };
  return { MULT, ALT, epsSep, tpAt, fwdEv, EVS, EVB, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, withEps, nBuy, nSell, streetEps };
};
