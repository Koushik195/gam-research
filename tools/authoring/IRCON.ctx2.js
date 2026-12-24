// IRCON context, part 2: multiples (P/E target, EV/EBITDA cross-check), window, grid and peer-set sensitivities, an own-file DCF
// with lower working capital on new revenue, street summary and rating. Called by IRCON.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, AS, SA, P, CONS, OWN, OWNW, OWNALL, OWNPOST, OWNPRE, OWN24, OWN12, OWN26, GRIDS, k5, kEv, subsets, half, medOf, weekly, fyOf, stat, FROM, BREAK, shares, peerPeMin, peerPeMed, peerEvMed } = X;
  // 4) Multiples (derived, nearest half-turn). Base = own forward median since Apr-2021 (rule as written; forward year FY27 left
  //    out as a trough) x the railway-PSU set's five-year move. Bull = own median, no sector move. Bear: RVNL's convention (the
  //    lowest trailing P/E among the railway PSUs, 23x RailTel) and NBCC's (the peers' median, 25.7x) both sit far ABOVE the base,
  //    so neither can be a bear case; we use the house default, the own 25th percentile x the same move (= the pre-break level).
  const MULT = { base: half(OWN.med * k5), bull: half(OWN.med), bear: half(OWN.p25 * k5) };
  if (!(MULT.bear < MULT.base && MULT.base < MULT.bull)) throw new Error(`IRCON multiples out of order ${JSON.stringify(MULT)}`);
  const kx = v => 1 + v / 100;
  const ALT = {
    cons: half(OWN.med * kx(subsets.cons)), withIrctc: half(OWN.med * kx(subsets.withIrctc)), both: half(OWN.med * kx(subsets.both)), noMove: half(OWN.med),
    weekly: half(OWNW.med * k5), gridLo: half(Math.min(...GRIDS) * k5), gridHi: half(Math.max(...GRIDS) * k5),
    post: half(OWNPOST.med * kx(subsets.post)), postFive: half(OWNPOST.med * k5), pre: half(OWNPRE.med * k5), w24: half(OWN24.med * kx(subsets.w24)),
    r12: half(OWN12.med * kx(subsets.r12)), w26: half(OWN26.med * kx(subsets.w26)), peers: half(peerPeMed), p25: half(OWN.p25 * k5), p75: half(OWN.p75 * k5),
    noTrough: half(OWNALL.med * k5), peerMin: half(peerPeMin),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));
  const invPerShare = (A.investments[b] || 0) / shares; // joint ventures and associates at book, Rs per share

  // EV/EBITDA cross-check. EV at each grid close = price x shares - (cash less clients' and project funds + investments -
  // borrowings) at the last year end, the same net-debt definition as the model (otherTreasury); EBITDA = next fiscal year's.
  // Clients' funds are known from FY21 (annual reports); before FY24 project funds were not disclosed, so own cash then is
  // overstated and the early points are low. The series has the same two clusters as the P/E. Rule as for P/E: median since
  // Apr-2021 x the railway set's five-year EV/EBITDA move; bull = no move; bear = the lowest EV/EBITDA in the construction set
  // today (Ircon valued as the cheapest listed contractor; the railway peers' median sits above the base).
  const ebBy = {}, ncBy = {}, shBy = {}, cfBy = Object.fromEntries(SA.filter(a => a.clientFunds != null).map(a => [2000 + +a.fy.slice(2), a.clientFunds]));
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; if (cfBy[y] != null) ncBy[y] = (A.cash[i] || 0) - cfBy[y] + (A.investments[i] || 0) - (A.borrowings[i] || 0); });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const grid = weekly.filter((_, i) => i % 5 === 0);
  const fwdEv = grid.filter(([d]) => d >= FROM && ncBy[fyOf(d) - 2] != null).map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * shBy[fy - 2] - ncBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM), EVSPOST = stat(fwdEv, BREAK);
  const consEv = CONS.map(s => P[s]?.evEbitda).filter(v => v > 0), consEvMin = Math.min(...consEv);
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(consEvMin) };
  if (!(evMULT.bear < evMULT.base && evMULT.base < evMULT.bull)) throw new Error(`IRCON EV multiples out of order ${JSON.stringify(evMULT)}`);
  const evNow = (X.mcap - ncBy[2026]) / F.ebitda[1];
  if (Math.abs(ncBy[2026] - X.TRE0) > 5) throw new Error(`IRCON EV net debt ${ncBy[2026]} vs model ${X.TRE0}`);

  // Own-file DCF sensitivity: the engine holds operating working capital at FY26's share of revenue (F.owcPct, about 57% on
  // Screener's balance sheet, which counts the hybrid-annuity receivables and construction work in progress as working capital).
  // Re-run the engine's DCF with working capital on NEW revenue at 15% and at 9%, a plain contractor's level.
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
    return Math.round((rows.reduce((s, x) => s + x, 0) + tv + net) / shares * Math.pow(1 + ke / 100, 0.5) / 5) * 5;
  };
  const dcfM = V.blend.methods.find(m => m.key === 'dcf').value;
  const DCFALT = { engine: dcfWith(F.owcPct), d15: dcfWith(15), d9: dcfWith(9) };
  if (Math.abs(DCFALT.engine - dcfM) > 12) console.warn('IRCON dcf replica differs', DCFALT.engine, dcfM);

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
  const ratingAt = t => ratingFor((t / X.price - 1) * 100);
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp), medTp = medOf(latest.map(s => s.tp));
  const fresh = latest.filter(s => (s.confirmed || s.date) >= '2026-05-01'), medTpFresh = medOf(fresh.map(s => s.tp));
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating);
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nHold = latest.length - nBuy - nSell;
  return { MULT, ALT, epsSep, tpAt, altTp, invPerShare, fwdEv, EVS, EVSPOST, evMULT, evNow, consEvMin, ncBy, dcfWith, DCFALT, dcfM, BM, mv, rating, ratingAt, buyBelow, sellAbove, epsCagr, ST, latest, fresh, medTp, medTpFresh, nBuy, nSell, nHold };
};
