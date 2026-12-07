// PTC Industries context, part 2: multiples (P/E target, EV/EBITDA cross-check), regime-break and peer-subset sensitivities,
// an own-file DCF with lower working-capital intensity on new revenue, the street summary, the QIP dilution sensitivity and the
// rating. Called by PTCIL.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNB, OWN12, OWNPRE, k, subsets, half, medOf, sampled, fyOf, stat, FROM, shares, price } = X;
  // 4) Multiples (derived, nearest half-turn): base = own forward median x five-year sector move; bull / bear = own 75th /
  //    25th percentile since Apr-2021 x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    postBreak: half(OWNB.med * (1 + subsets.breakWin / 100)), last12: half(OWN12.med * (1 + subsets.last12 / 100)), preBreak: half(OWNPRE.med * k),
    aero: half(OWN.med * (1 + subsets.aero / 100)), closest: half(OWN.med * (1 + subsets.closest / 100)),
    withExcluded: half(OWN.med * (1 + subsets.withExcluded / 100)), noShipyards: half(OWN.med * (1 + subsets.noShipyards / 100)), noMove: half(OWN.med),
    isec: 50,
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 10) * 10;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021 (EV at each sampled close using the last reported
  // year-end net debt and share count, ÷ next fiscal year's EBITDA before other income), x the same five-year sector move.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = sampled.filter(([d]) => d >= FROM && ndBy[fyOf(d) - 2] != null).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM), EVB = stat(fwdEv, X.BREAK);
  const evMULT = { base: half(EVS.med * k), bull: half(EVS.p75 * k), bear: half(EVS.p25 * k) };

  // Own-file DCF sensitivity: the engine holds operating working capital at FY26's 112% of revenue on every new rupee of sales
  // (a ramp-phase level: ICRA puts it at 76% in FY24 and 117% in FY25). Re-run the engine's DCF with 75% / 50% on new revenue.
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
  const DCFALT = { engine: dcfWith(F.owcPct), owc75: dcfWith(75), owc50: dcfWith(50) };
  if (Math.abs(DCFALT.engine - dcfM) > 15) console.warn('PTCIL dcf replica differs', DCFALT.engine, dcfM);

  // QIP sensitivity (after the as-of date, NOT in the model): Rs 1,800 cr at the 30-Sep close adds ~5.4% shares; the cash would
  // replace debt (interest saved at 8.5% pre-tax on the Sep-28E net debt it repays, capped at the raise).
  const qipShares = 1800 / price; // crore shares
  const ndSep = -(F.treasury[1] + F.treasury[2]) / 2, saved = Math.min(1800, Math.max(ndSep, 0)) * 0.085 * (1 - 0.19);
  const patSep = epsSep.base * shares, epsQip = (patSep + saved) / (shares + qipShares);
  const QIP = { pctShares: qipShares / shares * 100, epsQip, tp: Math.round(MULT.base * epsQip / 10) * 10, ndSep };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100, epsCagrHist = (Math.pow(A.eps[b] / A.eps[b - 5], 1 / 5) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
  const medTp = latest.length ? medOf(latest.map(s => s.tp)) : null;
  const isec = ST.find(s => s.broker === 'ICICI Securities');
  const nBuy = latest.filter(s => /BUY|ADD|OVERWEIGHT|OUTPERFORM|ACCUMULATE/i.test(s.rating)).length;
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, EVB, evMULT, DCFALT, dcfM, QIP, BM, mv, rating, buyBelow, sellAbove, epsCagr, epsCagrHist, ST, latest, medTp, isec, nBuy };
};
