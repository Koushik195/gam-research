// MTAR Technologies context, part 2: multiples (P/E target, EV/EBITDA cross-check), regime-break and peer-subset sensitivities,
// an own-file DCF with the working capital management guides to, the street summary and the rating. Called by MTARTECH.ctx.js.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNB, OWN12, OWNPRE, k, subsets, half, medOf, sampled, fyOf, stat, FROM, shares, price } = X;
  // 4) Multiples (derived, nearest half-turn): base = own forward median x five-year sector move; bull / bear = own 75th /
  //    25th percentile since Apr-2021 x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    postBreak: half(OWNB.med * (1 + subsets.breakWin / 100)), last12: half(OWN12.med * (1 + subsets.last12 / 100)), preBreak: half(OWNPRE.med * k),
    capGoods: half(OWN.med * (1 + subsets.capGoods / 100)), aero: half(OWN.med * (1 + subsets.aero / 100)),
    withExcluded: half(OWN.med * (1 + subsets.withExcluded / 100)), noMove: half(OWN.med),
    mosl: 50, arihant: 45,
  };
  // Dip-year sensitivity: FY24/FY25 EPS (Rs 18.2 / 17.2) were 54% / 51% of FY23's Rs 33.6, just above the house trough line of 50%.
  // Median leaving out the dates whose forward year is FY24 or FY25 (forward P/E 100-160x on the depressed EPS).
  const EXDIP = stat(sampled.length ? X.fwd.filter(([d]) => ![2024, 2025].includes(fyOf(d))) : [], FROM);
  ALT.exDip = half(EXDIP.med * k);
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

  // Own-file DCF sensitivity: the engine holds operating working capital at FY26's ~47% of revenue on every rupee of sales
  // (FY26: 172 NWC days per the company). Management guides ~100 days for FY27 (~27% of revenue) and reported 59 days (~16%)
  // at Jun-2026. Re-run the engine's DCF with working capital re-based to those levels from FY27E (cash released at FY27E).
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
    const net = F.treasury[0] + (F.owcPct - owcNew) / 100 * F.sales[0];
    return Math.round((rows.reduce((s, x) => s + x, 0) + tv + net) / shares * Math.pow(1 + ke / 100, 0.5) / 10) * 10;
  };
  const dcfM = V.blend.methods.find(m => m.key === 'dcf').value;
  const engineReplica = (() => { const keep = F.owcPct; return dcfWith(keep); })();
  const DCFALT = { engine: engineReplica, owc100d: dcfWith(27.4), owc59d: dcfWith(16.2) };
  if (Math.abs(DCFALT.engine - dcfM) > 15) console.warn('MTARTECH dcf replica differs', DCFALT.engine, dcfM);

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
  const medTp = latest.length ? medOf(latest.map(s => s.tp)) : null;
  const postQ1 = latest.filter(s => s.date >= '2026-07-29'), medPostQ1 = medOf(postQ1.map(s => s.tp));
  const nBuy = latest.filter(s => /BUY|ADD|OVERWEIGHT|OUTPERFORM|ACCUMULATE/i.test(s.rating)).length;
  const tpMin = Math.min(...latest.map(s => s.tp)), tpMax = Math.max(...latest.map(s => s.tp));
  const mosl = ST.find(s => s.broker === 'Motilal Oswal'), arihant = ST.find(s => s.broker === 'Arihant Capital');
  return { EXDIP, MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, EVB, evMULT, DCFALT, dcfM, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, postQ1, medPostQ1, nBuy, tpMin, tpMax, mosl, arihant };
};
