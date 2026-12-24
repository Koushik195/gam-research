// Azad Engineering context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-set sensitivities,
// an own-file DCF with lower working-capital intensity on new revenue, the street summary and the rating.
// Called by AZAD.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNL, OWN12, k, subsets, half, medOf, weekly, fyOf, stat, FROM, LISTED, shares, price } = X;
  // 4) Multiples (derived, nearest half-turn): base = own forward median since 1-Apr-2024 x the capital-goods set's move over
  //    the same window; bull / bear = own 75th / 25th percentile x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    defence: half(OWN.med * (1 + subsets.defence / 100)), aero: half(OWN.med * (1 + subsets.aero / 100)), turbines: half(OWN.med * (1 + subsets.turbines / 100)),
    noKpil: half(OWN.med * (1 + subsets.noKpil / 100)), five: half(OWN.med * (1 + subsets.five / 100)),
    listed: half(OWNL.med * (1 + subsets.listed / 100)), last12: half(OWN12.med * (1 + subsets.l12 / 100)), noMove: half(OWN.med),
    isec: 55, idirect: 85, choice: 50,
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = (m, eps = epsSep.base) => Math.round(m * eps / 10) * 10;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));
  // Street multiples on their own earnings year, applied to OUR EPS for that year
  altTp.isec = tpAt(55, F.eps[2]); altTp.idirect = tpAt(85, F.eps[1]); altTp.choice = tpAt(50, F.eps[1]);

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since 1-Apr-2024 on every weekly close (EV = price x shares at the
  // last reported year-end + that year-end's net debt; QIP cash counted from the Mar-2025 balance sheet), ÷ next fiscal
  // year's EBITDA before other income, x the same-window sector move.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = weekly.filter(([d]) => d >= LISTED && ndBy[fyOf(d) - 2] != null).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM);
  const evK = 1 - 8.55 / 100; // capital-goods set EV/EBITDA move since 1-Apr-2024 (sector-factor.js --metric ev): −8.55%
  const evMULT = { base: half(EVS.med * evK), bull: half(EVS.p75 * evK), bear: half(EVS.p25 * evK) };

  // Own-file DCF sensitivity: the engine holds operating working capital at FY26's ~130% of revenue on every new rupee of
  // sales (Screener 'other assets' less cash and other liabilities, which also holds capital advances and GST credit).
  // Re-run the engine's DCF with 80% / 50% on new revenue (management targets 160-180 working-capital days, ~45-50%).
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
  const DCFALT = { engine: dcfWith(F.owcPct), owc80: dcfWith(80), owc50: dcfWith(50) };
  if (Math.abs(DCFALT.engine - dcfM) > 15) console.warn('AZAD dcf replica differs', DCFALT.engine, dcfM);

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
  const medTp = latest.length ? medOf(latest.map(s => s.tp)) : null;
  const tpMin = Math.min(...latest.map(s => s.tp)), tpMax = Math.max(...latest.map(s => s.tp));
  const isec = ST.find(s => s.broker === 'ICICI Securities'), idirect = ST.find(s => /ICICI Direct/.test(s.broker)), choice = ST.find(s => /Choice/.test(s.broker));
  const nBuy = latest.filter(s => /BUY|ADD|OVERWEIGHT|OUTPERFORM|ACCUMULATE/i.test(s.rating)).length;
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, evK, evMULT, DCFALT, dcfM, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, tpMin, tpMax, isec, idirect, choice, nBuy };
};
