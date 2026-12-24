// Ratnamani context, part 2: multiples (P/E target, EV/EBITDA cross-check), minority adjustments to the EV and DCF
// cross-checks, sensitivities, street summary and rating. Called by RATNAMANI.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNB, OWNPRE, OWN12, k, sector, evSector, subsets, half, qmed, fyOf, stat, FROM, BREAK, shares, price, sep, rfssEb, rtlEb, nci, weekly } = X;
  // 4) Multiples (derived, nearest half-turn): base = own forward median x five-year sector move; bull = the higher of base and
  //    the own median; bear = own 25th percentile x the move. Sensitivities shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
  const ALT = {
    postBreak: half(OWNB.med * (1 + subsets.usedBreak / 100)), preBreak: half(OWNPRE.med * k), last12: half(OWN12.med * (1 + subsets.used12 / 100)),
    noMove: half(OWN.med), seamless: half(OWN.med * (1 + subsets.seamless / 100)), linePipe: half(OWN.med * (1 + subsets.linePipe / 100)),
    tubes: half(OWN.med * (1 + subsets.tubes / 100)), all7: half(OWN.med * (1 + subsets.all7 / 100)), exLine: half(OWN.med * (1 + subsets.exLine / 100)),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021 (EV at each sampled close = price x shares + Screener
  // borrowings less cash and investments at the last published year-end; / next fiscal year's operating EBITDA excl. other income).
  const ebBy = {}, ndBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const lastYe = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
  const sampled = weekly.filter((_, i) => i % 5 === 0);
  const fwdEv = sampled.filter(([d]) => d >= FROM).map(([d, p]) => [d, Math.round((p * shares + ndBy[lastYe(d)]) / ebBy[fyOf(d)] * 10) / 10]);
  const EVS = stat(fwdEv, FROM), EVB = stat(fwdEv, BREAK);
  const evMULT = { base: half(EVS.med * (1 + evSector / 100)), bull: Math.max(half(EVS.med * (1 + evSector / 100)), half(EVS.med)), bear: half(EVS.p25 * (1 + evSector / 100)) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  // The engine's EV/EBITDA and DCF values include 100% of RFSS and RTL; deduct the minorities' share (engine gap, noted).
  const nciEbSep = 0.49 * sep(rfssEb) + 0.25 * sep(rtlEb), ownersShare = 1 - nciEbSep / sep(F.ebitda);
  const evValueAdj = mv('ev').value - nciEbSep * evMULT.base / shares;
  const dcfAdj = mv('dcf').value * ownersShare;
  const nciSep = sep(nci);

  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = qmed(latest.map(s => s.tp));
  const streetPe = medTp / epsSep.base;
  return { MULT, ALT, epsSep, tpAt, fwdEv, EVS, EVB, evMULT, BM, mv, nciEbSep, ownersShare, evValueAdj, dcfAdj, nciSep, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, streetPe };
};
