// Cera Sanitaryware report, part 3: products, costs and margin, new brands, competitive advantage.
const X = require('./CERA.ctx2');
const { C, D, F, SA, SQ, LINES, n0, n1, Q1, FY26 } = X;
const G = C.guidance, K = C.annualKpis, CO = FY26.costs;
const gm = (rev, c) => (rev - c.materialsConsumed - c.purchasesOfTradedGoods - c.inventoryChange) / rev * 100;
const gm26 = gm(FY26.revenue, CO);
const yrs = ['FY26 (comparable)', ...F.years];
const BLb = X.BL.base;

const products = {
  id: 'products', nav: 'Sanitaryware & faucets', kicker: 'The two engines', title: 'Faucetware is doing the growing; sanitaryware has just woken up',
  blocks: [
    { p: `Sanitaryware (48% of FY26 revenue) is the old business and the one where Cera leads. It was roughly flat for two years: on the rounded mix, about ₹973 cr in FY24, ₹938 cr in FY25 and ₹984 cr in FY26. Growth returned in the second half of FY26 (+6% in Q3, +11% in Q4) and reached +${Q1.growth.sanitaryware}% in Q1FY27, of which management puts volume at about 10 points. Faucetware (41%) has grown faster for years, from 36% of revenue in FY24, and rose +${Q1.growth.faucetware}% in Q1FY27 (volume 18 points). The faucet plant ran at 96-106% of capacity for four quarters; capacity rises 25% to 5 lakh pieces a month from Q4FY27 for only ~₹5 cr. Tiles (10%) are bought in and resold; wellness is 1-2%.` },
    { pair: [
      { type: 'column', title: 'Growth by product: both engines accelerated from Q3FY26', unit: 'Revenue growth, year on year (%), as stated on calls', x: SQ.map(q => q.q), series: [{ name: 'Sanitaryware', values: SQ.map(q => q.swYoY), fmt: 'pct0' }, { name: 'Faucetware', values: SQ.map(q => q.fwYoY), fmt: 'pct0' }], labels: 'all', source: 'Company earnings calls, Q1FY26 to Q1FY27' },
      { type: 'stacked', title: `Our build: ₹${n0(BLb.total)} cr (FY26, comparable) to ₹${n0(LINES.total[2])} cr in FY29E`, unit: 'Revenue by product (₹ crore, new presentation)', x: yrs, series: [{ name: 'Sanitaryware', values: [BLb.sanitaryware, ...LINES.sw.map(Math.round)], fmt: 'num' }, { name: 'Faucetware', values: [BLb.faucetware, ...LINES.fw.map(Math.round)], fmt: 'num' }, { name: 'Tiles', values: [BLb.tiles, ...LINES.tiles.map(Math.round)], fmt: 'num' }, { name: 'Wellness', values: [BLb.wellness, ...LINES.well.map(Math.round)], fmt: 'num' }], labels: 'none', source: 'AR FY26 mix on our comparable FY26 base; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Product-line forecast (₹ crore, new revenue presentation)', head: ['', 'FY26 (comparable, est.)', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [5], rows: [
      ['Sanitaryware', n0(BLb.sanitaryware), ...LINES.sw.map(n0), X.AJ.build._sanitarywareWhy],
      ['Faucetware', n0(BLb.faucetware), ...LINES.fw.map(n0), X.AJ.build._faucetwareWhy],
      ['Tiles', n0(BLb.tiles), ...LINES.tiles.map(n0), X.AJ.build._tilesWhy],
      ['Wellness', n0(BLb.wellness), ...LINES.well.map(n0), X.AJ.build._wellnessWhy],
      { hl: true, cells: ['**Revenue**', `**${n0(BLb.total)}**`, ...LINES.total.map(v => `**${n0(v)}**`), `Growth on the comparable base: ${LINES.growthComparable.map(g => '+' + n1(g) + '%').join(', ')}. Against the reported FY26 revenue of ₹2,050 cr, FY27E shows as {{F.salesGrowth.0|chg}}.`] },
    ], source: 'AR FY26 p15; Q4FY26 and Q1FY27 calls; GAM estimates. The FY26 comparable base is our estimate (see "What Cera does").' } },
  ],
};

const margin = {
  id: 'margin', nav: 'Costs & margin', kicker: 'The margin question', title: 'Why the margin fell from 16% to 13%, and what brings it back',
  blocks: [
    { p: `Cera's cost of goods was 47.2% of revenue in FY24, 47.5% in FY25 and 50.6% in FY26 (AR FY26): a three-point fall in gross margin to ${n1(gm26)}% in one year. Three things did it. Brass, the main faucet input, rose about 30% over the year and Cera did not raise prices until 1 March 2026. Trade discounts to dealers rose as retail demand stayed weak. And the mix moved towards projects and bought-in goods. Below the gross line, the two new brands cost ~₹8.5 cr. Then in Q1FY27 gross margin fell again to ${n1(Q1.grossMargin)}% (new presentation) and the EBITDA margin to ${n1(Q1.ebitdaMargin)}%.` },
    { exhibit: { type: 'table', title: 'Q1FY27: what management says held the margin down', head: ['Item', '₹ crore', 'Margin points', 'Recurs?'], wide: [0], rows: [
      ['Wage settlement arrears for Sep-2025 to Mar-2026', n1(Q1.oneOffs.wageSettlementPriorPeriod), '1.3', 'No (but wages are ~₹12 cr a year higher from now)'],
      ['One kiln shut in April-May: fixed costs not absorbed', n1(Q1.oneOffs.singleKilnUnderAbsorption), '0.75', 'No, if gas supply holds'],
      ['More old-price project orders closed out', n1(Q1.oneOffs.oldPriceProjects), '0.8', 'Partly in Q2'],
      ['May price rise not yet in dispatches', '–', '1.5', 'Retail from July, projects from Q3'],
      { hl: true, cells: ['**Total, and margin without them**', '', `**${Q1.oneOffs.totalMarginPct}**`, `**${n1(Q1.oneOffs.marginWithout)}% (management's figure)**`] },
    ], source: 'Q1FY27 call (8-Aug-2026)' } },
    { pair: [
      { type: 'column', title: 'EBITDA margin by quarter: 10% in two of the last three quarters', unit: 'EBITDA margin before other income (%); Q1FY27 on the new presentation', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMargin), fmt: 'pct' }], labels: 'all', source: 'Company earnings calls' },
      { type: 'line', title: 'Our margin path: 13.0% in FY27E, 14.5% by FY29E', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 18, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { exhibit: { type: 'table', title: 'What moves the margin from here', head: ['Lever', 'Direction', 'Evidence'], wide: [2], rows: [
      ['Price rises of 12% (sanitaryware) and 16% (faucetware)', 'Up', 'Absorbed by the market with volumes still rising; fully in retail from July and in projects from Q3FY27. PL Capital reports management saying prices will not be cut even if inputs soften.'],
      ['Brass', 'Down', '₹665/kg in December 2025, ~₹900 in July 2026. The price rises cover costs up to about this level; management said another rise would be needed at ₹950-1,000.'],
      ['Gas', 'Down, small', `₹${Q1.gasCost} per cubic metre against ₹${Q1.gasCostLy} a year ago, but gas is only ${Q1.gasPctRevenue}% of revenue.`],
      ['Brand spend', 'Down', G.brand],
      ['Wages', 'Down', G.wages],
      ['Trade discounts', 'Up if demand holds', 'Management expects to "regain better control over discounts" (Q4FY26 call). No number given.'],
      ['Operating leverage', 'Up', 'Sanitaryware utilisation back to ~80% from June with both kilns running; an 18% revenue rise on a largely fixed plant.'],
    ], source: 'Q4FY26 and Q1FY27 calls; PL Capital (11-Jun-2026)' } },
    { callout: `**Our margin call:** ${X.AJ._marginWhy}` },
  ],
};

const newBrands = {
  id: 'brands', nav: 'New brands', kicker: 'Senator and Polipluz', title: 'Two new brands: small, loss-making, and now without the man who ran them',
  blocks: [
    { p: `${G.newBrands} These are long-dated bets: Senator takes Cera into luxury against Kohler, Jaquar and imported brands; Polipluz goes the other way, into low-priced plumbing products sold through hardware shops, where Cera's own brand is not present. Management asks to be judged "over a longer horizon" and stopped giving quarterly numbers on the Q1FY27 call. ${C.management.departure}` },
    { exhibit: { type: 'table', title: 'What the new brands cost and may earn', head: ['', 'Senator (luxury)', 'Polipluz (value)'], rows: [
      ['FY26 revenue', '₹10.5 cr', '₹8.5 cr'], ['FY27 revenue target', '~₹40-45 cr', '~₹30-35 cr'], ['FY26 loss', '~₹7 cr', '~₹1.5 cr'],
      ['FY27 salaries (FY26)', '₹8.5 cr (₹6.5 cr)', '₹7 cr (₹3.3 cr)'], ['FY27 publicity', '₹10-12 cr', 'not given'],
      ['Network', '40 flagship stores (35 on the Q1 call); 50 by Mar-2027', '102 distributors, 1,120 dealers; 200 and 2,000 by Mar-2027'],
    ], source: 'Q4FY26 call (9-May-2026); PL Capital (11-Jun-2026); Motilal Oswal (8-Aug-2026); Q1FY27 call' } },
    { callout: '**Our view:** even if both hit their FY27 targets they add ~₹60 cr, under 3% of revenue, and roughly break even. They matter for the story (premium and reach), not for the numbers in our forecast period. We include them in the sanitaryware and faucetware lines and give them no separate value.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A real brand and dealer network, but not enough to hold the margin',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(r => [r.source, r.evidence, `**${r.verdict}**`]), source: 'AR FY26; company calls; GAM Research' } },
    { callout: '**Honest verdict: a narrow moat.** Cera has a trusted name and wide distribution in a category where the buyer cannot judge quality and the plumber or builder decides. That earns a 19-26% ROCE on little capital. But the last three years show the limit: when demand slowed and brass rose, Cera gave discounts and lost three points of margin rather than raise prices. It only raised prices when a supply shock forced the whole industry to. A wide-moat brand would not have needed the shock.' },
  ],
};

module.exports = { products, margin, newBrands, moat };
