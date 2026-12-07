// BHEL context, part 2: multiples (P/E target, EV/EBITDA cross-check), turnaround-window and peer-subset sensitivities, an
// own-file DCF with lower working capital on new revenue, street summary and rating. Called by BHEL.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNW, OWNT, OWN12, OWN21, k, k5, subsets, half, medOf, grid, fyOf, stat, BREAK, shares } = X;
  // 4) Multiples (derived, nearest half-turn). Base = own forward median since the 1-Apr-2024 break x the peers' move over the
  //    same window (turnaround rule). Bull = own median with no sector move; bear = own 25th percentile x the move (FORCEMOT).
  const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
  const ALT = {
    since21: half(OWN21.med * k5), weekly: half(OWNW.med * k), trail: half(OWNT.med * (1 + subsets.trail / 100)), r12: half(OWN12.med * (1 + subsets.r12 / 100)),
    electrical: half(OWN.med * (1 + subsets.electricalB / 100)), capgoods: half(OWN.med * (1 + subsets.capgoodsB / 100)), withExcl: half(OWN.med * (1 + subsets.withExclB / 100)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since the break (EV at each grid close using the last reported
  // year-end net debt and share count, ÷ next fiscal year's EBITDA excl. other income), x the same sector move.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = grid.filter(([d]) => d >= BREAK).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, BREAK);
  const evMULT = { base: half(EVS.med * k), bull: half(EVS.med), bear: half(EVS.p25 * k) };

  // Own-file DCF sensitivity: the engine holds operating working capital at FY26's share of revenue (~55%: contract assets,
  // inventory and receivables net of advances and payables). Re-run the engine's DCF with working capital on NEW revenue at
  // 35% / 25% (JM Financial expects working-capital days to fall from 164 to 105 in FY27E).
  const dcfWith = owcNew => {
    const as = X.AS, d = as.dcf, ke = V.ke, t = as.taxRate[2] / 100, n = F.years.length, years = d.years;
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
  const dcfM = V.blend.methods.find(m => m.key === 'dcf').value;
  const DCFALT = { engine: dcfWith(F.owcPct), owc35: dcfWith(35), owc25: dcfWith(25) };
  if (Math.abs(DCFALT.engine - dcfM) > 12) console.warn('BHEL dcf replica differs', DCFALT.engine, dcfM);

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = medOf(latest.map(s => s.tp)), withEps = ST.filter(s => s.eps && s.eps.FY28E);
  const stMults = ST.filter(s => s.method === 'P/E' && s.multiple).map(s => parseFloat(s.multiple)), stMult = medOf(stMults);
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating);
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nHold = latest.length - nBuy - nSell;
  const medPos = medOf(latest.filter(isPos).map(s => s.tp)), medNeg = medOf(latest.filter(isNeg).map(s => s.tp));
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, evMULT, DCFALT, dcfM, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, withEps, stMults, stMult, nBuy, nSell, nHold, medPos, medNeg };
};
