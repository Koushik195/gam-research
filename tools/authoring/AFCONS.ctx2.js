// AFCONS context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-set sensitivities, an own-file DCF
// with lower working capital on new revenue and bank charges inside costs, street summary and rating. Called by AFCONS.ctx.js.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, AS, OWN, OWNR, OWNL, OWN6, OWN12, OWN26, OWNX, kW, kEv, subsets, half, medOf, weekly, fyOf, stat, FROM, W26, shares, price } = X;
  // 4) Multiples (derived, nearest half-turn). Base = own forward median since 1-Feb-2025 (FY26 EPS before the labour-code item)
  //    x the construction set's move over the same window. Bull = own median, no sector move. Bear = the de-rating persists:
  //    own median since 1-Apr-2026 x the peers' move over that same window.
  const k26 = 1 + subsets.w26 / 100;
  const MULT = { base: half(OWN.med * kW), bull: half(OWN.med), bear: half(OWN26.med * k26) };
  const ALT = {
    reported: half(OWNR.med * kW), listing: half(OWNL.med * kW), w6: half(OWN6.med * (1 + subsets.w6 / 100)), r12: half(OWN12.med * (1 + subsets.r12 / 100)), w26: MULT.bear,
    no27: half(OWNX.med * kW), cg: half(OWN.med * (1 + subsets.cg / 100)), noNcc: half(OWN.med * (1 + subsets.noNcc / 100)), five: half(OWN.med * (1 + subsets.five / 100)), noMove: half(OWN.med), street: 25,
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA on every weekly close since 1-Feb-2025. EV = price x 36.78 cr shares
  // + Screener net debt incl. leases at the last balance sheet (Mar-2025, the first after the IPO, for all dates to Mar-2026;
  // Mar-2026 after); EBITDA = next fiscal year's statutory operating profit (before other income and bank charges).
  const nd = i => (A.borrowings[i] || 0) - (A.cash[i] || 0), ndBy = { 2025: nd(b - 1), 2026: nd(b) };
  const ebBy = { 2026: A.ebitda[b] }; F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = weekly.filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * shares + ndBy[Math.max(2025, fy - 2)]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM), EVS26 = stat(fwdEv, W26);
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS26.med * (1 + subsets.ev26 / 100)) };
  const evNow = (X.mcap + X.ND[0]) / F.ebitda[1];

  // Own-file DCF sensitivity. The engine (a) holds operating working capital at FY26's share of revenue (~40%, the company's 143
  // days) on every new rupee of revenue and (b) uses statutory EBITDA, which is before bank guarantee commission (1.2% of revenue,
  // an operating cost in all but name). Re-run the engine's DCF with working capital on NEW revenue at 33% (120 days,
  // management's target) and 17% (63 days, the Mar-2024 level), with and without the bank-charge haircut to margin.
  const dcfWith = (owcNew, mcut = 0) => {
    const d = AS.dcf, ke = V.ke, t = AS.taxRate[2] / 100, n = F.years.length, years = d.years;
    let sales = F.sales[0]; const rows = [];
    for (let kk = 1; kk <= years; kk++) {
      let g, m, cx;
      if (kk < n) { g = F.salesGrowth[kk]; m = F.ebitdaMargin[kk]; cx = F.capex[kk] / F.sales[kk] * 100; } else {
        const s = (kk - n + 1) / (years - n + 1), g0 = F.salesGrowth[n - 1], m0 = F.ebitdaMargin[n - 1], c0 = F.capex[n - 1] / F.sales[n - 1] * 100;
        g = g0 + (d.fadeGrowthTo - g0) * s; m = m0 + (d.fadeMarginTo - m0) * s; cx = c0 + (d.fadeCapexPctTo - c0) * s;
      }
      sales *= 1 + g / 100;
      const ebitda = sales * (m - mcut) / 100, dep = sales * d.depPctOfSales / 100, fcff = (ebitda - dep) * (1 - t) + dep - sales * cx / 100 - owcNew / 100 * sales * (g / (100 + g));
      rows.push(fcff / Math.pow(1 + ke / 100, kk - 0.5));
    }
    const lastF = rows.at(-1) * Math.pow(1 + ke / 100, years - 0.5);
    const tv = lastF * (1 + d.terminalGrowth / 100) / ((ke - d.terminalGrowth) / 100) / Math.pow(1 + ke / 100, years);
    const net = F.treasury[0] + (F.owcPct - owcNew) / 100 * (F.sales[0] - A.sales[b]);
    return Math.round((rows.reduce((s, x) => s + x, 0) + tv + net) / F.shares * Math.pow(1 + ke / 100, 0.5) / 5) * 5;
  };
  const dcfM = V.blend.methods.find(m => m.key === 'dcf').value;
  const BG = AS._interestParts.bgPctOfRevenue;
  const DCFALT = { engine: dcfWith(F.owcPct), engineBg: dcfWith(F.owcPct, BG), d120: dcfWith(33), d120Bg: dcfWith(33, BG), d63: dcfWith(17), d63Bg: dcfWith(17, BG) };
  if (Math.abs(DCFALT.engine - dcfM) > 12) console.warn('AFCONS dcf replica differs', DCFALT.engine, dcfM);

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp && s.latest !== false), postQ1 = latest.filter(s => s.date >= '2026-08-07');
  const medTp = medOf(latest.map(s => s.tp)), medTpAll = medOf(ST.filter(s => s.tp).map(s => s.tp));
  const stMults = latest.filter(s => /P\/E/.test(s.method || '') && s.multiple).map(s => parseFloat(s.multiple)), stMult = medOf(stMults);
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating);
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nHold = latest.length - nBuy - nSell;
  const ratingAt = t => ratingFor((t / price - 1) * 100);
  const ARI = ST.find(s => s.broker === 'Arihant Capital');
  return { MULT, ALT, k26, epsSep, tpAt, altTp, fwdEv, EVS, EVS26, evMULT, evNow, DCFALT, dcfM, BM, mv, rating, ratingAt, buyBelow, sellAbove, epsCagr, ST, latest, postQ1, medTp, medTpAll, stMults, stMult, nBuy, nSell, nHold, ARI };
};
