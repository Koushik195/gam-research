// Jindal Saw context, part 2: multiples (EV/EBITDA target, P/E cross-check), sensitivities, street summary and rating.
// Called by JINDALSAW.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, EVS, EVB, EVPRE, PES, PEX, FM, kEv, kPe, subsets, half, qmed, shares, price, sep } = X;
  // 4) Multiples (derived, nearest half-turn): base = own forward median x the seven peers' five-year move; bull = the higher of
  //    base and the own median; bear = own 25th percentile x the move. Sensitivities shown, never blended.
  const evMULT = { base: half(EVS.med * kEv), bull: Math.max(half(EVS.med * kEv), half(EVS.med)), bear: half(EVS.p25 * kEv) };
  const peMULT = { base: half(FM.median * kPe), bull: Math.max(half(FM.median * kPe), half(FM.median)), bear: half(PES.p25 * kPe) };

  const ebSep = { base: V.sotp.parts[0].metric };
  const ndSep = V.sotp.parts[1].value, minAdj = V.sotp.parts[2].value;
  const tpAt = (m, eb = ebSep.base) => Math.round((m * eb + ndSep + minAdj) / shares / 5) * 5;
  const ALT = {
    postBreak: half(EVB.med * (1 + subsets.evBreak / 100)), preBreak: half(EVPRE.med * kEv), linePipe: half(EVS.med * (1 + subsets.linePipe / 100)),
    tubes: half(EVS.med * (1 + subsets.tubes / 100)), seamless: half(EVS.med * (1 + subsets.seamless / 100)), six: half(EVS.med * (1 + subsets.six / 100)), noMove: half(EVS.med),
  };
  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const epsSep = sep(F.eps);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const ST = D.street.brokers, medTp = qmed(ST.map(s => s.tp));
  const ari = ST.find(s => /Arihant/.test(s.broker));
  const ariEbSep = (ari.ebitda.FY28E + ari.ebitda.FY28E * (1 + F.salesGrowth[2] / 100)) / 2; // street-like EBITDA (Arihant FY28E, grown at our FY29E rate)
  const streetEbView = tpAt(evMULT.base, ariEbSep), elaraOnOurs = tpAt(6.5);
  const evAtPrice = (price * shares - ndSep - minAdj) / ebSep.base; // EV/EBITDA the price implies on our Sep-28E EBITDA
  const peAtPrice = price / epsSep;
  const pePexMult = half(PEX.med * kPe);
  return { evMULT, peMULT, ebSep, ndSep, minAdj, tpAt, ALT, BM, mv, epsSep, rating, buyBelow, sellAbove, ST, medTp, ari, ariEbSep, streetEbView, elaraOnOurs, evAtPrice, peAtPrice, pePexMult };
};
