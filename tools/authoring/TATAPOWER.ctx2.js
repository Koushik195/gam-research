// Tata Power: second half of the shared context (P/E cross-check, SOTP pieces, sensitivities, street, rating).
// Called by TATAPOWER.ctx.js with its exports; returns more exports.
module.exports = X => {
  const { S, F, V, D, AS, priceW, fyOf, half, pct, medOf, FROM, SENSMV, OWN, OWNRR, OWN12, sectorMv, MULT, sep, shares, NCI, ratingFor, buyAt, sellAt, price, segE } = X;
  // P/E cross-check: own one-year-forward P/E since Apr-2021 on owners' EPS before material one-offs × P/E factor.
  // Exceptional items after tax (Screener) FY22 −₹486 cr, FY23 +₹120 cr, FY24 +₹282 cr; company figures FY25 −₹422 cr
  // and FY26 −₹94 cr (overseas investment impairment); FY26 also less the owners' 51% of TPDDL's ₹239 cr post-tax
  // regulatory true-up. All exceptional items are taken as the owners' (standalone and overseas entities).
  const SH = 319.53, pfe = S.schedules['profit-loss']['Net Profit']['Profit for EPS'], exc = S.schedules['profit-loss']['Net Profit']['Exceptional items AT'];
  const ONEOFF = { 2022: -exc['Mar 2022'], 2023: -exc['Mar 2023'], 2024: -exc['Mar 2024'], 2025: 422, 2026: 94 - Math.round(0.51 * 239) };
  const epsAdj = {}, epsRep = {};
  for (const y of [2022, 2023, 2024, 2025, 2026]) { epsRep[y] = pfe[`Mar ${y}`] / SH; epsAdj[y] = (pfe[`Mar ${y}`] + ONEOFF[y]) / SH; }
  F.years.forEach((y, i) => { epsAdj[2000 + +y.slice(2, 4)] = F.eps[i]; epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
  const peStats = eps => { const v = priceW.filter(([d]) => d >= FROM).map(([d, p]) => p / eps[fyOf(d)]); return { med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length, min: Math.min(...v), max: Math.max(...v) }; };
  const PEOWN = peStats(epsAdj), PEREP = peStats(epsRep), kPe = 1 + SENSMV.pe5 / 100;
  const PEMULT = { base: half(PEOWN.med * kPe), bull: half(PEOWN.p75 * kPe), bear: half(PEOWN.p25 * kPe) };
  const epsTrough = [2023, 2024, 2025, 2026, 2027, 2028].filter(y => epsAdj[y] < 0.5 * Math.max(epsAdj[y - 1] || 0, epsAdj[y - 2] || 0, epsAdj[y - 3] || 0));

  // SOTP pieces and the target at other inputs
  const SP = (V.sotp || {}).parts || [], val = re => SP.find(p => re.test(p.name)) || { value: 0, perShare: 0, metric: 0 };
  const ebSep = sep(F.ebitda), ndSep = val(/net debt/i).value, PSP = val(/pumped/i).value;
  const r5 = v => Math.round(v / 5) * 5;
  const tpAt = (m, o = {}) => ((o.eb ?? ebSep) * m + ndSep + PSP - (o.nci ?? NCI) + (o.add || 0)) / shares;
  const multAt = tp => (tp * shares - ndSep - PSP + NCI) / ebSep;
  const jv = AS.segBuild.otherIncome.jv, nciF = F.pbt.map((p, i) => p * AS.taxRate[i] / 100 - 0.24 * (p - jv[i]));
  const epsSep = sep(F.eps), impliedPe = V.tp / epsSep, nciSep = sep(nciF), nciAtValue = nciSep * impliedPe;
  const B = AS.segBuild, mundraSep = (B.thermal.mundraEbitda[1] + B.thermal.mundraEbitda[2]) / 2;
  const annuity = (1 - Math.pow(1.1, -11)) / 0.1, mundraPv = mundraSep * annuity;
  const reSep = sep(segE('re'));
  const SENS = [
    ['Base: own median since Apr-2021 × five-year Power move', OWN.med, sectorMv],
    ['Since the power re-rating (from Jul-2023) × peers\' move over the same window', OWNRR.med, SENSMV.rr],
    ['Last 12 months × peers\' 12-month move', OWN12.med, SENSMV.l12],
    ['Own median since Apr-2021 × peers\' move since Apr-2021', OWN.med, SENSMV.apr21],
    ['Own median × the peers\' P/E move instead (−5.40%)', OWN.med, SENSMV.pe5],
  ].map(([label, med, mvp]) => { const mult = half(med * (1 + mvp / 100)); const tp = r5(tpAt(mult)); return { label, med, mvp, mult, tp, up: (tp / price - 1) * 100 }; });
  const ex = (label, tp) => ({ label, tp: r5(tp), up: (r5(tp) / price - 1) * 100 });
  const EXTRA = [
    ex(`Minorities at value (their ~₹${Math.round(nciSep).toLocaleString('en-IN')} cr of Sep-28E profit × our implied ${impliedPe.toFixed(1)}x P/E) instead of book`, tpAt(MULT.base, { nci: nciAtValue })),
    ex(`Mundra on its SPPA cash flows to 2038 only (EBITDA ₹${Math.round(mundraSep).toLocaleString('en-IN')} cr a year for ~11 years at 10%) instead of ${MULT.base}x`, tpAt(MULT.base, { add: mundraPv - mundraSep * MULT.base })),
    ex('Renewables at the street\'s 12.5x (MOSL 12x, PL 13x FY28E) on our EBITDA', tpAt(MULT.base, { add: reSep * (12.5 - MULT.base) })),
    ex('MOSL\'s FY28E EBITDA (₹21,043 cr) in place of our Sep-28E, at our multiple', tpAt(MULT.base, { eb: 21043 })),
    ex('PL\'s FY28E EBITDA (₹16,533 cr) in place of our Sep-28E, at our multiple', tpAt(MULT.base, { eb: 16533 })),
    ex('Pumped storage at PL\'s value (₹40 a share) instead of book', tpAt(MULT.base, { add: 40 * shares - PSP })),
  ];
  const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
  const ST = D.street.brokers, tps = ST.map(s => s.tp).sort((a, b) => a - b), medTp = medOf(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
  const nBuy = ST.filter(s => /buy|accumulate|add/i.test(s.rating)).length, nSell = ST.filter(s => /sell|reduce/i.test(s.rating)).length, nHold = ST.length - nBuy - nSell;
  const bm = key => V.blend.methods.find(m => m.key === key), fwdPe = price / F.eps[1];
  return { SH, ONEOFF, epsAdj, epsRep, PEOWN, PEREP, kPe, PEMULT, epsTrough, SP, val, ebSep, ndSep, PSP, r5, tpAt, multAt, nciF, epsSep, impliedPe, nciSep, nciAtValue, mundraSep, mundraPv, reSep,
    SENS, EXTRA, rating, buyBelow, sellAbove, ST, tps, medTp, avgTp, nBuy, nSell, nHold, bm, fwdPe };
};
