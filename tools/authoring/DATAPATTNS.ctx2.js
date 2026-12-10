// Data Patterns context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset sensitivities,
// street summary and rating. Called by DATAPATTNS.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNL, OWNB, OWN24, OWN12, OWNPRE, k, subsets, half, medOf, weekly, fyOf, stat, FROM, QIP, shares, price } = X;
  // 4) Multiples (derived, nearest half-turn): base = own forward median since 1-Apr-2022 x same-window sector move;
  //    bull / bear = own 75th / 25th percentile x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    sinceListing: half(OWNL.med * (1 + subsets.listed / 100)), fiveYearMove: half(OWN.med * (1 + subsets.five / 100)),
    postBreak: half(OWNB.med * (1 + subsets.breakWin / 100)), post24: half(OWN24.med * (1 + subsets.break24 / 100)), l12: half(OWN12.med * (1 + subsets.l12 / 100)),
    preBreak: half(OWNPRE.med * k), noShipyards: half(OWN.med * (1 + subsets.noShipyards / 100)), electronics: half(OWN.med * (1 + subsets.electronics / 100)),
    withExcluded: half(OWN.med * (1 + subsets.withExcluded / 100)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = (m, e = epsSep.base) => Math.round(m * e / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA on every weekly close since 1-Apr-2022. EV = price x shares
  // (5.19 cr before the 13-Mar-2023 QIP, 5.60 cr after) + borrowings - cash - investments at the latest published March
  // book (public by ~end-May), less the IPO (Rs240 cr) and QIP (Rs488 cr net) cash until the next March book is out; EBITDA = next fiscal year's
  // (Screener; our FY27E/FY28E for recent dates). Same sector move (the P/E move; the EV analogue is not used for one name).
  const ebBy = {}, ndBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const bsYear = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
  const shAt = d => (d >= QIP ? 5.5984 : 5.1887);
  const qipCash = d => (d >= QIP && bsYear(d) < 2023 ? 487.74 : 0) + (bsYear(d) < 2022 ? 240 : 0); // QIP net proceeds; IPO fresh issue (Dec-2021) until the Mar-2022 book
  const fwdEv = weekly.filter(([d]) => d >= FROM).map(([d, p]) => [d, Math.round((p * shAt(d) + ndBy[bsYear(d)] - qipCash(d)) / ebBy[fyOf(d)] * 10) / 10]);
  const EVS = stat(fwdEv, FROM);
  const evMULT = { base: half(EVS.med * k), bull: half(EVS.p75 * k), bear: half(EVS.p25 * k) };
  const netCash26 = -ndBy[2026], evNow = price * shares - netCash26, fwdEvNow = evNow / F.ebitda[1];

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100, epsCagrHist = (Math.pow(A.eps[b] / A.eps[b - 4], 1 / 4) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = latest.length ? medOf(latest.map(s => s.tp)) : null, withEps = ST.filter(s => s.eps && s.eps.FY28E);
  const stMults = ST.filter(s => s.method === 'P/E' && s.multiple).map(s => parseFloat(s.multiple.replace('~', ''))), stMult = medOf(stMults);
  const stEps28 = medOf(withEps.map(s => s.eps.FY28E));
  const nBuy = latest.filter(s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating)).length, nSell = latest.filter(s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating)).length;
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, evMULT, netCash26, evNow, fwdEvNow, BM, mv, rating, buyBelow, sellAbove, epsCagr, epsCagrHist, ST, latest, medTp, withEps, stMults, stMult, stEps28, nBuy, nSell };
};
