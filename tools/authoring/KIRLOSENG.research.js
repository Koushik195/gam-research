// Kirloskar Oil Engines report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in KIRLOSENG.ctx.js /
// ctx2.js. Forecast and valuation figures are live tokens ({{...}}) where the engine carries them.
const X = require('./KIRLOSENG.ctx');
const { C, F, V, A, n0, n1, pc, pc1, SA, SQ, QL, b, price, OWN, OWNP, MULT, ALT, altTp, SOTP, KFD, ARKA, EPS, sector5, rating, latest, medTp, fwdNow, fwd27, trailPe, fwd, mv } = X;
const P2 = require('./KIRLOSENG.part2'), P3 = require('./KIRLOSENG.part3'), P4 = require('./KIRLOSENG.part4'), P5 = require('./KIRLOSENG.part5'), P6 = require('./KIRLOSENG.part6');
const B = SOTP.base, up = t => pc((t / price - 1) * 100), dcfR = Math.round(mv('dcf').value / 10) * 10;
const L = C.fy26.lines, Q = C.q1fy27;

const cover = {
  headline: 'Kirloskar Oil Engines: a stronger genset franchise, priced as if it were Cummins India',
  lead: `Kirloskar Oil Engines (KOEL) makes diesel and gas engines and gensets (standalone revenue ₹${n0(A.sales[b])} cr in FY26, +25% like-for-like), owns KOEL Fluid Dynamics (pumps, ₹1,139 cr) and Arka Fincap (an NBFC, AUM ₹7,947 cr). It sold 50,000+ gensets in FY26 (+41% in a market up 18%), won its first hyperscale data-centre order (192 MW) in June and is doubling its asset base with ~₹2,100 cr of capex. Q1FY27 showed the strain: revenue +16% but EBITDA margin 11.2% (13.5%). The street values KOEL as a **sum of the parts** (core P/E + pumps P/E + Arka P/B; Motilal Oswal 35x core), median target ₹${n0(medTp)}. We forecast standalone EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} (FY27-29E), 10-33% below Motilal Oswal. Our SOTP: **${MULT.base}x** Sep-28E standalone EPS of ₹${n1(EPS.base)} (KOEL's ${n1(OWN.med)}x forward-P/E median since Apr-2021, ${pc1(sector5)} for the capital-goods peers' move) = ₹${n0(B.standalone)}, plus KFD ₹${n0(B.kfd)} and Arka ₹${n0(B.arka)} = **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** **Flag:** the stock re-rated from ~10-18x forward earnings (FY22-24) to 25-46x since; on the post-Apr-2024 window the same method gives ₹${n0(altTp.postBreak)} (${up(altTp.postBreak)}), still below the price. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(dcfR)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The franchise is real and gaining share', p: `Powergen grew 32% in FY26 to ₹${n0(L.pg)} cr and 18% in Q1FY27; KOEL gained share below 750 kVA and its high-horsepower share rose from negligible to 'approaching double digits'. Distribution and aftermarket has grown double digits for 12 quarters (₹${n0(L.dist)} cr, +20% in Q1).` },
    { h: 'But margins are thin and just fell', p: `Standalone EBITDA margin was 13.0% in FY26 against Cummins India's 21.4%, and 11.2% in Q1FY27 as employee cost rose 40% and commodity costs ran ahead of prices. Management is 'committed' to its FY27 EBITDA but gives no number.` },
    { h: 'Capital intensity and Arka are rising risks', p: `~₹2,100 cr of new capacity over FY27-28 roughly doubles the gross block, with only one hyperscale order so far. Arka ties up ₹1,053 cr of KOEL's equity at a 2-5% return (Q1FY27 PAT ₹${n1(C.arka.q1fy27.pat)} cr).` },
    { h: 'Valuation: the price needs the street\'s EPS and a Cummins-like multiple', p: `At ₹${n0(price)} KOEL trades at ${n1(trailPe)}x trailing and ${n1(fwd27)}x / ${n1(fwdNow)}x our FY27E / FY28E standalone EPS (subsidiaries included in the price). Even the street's 35x core multiple on our EPS gives ₹${n0(altTp.street35)} (${up(altTp.street35)}). The rule gives {{dcf.tp|inr}}; our DCF is ₹${n0(dcfR)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): how much of the staggered price increases came through, and whether the EBITDA margin recovers from 11.2%.',
    'HyperNext delivery in FY27 and any second hyperscale data-centre order.',
    'Commissioning of the Kagal capacity (by April 2027) and the ₹1,400 cr HHP expansion (FY27-28).',
    'Arka: any step towards separating or raising outside capital (management: a stepwise long-term plan).',
    'Exports: normalisation of Middle East shipments (management: 3-6 months from August).',
    'SAT / court rulings on the 2009 family settlement deed.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const SQB = SQ.filter(q => q.pg != null);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Standalone revenue: +19% / +18% / +17% in FY27-29E on our numbers', unit: 'Revenue (₹ crore, standalone); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates (FY24 and earlier include B2C pumps)' },
      { type: 'column', title: 'Powergen drove FY26: +32%', unit: 'Standalone net sales by business (₹ crore)', x: ['FY25', 'FY26'], series: [{ name: 'Powergen', values: [SA[0].pg, SA[1].pg], fmt: 'num' }, { name: 'Industrial', values: [SA[0].ind, SA[1].ind], fmt: 'num' }, { name: 'Distribution & aftermarket', values: [SA[0].dist, SA[1].dist], fmt: 'num' }, { name: 'International', values: [SA[0].intl, SA[1].intl], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation (14-May-2026)' },
    ] },
    { pair: [
      { type: 'line', title: 'Standalone EBITDA margin by quarter: 11.2% in Q1FY27, the lowest in five quarters', unit: 'EBITDA margin (%)', x: SQ.filter(q => q.opm != null).map(q => q.q), series: [{ name: 'Margin', values: SQ.filter(q => q.opm != null).map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 8, max: 16, source: 'Screener.in (standalone, continuing operations)' },
      { type: 'column', title: 'Consolidated profit pool: B2B dominates; Arka adds little', unit: 'Segment result FY26 (₹ crore)', x: ['B2B (engines)', 'B2C (KFD pumps)', 'Financial services (Arka)'], series: [{ name: 'FY26', values: [SA[1].b2bRes, SA[1].b2cRes, SA[1].fsRes], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation p.17 (B2B/B2C = PBIT; Arka = PBT incl. a ₹53 cr one-off gain in Q2FY26)' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹${n1(A.eps[b])} (FY26) to ₹${n1(F.eps[2])} (FY29E) on our numbers`, unit: 'Standalone EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: `The sum of the parts: the standalone business is ~${Math.round(B.standalone / B.perShare * 100)}% of our value`, unit: '₹ per share (base case)', x: ['Standalone (P/E)', 'KOEL Fluid Dynamics (P/E)', 'Arka (P/B)'], series: [{ name: 'Value', values: [Math.round(B.standalone), Math.round(B.kfd), Math.round(B.arka)], fmt: 'inr' }], labels: 'all', source: 'GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~10-18x to FY24, 25-46x since; ${n1(OWN.med)}x median since Apr-2021`, unit: 'Price ÷ next full-year standalone EPS (x)', x: fwd.filter(x => x[0] >= '2021-04-01').map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.filter(x => x[0] >= '2021-04-01').map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2021: ${n1(OWN.med)}x` }, { v: OWNP.med, text: `Since Apr-2024: ${n1(OWNP.med)}x`, color: '#8a6bb8' }, { v: MULT.base, text: `Our standalone multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices plus the 30-Sep-2026 close; reported standalone EPS, GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Sep 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and listings dated May-Sep 2026; median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.powergen, P3.otherLines, P3.kfd, P3.arka, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
