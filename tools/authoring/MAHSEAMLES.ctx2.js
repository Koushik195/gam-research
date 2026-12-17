// Maharashtra Seamless context, part 2: multiples (EV/EBITDA + treasury target, P/E cross-check), sensitivities and rating.
// Called by MAHSEAMLES.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, AS, EVS, EVB, EVPRE, PES, PEB, FM, kEv, kPe, subsets, half, shares, price, sep, trailEps, oiTreasury } = X;
  // 4) Multiples (derived, nearest half-turn): base = own forward median x the six peers' five-year move; bull = the higher of
  //    base and the own median; bear = own 25th percentile x the move. Sensitivities shown, never blended.
  const evMULT = { base: half(EVS.med * kEv), bull: Math.max(half(EVS.med * kEv), half(EVS.med)), bear: half(EVS.p25 * kEv) };
  const peMULT = { base: half(FM.median * kPe), bull: Math.max(half(FM.median * kPe), half(FM.median)), bear: half(PES.p25 * kPe) };

  const parts = V.sotp.parts, ebSep = { base: parts[0].metric }, trSep = parts[1].value;
  const tpAt = (m, eb = ebSep.base, tr = trSep) => Math.round((m * eb + tr) / shares / 5) * 5;
  const ALT = {
    postBreak: half(EVB.med * (1 + subsets.evBreak / 100)), preBreak: half(EVPRE.med * kEv), all7: half(EVS.med * (1 + subsets.all7 / 100)),
    linePipe: half(EVS.med * (1 + subsets.linePipe / 100)), tubes: half(EVS.med * (1 + subsets.tubes / 100)), exWel: half(EVS.med * (1 + subsets.exWel / 100)),
    ratnamani: half(EVS.med * (1 + subsets.ratnamani / 100)), noMove: half(EVS.med),
  };
  const ALTTP = Object.fromEntries(Object.entries(ALT).map(([k, m]) => [k, tpAt(m)]));
  const tpTr80 = tpAt(evMULT.base, ebSep.base, trSep * 0.8); // treasury at a 20% haircut (sensitivity)
  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const epsSep = sep(F.eps);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const evNow = price * shares + X.ndMar26; // enterprise value at the 30-Sep close on Mar-2026 net treasury
  const evAtPrice = (price * shares - trSep) / ebSep.base; // EV/EBITDA the price implies on Sep-28E EBITDA and Sep-27E treasury
  const peAtPrice = price / epsSep;
  // P/E of the operations alone: price less treasury per share, on EPS without treasury income (after tax)
  const tax = AS.taxRate.map(t => t / 100);
  const opsEps = F.years.map((y, i) => (F.pat[i] - oiTreasury[i] * (1 - tax[i])) / shares), opsEpsSep = sep(opsEps);
  const exCashPe = (price - trSep / shares) / opsEpsSep;
  const trPs = trSep / shares, trPsNow = -X.ndMar26 / shares;
  const pePostBreak = half(PEB.med * (1 + subsets.peBreak / 100));
  const scen = k => ({ tp: SC[k].tp, upside: SC[k].upside, eps: SC[k].eps, margin: SC[k].ebitdaMargin, epsSep: (SC[k].eps[1] + SC[k].eps[2]) / 2, pe: SC[k].blend.methods.find(m => m.key === 'pe').value, dcf: SC[k].dcfTp });
  const BULL = scen('bull'), BEAR = scen('bear');
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100, ebCagr = (Math.pow(F.ebitda[2] / A.ebitda[b], 1 / 3) - 1) * 100;
  return { evMULT, peMULT, ebSep, trSep, tpAt, ALT, ALTTP, tpTr80, BM, mv, epsSep, rating, buyBelow, sellAbove, evNow, evAtPrice, peAtPrice, opsEps, opsEpsSep, exCashPe, trPs, trPsNow, pePostBreak, BULL, BEAR, epsCagr, ebCagr, trailPe: price / trailEps };
};
