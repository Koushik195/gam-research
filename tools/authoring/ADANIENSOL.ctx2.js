// Adani Energy Solutions: second half of the shared context (P/E cross-check, sensitivities, street, rating).
// Called by ADANIENSOL.ctx.js with its exports; returns more exports.
module.exports = X => {
  const { S, F, V, D, priceW, fyOf, half, pct, medOf, FROM, SENSMV, OWN, OWNPOST, OWN12, OWNTOT, EVMV, sectorMv, MULT, EMULT, coreE, segE, sep, shares, NCI, QIP, ratingFor, buyAt, sellAt, price } = X;
  // P/E cross-check: own one-year-forward P/E since Apr-2021 on owners' EPS before material one-offs × P/E factor
  // FY24: less the ₹94 cr post-tax exceptional gain. FY25: add back the Dahanu carve-out loss (₹1,506 cr) and take out the
  // ₹469 cr deferred-tax reversal and ₹148 cr regulatory true-up, at the owners' 74.9% of AEML (company 'adjusted PAT'
  // basis, ₹1,810 cr before minorities). FY26: less the ₹43 cr post-tax exceptional gain. Shares as reported at the time.
  const epsAdj = { 2022: 1205 / 110.0, 2023: 1256 / 111.5, 2024: (1137 - 94) / 111.5, 2025: (1060 + 0.749 * (1506 - 469 - 148)) / 120.1, 2026: (2283 - 43) / 120.1 };
  const pfe = S.schedules['profit-loss']['Net Profit']['Profit for EPS'];
  const epsRep = { 2022: pfe['Mar 2022'] / 110.0, 2023: pfe['Mar 2023'] / 111.5, 2024: pfe['Mar 2024'] / 111.5, 2025: pfe['Mar 2025'] / 120.1, 2026: pfe['Mar 2026'] / 120.1 };
  F.years.forEach((y, i) => { epsAdj[2000 + +y.slice(2, 4)] = F.eps[i]; epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
  const peStats = eps => { const v = priceW.filter(([d]) => d >= FROM).map(([d, p]) => p / eps[fyOf(d)]); return { med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length, max: Math.max(...v) }; };
  const PEOWN = peStats(epsAdj), PEREP = peStats(epsRep), kPe = 1 + SENSMV.pe5 / 100;
  const PEMULT = { base: half(PEOWN.med * kPe), bull: half(PEOWN.p75 * kPe), bear: half(PEOWN.p25 * kPe) };
  const PEPOST = (() => { const v = priceW.filter(([d]) => d >= '2023-04-01').map(([d, p]) => p / epsAdj[fyOf(d)]); return pct(v, 0.5); })();

  // SOTP pieces and target at other multiples
  const SP = (V.sotp || {}).parts || [], espSep = sep(segE('esp')), coreSep = sep(coreE);
  const ndSep = -(SP.find(p => /net debt/i.test(p.name))?.value || 0);
  const tpAt = (xc, xe = EMULT.base, adj = 0) => (xc * coreSep + xe * espSep - ndSep + QIP - NCI + adj) / shares;
  const r5 = v => Math.round(v / 5) * 5;
  const epsSep = sep(F.eps), impliedPe = V.tp / epsSep, impliedEv = (V.tp * shares + ndSep - QIP + NCI) / sep(F.ebitda);
  const nciProfit28 = 110 * 1.15; // QIA's 25.1% of AEML profit (FY26 ₹110 cr), grown with the regulated equity
  const nciAtValue = nciProfit28 * impliedPe;
  const SENS = [
    ['Base: own median since Apr-2021 × five-year Power move', OWN.med, sectorMv],
    ['Post-break window: own median since Apr-2023 × peers\' move since Apr-2023', OWNPOST.med, SENSMV.post],
    ['Last 12 months: own median × peers\' 12-month move', OWN12.med, SENSMV.l12],
    ['Own median since Apr-2021 × Power Grid\'s five-year move only', OWN.med, SENSMV.pg],
    ['Own median on EBITDA incl. other income (company basis) × five-year move', OWNTOT.med, sectorMv],
    ['Own median since Apr-2021, no peer move', OWN.med, 0],
  ].map(([label, med, mvp]) => { const mult = half(med * (1 + mvp / 100)); return { label, med, mvp, mult, tp: r5(tpAt(mult)) }; });
  const EXTRA = [
    { label: 'Jefferies\' multiples on our EBITDA: 22x core, 5x ESP', tp: r5(tpAt(22, 5)) },
    { label: 'JM\'s 15x on our core EBITDA (ESP at our 5x)', tp: r5(tpAt(15)) },
    { label: 'ESP at the core multiple (no trading discount)', tp: r5(tpAt(MULT.base, MULT.base)) },
    { label: 'ESP at zero (Q1FY27 spread not repeatable)', tp: r5(tpAt(MULT.base, 0)) },
    { label: `QIA's 25.1% of AEML at value (~₹${Math.round(nciAtValue).toLocaleString('en-IN')} cr) instead of book`, tp: r5(tpAt(MULT.base, EMULT.base, NCI - nciAtValue)) },
  ];
  const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
  const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), fwdPe = price / F.eps[1];
  const bm = key => V.blend.methods.find(m => m.key === key);
  return { epsAdj, epsRep, PEOWN, PEREP, PEPOST, kPe, PEMULT, SP, espSep, coreSep, ndSep, tpAt, r5, epsSep, impliedPe, impliedEv, nciAtValue, SENS, EXTRA, rating, buyBelow, sellAbove, ST, medTp, fwdPe, bm };
};
