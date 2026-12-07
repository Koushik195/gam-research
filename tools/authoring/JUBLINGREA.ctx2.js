// Jubilant Ingrevia context, part 2: multiples (P/E target, EV/EBITDA cross-check), sensitivities, SOTP at the brokers'
// segment multiples, an own-file DCF re-run at a WACC, street summary and rating. Called by JUBLINGREA.ctx.js.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, AS, OWN, OWNALL, OWNP, OWN12, k, kEv, subsets, half, medOf, sampled, fyOf, stat, FROM, shares, price, TROUGH, KEYS } = X;
  // 4) Multiples (derived, nearest half-turn): base = own forward median (trough out) x five-year sector move; bull = the
  //    higher of base and the own median; bear = own 25th percentile x the move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
  const ALT = {
    pinnacle: half(OWNP.med * (1 + subsets.usedPin / 100)), last12: half(OWN12.med * (1 + subsets.used12 / 100)), withTrough: half(OWNALL.med * k),
    withAtul: half(OWN.med * (1 + subsets.withAtul / 100)), allNine: half(OWN.med * (1 + subsets.allNine / 100)), cdmoAgro: half(OWN.med * (1 + subsets.cdmoAgro / 100)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021 (EV at each sampled close using the last reported
  // year-end net debt and shares, ÷ next fiscal year's operating EBITDA excl. other income); FY24 (trough) dates left out.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = sampled.filter(([d]) => d >= FROM && !TROUGH.includes(fyOf(d))).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM);
  const evMULT = { base: half(EVS.med * kEv), bull: Math.max(half(EVS.med * kEv), half(EVS.med)), bear: half(EVS.p25 * kEv) };

  // SOTP at the brokers' segment EV/EBITDA multiples on OUR Sep-28E segment EBITDA (sensitivity only), less Sep-28E net debt.
  const segSep = Object.fromEntries(KEYS.map(kk => [kk, X.sep(F.seg[kk].adjEbitda)])), unSep = (AS.unallocated[1] + AS.unallocated[2]) / 2;
  const ndSep = -X.sep(F.treasury);
  const sotpAt = (m, mu) => Math.round((KEYS.reduce((s, kk) => s + segSep[kk] * m[kk], 0) - unSep * mu - ndSep) / shares / 5) * 5;
  const SOTP = { pl: sotpAt({ sc: 16, nhs: 9, ci: 5 }, 6), ar: sotpAt({ sc: 18, nhs: 12, ci: 8 }, 0), segSep, unSep, ndSep };

  // Own-file DCF re-run at a WACC (engine discounts at the cost of equity): ~15% debt at ~8% pre-tax -> ~11.5%.
  const dcfAt = wacc => {
    const d = AS.dcf, ke = V.ke, t = AS.taxRate[2] / 100, n = F.years.length, years = d.years;
    let sales = F.sales[0]; const rows = [];
    for (let kk = 1; kk <= years; kk++) {
      let g, m, cx;
      if (kk < n) { g = F.salesGrowth[kk]; m = F.ebitdaMargin[kk]; cx = F.capex[kk] / F.sales[kk] * 100; } else {
        const s = (kk - n + 1) / (years - n + 1), g0 = F.salesGrowth[n - 1], m0 = F.ebitdaMargin[n - 1], c0 = F.capex[n - 1] / F.sales[n - 1] * 100;
        g = g0 + (d.fadeGrowthTo - g0) * s; m = m0 + (d.fadeMarginTo - m0) * s; cx = c0 + (d.fadeCapexPctTo - c0) * s;
      }
      sales *= 1 + g / 100;
      const ebitda = sales * m / 100, dep = sales * d.depPctOfSales / 100, fcff = (ebitda - dep) * (1 - t) + dep - sales * cx / 100 - F.owcPct / 100 * sales * (g / (100 + g));
      rows.push(fcff / Math.pow(1 + wacc / 100, kk - 0.5));
    }
    const lastF = rows.at(-1) * Math.pow(1 + wacc / 100, years - 0.5);
    const tv = lastF * (1 + d.terminalGrowth / 100) / ((wacc - d.terminalGrowth) / 100) / Math.pow(1 + wacc / 100, years);
    return Math.round((rows.reduce((s, x) => s + x, 0) + tv + F.treasury[0]) / shares * Math.pow(1 + ke / 100, 0.5) / 10) * 10;
  };
  const DCFALT = { engine: dcfAt(V.ke), wacc115: dcfAt(11.5), wacc105: dcfAt(10.5) };
  if (Math.abs(DCFALT.engine - V.blend.methods.find(m => m.key === 'dcf').value) > 12) console.warn('JUBLINGREA dcf replica differs', DCFALT.engine);

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
  const medTp = medOf(latest.map(s => s.tp)), withEps = ST.filter(s => s.current && s.eps && s.eps.FY28E);
  return { MULT, ALT, epsSep, tpAt, fwdEv, EVS, evMULT, SOTP, DCFALT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, withEps };
};
