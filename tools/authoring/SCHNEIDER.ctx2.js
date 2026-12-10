// Schneider Electric Infrastructure context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset
// sensitivities, street summary and rating. Called by SCHNEIDER.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNW, OWN22, OWN24, OWN25, OWN12, OWN21, k, k5, kEv, subsets, half, medOf, grid, fyOf, stat, BREAK, shares } = X;
  // 4) Multiples (derived, nearest half-turn). Base = own forward median since the 1-Apr-2023 break x the peers' move over the
  //    same window (turnaround rule). Bull = own median with no sector move; bear = own 25th percentile x the move (GVT&D, BHEL).
  const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
  const ALT = {
    since21: half(OWN21.med * k5), weekly: half(OWNW.med * k), w22: half(OWN22.med * (1 + subsets.w22 / 100)), w24: half(OWN24.med * (1 + subsets.w24 / 100)), w25: half(OWN25.med * (1 + subsets.w25 / 100)), r12: half(OWN12.med * (1 + subsets.r12 / 100)),
    electrical: half(OWN.med * (1 + subsets.electricalB / 100)), capgoods: half(OWN.med * (1 + subsets.capgoodsB / 100)), withExcl: half(OWN.med * (1 + subsets.withExclB / 100)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since the break (EV at each grid close = price x last reported
  // year-end shares + net debt (Screener borrowings incl. preference capital and leases, less cash), ÷ next fiscal year's
  // EBITDA (Screener basis)), x the peers' EV/EBITDA move over the same window (§7c analogue).
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = grid.filter(([d]) => d >= BREAK).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, BREAK);
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };

  // EPS before exceptional items (FY25 Rs10.63 vs Rs11.20: the Rs17.7 cr tax-interest reversal; FY26 Rs9.33 vs Rs8.89: the
  // Rs14.2 cr labour-code charge) for a check: the base window's median on pre-exceptional EPS.
  const epsPre = { ...X.epsRep, 2025: X.yr('FY25').epsPreExc, 2026: X.yr('FY26').epsPreExc };
  const fwdPre = grid.map(([d, p]) => [d, epsPre[fyOf(d)] > 0 ? Math.round(p / epsPre[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null);
  const OWNPRE = stat(fwdPre, BREAK);
  ALT.preExc = half(OWNPRE.med * k); altTp.preExc = tpAt(ALT.preExc);

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = medOf(latest.map(s => s.tp));
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating);
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nHold = latest.length - nBuy - nSell;
  const gsEps28 = 1475 / 45; // Goldman: target Rs1,475 implies 45x FY28E P/E
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, evMULT, OWNPRE, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, nBuy, nSell, nHold, gsEps28 };
};
