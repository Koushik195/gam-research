// 3M India context, part 2: multiples (P/E target, EV/EBITDA cross-check), sensitivities, street summary and rating. Called by
// 3MINDIA.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, SC, D, OWN, OWNP, FM, k, sector5, sectorP, sectorEv, alt5, half, qmed, weekly, fyOf, stat, FROM, shares, cleanEps } = X;
  // Base = own clean forward P/E median since 1-Apr-2021 x the peers' five-year move, nearest half-turn; bull / bear = own 75th / 25th
  // percentile x the same move. Everything in ALT is shown as a sensitivity, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const at = m => half(OWN.med * (1 + m / 100));
  const ALT = { reported: half(FM.median * k), post24: half(OWNP.med * (1 + sectorP / 100)), noMove: half(OWN.med), withCumi: at(alt5.cumi), wide: at(alt5.wide), six: at(alt5.six), mnc: at(alt5.mnc), fmcg: at(alt5.fmcg), street: 50 };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since 1-Apr-2021 (each weekly close x shares, less the last reported year-end
  // net cash; forward-year EBITDA, Screener basis) x the same peers' five-year EV/EBITDA move.
  const eb = {}, nd = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); eb[y] = A.ebitda[i]; nd[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0); });
  F.years.forEach((y, i) => { eb[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = weekly.filter(([d]) => d >= FROM).map(([d, p]) => [d, Math.round((p * shares + nd[fyOf(d) - 2]) / eb[fyOf(d)] * 10) / 10]);
  const EVS = stat(fwdEv, FROM), kEv = 1 + sectorEv / 100;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.p75 * kEv), bear: half(EVS.p25 * kEv) };

  const mv = key => V.blend.methods.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / cleanEps.FY26, 1 / 3) - 1) * 100;
  const ST = D.street.brokers, medTp = qmed(ST.map(s => s.tp));
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, kEv, evMULT, mv, rating, ratingFor, buyBelow, sellAbove, epsCagr, ST, medTp };
};
