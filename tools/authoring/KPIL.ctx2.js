// KPIL context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-set sensitivities, the street's
// sum-of-the-parts form rebuilt on our numbers, an own-file DCF with other working-capital levels, street summary and rating.
// Called by KPIL.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, S, SA, AS, OWN, OWNW, OWNX, OWN23, OWN24, OWN12, OWNPRE, k5, kEv, subsets, half, medOf, grid, fyOf, stat, FROM, shares, sep } = X;
  // 4) Multiples (derived, nearest half-turn). Base = own forward median since Apr-2021 x the capital-goods set's five-year move.
  //    Bull / bear = the upper / lower quartile of the same own series x the same move (no stock-specific break to anchor on).
  const MULT = { base: half(OWN.med * k5), bull: half(OWN.p75 * k5), bear: half(OWN.p25 * k5) };
  const ALT = {
    cons: half(OWN.med * (1 + subsets.cons / 100)), cg6: half(OWN.med * (1 + subsets.cg6 / 100)), noMove: half(OWN.med), weekly: half(OWNW.med * k5), exExc: half(OWNX.med * k5),
    w23: half(OWN23.med * (1 + subsets.w23 / 100)), w24: half(OWN24.med * (1 + subsets.w24 / 100)), r12: half(OWN12.med * (1 + subsets.r12 / 100)), pre: half(OWNPRE.med * k5), lt: half(OWN.med * (1 + subsets.lt / 100)),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // The street's form on our numbers: P/E on the business without Linjemontage (a proxy for standalone) + subsidiaries at
  // the values PL uses (12-Aug-2026, Exhibit 4): Linjemontage 1.5x book Rs504 cr, Shree Shubham Logistics 0.65x book Rs254 cr,
  // road assets at half of invested Rs458 cr = Rs229 cr. Fasttel (PL: Rs185 cr) is taken at nil: it is under judicial
  // reorganisation and fully provided. Linjemontage profit: PBT about Rs170 cr in FY26 (15-May-2026 call), Swedish tax 20.6%,
  // 96.55% owned, grown 5% a year to Sep-28E (management does not expect a strong FY27 there).
  const LMG = { pbt26: 170, tax: 20.6, stake: 96.55, growth: 5, pl: 504 }, SUBS = { lmg: 504, ssl: 254, roads: 229, fasttel: 0 };
  const lmgPat = LMG.pbt26 * (1 - LMG.tax / 100) * LMG.stake / 100 * Math.pow(1 + LMG.growth / 100, 2.5);
  const subsPs = (SUBS.lmg + SUBS.ssl + SUBS.roads + SUBS.fasttel) / shares, coreEps = epsSep.base - lmgPat / shares;
  const sotp = m => Math.round((m * coreEps + subsPs) / 5) * 5;
  const SOTP = { lmgPat, subsPs, coreEps, base: sotp(MULT.base), st18: sotp(18), lmgAtPe: MULT.base * lmgPat / shares, lmgAtBook: SUBS.lmg / shares };

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021. EV at each grid close = price x shares at the last
  // year end + company net debt at that year end + lease liabilities (Screener), which matches the engine's net debt;
  // FY21 (company figure not read) = Screener borrowings less cash. EBITDA = next fiscal year's (company basis).
  const lease = S.schedules['balance-sheet'].Borrowings['Lease Liabilities'];
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; if (y === 2021) ndBy[y] = A.borrowings[i] - A.cash[i]; });
  SA.forEach(a => { const y = 2000 + +a.fy.slice(2); if (a.netDebt != null) ndBy[y] = a.netDebt + (lease[`Mar ${y}`] || 0); });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = grid.filter(([d]) => d >= FROM && ndBy[fyOf(d) - 2] != null).map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * shBy[fy - 2] + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM);
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.p75 * kEv), bear: half(EVS.p25 * kEv) };
  const evNow = (X.mcap + X.ND[0]) / F.ebitda[1];

  // Own-file DCF sensitivity: the engine holds operating working capital at FY26's share of revenue (21%, about 77 days:
  // close to the company's 75-80 days). Re-run the engine's DCF with working capital on NEW revenue at 100 days (27.4%, the
  // company's ceiling for standalone) and 60 days (16.4%).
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
  const DCFALT = { engine: dcfWith(F.owcPct), d100: dcfWith(27.4), d60: dcfWith(16.4) };
  if (Math.abs(DCFALT.engine - dcfM) > 25) console.warn('KPIL dcf replica differs', DCFALT.engine, dcfM);

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp && s.latest !== false), postQ1 = latest.filter(s => s.date >= '2026-08-11');
  const medTp = medOf(latest.map(s => s.tp)), medTpQ1 = medOf(postQ1.map(s => s.tp)), withEps = ST.filter(s => s.eps && s.eps.FY28E);
  const stMults = latest.filter(s => /P\/E/.test(s.method || '') && s.multiple).map(s => parseFloat(s.multiple)), stMult = medOf(stMults);
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating);
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nHold = latest.length - nBuy - nSell;
  const ratingAt = t => ratingFor((t / X.price - 1) * 100);
  return { MULT, ALT, epsSep, tpAt, altTp, LMG, SUBS, SOTP, fwdEv, EVS, evMULT, evNow, DCFALT, dcfM, BM, mv, rating, ratingAt, buyBelow, sellAbove, epsCagr, ST, latest, postQ1, medTp, medTpQ1, withEps, stMults, stMult, nBuy, nSell, nHold };
};
