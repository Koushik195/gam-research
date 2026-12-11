// Gallantt Ispat report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, unit economics, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in GALLANTT.ctx.js; forecast and valuation figures are live tokens.
const X = require('./GALLANTT.ctx');
const { F, V, A, b, n0, n1, pc1, price, mv, OWN, POST, POSTMULT, MULT, sectorMv, rating, fwdEvNow, fwdPe, evRows, shares, nc27, ebSep, C, evByCal } = X;
const P2 = require('./GALLANTT.part2'), P3 = require('./GALLANTT.part3'), P4 = require('./GALLANTT.part4'), P5 = require('./GALLANTT.part5'), P6 = require('./GALLANTT.part6');

const cover = {
  headline: 'A well-run regional rebar maker priced like a growth stock: SELL',
  lead: `Gallantt Ispat makes TMT rebar from its own pellets, sponge iron and power at two plants, in Gorakhpur (Uttar Pradesh) and Kutch (Gujarat). Making its own pellets lifted operating margin from ~10% to ~16% after 2023, and EBITDA doubled to ₹${n0(A.ebitda[b])} cr in FY26. Volume, though, has hardly grown, and margin has stayed at ~16% for two years. We forecast EBITDA of ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr in FY27-29E as capacity rises 23% in H2FY27 and captive iron ore arrives (we assume partly) in FY29. The problem is the price. Forward EV/EBITDA has gone from ~4-5x in 2021-23 to ${n1(fwdEvNow)}x FY28E now. On the house rule (own forward median since Apr-2021, ${n1(OWN.med)}x, × the steel sector's move, ${pc1(sectorMv)}), we apply ${MULT.base}x to Sep-28E EBITDA of ₹${n0(ebSep)} cr and deduct ₹${n0(-nc27)} cr of net debt at Sep-27E. That gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. **Flag:** the stock re-rated after 2023 (a regime break). On the post-2024 window alone, the multiple would be ${POSTMULT}x and the value ~₹${n0(X.atMult(POSTMULT))}, still below the price.`,
  arguments: [
    { h: 'A good regional operator with a real, but shared, cost edge', p: `Pellet-to-TMT integration at Gorakhpur, 129 MW of captive power, ~25% of its addressable rebar market in UP, a strong dealer network and no term debt. IND AA-/Stable. Every integrated DRI producer has the same captive-power edge, and Kutch still buys its pellets.` },
    { h: 'Growth paused; the next leg depends on capacity and mines', p: `TMT sales grew 1.6% in FY26 and revenue 2.9%. Steel capacity rises from 0.99 to 1.23 mtpa in H2FY27 (management: revenue ~₹5,300-5,400 cr). Half of the ₹3,000 cr programme goes into three iron-ore blocks still under exploration, with an "aggressive" FY28 start.` },
    { h: 'Margins have peaked for now', p: `Company EBITDA per tonne fell from ₹11,068 (Q1FY26) to ₹8,787 (Q1FY27). Coal and freight costs are up, rebar prices fell in the monsoon, and state-incentive income inside revenue fell from ₹196 cr to ₹115 cr in FY26. We assume a 15% margin in FY27E and 16-17% after.` },
    { h: 'Valuation: tenfold re-rating, more than earnings justify', p: `At ₹${n0(price)} the stock is ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS on our numbers. Its own forward EV/EBITDA median since Apr-2021 is ${n1(OWN.med)}x, and steel peers trade near their medians. P/E cross-check ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. No broker publishes a dated target we could verify.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (incentive income in revenue; headline EBITDA incl. other income)', v: 'AMBER' },
    { k: 'Governance (₹260 cr ICD to the real-estate partner, CFO exit, small auditor)', v: 'AMBER' },
    { k: 'Earnings momentum (EBITDA/t down 21% YoY in Q1FY27)', v: 'AMBER' },
    { k: 'Balance sheet (no term debt; capex ahead)', v: 'GREEN' },
    { k: 'Valuation (vs own history; regime break flagged)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the monsoon quarter ("definitely going to be muted"), and the medium-term growth plan management promised for Q2.',
    'Commissioning of the 1.23 mtpa expansion in H2FY27, and of the 18 MW Gujarat (Q2) and 60 MW Gorakhpur (Q4) solar plants.',
    'Exploration results and clearances on the Sonbhadra (UP) and Todupura (Rajasthan) iron-ore blocks, targeted for FY28.',
    'Anti-dumping action on steel imports and the post-monsoon rebar price recovery (September-October onward).',
    'Any debt or equity raised for the medium-term plan; use of the ₹297 cr of inter-corporate deposits.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'line', title: 'Operating margin: ~10% before the pellet plant, ~16% since', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: 'TMT sales: 754 kt (FY25), 766 kt (FY26); growth waits for H2FY27', unit: 'TMT bars sold (kt)', x: ['FY25', 'FY26', 'Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'TMT sold', values: [753.5, 765.8, 191.8, 207.5, 191.8], fmt: 'n1' }], labels: 'all', source: 'Q1FY27 investor presentation pp.16-17 (27-Jul-2026)' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: a peak of ₹247 cr in Q1FY26, ₹185 cr in Q1FY27', unit: 'Operating EBITDA (₹ crore)', x: 'Q.labels', series: [{ name: 'EBITDA', ref: 'Q.ebitda', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated), quarters to Q1FY27' },
      { type: 'column', title: 'Company EBITDA per tonne: ₹11,068 (Q1FY26) to ₹8,787 (Q1FY27)', unit: '₹ per tonne (company, incl. other income)', x: ['FY25', 'FY26', 'Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'EBITDA/t', values: [8308, 8785, 11068, 8882, 8787], fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation p.13' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: ~4-5x until 2023, ~15-26x since; median ${n1(OWN.med)}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }, { v: POST.med, text: `Since 2024: ${n1(POST.med)}x` }], source: 'Screener.in prices and accounts; AR FY22 (merged FY21); GAM estimates FY27-28E EBITDA' },
      { type: 'column', title: 'Capex: ₹900 / 900 / 500 cr in FY27-29E, the mines and the expansion', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; Q1FY27 presentation p.19; GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: X.SP.map(p => p.name.replace(/ \(.*$/, '')), series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the cross-checks and the price`, unit: '₹ per share', x: ['EV/EBITDA (target)', 'P/E cross-check', 'DCF', `Post-2024 window (${POSTMULT}x)`, 'Share price (30-Sep)'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), X.atMult(POSTMULT), price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.economics, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
