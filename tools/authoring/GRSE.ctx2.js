// Garden Reach Shipbuilders context, part 2: multiples (P/E target, EV/EBITDA cross-check), regime-break and peer-subset
// sensitivities, an own-file DCF replica (working capital on new revenue), the bear case against net cash, street summary and rating.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNB, OWN23, OWNPRE, OWNALL, k, subsets, half, medOf, sampled, fyOf, stat, FROM, shares, price } = X;
  // 4) Multiples (derived, nearest half-turn): base = own forward median x five-year sector move; bull / bear = own 75th / 25th
  //    percentile on the same window x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    postBreak: half(OWNB.med * (1 + subsets.breakWin / 100)), since23: half(OWN23.med * (1 + subsets.win23 / 100)), preBreak: half(OWNPRE.med * k),
    shipyards: half(OWN.med * (1 + subsets.shipyards / 100)), noShipyards: half(OWN.med * (1 + subsets.noShipyards / 100)),
    withExcluded: half(OWN.med * (1 + subsets.withExcluded / 100)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 10) * 10;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA (EV at each sampled close using the last reported year-end net cash and
  // share count, ÷ next fiscal year's EBITDA before other income). In 2021-22 GRSE's market value was close to (at times below) its
  // cash, so EV was tiny or negative: the window starts on 1-Apr-2023 (as MAZDOCK) and uses the same-window peer move.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEvAll = sampled.filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EV_FROM = X.BREAK23, fwdEv = fwdEvAll.filter(([d]) => d >= EV_FROM);
  const negEv = fwdEvAll.filter(([d, v]) => d < EV_FROM && v < 5).length, EVS = stat(fwdEv, EV_FROM), EVALL = stat(fwdEvAll, FROM);
  const evK = 1 + subsets.win23 / 100;
  const evMULT = { base: half(EVS.med * evK), bull: half(EVS.p75 * evK), bear: half(EVS.p25 * evK) };

  // Own-file DCF replica: the engine holds operating working capital at FY26's share of revenue (−19%: customer advances exceed
  // inventory and receivables). Re-run the engine's DCF with working capital on NEW revenue at −10% / 0% of sales (smaller advances).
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
  const DCFALT = { engine: dcfWith(F.owcPct), owc10: dcfWith(-10), owc0: dcfWith(0) };
  if (Math.abs(DCFALT.engine - dcfM) > 15) console.warn('GRSE dcf replica differs', DCFALT.engine, dcfM);

  // Bear case vs net cash (the open MAZDOCK bear-floor question: shown, method unchanged). Net cash = cash and bank less borrowings.
  const netCashPs = Math.round((A.cash[b] + (A.investments[b] || 0) - (A.borrowings[b] || 0)) / shares);
  const netCashPs27 = Math.round(F.treasury[0] / shares);

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100, epsCagrHist = (Math.pow(A.eps[b] / A.eps[b - 5], 1 / 5) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = latest.length ? medOf(latest.map(s => s.tp)) : null, withEps = ST.filter(s => s.eps && s.eps.FY28E);
  const stMults = ST.filter(s => /P\/E/.test(s.method || '') && s.multiple).map(s => parseFloat(s.multiple)), stMult = stMults.length ? medOf(stMults) : null;
  const nBuy = latest.filter(s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating)).length, nSell = latest.filter(s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating)).length;
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, fwdEvAll, EV_FROM, EVS, EVALL, evK, evMULT, negEv, DCFALT, dcfM, netCashPs, netCashPs27, BM, mv, rating, buyBelow, sellAbove, epsCagr, epsCagrHist, ST, latest, medTp, withEps, nBuy, nSell, stMults, stMult };
};
