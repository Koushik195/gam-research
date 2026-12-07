// GE Vernova T&D context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset sensitivities, street
// summary and rating. Called by GVT&D.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, AS, OWN, OWNW, OWN23, OWN25, OWN12, OWN21, k, k5, kEv, subsets, half, medOf, grid, fyOf, stat, BREAK, shares } = X;
  // 4) Multiples (derived, nearest half-turn). Base = own forward median since the 1-Apr-2024 break x the peers' move over the
  //    same window (turnaround rule). Bull = own median with no sector move; bear = own 25th percentile x the move (BHEL).
  const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
  const ALT = {
    since21: half(OWN21.med * k5), weekly: half(OWNW.med * k), w23: half(OWN23.med * (1 + subsets.w23 / 100)), w25: half(OWN25.med * (1 + subsets.w25 / 100)), r12: half(OWN12.med * (1 + subsets.r12 / 100)),
    electrical: half(OWN.med * (1 + subsets.electricalB / 100)), capgoods: half(OWN.med * (1 + subsets.capgoodsB / 100)), withExcl: half(OWN.med * (1 + subsets.withExclB / 100)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since the break (EV at each grid close = price x last reported
  // year-end shares + net debt, where net debt deducts cash and the group cash-pool loan: Rs151 cr Mar-24 (MOSL loans and
  // advances), Rs578 cr Mar-25 and Rs971 cr Mar-26 (AR note 15)), ÷ next fiscal year's EBITDA (Screener basis), x the peers'
  // EV/EBITDA move over the same window (§7c analogue).
  const icd = { 2024: 151, 2025: 578, 2026: AS.otherTreasury.base };
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0) - (icd[y] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = grid.filter(([d]) => d >= BREAK).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, BREAK);
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };

  // EPS before exceptional items (FY26 Rs50.03 vs Rs48.17 reported: the Rs48 cr after-tax labour-code charge) for a check:
  // the base window's median on pre-exceptional FY26 EPS.
  const epsPre = { ...X.epsRep, 2026: X.yr('FY26').epsPreExc };
  const fwdPre = grid.map(([d, p]) => [d, epsPre[fyOf(d)] > 0 ? Math.round(p / epsPre[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null);
  const OWNPRE = stat(fwdPre, BREAK);
  ALT.preExc = half(OWNPRE.med * k); altTp.preExc = tpAt(ALT.preExc);

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = medOf(latest.map(s => s.tp)), withEps = ST.filter(s => s.eps && s.eps.FY28E);
  const stMults = ST.filter(s => /P\/E/.test(s.method || '') && s.multiple).map(s => parseFloat(s.multiple)), stMult = medOf(stMults);
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating);
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nHold = latest.length - nBuy - nSell;
  const postQ1 = latest.filter(s => s.date >= '2026-08-07'), medTpPost = medOf(postQ1.map(s => s.tp));
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, evMULT, OWNPRE, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, withEps, stMults, stMult, nBuy, nSell, nHold, postQ1, medTpPost };
};
