// LTTS report, part 2b: segments in depth, deals (SWC round trip, Intelliswift, large-deal TCV), AI and Engineering
// Intelligence, people. Re-exported by LTTS.part2.js.
const X = require('./LTTS.ctx2');
const { n0, n1, pc1, rup, Q1, FY26, A26, A25, SQ, qq, SN, SEGS, SWC, ISW, C } = X;
const q4 = qq('Q4FY26'), q1 = qq('Q1FY27');
const segRow = k => [SN[k], n0(A25.seg[k].revRsM / 10), n0(A26.seg[k].revRsM / 10), `${A25.seg[k].marginPct}% → ${A26.seg[k].marginPct}%`, n0(q4.seg[k].revRsM / 10), n0(q1.seg[k].revRsM / 10), `${q4.seg[k].marginPct}% → ${q1.seg[k].marginPct}%`, `${pc1(Q1.segments[k].qoq)} / ${pc1(Q1.segments[k].yoy)}`];

const segments = {
  id: 'segments', nav: 'Segments', kicker: 'Segments', title: 'Segments: Sustainability carries the company; Mobility is recovering from a poor FY26; Tech shrank as SWC left and MedTech paused',
  blocks: [
    { exhibit: { type: 'table', title: 'Segment revenue and margins (₹ crore; continuing operations)', head: ['Segment', 'FY25', 'FY26', 'Margin FY25 → FY26', 'Q4FY26', 'Q1FY27', 'Margin Q4 → Q1', 'Q1FY27 growth QoQ / YoY (US$)'], rows: [...SEGS.map(segRow),
      { hl: true, cells: ['**Total**', `**${n0(A25.revenueRsM / 10)}**`, `**${n0(A26.revenueRsM / 10)}**`, `**EBIT ${A25.ebitPct}% → ${A26.ebitPct}%**`, `**${n0(q4.revenueRsM / 10)}**`, `**${n0(q1.revenueRsM / 10)}**`, `**EBIT ${q4.ebitPct}% → ${q1.ebitPct}%**`, `**${pc1(Q1.ccQoqPct)} / ${pc1(Q1.ccYoyPct)} CC**`] }],
      source: 'AR FY26 (segment note and margin chart); Q4FY26 call (segment margins); Q1FY27 investor release; Arihant Q1FY27 note (segment rupee revenue). Segment margins before unallocated corporate cost (~3.7% of revenue).' } },
    { p: `**Sustainability** (${Q1.segments.sustainability.pct}% of Q1FY27 revenue) grew 19% in FY26 and ${Q1.segments.sustainability.yoy}% YoY in Q1FY27 on plant-engineering and industrial-products ramp-ups; it holds the first US$50 m+ client and earns a ${Q1.segments.sustainability.margin}% segment margin, so every point of mix shift toward it lifts group EBIT. Management guides double-digit growth again in FY27. **Mobility** (${Q1.segments.mobility.pct}%) was flat in FY26 (₹${n0(A26.seg.mobility.revRsM / 10)} cr vs ₹${n0(A25.seg.mobility.revRsM / 10)} cr) and its margin fell from ${A25.seg.mobility.marginPct}% to ${A26.seg.mobility.marginPct}% as LTTS supported stressed auto clients; Q1FY27 grew ${Q1.segments.mobility.qoq}% QoQ on aerospace, rail and trucks while European auto stayed weak. **Tech** (${Q1.segments.tech.pct}%) grew 25.5% in FY26 mostly because Intelliswift was in for a full year (~₹650 cr of the ₹743 cr increase); in Q1FY27 it fell ${Math.abs(Q1.segments.tech.yoy)}% YoY as a MedTech program ended, another was delayed and a large telecom deal slipped into Q2. Management says Tech will grow in FY27 but will not return to its old 34% share.` },
    { callout: '**Our read:** the mix is moving the right way for margins (Sustainability up, low-margin Tech and SWC down), which is why EBIT has risen for four quarters while revenue has not. For growth, LTTS needs Mobility and Tech to grow again together; Q1FY27 had one of the two.' },
  ],
};

const deals = {
  id: 'deals', nav: 'Deals & large wins', kicker: 'Deals', title: 'Deals: SWC bought for ₹800 cr and sold for ₹452 cr; Intelliswift added scale at lower margins; large-deal wins are healthy but lumpy',
  blocks: [
    { exhibit: { type: 'table', title: 'Two portfolio moves in three years', head: ['', 'Smart World & Communication (SWC)', 'Intelliswift'], wide: [1, 2], rows: [
      ['What', 'Smart cities, telecom infrastructure and cyber security, mostly in India', 'US software, data and digital-product services (Tech segment)'],
      ['Bought', `From parent L&T, ₹800 cr cash (announced Jan-2023, consolidated from FY24)`, `Closed ${X.shortDate(ISW.closed)}; ₹${n0(ISW.considerationCr)} cr incl. ₹${n0(ISW.deferredCr)} cr deferred on targets (paid FY26)`],
      ['Size', `FY25 revenue ₹${n0(SWC.fy25RevenueCr)} cr (${SWC.fy25RevenueSharePct}% of LTTS); net worth ₹${n0(SWC.netWorthCr)} cr`, `FY25 pro forma revenue ₹${n0(ISW.proFormaFy25RevenueCr)} cr, PAT ₹${n1(ISW.proFormaFy25PatCr)} cr (3.3% margin)`],
      ['Outcome', `Sold to AMI Paradigm Solutions for ₹${SWC.considerationCr} cr (agreed ${X.shortDate(SWC.btaDate)}, completed ${X.shortDate(SWC.completed)}); telecom-infra and cyber capabilities kept; Smart Cities could not be taken abroad`, `Goodwill ₹${n0(ISW.goodwillCr)} cr, intangibles ₹${n0(ISW.intangiblesCr)} cr; diluted FY26 EBIT; "continued improvement in Intelliswift margins" lifted Tech to 12.6% in Q4FY26`],
      ['Per-share effect', `No shares issued; SWC profit ₹${n1(SWC.discontinuedProfitFY26Cr)} cr in FY26 (~₹${n1(X.SWC_EPS)} of EPS, ~4%)`, 'No shares issued; low profit at acquisition (~2% of LTTS profit)'],
    ].map(r => r.map(rup)), source: 'AR FY26 note 34(b) (Intelliswift); company filings and AngelOne (SWC, Mar-2026); NSE filing (1-Sep-2026); Q4FY26 call; Business Standard (Jan-2023)' } },
    { p: `**Large deals.** LTTS signed US$855 m of large-deal TCV in FY26, about US$200 m a quarter for six quarters, incl. a US$100 m+ multi-year engagement and a US$60 m Tech agreement (AR FY26). Q4FY26 was US$182 m; Q1FY27 fell to ~US$${Q1.largeDealTcvUsdM} m (one US$30 m+, one US$20 m+, four US$10 m+) as several deals slipped into early Q2, incl. a significant telecom deal. Wins have not yet shown up as growth: FY26 continuing USD revenue grew ${FY26.usdGrowthPct}%, much of it from Intelliswift, and Q1FY27 only ${Q1.usdYoyPct}% YoY, because programs also end (MedTech) and the company exited low-margin work.` },
    { callout: '**Our read:** the SWC round trip is the weak spot of LTTS\'s capital record and a governance point (a related-party purchase from the controlling shareholder, sold three years later at a loss). Intelliswift is a more ordinary deal: it added scale and US clients, cost margin in year one and is now improving. Neither breaks the per-share base: no shares were issued and each moved EPS by less than 5%.' },
  ],
};

const ai = {
  id: 'ai', nav: 'AI & Engineering Intelligence', kicker: 'AI', title: 'AI: "Engineering Intelligence" is the strategy; partnerships and patents are real, the revenue effect is not yet visible',
  blocks: [
    { p: 'LTTS calls its AI strategy **Engineering Intelligence**: using AI to shorten clients\' product-development cycles (design, simulation, testing, embedded software) rather than only automating IT tasks. In Q1FY27 it announced a partnership with Anthropic, integrating Claude across its AI platforms, and a collaboration with Databricks; it runs ~100 forward-deployed engineers who sit with clients, an Engineering Intelligence centre of excellence in Munich, and an AI-readiness assessment with MIT Media Lab. It holds 1,757 patents, 244 of them in AI. Management describes AI as a "six-layer cake" (energy, chips, infrastructure, data engineering, models, applications) and claims a position across it.' },
    { exhibit: { type: 'table', title: 'AI: what helps and what hurts', head: ['Helps LTTS', 'Hurts LTTS'], wide: [0, 1], rows: [
      ['Clients ask for help assessing AI readiness and building roadmaps before scaling engineering programs (Q1FY27 call)', 'Productivity pass-backs at renewal: clients expect AI savings to lower the price of routine engineering and testing'],
      ['AI needs chips, data centres and power plants: demand for semiconductor, hi-tech and plant-engineering work', 'Clients also spend on AI infrastructure and tokens, and look to cut engineering cost to pay for it (management\'s own words)'],
      ['Software-defined vehicles and AI in products raise the software content of R&D budgets', 'Auto clients use AI to compress development timelines, which can mean fewer billable hours per program'],
      ['Partnerships (Anthropic, Databricks) and patents give credibility in large deals', 'Every Indian IT and ER&D firm has similar partnerships; none is exclusive'],
    ].map(r => r.map(rup)), source: 'Q1FY27 call and release; PL and Arihant Q1FY27 notes; GAM Research' } },
    { callout: '**Honest verdict:** management reports no meaningful pricing pressure so far. AI is a reason to win deals, not yet a measurable source of revenue: LTTS does not disclose AI revenue, and headcount has been flat while revenue grew slowly. We give no credit for AI in our forecasts beyond the trend, and none in the multiple.' },
  ],
};

const people = {
  id: 'people', nav: 'People', kicker: 'People', title: 'People: ~23,800 engineers, flat for two years; attrition steady at ~14.7%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Headcount: 23,300-23,850 for five quarters', unit: 'Employees (period end)', x: SQ.map(q => q.q), series: [{ name: 'Headcount', values: SQ.map(q => q.headcount), fmt: 'num' }], labels: 'all', source: 'PL KPI table (company-reported)' },
      { type: 'line', title: 'Attrition (last twelve months): 14.7-14.8%', unit: 'Attrition (%)', x: SQ.map(q => q.q), series: [{ name: 'Attrition', values: SQ.map(q => q.attritionPct), fmt: 'pct' }], labels: 'all', min: 10, max: 20, source: 'PL KPI table' },
    ] },
    { p: `LTTS had ${n0(Q1.headcount)} employees at Jun-2026 (${n0(Q1.billable)} billable), against 23,577 in Q1FY25 when it still owned SWC: revenue per employee has risen as low-margin SWC staff left and freshers were hired (+522 in Q4FY26). Attrition has been ~14.3-14.8% for two years, below the 20%+ of 2022. Employee cost was ${FY26.employeeCostPct}% of FY26 revenue; median pay rose 3.9% to ₹10.1 lakh. FY27 wage increases are the main risk to the margin path; their timing was not disclosed in the Q1FY27 materials we read.` },
  ],
};

module.exports = { segments, deals, ai, people };
