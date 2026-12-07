// APL Apollo context, part 2: multiples (P/E target, EV/EBITDA cross-check), sensitivities, street summary and rating.
// Called by APLAPOLLO.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWN12, OWNW, OWNX24, k, sector, evSector, subsets, half, qmed, fyOf, stat, FROM, shares, price, sep, AS, M } = X;
  // 4) Multiples (derived, nearest half-turn): base = own forward median x five-year sector move; bull = the higher of base
  //    and the own median; bear = own 25th percentile x the move. Sensitivities are shown, never blended into the base.
  const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
  const ALT = {
    noWelcorp: half(OWN.med * (1 + subsets.noWelcorp / 100)), tubes: half(OWN.med * (1 + subsets.tubes / 100)), linePipe: half(OWN.med * (1 + subsets.linePipe / 100)),
    seamless: half(OWN.med * (1 + subsets.seamless / 100)), all7: half(OWN.med * (1 + subsets.all7 / 100)), noMove: half(OWN.med),
    last12: half(OWN12.med * (1 + subsets.used12 / 100)), weekly: half(OWNW.med * k), exFY24: half(OWNX24.med * k),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021 (EV at each sampled close using the last published
  // year-end borrowings less Screener cash and investments, and that year's shares; / next fiscal year's operating EBITDA).
  // Screener cash leaves out FDs inside other financial assets (Rs1,099 cr at Mar-2026), so history slightly overstates EV.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const lastYe = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
  const fwdEv = X.fwd.map(([d]) => { const p = X.weekly.find(w => w[0] === d)[1], y = lastYe(d), sh = shBy[y] || shares; return [d, Math.round((p * sh + ndBy[y]) / ebBy[fyOf(d)] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM);
  const evMULT = { base: half(EVS.med * (1 + evSector / 100)), bull: Math.max(half(EVS.med * (1 + evSector / 100)), half(EVS.med)), bear: half(EVS.p25 * (1 + evSector / 100)) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp && s.current), postQ1 = latest.filter(s => s.postQ1);
  const medTp = qmed(latest.map(s => s.tp)), medPost = postQ1.length ? qmed(postQ1.map(s => s.tp)) : null;
  const streetPe = medTp / epsSep.base; // the street's median target on our Sep-28E EPS
  const withEps = latest.filter(s => s.eps && s.eps.FY28E);
  const streetEps28 = withEps.length ? qmed(withEps.map(s => s.eps.FY28E)) : null;
  return { MULT, ALT, epsSep, tpAt, fwdEv, EVS, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, postQ1, medTp, medPost, streetPe, withEps, streetEps28 };
};
