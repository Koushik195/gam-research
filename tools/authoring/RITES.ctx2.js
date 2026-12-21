// RITES context, part 2: multiples (P/E target, EV/EBITDA cross-check on owned cash), window, grid and peer-set sensitivities,
// an own-file DCF with lower working capital on new revenue, street summary and rating. Called by RITES.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, AS, OWN, OWNW, OWNPOST, OWNPRE, OWN24, OWN12, OWN26, GRIDS, k5, kEv, subsets, half, medOf, weekly, fyOf, stat, FROM, BREAK, shares, peerPeMin, peerPeMed, peerEvMed } = X;
  // 4) Multiples (derived, nearest half-turn). Base = own forward median since Apr-2021 (rule as written; no trough year) x the
  //    railway-PSU set's five-year move. Bull = own median, no sector move. Bear = the lowest trailing P/E among the railway
  //    PSUs today (Ircon), the RVNL.ctx2.js precedent.
  const MULT = { base: half(OWN.med * k5), bull: half(OWN.med), bear: half(peerPeMin) };
  if (!(MULT.bear < MULT.base && MULT.base < MULT.bull)) throw new Error(`RITES multiples out of order ${JSON.stringify(MULT)}`);
  const kx = v => 1 + v / 100;
  const ALT = {
    cons: half(OWN.med * kx(subsets.cons)), psuc: half(OWN.med * kx(subsets.psuc)), noRvnl: half(OWN.med * kx(subsets.noRvnl)), withIrctc: half(OWN.med * kx(subsets.withIrctc)), both: half(OWN.med * kx(subsets.both)), noMove: half(OWN.med),
    weekly: half(OWNW.med * k5), gridLo: half(Math.min(...GRIDS) * k5), gridHi: half(Math.max(...GRIDS) * k5),
    post: half(OWNPOST.med * kx(subsets.post)), postFive: half(OWNPOST.med * k5), pre: half(OWNPRE.med * k5), w24: half(OWN24.med * kx(subsets.w24)),
    r12: half(OWN12.med * kx(subsets.r12)), w26: half(OWN26.med * kx(subsets.w26)), peers: half(peerPeMed), p25: half(OWN.p25 * k5), p75: half(OWN.p75 * k5),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));
  const invPerShare = (A.investments[b] || 0) / shares; // joint ventures and associates at book, Rs per share

  // EV/EBITDA cross-check. EV at each grid close = price x shares - owned cash - investments at the last year end (clients'
  // money is not RITES's; owned-fund cash from the annual reports, segments.json; Mar-21 is not in our files, so dates before
  // Apr-2022 use the Mar-22 figure); EBITDA = next fiscal year's (before other income and the JV share). Rule as for P/E:
  // median since Apr-2021 x the railway set's five-year EV/EBITDA move; bull = no move; bear = the lowest of the peers today.
  const ebBy = {}, ncBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2), sa = X.SA.find(a => a.fy === l); ebBy[y] = A.ebitda[i]; shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; if (sa?.ownCash != null) ncBy[y] = sa.ownCash + (A.investments[i] || 0); });
  ncBy[2021] = ncBy[2022]; shBy[2021] = shBy[2022];
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const grid = weekly.filter((_, i) => i % 5 === 0);
  const fwdEv = grid.filter(([d]) => d >= FROM && ncBy[fyOf(d) - 2] != null).map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * shBy[fy - 2] - ncBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM), EVSPOST = stat(fwdEv, BREAK);
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(Math.min(...X.peerEv)) };
  const evNow = (X.mcap - ncBy[2026]) / F.ebitda[1];

  // Own-file DCF sensitivity: the engine holds other net operating assets at FY26's share of revenue (about 30%: receivables,
  // unbilled revenue and advances less payables and customer advances). Re-run the engine's DCF with working capital on NEW
  // revenue at 20% and at 10%.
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
  const DCFALT = { engine: dcfWith(F.owcPct), d20: dcfWith(20), d10: dcfWith(10) };
  if (Math.abs(DCFALT.engine - dcfM) > 12) console.warn('RITES dcf replica differs', DCFALT.engine, dcfM);

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
  const ratingAt = t => ratingFor((t / X.price - 1) * 100);
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp), medTp = medOf(latest.map(s => s.tp));
  const fresh = latest.filter(s => (s.confirmed || s.date) >= '2026-05-01'), medTpFresh = medOf(fresh.map(s => s.tp));
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating);
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nHold = latest.length - nBuy - nSell;
  return { MULT, ALT, epsSep, tpAt, altTp, invPerShare, fwdEv, EVS, EVSPOST, evMULT, evNow, dcfWith, DCFALT, dcfM, BM, mv, rating, ratingAt, buyBelow, sellAbove, epsCagr, ST, latest, fresh, medTp, medTpFresh, nBuy, nSell, nHold };
};
