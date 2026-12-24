// Sansera Engineering report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, the three businesses, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in SANSERA.ctx.js; forecast and valuation figures are live tokens
// ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./SANSERA.ctx');
X.assertBuild(); X.assertOi();
const { F, V, SA, n0, n1, pc, price, mv, FM, FMpost, sectorDr, postDr, MULT, SENS, epsSep, rating, postQ1, medTp, lowTp, hiTp, sepNow, trailPe, ret1y, bld } = X;
const P2 = require('./SANSERA.part2'), P3 = require('./SANSERA.part3'), P4 = require('./SANSERA.part4'), P5 = require('./SANSERA.part5'), P6 = require('./SANSERA.part6');
const E = epsSep.base, r10 = v => Math.round(v / 10) * 10;
const fy = SA.map(a => a.fy);
const atStreet = { choice: r10(42 * F.eps[1]), icici: r10(40 * F.eps[2]), arihant: r10(37 * F.eps[2]) };
const postVal = r10(SENS.post * E);

const cover = {
  headline: 'A good engine-parts maker that has found a second business in aerospace and chips; the price already assumes it succeeds',
  lead: `Sansera Engineering forges and machines connecting rods, crankshafts and rocker arms for two-wheeler, car and truck makers in India and abroad, and since FY24 has built a fast-growing aerospace, defence and semiconductor-equipment (ADS) business. Revenue grew 16% in FY26 to ₹3,498 cr and 33% in Q1FY27; ADS rose from 5% to 14% of sales in a year and its backlog reached ~₹5,750 cr. We forecast EPS of ₹${n0(F.eps[0])} / ₹${n0(F.eps[1])} / ₹${n0(F.eps[2])} for FY27-29E, below the street, mainly on depreciation from ₹520-560 cr of capex a year. The street values Sansera on **P/E** (Choice 42x FY28E, ICICI Securities 40x FY29E, Arihant 37x FY29E). The house multiple, its ${n1(FM.median)}x forward-P/E median since listing (Sep-2021) cut by the ${Math.abs(sectorDr).toFixed(1)}% auto-component de-rating, is **${MULT.base}x Sep-28E EPS of ₹${n1(E)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The stock re-rated in FY26 (post-Apr-2025 median ${n1(FMpost.median)}x; on that window, de-rated, ₹${n0(postVal)}), and even the street's own multiples on our EPS give ₹${n0(atStreet.choice)}-${n0(atStreet.icici)}, all below the ₹${n0(price)} share price. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A proven precision-parts franchise', p: 'Forty-five years of forging and machining engine parts, an integrated process (forging, heat treatment, machining, assembly, in-house machine building), 105 customers in 27 countries and an EBITDA margin of 15.6-18.4% in every year since FY19. Sansera supplies ~75% of the volumes of the parts it makes for Maruti and is gaining share with TVS, Yamaha and Suzuki.' },
    { h: 'ADS is real and growing fast', p: 'ADS revenue ₹118 cr (FY24) → ₹336 cr (FY26) → ₹145 cr in Q1FY27 alone; FY27 guidance ₹550-600 cr; backlog ~₹5,750 cr to FY31 after a ~₹1,250 cr semiconductor-equipment order; 25-30% EBITDA margins (management). This is the reason profit grew 39% (59% before a one-off) in Q1FY27 on 33% revenue growth.' },
    { h: 'But two-thirds of the business is still combustion-engine parts', p: `Auto-ICE was 65% of Q1FY27 revenue (motorcycles alone 30%). Our build has ADS at ~${Math.round(bld[2].adsShare)}% of revenue by FY29E and non-ICE at ~${Math.round(bld[2].nonIce)}%: the transition is under way, not done. Capex of ₹520-560 cr a year lifts depreciation by ~15% a year, so EPS grows ~${Math.round(X.epsCagrFwd)}% a year FY26-29E in our model, slower than the street.` },
    { h: 'Valuation: priced for the pivot, three times', p: `At ₹${n0(price)} (up ${Math.round(ret1y)}% in a year) Sansera trades at ${n1(trailPe)}x trailing EPS and ${n1(sepNow)}x our Sep-28E EPS, against a ${n1(FM.median)}x forward-P/E median since listing, while auto-component peers trade ${Math.abs(sectorDr).toFixed(1)}% below their five-year medians. The post-Q1 street targets (₹${n0(lowTp)}-${n0(hiTp)}, median ₹${n0(medTp)}) are themselves ${pc((medTp / price - 1) * 100)} vs the price at the median. We would turn HOLD only below ~₹${n0(X.sellAbove)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): ADS run-rate against the ₹550-600 cr guidance, the margin without Q1\'s currency and mix tailwind, and the first half-year balance sheet (working capital, net debt).',
    'Commissioning of the 80,000 sq ft ADS hangar and the surface-treatment line (NADCAP approval), and the build-to-suit facility (~10 months from Aug-2026).',
    'Further ADS order conversions ("we expect a lot of conversions to happen in Q2 and Q3", CEO-ADS) and the FY28 ADS guidance promised "towards the end of this year".',
    'Steel, labour and tariff cost recovery from customers (pass-through "in process" at Q1).',
    'The semiconductor-equipment cycle: the new ~₹1,250 cr order starts in CY27 and peaks in CY29; any customer capex cut would show first in ADS order conversions.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹1,549 cr (FY21) to ₹3,498 cr (FY26), ₹${n0(F.sales[2])} cr by FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'stacked', title: 'Non-ICE went from 17% to 30% of revenue in five years', unit: 'Revenue by end use (₹ crore)', x: fy, series: [{ name: 'Auto-ICE', values: SA.map(a => Math.round(a.iceRev)), fmt: 'num' }, { name: 'Tech-agnostic & xEV', values: SA.map(a => Math.round(a.taxRev)), fmt: 'num' }, { name: 'ADS', values: SA.map(a => Math.round(a.adsRev)), fmt: 'num' }, { name: 'Other non-auto', values: SA.map(a => Math.round(a.onaRev)), fmt: 'num', color: '#7a8c99' }], source: 'Q1FY27 presentation slide 29 (sales mix x revenue)' },
    ] },
    { pair: [
      { type: 'column', title: 'ADS revenue: ₹39 cr (Q1FY26) to ₹145 cr (Q1FY27)', unit: 'ADS revenue (₹ crore)', x: X.QL, series: [{ name: 'ADS', values: X.SQ.map(q => Math.round(q.adsRev)), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation slides 7 and 29 (mix x revenue; reported ADS revenue includes scrap and tooling)' },
      { type: 'line', title: 'EBITDA margin: 16-18% in most years, ~19-20% from FY27E as ADS grows', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 25, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Capex ₹339 / 596 / 510 cr in FY24-26; ~₹520-560 cr a year ahead', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; management (Q4FY26 call); GAM estimates' },
      { type: 'line', title: 'Exports from India: 22% (Q1FY26) to 32.5% (Q1FY27) of revenue', unit: '% of revenue', x: X.QL, series: [{ name: 'Exports from India', values: X.SQ.map(q => q.exportPct), fmt: 'pct' }, { name: 'Sweden', values: X.SQ.map(q => q.swedenPct), fmt: 'pct' }], labels: 'last', min: 0, max: 40, source: 'Q1FY27 presentation slide 29' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${Math.round(sepNow)}x Sep-28E vs a ${Math.round(FM.median)}x median since listing`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdWeekly.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdWeekly.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; actual EPS (as reported), GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...X.ST.filter(s => s.tp).map(s => s.broker.split(' (')[0].replace('Institutional Equities', '').trim()), 'GAM (base)'], series: [{ name: 'Target', values: [...X.ST.filter(s => s.tp).map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `ICICI Securities, Choice (13-Aug-2026), Arihant (14-Aug-2026), foreign brokerage (8-Sep-2026), Goldman Sachs (20-Jul-2026, before Q1); post-Q1 median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.ice, P3.agnostic, P3.ads, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
