// Transformers & Rectifiers context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset
// sensitivities, street summary and rating. Called by TARIL.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNW, OWN23, OWNPREB, OWN24, OWN25, OWN12, k, subsets, half, medOf, grid, fyOf, stat, FROM, shares, series, epsRep, kEv } = X;
  // 4) Multiples (derived, nearest half-turn): base = own forward median since Apr-2021 x the peers' five-year move; bull / bear =
  //    own 75th / 25th percentile x the same move (HBLENGINE, KIRLOSBROS, CGPOWER, THERMAX convention for the house window).
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const mv = x => 1 + x / 100;
  const ALT = {
    w23: half(OWN23.med * mv(subsets.w23)), weekly: half(OWNW.med * k), preBreak: half(OWNPREB.med * k), w24: half(OWN24.med * mv(subsets.w24)), w25: half(OWN25.med * mv(subsets.w25)), r12: half(OWN12.med * mv(subsets.r12)),
    electrical: half(OWN.med * mv(subsets.electrical)), capgoods: half(OWN.med * mv(subsets.capgoods)), withExcl: half(OWN.med * mv(subsets.withExcl)), voltamp: half(OWN.med * mv(subsets.voltamp)), transf: half(OWN.med * mv(subsets.transf)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021 (EV at each grid close = price x last reported
  // year-end shares + net debt (borrowings - cash - investments, Screener consolidated), ÷ next fiscal year's EBITDA (Screener
  // basis; our FY27-29E), x the peers' five-year EV/EBITDA move (§7c analogue). Minorities are small (Rs28 cr of
  // equity at Mar-2026) and left out.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = grid.filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM);
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.p75 * kEv), bear: half(EVS.p25 * kEv) };

  // FY26 EPS before the Rs31.8 cr of write-backs in other income (provisions no longer required Rs24.7 cr, sundry balances
  // Rs7.1 cr; AR FY26 note 37), after 25% tax: Rs8.81 - 0.79 = Rs8.02. Check: the house window's median on that EPS.
  const epsPreWb = Math.round((X.A.eps[b] - 31.8 * 0.75 / shares) * 100) / 100;
  const fwdPre = series(grid, { ...epsRep, 2026: epsPreWb });
  const OWNPRE = stat(fwdPre, FROM);
  ALT.preExc = half(OWNPRE.med * k); altTp.preExc = tpAt(ALT.preExc);

  const BM = V.blend.methods, mvm = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = medOf(latest.map(s => s.tp)), withEps = ST.filter(s => s.eps && (s.eps.FY28E || s.eps.FY29E));
  const stMults = ST.filter(s => /P\/E/.test(s.method || '') && s.multiple).map(s => parseFloat(s.multiple)), stMult = medOf(stMults);
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating);
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nHold = latest.length - nBuy - nSell;
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, evMULT, epsPreWb, OWNPRE, BM, mv: mvm, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, withEps, stMults, stMult, nBuy, nSell, nHold };
};
