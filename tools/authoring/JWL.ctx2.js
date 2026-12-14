// JWL context, part 2: multiples (P/E target, EV/EBITDA cross-check), window / one-off / peer-set sensitivities, DCF replica,
// Jefferies-style sum of the parts, street summary and rating.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, AS, b, SC, D, OWN, WIN, k, mk, subsets, half, medOf, grid, fyOf, stats, FROM, shares, sep, repEps, trough } = X;
  // Base = own median since Apr-2021 (troughs out) x railway move; bull / bear = own 75th / 25th percentile x the same move. Never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    ex: half(WIN.ex.med * k), withTrough: half(WIN.withTrough.med * k), fy27in: half(WIN.fy27in.med * k), merged: half(WIN.merged.med * mk(subsets.merged)), since23: half(WIN.since23.med * mk(subsets.since23)), since24: half(WIN.since24.med * mk(subsets.since24)),
    noMove: half(OWN.med), cap: half(OWN.med * mk(subsets.cap)), combined: half(OWN.med * mk(subsets.combined)), rolling: half(OWN.med * mk(subsets.rolling)),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA on the same dates and trough rule as the P/E base x the same railway move.
  // EV at each grid close uses the last reported year-end net debt and share count; before FY21 year-end data, FY21 is used.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.shares[i]; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const evAt = ([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + (ndBy[fy - 2] ?? 0)) / ebBy[fy] * 10) / 10]; };
  const EVS = stats(grid.filter(([d]) => d >= FROM && !trough(repEps, fyOf(d))).map(evAt));
  const evMULT = { base: half(EVS.med * k), bull: half(EVS.p75 * k), bear: half(EVS.p25 * k) };

  // DCF replica: the engine's DCF with a different working-capital share on NEW revenue (28% = FY25's level on the same basis)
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
  const DCFALT = { engine: dcfWith(F.owcPct), owc28: dcfWith(28) };
  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  if (Math.abs(DCFALT.engine - mv('dcf').value) > 15) console.warn('JWL dcf replica differs', DCFALT.engine, mv('dcf').value);

  // Jefferies-style sum of the parts (sensitivity): all group EPS at its 24x, plus the wheel plant. Our EPS already includes JTRWF's small
  // FY28-29E profit, so adding the plant's value on top slightly double counts in the stock's favour.
  const jvPost = 290 / 0.25, jvShare = 0.75 * jvPost / shares; // Lucchini/SIMEST deal value: Rs290 cr for 25% (post-money)
  const eq = 0.35 * 2600, jvBook35 = 3.5 * (eq - 290) / shares; // 3.5x Jupiter's equity in the plant (35% of Rs2,600 cr less Lucchini's Rs290 cr)
  const SOTP = { jvShare, jvBook35, atDeal: Math.round((24 * epsSep.base + jvShare) / 5) * 5, atBook35: Math.round((24 * epsSep.base + jvBook35) / 5) * 5, own: Math.round((MULT.base * epsSep.base + jvShare) / 5) * 5, jvPost };

  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp), medTp = medOf(latest.map(s => s.tp));
  const stMult = medOf(ST.map(s => parseFloat(s.multiple)));
  return { MULT, ALT, epsSep, tpAt, altTp, EVS, evMULT, DCFALT, BM, mv, SOTP, rating, buyBelow, sellAbove, ST, latest, medTp, stMult, sep28: sep(F.eps) };
};
