// Schneider Electric Infrastructure report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance,
// forecasts vs the street.
const X = require('./SCHNEIDER.ctx');
const { C, D, F, A, n0, n1, b, SQ, QL, Q1, FY26, epsCagr, rup, gsEps28 } = X;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: record orders, revenue +5%, EBITDA margin 5.2%, profit −70%',
  blocks: [
    { p: `Revenue ₹${n0(Q1.revenue)} cr (+${Q1.revenueYoY}%), EBITDA ₹${n0(Q1.ebitda)} cr (${Q1.ebitdaPct}% vs ${Q1.ebitdaPrevPct}% a year earlier), EBIT ₹${Q1.ebit} cr, finance cost ₹${Q1.interest} cr (the Q1FY26 figure was flattered by a fair-value gain), PBT ₹${Q1.pbt} cr, profit ₹${n1(Q1.pat)} cr (₹41 cr a year earlier), EPS ₹${Q1.eps}; PAT margin ${Q1.patMarginPct}%. Orders ₹${n0(Q1.orders)} cr, the highest ever (+${Q1.ordersYoY}%), backlog ~₹${n0(Q1.orderBook)} cr (+${Q1.orderBookYoY}%). Goldman Sachs called it "a weak start": Q1 revenue was 16% and orders 21% of its FY27 estimates, and gross margin was down ~270 bp year on year. Management blamed commodities on legacy orders, the weaker rupee, April cost increases on a soft revenue quarter, and Kolkata depreciation starting.` },
    { exhibit: { type: 'table', title: 'What management said (May and Aug 2026)', head: ['Topic', 'Comment', 'Source'], wide: [1], rows: [
      ...C.guidance.map(r => r.map(rup)),
      ['Disclosure', 'Asked for the products / systems / services split: "we can try to give you from next quarter"; no revenue guidance ("forward-looking statements")', 'q1call'],
      ['Competition', 'Asked why its margins lag peers\': "we have not delayed the price action"; "I would not like to comment upon how the competition is doing"', 'q1call'],
    ], source: 'Q4FY26 call (29-May-2026), Q1FY27 call (17-Aug-2026), AR FY26' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: Q3 is the big quarter', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly profit: ₹97 cr in Q3FY26, ₹12 cr in Q1FY27', unit: 'Net profit (₹ crore)', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: simple accounts; watch group charges, working capital and fixed-price contracts',
  blocks: [
    { p: `One company, no subsidiaries, small exceptional items (₹17.7 cr gain in FY25, ₹14.2 cr charge in FY26). Cash from operations was ₹${n0(A.cfo[b])} cr in FY26 (${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit) and ₹${n0(A.cfo[b - 1])} cr in FY25 (${Math.round(A.cfo[b - 1] / A.pat[b - 1] * 100)}%). Things to watch: (1) **group charges** of ₹${n0(FY26.groupCharges.trademark + FY26.groupCharges.dataManagement + FY26.groupCharges.managementSupport + FY26.groupCharges.sharedServices)} cr (7.2% of revenue), set inside the group on a cost-plus basis; (2) **receivables** up 22% and inventory up 24% in FY26 on revenue +10%; trade receivables carry 30-120 day terms, and the FY25 other-expense line was helped by ₹12 cr of impairment reversals; (3) **project accounting**: ₹568 cr of revenue (20%) is recognised over time on a cost-based input method; (4) **warranty provisions** ₹33 cr non-current; (5) contingent liabilities of ~₹117 cr (income tax ₹40 cr; indirect tax ₹77 cr) are small.` },
    { exhibit: { type: 'table', title: 'Selected FY26 items (₹ crore)', head: ['Item', 'FY25', 'FY26', 'Note'], rows: [
      ['Exceptional items (gain) / charge', '(17.7)', '14.2', 'Tax-interest reversal; labour-code gratuity'],
      ['Warranty expense', '32.3', '22.9', 'Other expenses'],
      ['Impairment allowance on receivables (reversal)', '(12.1)', '(1.9)', 'Other expenses'],
      ['FX loss / (gain) and mark-to-market', '3.0', '(1.5)', 'Other expenses'],
      ['Employee share-based payments (parent shares)', '9.1', '11.4', 'Employee cost'],
      ['Contract liabilities (customer advances, advance billing)', '92.3', '117.0', 'Note 41.2'],
    ], source: 'AR FY26 notes 24, 27, 28, 34 and 41' } },
    { callout: '**Accounting flag: AMBER.** Nothing suggests aggressive accounting, and the auditor issued a clean report. The flag reflects related-party dependence (charges, loans, preference shares and cash pooling are all set inside the group) and the thin margin: on ₹2,900 cr of revenue, a one-point change in material cost moves profit by ~₹29 cr, more than a tenth of FY26 profit.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 the Schneider group held ${D.ownership.categoriesPct.promoter}%, foreign investors ${D.ownership.categoriesPct.fii}%, domestic institutions ${D.ownership.categoriesPct.dii}% and the public ${D.ownership.categoriesPct.public}% across ${n0(D.ownership.shareholders)} shareholders. ${rup(D.ownership.promoterNote)} At Mar-2026 mutual funds held ${D.ownership.categoriesMar26.mutualFunds}%, foreign portfolio investors ${D.ownership.categoriesMar26.fpi}%, insurers ${D.ownership.categoriesMar26.insurance}% and individuals ${D.ownership.categoriesMar26.individuals}%. With only ~8% held by institutions and a 25% free float, the stock is driven largely by retail and momentum flows; it is in the Nifty Smallcap 250 and several momentum-quality indices (Screener).` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a small, refreshed board, a parent that sets the terms, and thin disclosure',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'Schneider Electric (via Energy Grid Automation Transformers and Switchgears India 70.57% and Schneider Electric Singapore 4.43%) holds 75%; funded the loss years with preference shares and loans; no pledge', 'Supportive owner; minority comes second'],
      ['Management', rup(`${C.governance.md}. ${C.governance.pay}`), 'Execution on orders good; on pricing, weak in FY26'],
      ['Board', rup(C.governance.board), 'Half independent; independent chair'],
      ['Related parties', 'Group charges ₹208 cr (7.2% of revenue); material RPT contracts on cost-plus terms (₹509 cr, ₹492 cr, ₹276 cr in FY26); group ICD and preference shares', 'Watch'],
      ['Capital allocation', 'No equity dividend since listing; capex ₹477 cr funded internally', 'Negative for minorities'],
      ['Disclosure', 'No guidance, no end-market or product split, gross margin on image slides; an investor called answers "gol-gol" on the Q4 call', 'Poor'],
      ['Audit', rup(C.governance.auditor), 'Neutral'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls' } },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our EPS is far below Goldman Sachs: we do not assume the margin returns to a new high',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Other income', `${n0(A.otherIncome[b])} (18 before the labour-code charge)`, '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Finance cost', n0(A.interest[b]), '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}'],
      ['Net profit', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates' } },
    { p: `**Versus the street.** Neither broker's EPS estimates were available to us. Goldman Sachs' ₹1,475 target "implies 45x FY28E P/E", i.e. FY28E EPS of about ₹${n0(gsEps28)}, ${n1(gsEps28 / F.eps[1])}x ours (₹${n1(F.eps[1])}); its Q1 note also implies FY27E revenue of ~₹4,070 cr (Q1 = 16%), against our {{F.sales.0|num}} cr. Ambit expects revenue to grow ~24% a year to FY29 with margins improving. We are lower because (1) we keep the margin at or below FY25's 14.5% peak ({{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}) given only 20-25% of contracts are price-protected and group charges rise with revenue; (2) revenue grows 16-20%, not 24-41%, because FY26 showed orders convert slowly. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n1(A.eps[b])} to FY29E on our numbers: fast, from a depressed base.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };
