// CEMPRO context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-set sensitivities, an own-file DCF
// with higher working capital on new revenue, street summary and rating. Called by CEMPRO.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, AS, OWN, OWNW, OWN22, OWN23, OWNSPA, OWNC, OWN12, OWN26, k5, kEv, subsets, half, medOf, grid, fyOf, stat, FROM, CONTROL, shares, CASH, trail5, sector5, epsMgmtDebt, sep } = X;
  // Multiples (derived, nearest half-turn). Base = own forward median since Apr-2021 (no trough year to leave out) x the
  // construction set's five-year move: the rule as written. Bull = the since-control window (own median since 1-Jun-2025 x the
  // same peers' move over the same window): the 1-Dec structural-break row, used as the bull multiple as JSWDULUX did.
  // Bear = the 25th percentile of the own since-2021 series, no further sector move.
  const kx = v => 1 + v / 100;
  const MULT = { base: half(OWN.med * k5), bull: half(OWNC.med * kx(subsets.control)), bear: half(OWN.p25) };
  const ALT = {
    control: half(OWNC.med * kx(subsets.control)), controlAfcons: half(OWNC.med * kx(subsets.controlAfcons)), spa: half(OWNSPA.med * kx(subsets.spa)), r12: half(OWN12.med * kx(subsets.r12)), w26: half(OWN26.med * kx(subsets.w26)),
    w22: half(OWN22.med * kx(subsets.w22)), w23: half(OWN23.med * kx(subsets.w23)), weekly: half(OWNW.med * k5), cg: half(OWN.med * kx(subsets.cg)), noNcc: half(OWN.med * kx(subsets.noNcc)), noMove: half(OWN.med),
    controlNoMove: half(OWNC.med), trail: half(trail5 * k5),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));
  const eps12 = (F.eps[0] + F.eps[1]) / 2; // EPS for the 12 months to Sep-27E, the basis for a trailing multiple a year from now
  altTp.trail = Math.round(ALT.trail * eps12 / 5) * 5;
  const epsSepMgmt = sep(epsMgmtDebt), tpMgmtDebt = Math.round(MULT.base * epsSepMgmt / 5) * 5, tpMgmtDebtC = Math.round(ALT.control * epsSepMgmt / 5) * 5;

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021. EV at each grid close = price x shares + net debt at
  // the last year end (borrowings less cash, bank balances and investments, as the engine counts it); EBITDA = next fiscal year's.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = grid.filter(([d]) => d >= FROM && ndBy[fyOf(d) - 2] != null).map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * shBy[fy - 2] + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM), EVC = stat(fwdEv, CONTROL);
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVC.med * kx(subsets.evControl)), bear: half(EVS.p25) };
  const evNow = (X.mcap + X.NDE[0]) / F.ebitda[1];

  // Own-file DCF sensitivity: the engine holds operating working capital at FY26's share of revenue on Screener's balance sheet
  // (about 12.5%). Re-run the engine's DCF with working capital on NEW revenue at 20% and at 30% (the company's own measure of
  // net working capital, 110-120 days, is about 30-33% of revenue).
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
  const DCFALT = { engine: dcfWith(F.owcPct), d20: dcfWith(20), d30: dcfWith(30) };
  if (Math.abs(DCFALT.engine / dcfM - 1) > 0.03) console.warn('CEMPRO dcf replica differs', DCFALT.engine, dcfM);

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp && s.latest !== false);
  const medTp = latest.length ? medOf(latest.map(s => s.tp)) : null;
  const ratingAt = t => ratingFor((t / X.price - 1) * 100);
  const upAt = t => (t / X.price - 1) * 100;
  return { MULT, ALT, epsSep, tpAt, altTp, eps12, epsSepMgmt, tpMgmtDebt, tpMgmtDebtC, fwdEv, EVS, EVC, evMULT, evNow, DCFALT, dcfM, BM, mv, rating, ratingAt, upAt, buyBelow, sellAbove, epsCagr, ST, latest, medTp };
};
