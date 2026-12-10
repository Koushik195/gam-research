// Kirloskar Oil Engines report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance, forecasts.
const X = require('./KIRLOSENG.ctx');
const { C, D, F, A, AS, n0, n1, b, SQ, latest } = X;
const Q = C.q1fy27, QS = Q.standalone, PR = C.profile;
const SQS = SQ.filter(q => q.rev != null);

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +16%, EBITDA −4%; costs ran ahead of prices',
  blocks: [
    { p: `Standalone net sales ₹${n0(QS.netSales)} cr (+16%): Powergen +18%, Industrial +19%, Distribution +20%, International −11%. EBITDA ₹${n1(QS.ebitda)} cr (−4%), margin ${QS.ebitdaMargin}% against 13.5% a year earlier: material cost rose in line with sales, but employee cost jumped to ₹${n0(QS.employee)} cr from ₹${n1(QS.employeeQ1fy26)} cr (+39%). Net profit ₹${n1(QS.pat)} cr (−9%). Consolidated revenue ₹${n0(Q.consolidated.revOps)} cr (+13%), net profit ₹${n1(Q.consolidated.pat)} cr (−17%), with Arka's PBT down to ₹${n1(Q.segments.fsRes)} cr. Motilal Oswal called it a miss on margin (11.2% against its 12.5%) and cut FY27-29E EPS by 7% / 4% / 2%.` },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 07-Aug-2026; Q4FY26 call, 14-May-2026)', head: ['Topic', 'Comment'], wide: [1], rows: [
      ['Demand', 'Double-digit domestic growth in every business; market-share gains below 750 kVA; first hyperscale order "a reference point rather than an endpoint"'],
      ['Margins', 'Commodity inflation, weak exports and a lag in price realisation; price increases taken across businesses, realised in stages; "remain committed to our EBITDA delivery for the full year"'],
      ['Employee cost', '+₹31 cr (+40%): increments, ESOPs, capability hiring; "some structural, some timing"'],
      ['Exports', 'Middle East shipping queues; 3-6 months to normalise'],
      ['Capex', '₹700 cr Kagal (50,000 engines, by April 2027) plus ₹1,400 cr HHP over FY27-28; asset turn ~4x on the new capacity'],
      ['Long term', 'US$2 bn (~₹16,600 cr) revenue by FY30; "higher double-digit" EBITDA margin; no year-wise guidance'],
      ['Arka', 'Separation is "the long-term plan", "in a stepwise manner"'],
    ], source: 'Q1FY27 and Q4FY26 call transcripts' } },
    { pair: [
      { type: 'column', title: 'Standalone revenue by quarter (continuing operations)', unit: 'Revenue (₹ crore)', x: SQS.map(q => q.q), series: [{ name: 'Revenue', values: SQS.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone)' },
      { type: 'column', title: 'Standalone EBITDA by quarter: down 4% in Q1FY27', unit: 'EBITDA (₹ crore)', x: SQS.map(q => q.q), series: [{ name: 'EBITDA', values: SQS.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: cash-backed, but a restated history and a group structure that needs reading carefully',
  blocks: [
    { p: `Cash from operations was ₹${n0(A.cfo[b])} cr in FY26 (${Math.round(A.cfo[b] / A.pat[b] * 100)}% of net profit) and ₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr over FY22-26 against ₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr of profit. Exceptional items are small (FY25 +₹21 cr; FY26 −₹30 cr, both standalone). FY25 operating profit also included the reversal of a provision on an old overdue receivable (Q4FY26 presentation footnote), which flatters FY25 EBITDA by ~0.9 points of margin (13.1% reported, 12.2% excluding it). The auditor is ${PR.auditor}.` },
    { p: '**Three things make the numbers harder to read than they should be.** (1) The B2C transfer to KFD (Oct-2025) restates standalone history: FY24 and earlier include pumps, FY25-26 do not, and Screener puts the discontinued profit into other income. (2) Arka\'s results swing with one-offs: a ₹53 cr holding-structure gain sits inside FY26 Financial Services revenue. (3) KFD bought KOEL\'s B2C business at book value (₹18.88 cr of KFD shares) and KOEL holds ₹40 cr of 8.25% KFD preference shares: intra-group, eliminated on consolidation, but they shift profit between the standalone and subsidiary accounts.' },
    { callout: '**Accounting flag: AMBER.** Nothing suggests aggressive accounting, and cash follows profit. The AMBER reflects comparability: restated segments, Arka one-offs and a group structure in which a third of standalone equity is a lender.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 the Kirloskar promoter group held ${D.ownership.categoriesPct.promoter}% (nothing pledged), domestic institutions ${D.ownership.categoriesPct.dii}%, foreign investors ${D.ownership.categoriesPct.fii}% and the public ${D.ownership.categoriesPct.public}% across ${n0(D.ownership.shareholders)} shareholders (up from ~69,000 in Dec-2023 as the stock re-rated). Mutual funds held ${D.ownership.mutualFundsMar26}% at Mar-2026 (AR FY26). Foreign ownership rose from 8.3% (Sep-2025) to 11.3% (Jun-2026).` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a family-run board with a clean audit record, and a family dispute that is not over',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'Kirloskar family ~41%; Atul Kirloskar\'s branch of the group under the 2009 family settlement', 'Long-term owner'],
      ['Management', `${PR.md}; CEO ${PR.ceo}; CFO ${PR.cfo}. ${PR.chairman}`, 'Professional CEO under a family MD'],
      ['Board', PR.board, 'Adequate independence'],
      ['Capital allocation', '₹1,053 cr into an NBFC earning 2-5%; ~₹2,100 cr of new capacity ahead of orders; dividend payout ~22%', 'Watch'],
      ['Family dispute', 'SEBI asked KOEL and three group companies (Dec-2024) to disclose the 2009 family deed; KOEL appealed to SAT; SEBI told the court (Sep-2025) the deed has a non-compete clause; Kirloskar Brothers (Sanjay Kirloskar) pushed for disclosure and sought to intervene', 'Risk: unresolved at 30-Sep-2026'],
      ['Disclosure', 'Business-line sales and segment results each quarter; no margin by business line; restated history after the B2C transfer', 'Fair'],
      ['Audit', PR.auditor, 'Neutral'],
    ], source: 'AR FY26; Q1FY27 call; Angel One (Jan-2025) and CNBC-TV18 via Stocktwits (Sep-2025) on the SEBI/SAT matter' } },
  ],
};

const SB = latest.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our EPS is 10-33% below Motilal Oswal\'s: we do not assume the new capacity fills by FY29',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (standalone)', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Depreciation', n0(A.dep[b]), '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}'],
      ['Other income', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Net profit', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
      ['Capex', n0(A.capex[b]), '{{F.capex.0|num}}', '{{F.capex.1|num}}', '{{F.capex.2|num}}'],
    ], source: 'Screener.in (standalone); GAM estimates' } },
    { exhibit: { type: 'table', title: 'Standalone EPS: GAM vs brokers that disclose estimates (₹)', head: ['Source (date)', 'FY27E', 'FY28E', 'FY29E', 'GAM FY28E vs'], rows: [
      ...SB.map(s => [`${s.broker} (${s.date})`, n1(s.eps.FY27E), n1(s.eps.FY28E), n1(s.eps.FY29E), `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**', ''] },
    ], source: 'Motilal Oswal (07-Aug-2026). Other brokers\' estimates were not available to us.' } },
    { p: `Why we are lower: (1) revenue: our standalone growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} matches Motilal Oswal in FY27E but not its 32% and 29% for FY28-29E, which need the new Kagal and HHP capacity to fill quickly and more data-centre orders; (2) margin: {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}} against its 13.5% → 15.0%, because Q1FY27 showed how quickly costs can outrun prices in a competitive market; (3) depreciation: the new plants add ~₹${n0(F.dep[2] - A.dep[b])} cr a year of depreciation by FY29E on our numbers. Our FY29E standalone revenue (₹{{F.sales.2|num}} cr) plus KFD and Arka is well short of the ₹16,600 cr FY30 aspiration: we do not underwrite it.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };
