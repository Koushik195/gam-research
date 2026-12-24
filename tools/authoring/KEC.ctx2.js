// KEC context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset sensitivities, an own-file DCF
// with lower working capital on new revenue, street summary and rating. Called by KEC.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, S, SA, AS, OWN, OWNW, OWNX, OWN23, OWN24, OWN12, OWN26, k5, kEv, subsets, half, medOf, grid, fyOf, stat, FROM, shares, epsRep } = X;
  // 4) Multiples (derived, nearest half-turn). Base = own forward median since Apr-2021 with the trough year left out x the
  //    capital-goods set's five-year move. Bull = own median, no sector move. Bear = the de-rating persists: own median since
  //    1-Apr-2026 (all weekly closes) x the peers' move over that same window.
  const k26 = 1 + subsets.w26 / 100;
  const MULT = { base: half(OWN.med * k5), bull: half(OWN.med), bear: half(OWN26.med * k26) };
  const ALT = {
    weekly: half(OWNW.med * k5), exExc: half(OWNX.med * k5), w23: half(OWN23.med * (1 + subsets.w23 / 100)), w24: half(OWN24.med * (1 + subsets.w24 / 100)),
    r12: half(OWN12.med * (1 + subsets.r12 / 100)), w26: MULT.bear, epc: half(OWN.med * (1 + subsets.epc / 100)), exTop: half(OWN.med * (1 + subsets.exTop / 100)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021 (trough year left out, as for P/E). EV at each grid
  // close = price x shares at the last year end + the company's net debt including acceptances at that year end + lease
  // liabilities (Screener), so it matches the engine's net debt; EBITDA = next fiscal year's (company basis).
  const lease = S.schedules['balance-sheet'].Borrowings['Lease Liabilities'];
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  SA.forEach(a => { const y = 2000 + +a.fy.slice(2); if (a.netDebtAcc != null) ndBy[y] = a.netDebtAcc + (lease[`Mar ${y}`] || 0); });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const troughFy = fy => { const prev = [epsRep[fy - 1], epsRep[fy - 2], epsRep[fy - 3]].filter(v => v != null); return epsRep[fy] < 0.5 * Math.max(...prev); };
  const fwdEv = grid.filter(([d]) => d >= FROM && !troughFy(fyOf(d)) && ndBy[fyOf(d) - 2] != null).map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * shBy[fy - 2] + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM), EVS26 = stat(fwdEv, X.W26);
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };
  const evNow = (X.mcap + X.ND[0]) / F.ebitda[1];

  // Own-file DCF sensitivity: the engine holds operating working capital at FY26's share of revenue (~48% including
  // acceptances). Re-run the engine's DCF with working capital on NEW revenue at 37.5% (137 days, the Mar-2026 level on the
  // company's definition) and 30% (110 days, management's Mar-2027 target).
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
  const dcfM = V.blend.methods.find(m => m.key === 'dcf').value;
  const DCFALT = { engine: dcfWith(F.owcPct), d137: dcfWith(37.5), d110: dcfWith(30) };
  if (Math.abs(DCFALT.engine - dcfM) > 12) console.warn('KEC dcf replica differs', DCFALT.engine, dcfM);

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp && s.latest !== false), postQ1 = latest.filter(s => s.date >= '2026-08-10');
  const medTp = medOf(latest.map(s => s.tp)), medTpQ1 = medOf(postQ1.map(s => s.tp)), withEps = ST.filter(s => s.eps && s.eps.FY28E);
  const stMults = latest.filter(s => /P\/E/.test(s.method || '') && s.multiple).map(s => parseFloat(s.multiple)), stMult = medOf(stMults);
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating);
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nHold = latest.length - nBuy - nSell;
  const ratingAt = t => ratingFor((t / X.price - 1) * 100);
  return { MULT, ALT, k26, epsSep, tpAt, altTp, fwdEv, EVS, EVS26, evMULT, evNow, DCFALT, dcfM, BM, mv, rating, ratingAt, buyBelow, sellAbove, epsCagr, ST, latest, postQ1, medTp, medTpQ1, withEps, stMults, stMult, nBuy, nSell, nHold };
};
