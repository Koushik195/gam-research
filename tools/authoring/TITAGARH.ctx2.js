// TITAGARH context, part 2: multiples (P/E target, EV/EBITDA cross-check), turnaround / one-off / peer-subset sensitivities,
// street summary and rating.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, C, OWN, OWNREP, OWN21, OWN25, FM, k, k5, subsets, half, medOf, grid, fyOf, stats, POST, shares, sep, exEps, trough } = X;
  // 5) Multiples (derived, nearest half-turn): base = own median since the break (EPS before one-offs) x same-window railway move;
  //    bull / bear = own 75th / 25th percentile on the same window x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const mk = p => 1 + p / 100;
  const ALT = {
    reported: half(OWNREP.med * k), since21: half(OWN21.med * k5), house21: half(FM.median * k5), last18: half(OWN25.med * mk(subsets.win25)),
    noMove: half(OWN.med), five: half(OWN.med * k5), cap: half(OWN.med * mk(subsets.cap)), combined: half(OWN.med * mk(subsets.combined)),
    rolling: half(OWN.med * mk(subsets.rolling)), railAndRolling: half(OWN.med * mk(subsets.railAndRolling)),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 10) * 10;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA (EV at each grid close from the last reported year-end net debt and the
  // share count, ÷ next fiscal year's EBITDA on Screener's basis; FY25 before the restated Firema share of loss), same dates and
  // trough rule as the P/E base, x the same railway move.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  ebBy[2025] += -C.fy26.shareOfJvFY25 + C.fy26.fy25AsReported.shareOfJv; // FY25 EBITDA as first reported (+₹74.58 cr)
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const evAt = ([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; };
  const fwdEv = grid.filter(([d]) => d >= POST).filter(([d]) => !trough(exEps, fyOf(d))).map(evAt);
  const EVS = stats(fwdEv);
  const evMULT = { base: half(EVS.med * k), bull: half(EVS.p75 * k), bear: half(EVS.p25 * k) };

  // Own-file DCF replica (BEML method): the engine holds operating working capital at FY26's share of revenue (~32%, ~116 days).
  // Re-run the engine's DCF with working capital on NEW revenue at 20% (~75 days, management's normalised passenger level) and 10%.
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
  const DCFALT = { engine: dcfWith(F.owcPct), owc20: dcfWith(20), owc10: dcfWith(10) };
  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  if (Math.abs(DCFALT.engine - mv('dcf').value) > 15) console.warn('TITAGARH dcf replica differs', DCFALT.engine, mv('dcf').value);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b - 2], 1 / 5) - 1) * 100; // FY24 (last clean year) to FY29E
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = medOf(latest.map(s => s.tp));
  const stMults = ST.filter(s => /^P\/E/.test(s.method || '') && s.multiple).map(s => parseFloat(s.multiple)), stMult = medOf(stMults);
  const nBuy = latest.filter(s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating)).length;
  const dcfM = mv('dcf').value;
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, evMULT, DCFALT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, stMults, stMult, nBuy, dcfM, sep28: sep(F.eps) };
};
