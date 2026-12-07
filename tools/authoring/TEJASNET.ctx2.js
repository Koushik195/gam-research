// Tejas context, part 2: multiples (EV/Sales target, peer EV/Sales cross-check), sensitivities, an own-file DCF at lower
// working-capital intensity, street summary and rating. Called by TEJASNET.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, AS, SC, D, EVS, EVB, EV12, EVLIT, EVADJ, k, sector, subsets, half, medOf, shares, sep, peerEvs } = X;
  // 4) Multiples (derived, nearest half-turn): base = own forward EV/Sales median since Apr-2021 x five-year sector move;
  //    bull = the higher of base and the own median (HFCL precedent); bear = own 25th percentile x the move.
  const MULT = { base: half(EVS.med * k), bull: Math.max(half(EVS.med * k), half(EVS.med)), bear: half(EVS.p25 * k) };
  const PEERM = { base: half(peerEvs), bull: half(peerEvs), bear: half(peerEvs) };
  const ALT = {
    postBreak: half(EVB.med * (1 + subsets.usedBreak / 100)), last12: half(EV12.med * (1 + subsets.used12 / 100)),
    troughAdj: half(EVADJ.med * k), troughLit: half(EVLIT.med * k), noMove: half(EVS.med),
    cables: half(EVS.med * (1 + subsets.cables / 100)), telecom: half(EVS.med * (1 + subsets.telecom / 100)), withHfcl: half(EVS.med * (1 + subsets.withHfcl / 100)), evMove: half(EVS.med * (1 + subsets.evEbitda / 100)),
  };
  const salesSep = { base: sep(F.sales) };
  const tSep = sep(F.treasury);
  const tpAt = m => Math.round((m * salesSep.base + tSep) / shares / 5) * 5; // value a share at an EV/Sales multiple (base case)
  const impliedMult = p => (p * shares - tSep) / salesSep.base;

  // Own-file DCF sensitivity: the engine applies the 138.8% working-capital norm to every rupee of growth. Re-run the engine's
  // DCF with working capital on NEW revenue at 60% / 40% (private-telco and export terms of 60-90 days plus ~4 months of
  // inventory); the existing stock and the otherTreasury release are unchanged.
  const dcfWith = owcNew => {
    const d = AS.dcf, ke = V.ke, t = AS.taxRate[2] / 100, n = F.years.length, years = d.years;
    let sales = F.sales[0]; const rows = [];
    for (let kk = 1; kk <= years; kk++) {
      let g, m, cx;
      if (kk < n) { g = F.salesGrowth[kk]; m = F.ebitdaMargin[kk]; cx = F.capex[kk] / F.sales[kk] * 100; } else {
        const s = (kk - n + 1) / (years - n + 1), g0 = F.salesGrowth[n - 1], m0 = F.ebitdaMargin[n - 1], c0 = F.capex[n - 1] / F.sales[n - 1] * 100;
        g = g0 + (d.fadeGrowthTo - g0) * s; m = m0 + (d.fadeMarginTo - m0) * s; cx = c0 + (d.fadeCapexPctTo - c0) * s;
      }
      sales *= 1 + g / 100;
      const ebitda = sales * m / 100, dep = sales * d.depPctOfSales / 100, fcff = (ebitda - dep) * (1 - t) + dep - sales * cx / 100 - owcNew / 100 * sales * (g / (100 + g));
      rows.push(fcff / Math.pow(1 + ke / 100, kk - 0.5));
    }
    const lastF = rows.at(-1) * Math.pow(1 + ke / 100, years - 0.5);
    const tv = lastF * (1 + d.terminalGrowth / 100) / ((ke - d.terminalGrowth) / 100) / Math.pow(1 + ke / 100, years);
    const net = F.treasury[0] + (F.owcPct - owcNew) / 100 * (F.sales[0] - A.sales[b]);
    return Math.round((rows.reduce((s, x) => s + x, 0) + tv + net) / shares * Math.pow(1 + ke / 100, 0.5) / 10) * 10;
  };
  const DCFALT = { engine: dcfWith(F.owcPct), owc60: dcfWith(60), owc40: dcfWith(40) };
  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  if (Math.abs(DCFALT.engine - mv('dcf').value) > 12) console.warn('TEJASNET dcf replica differs', DCFALT.engine, mv('dcf').value);

  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
  const medTp = latest.length ? medOf(latest.map(s => s.tp)) : null;
  return { MULT, PEERM, ALT, salesSep, tSep, tpAt, impliedMult, DCFALT, BM, mv, rating, buyBelow, sellAbove, ST, latest, medTp };
};
