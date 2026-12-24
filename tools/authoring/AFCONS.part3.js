// AFCONS report, part 3: order book and execution, competitive advantage scorecard.
const X = require('./AFCONS.ctx');
const { C, D, A, F, n0, n1, pc, SA, SQ, QL, b, Q1, FY26, P, CONS, shortName } = X;
const OB = C.orderBook, H = OB.history;
const burn = SA.filter(a => a.orderBookEnd).map(a => [a.fy, Math.round(a.rev / a.orderBookEnd * 100)]);
const SRCP = 'Afcons investor presentations (Q3FY25 to Q1FY27)';

const orders = {
  id: 'orders', nav: 'Order book & execution', kicker: 'Orders', title: `Order book ₹${n0(Q1.orderBook)} cr, 3.6 times revenue: the question is how fast it turns into sales`,
  blocks: [
    { p: `Afcons's order book fell for five quarters, from ₹38,021 cr at Dec-2024 to ₹31,543 cr at Dec-2025, because it won only ₹${n0(OB.inflow.FY26)} cr of new work in FY26 against guidance of ₹20,000 cr. Then, in the first quarter of FY27, it booked ₹${n0(Q1.orderInflow)} cr, more than in FY24 and FY26 together, and by 10-Aug-2026 it had booked ₹${n0(Q1.ordersYtd)} cr for the year with nothing left waiting as lowest bidder. The book at Jun-2026 was ₹${n0(Q1.orderBook)} cr (${n1(Q1.orderBook / FY26.revenue)}x FY26 revenue) and management kept its FY27 target of ₹30,000 cr of orders. ${Q1.newOrders}` },
    { pair: [
      { type: 'column', title: 'Order book: down for five quarters, then +₹10,800 cr in one', unit: "Order book (₹ '000 crore)", x: H.map(o => o[0]), series: [{ name: 'Order book', values: H.map(o => Math.round(o[1] / 100) / 10), fmt: 'n1' }], labels: 'all', source: SRCP },
      { type: 'column', title: 'Order inflow: ₹4,125 cr in FY26, ₹13,219 cr in Q1FY27', unit: '₹ crore', x: ['FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Order inflow', values: [OB.inflow.FY24, OB.inflow.FY25, OB.inflow.FY26, OB.inflow.Q1FY27], fmt: 'num' }], labels: 'all', source: SRCP },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue as a share of the closing order book: 43% to 37%', unit: 'Revenue ÷ year-end order book (%)', x: burn.map(x => x[0]), series: [{ name: 'Share', values: burn.map(x => x[1]), fmt: 'pct0' }], labels: 'all', source: `${SRCP}; GAM arithmetic` },
      { type: 'column', title: 'Quarterly revenue: Q4FY26 and Q1FY27 the lowest in nine quarters', unit: 'Revenue from operations (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: SRCP },
    ] },
    { exhibit: { type: 'table', title: 'What is in the book, and what is stuck', head: ['Item', 'Detail', 'So what'], wide: [1, 2], rows: [
      ['New in Q1FY27', 'Croatia railway rehabilitation (largest single order in Afcons\'s history); Vadhvan port breakwater; metro and other wins', 'Croatia has "minuscule" spend in FY27 and picks up from FY28 (MD). Large new jobs book no margin until about 10% complete'],
      ['High-speed rail tunnel (C2)', Q1.mahsr, 'A large job that earned little in FY26; revenue should build through FY27-28'],
      ['Overseas share', `26% of the book at Jun-2026 (13% at Mar-2026; 28% at Mar-2024)`, 'Overseas work earns better margins (CFO) and brings interest-free advances, with country risk'],
      ['Slow-moving or at risk', Q1.slowMoving, 'About ₹4,800 cr of the book should not be counted on soon'],
      ['Bid pipeline', Q1.bidPipelineNote, 'Supports the ₹30,000 cr target; the FY26 target was missed by ₹16,000 cr'],
    ], source: 'Afcons Q1FY27 presentation and 10-Aug-2026 call; Q4FY26 call' } },
    { callout: `**How we read it.** A book of 3.6 years of revenue would normally mean fast growth. At Afcons the link has been weak: revenue was 43% of the closing book in FY24 and 37% in FY26, and at our FY28E revenue of ₹{{F.sales.1|num}} cr it would be under 30% of the Aug-2026 book. We assume ${pc(F.salesGrowth[0])} / ${pc(F.salesGrowth[1])} / ${pc(F.salesGrowth[2])} revenue growth for FY27-29E. The book allows more; the past three years, in which land, clearances, labour and client cash each held work back in turn, do not let us assume it.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A real edge in winning hard work; little evidence yet that it earns more than its cost of capital',
  blocks: [
    { verdicts: [
      ['Pre-qualification (reference projects)', 'Strong', 'Chenab bridge, Atal tunnel, Kolkata underwater metro, India\'s first undersea rail tunnel (in progress); ENR 2025: highest-ranked Indian international contractor, 8th in marine and ports, 12th in bridges', 'Few Indian firms can bid for these jobs; this is the real asset'],
      ['Owned equipment', 'Moderate', `20 tunnel boring machines, 13 marine barges, 141 cranes; gross fixed assets ₹${n0(A.grossBlock[b])} cr`, 'A barrier to entry, and a fixed cost: depreciation was 3.8% of revenue in FY26 and idle machines still cost money'],
      ['Pricing power', 'Weak to moderate', `Statutory operating margin ${n1(A.ebitdaMargin[b])}% against ${CONS.filter(s => P[s]?.ebitdaMargin != null).map(s => `${shortName(s)} ${P[s].ebitdaMargin}%`).join(', ')} (Screener, latest year)`, 'Better than plain builders, not better than road developers; fixed-price contracts with government clients'],
      ['Client and country mix', 'Mixed', `Government ${Q1.obMix.government}% of the book; overseas ${Q1.obMix.overseas}%; Bangladesh, Gabon and Jal Jeevan Mission problems in FY26`, 'Diversified, but every part has paid late at some point'],
      ['Returns on capital', 'Weak', `ROE ${FY26.ratios.roe}% in FY26 (${FY26.ratios.roePrev}% in FY25); operating cash negative for two years`, 'An advantage that does not show up in returns is not yet a moat for shareholders'],
    ], head: ['Source of advantage', 'Strength', 'Evidence', 'So what'], title: 'Moat test', source: 'Afcons presentations; AR FY26; Screener.in; GAM Research' },
    { callout: `**Honest verdict.** ${D.moat.verdict}` },
  ],
};

module.exports = { orders, moat };
