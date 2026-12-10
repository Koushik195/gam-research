// HBL Engineering context, part 2: multiples (P/E target, EV/EBITDA cross-check), regime-break and peer-set sensitivities,
// rating. Called by HBLENGINE.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNB, OWN23, OWNPRE, k, subsets, half, sampled, fyOf, stat, FROM, shares, price, P } = X;
  // 4) Multiples (derived, nearest half-turn): base = own forward median x five-year defence move; bull / bear = own 75th /
  //    25th percentile since Apr-2021 x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    postBreak: half(OWNB.med * (1 + subsets.breakWin / 100)), since23: half(OWN23.med * (1 + subsets.win23 / 100)), preBreak: half(OWNPRE.med * k),
    rail: half(OWN.med * (1 + subsets.rail / 100)), batt: half(OWN.med * (1 + subsets.batt / 100)), combined: half(OWN.med * (1 + subsets.combined / 100)),
    withExcluded: half(OWN.med * (1 + subsets.withExcluded / 100)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));
  // What the 30-Sep price implies: P/E on Sep-28E EPS, and the EPS the house multiple would need
  const impliedPe = price / epsSep.base, epsNeeded = price / MULT.base;

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021 (EV at each sampled close using the last reported
  // year-end net cash and share count, ÷ next fiscal year's EBITDA excluding other income), x the same sector move.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = sampled.filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM);
  const evMULT = { base: half(EVS.med * k), bull: half(EVS.p75 * k), bear: half(EVS.p25 * k) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100, epsCagrHist = (Math.pow(A.eps[b] / A.eps[b - 5], 1 / 5) - 1) * 100;
  const ST = D.street.brokers;
  return { MULT, ALT, epsSep, tpAt, altTp, impliedPe, epsNeeded, fwdEv, EVS, evMULT, BM, mv, rating, ruleText, buyBelow, sellAbove, epsCagr, epsCagrHist, ST };
};
