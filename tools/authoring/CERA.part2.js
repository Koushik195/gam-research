// Cera Sanitaryware report, part 2: what the company does, history, industry, tailwind test.
const X = require('./CERA.ctx2');
const { C, D, SA, SQ, n0, n1, Q1, FY26, RC } = X;
const B = C.business, IN = D.industry, K = C.annualKpis;
const S26 = 'Annual Report FY26 (filed 29-Jun-2026); Q4FY26 presentation (May-2026); Q1FY27 call (8-Aug-2026)';

const business = {
  id: 'business', nav: 'What Cera does', kicker: 'The business', title: 'A bathroom brand that makes half of what it sells',
  blocks: [
    { p: `${B.what} Everything is sold under the Cera name through dealers and to builders. Cera is as much a brand and a dealer network as a manufacturer: ${B.makeBuy}` },
    { p: `The model needs little capital. Capex was ₹14.5 cr in FY26 on ₹${n0(FY26.revenue)} cr of revenue, there is no debt, and the company held ₹${n0(Q1.cash)} cr of cash and debt funds at Jun-2026. The cost of buying in half the range is that the margin moves with suppliers' costs: bought-in goods were ₹759 cr in FY26, against ₹266 cr of raw materials for own production.` },
    { pair: [
      { type: 'stacked', title: 'Faucetware has gone from 36% to 41% of revenue in two years', unit: 'Revenue by product (₹ crore; share of revenue × revenue, rounded)', x: SA.map(r => r.fy), series: [{ name: 'Sanitaryware', values: SA.map(r => r.sw), fmt: 'num' }, { name: 'Faucetware', values: SA.map(r => r.fw), fmt: 'num' }, { name: 'Tiles', values: SA.map(r => r.tiles), fmt: 'num' }, { name: 'Wellness', values: SA.map(r => r.well), fmt: 'num' }], labels: 'none', source: 'AR FY26 p15 (shares of revenue); Screener.in (revenue)' },
      { type: 'column', title: 'Outsourced share: 59% of sanitaryware, 47% of faucetware in FY26', unit: '% of each product\'s revenue that is bought in', x: K.map(r => r.fy), series: [{ name: 'Sanitaryware', values: K.map(r => r.swOutsourcedPct), fmt: 'pct0' }, { name: 'Faucetware', values: K.map(r => r.fwOutsourcedPct), fmt: 'pct0' }], labels: 'all', source: 'AR FY26 p16' },
    ] },
    { exhibit: { type: 'table', title: 'The business at a glance', head: ['', ''], wide: [1], rows: [
      ['Brands', B.brands], ['Distribution', B.distribution], ['Plants', B.plants], ['Gas', B.gas], ['Customers and regions', B.mixTier],
    ], source: S26 } },
    { callout: `**A change in how revenue is shown.** From Q1FY27 Cera deducts turnover discounts paid to dealers from revenue; until FY26 they were an expense. Reported revenue is about 3% lower and profit is unchanged, so margins look ~0.4 points higher on the new basis. The audited FY26 revenue of ₹${n0(RC.fy26Old)} cr is on the old basis; we estimate ₹${n0(RC.fy26ComparableEst)} cr on the new one (the company has restated only Q1 and Q4FY26 so far). Our forecasts are on the new basis, so FY27E growth looks about 3.5 points lower against the reported FY26 figure than it really is.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'Forty-five years, one plant, one family; few corporate actions',
  blocks: [
    { p: 'Cera has grown almost entirely by itself: no large acquisitions and one buyback. The events that changed the numbers are below.' },
    { exhibit: { type: 'table', title: 'Key events and their effect on the numbers', head: ['When', 'What happened', 'Effect'], wide: [1], rows: C.history.map(h => [h.year, h.event, h.impact || '–']), source: S26 + '; Q4FY26 call (9-May-2026)' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Bathware: a few brands on top of a large unorganised base',
  blocks: [
    { p: IN.shape },
    { p: `${IN.demand} ${IN.morbi}` },
    { exhibit: { type: 'table', title: 'What drives the industry', head: ['Driver', 'Evidence to 30-Sep-2026'], wide: [1], rows: [
      ['Demand', IN.demand], ['Supply (Morbi)', IN.morbi], ['Input costs', IN.costs], ['New market (plumbing)', IN.plumbing],
    ], source: 'Q4FY26 and Q1FY27 calls; PL Capital (11-Jun-2026)' } },
    { pair: [
      { type: 'column', title: 'Gas cost: ₹33-36 per cubic metre for a year, ₹48 in Q1FY27', unit: 'Cera\'s weighted average gas cost (₹ per cubic metre)', x: SQ.map(q => q.q), series: [{ name: 'Gas cost', values: SQ.map(q => q.gasCost), fmt: 'n1' }], labels: 'all', source: 'Company earnings calls' },
      { type: 'column', title: 'Sanitaryware plant utilisation fell to 61% when one kiln was shut', unit: 'Capacity utilisation (%)', x: SQ.map(q => q.q), series: [{ name: 'Sanitaryware', values: SQ.map(q => q.swUtil), fmt: 'pct0' }, { name: 'Faucetware', values: SQ.map(q => q.fwUtil), fmt: 'pct0' }], labels: 'all', source: 'Company earnings calls' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Cera?', title: 'The 2026 supply shock helps revenue now; it has not yet helped profit',
  blocks: [
    { p: 'Two tailwinds are claimed for Cera. The long one is the shift from unbranded to branded bathware as homes are built and renovated. The short one is the 2026 gas and labour disruption in Morbi, which took unorganised supply out of the market and let branded makers raise prices.' },
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach Cera?', 'Evidence'], wide: [2], rows: [
      ['Branded share gain (long term)', '**Partly**', 'Revenue grew 11% a year over FY21-FY26 but only 4%, 2% and 7% in FY24-FY26, when retail renovation demand was weak. Sanitaryware revenue was roughly flat over FY24-FY26 on the rounded mix; faucetware did the growing (36% to 41% of revenue).'],
      ['Housing completions and projects', '**Yes**', 'Projects were 38-39% of revenue through FY26 and 43% in Q1FY27 (an analyst on the Q4FY26 call put the rise at 32% to 38% over four years). Projects are lower-margin and sold on credit.'],
      ['Morbi disruption (2026)', '**Yes for volume, not yet for margin**', `Q1FY27 revenue +${n1(Q1.revenueYoY)}% with sanitaryware volume ~+10% and faucetware volume +18%; but EBITDA fell 7% and the margin was ${n1(Q1.ebitdaMargin)}%. Cera's own gas cost rose 46% and it ran one kiln for three months.`],
      ['Price rises (12% and 16%)', '**Still to come**', 'Only 2-4 points of price reached Q1 revenue; retail dispatches moved to new prices in July and projects move from Q3FY27. Brass rose another 13% between April and July, so part of the rise is already spent.'],
      ['Premiumisation', '**Unproven**', 'Premium products were 41-44% of sales in each of the last four quarters: no clear trend. Senator and Polipluz together were ₹19 cr of revenue in FY26 (under 1%) and lost ~₹8.5 cr.'],
    ], source: 'AR FY26; Q2FY26 to Q1FY27 calls; GAM Research' } },
    { callout: '**So what:** the tailwind is real for the top line in FY27. Whether it reaches profit depends on two things outside Cera\'s control (brass and how long Morbi stays impaired) and one inside it (whether it uses the shortage to cut trade discounts). We give credit for some of it: an 18% revenue rise in FY27E and a margin back at 14.3% in FY28E, below the 15-16% of FY23-FY25.' },
  ],
};

module.exports = { business, history, industry, tailwind };
