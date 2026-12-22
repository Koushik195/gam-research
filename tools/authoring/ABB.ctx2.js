// ABB India context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset sensitivities, street
// summary and rating. Called by ABB.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNP, OWN12, OWNREP, FM, k, sector5, sectorP, sector12, sectorEv, pwr5, pwrEv, elec5, cap5, half, medOf, weekly, fyOf, stat, FROM, POST, shares, price, eps26core } = X;
  // 4) Multiples (nearest half-turn): base = own forward P/E median since 1-Apr-2021 (house grid, core EPS) x the peers' five-year
  //    move; bull / bear = own 75th / 25th percentile x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    reported: half(FM.median * k), postBreak: half(OWNP.med * (1 + sectorP / 100)), last12: half(OWN12.med * (1 + sector12 / 100)), noMove: half(OWN.med),
    powerSet: half(OWN.med * (1 + pwr5 / 100)), electricalOnly: half(OWN.med * (1 + elec5 / 100)), capGoodsOnly: half(OWN.med * (1 + cap5 / 100)),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since 1-Apr-2021 (EV at each weekly close = price x shares + the last
  // reported year-end borrowings less cash and investments; next calendar year's EBITDA, Screener basis; CY25 = continuing) x the
  // peers' five-year EV/EBITDA move.
  const ebBy = {}, ndBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = weekly.filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * shares + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM), EVP = stat(fwdEv, POST);
  const kEv = X.kEvF;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.p75 * kEv), bear: half(EVS.p25 * kEv) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = latest.length ? medOf(latest.map(s => s.tp)) : null;
  const nBuy = latest.filter(s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating)).length, nHold = latest.filter(s => /Hold|Neutral/i.test(s.rating)).length, nSell = latest.filter(s => /Sell|Reduce|Underweight/i.test(s.rating)).length;
  const sEps = y => latest.filter(s => s.eps?.[y]).map(s => s.eps[y]);
  const streetEps = { CY26E: medOf(sEps('CY26E')), CY27E: medOf(sEps('CY27E')), CY28E: medOf(sEps('CY28E')) };
  const ourVsStreet = { CY26E: (eps26core / streetEps.CY26E - 1) * 100, CY27E: (F.eps[1] / streetEps.CY27E - 1) * 100, CY28E: (F.eps[2] / streetEps.CY28E - 1) * 100 };
  const streetMult = medOf([55, 58, 75, 65, 64]);
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, EVP, kEv, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, nBuy, nHold, nSell, streetEps, ourVsStreet, streetMult };
};
