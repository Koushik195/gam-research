// RHI Magnesita India context, part 2: multiples (P/E target, EV/EBITDA cross-check), sensitivities, street summary and rating.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, SC, D, OWN, OWNR, OWNW, OWNP, OWNA, k, sectorP, sectorEv, subsets, half, medOf, weekly, fyOf, stat, FROM, shares, sep } = X;
  // 4) Multiples (nearest half-turn): base = forward-P/E median since Apr-2021 x the peers' five-year move; bull = own median with
  //    the peers' discount gone (the 75th percentile, 70x, belongs to the 2023-25 boom); bear = own 25th percentile x the move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
  const ALT = {
    postBreak: half(OWNP.med * (1 + sectorP / 100)), reported: half(OWNR.med * k), allWeekly: half(OWNW.med * k), acqCosts: half(OWNA.med * k), noMove: half(OWN.med),
    vesuvius: half(OWN.med * (1 + subsets.vesuvius / 100)), capgoods: half(OWN.med * (1 + subsets.capgoods / 100)), steel: half(OWN.med * (1 + subsets.steel / 100)), refr: half(OWN.med * (1 + subsets.refr / 100)),
    nuvama: 32, mncl: 28,
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021, forward-year EBITDA (Screener basis). EV uses the share count and
  // net debt of the last March year end, except that prices from Apr-2022 to Mar-2023 use Mar-2023's: their forward EBITDA (FY24)
  // includes the Dalmia and Hi-Tech plants, which were paid for with shares and debt in January 2023.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.shares[i]; });
  shBy[2021] = 16.0996331; // merged count (25-Jun-2021)
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = weekly.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d), y = fy === 2024 ? 2023 : fy - 2; return [d, Math.round((p * (shBy[y] || shares) + ndBy[y]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM), kEv = 1 + sectorEv / 100;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCoreB = X.epsCore[2026], epsCagr = (Math.pow(F.eps[2] / epsCoreB, 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp && s.latest);
  const medTp = medOf(latest.map(s => s.tp));
  const impliedNow = V.tp / F.eps[0];
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, kEv, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCoreB, epsCagr, ST, latest, medTp, impliedNow };
};
