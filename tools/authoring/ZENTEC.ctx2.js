// Zen Technologies context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset sensitivities,
// street summary and rating. Called by ZENTEC.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, C, OWN, OWNW, OWN21, OWN24, OWN25, OWN12, OWNPRE, k, k5, kEv, subsets, half, medOf, grid, fyOf, stat, BREAK, QIP, shares, price } = X;
  // 4) Multiples (derived, nearest half-turn). Base = own forward median since the 1-Apr-2023 break x the peers' move over the
  //    same window (turnaround rule). Bull = own median with no sector move; bear = own 25th percentile x the move (SCHNEIDER).
  const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
  const ALT = {
    since21: half(OWN21.med * k5), weekly: half(OWNW.med * k), w24: half(OWN24.med * (1 + subsets.w24 / 100)), w25: half(OWN25.med * (1 + subsets.w25 / 100)), r12: half(OWN12.med * (1 + subsets.r12 / 100)),
    preBreak: half(OWNPRE.med * k5), noShipyards: half(OWN.med * (1 + subsets.noShipyards / 100)), electronics: half(OWN.med * (1 + subsets.electronics / 100)), withExcl: half(OWN.med * (1 + subsets.withExcl / 100)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = (m, e = epsSep.base) => Math.round(m * e / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since the break. EV at each grid close = price x shares implied by the
  // last reported year's EPS (9.03 cr from the 23-Aug-2024 QIP) + net debt at the latest public March book (borrowings less cash,
  // investments and bank deposits held in other financial assets: Rs22.8 cr Mar-24, Rs780.5 cr Mar-25, Rs951.7 cr Mar-26, AR),
  // less the QIP's Rs979.5 cr net proceeds until the Mar-2025 book is public; EBITDA = next fiscal year's (Screener; GAM FY27-28E).
  const DEP = { 2024: 22.80, 2025: 780.52, 2026: 951.69 };
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0) - (DEP[y] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const bsYear = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
  const fwdEv = grid.filter(([d]) => d >= BREAK).map(([d, p]) => {
    const by = bsYear(d), qipOut = d >= QIP && by < 2025, sh = qipOut ? 9.029 : (shBy[by] || shares);
    return [d, Math.round((p * sh + ndBy[by] - (qipOut ? 979.51 : 0)) / ebBy[fyOf(d)] * 10) / 10];
  });
  const EVS = stat(fwdEv, BREAK);
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };
  const netCash26 = -ndBy[2026], evNow = price * shares - netCash26, fwdEvNow = evNow / F.ebitda[1];

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = medOf(latest.map(s => s.tp));
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating);
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nHold = latest.length - nBuy - nSell;
  const stMults = ST.filter(s => s.method === 'P/E' && s.multiple).map(s => parseFloat(s.multiple)), stMult = medOf(stMults);
  const stEps = ST.filter(s => s.eps).map(s => s.eps.FY28E || s.eps.Sep28E), stEps28 = medOf(stEps);
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, evMULT, netCash26, evNow, fwdEvNow, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, nBuy, nSell, nHold, stMults, stMult, stEps28 };
};
