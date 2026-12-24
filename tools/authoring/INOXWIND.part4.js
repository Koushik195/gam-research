// Inox Wind report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./INOXWIND.ctx');
const { C, D, F, A, AS, n0, n1, n2, b, SQ, QL, Q1, FY26, ST, epsCagr, rup, sd, stEps28 } = X;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: flat sales, lower margin, profit to shareholders down more than half',
  blocks: [
    { p: `Revenue was ₹${n0(Q1.revenue)} cr, down 1% on a year earlier. EBITDA was ₹${n0(Q1.ebitdaScreener)} cr, a margin of ${n1(Q1.ebitdaPct)}% against 22.3%. The company quotes a much better figure, ₹${n0(Q1.ebitdaCompany)} cr or ${n1(Q1.ebitdaCompanyPct)}%, because it counts other income and leaves out credit-loss provisions and one-time costs. Profit after tax fell 34% to ₹${n0(Q1.pat)} cr. Of that, ₹${n0(Q1.minorities)} cr belonged to outside shareholders of the subsidiaries, so Inox Wind's own shareholders earned ₹${n0(Q1.patOwners)} cr, against ₹${n0(SQ[4].pat)} cr a year before. Revenue was 15% below Motilal Oswal's estimate. The stock fell about 6% the next trading day.` },
    { pair: [
      { type: 'column', title: 'Quarterly profit to shareholders', unit: 'Net profit after minorities (₹ crore)', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Two versions of the same quarter', unit: 'Q1FY27 EBITDA (₹ crore)', x: ['Before other income, after provisions', 'As the company reports it'], series: [{ name: 'EBITDA', values: [Q1.ebitdaScreener, Q1.ebitdaCompany], fmt: 'num' }], labels: 'all', source: 'Screener.in; Q1FY27 presentation (7-Aug-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'What management has said', head: ['Topic', 'Comment', 'Source'], wide: [1], rows: C.guidance.map(([t, c, s]) => [t, rup(c), s.split(';').map(k => (C.src[k.trim()] || {}).t?.split(' (')[0] || k).join('; ')]), source: 'Company calls and filings as cited' } },
    { callout: `**So what:** to grow 75% in FY27 the company needs total income of about ₹8,000 cr. It earned ₹${n0(Q1.totalIncome)} cr in Q1. That leaves more than ₹2,300 cr a quarter, when its best quarter so far was under ₹1,350 cr. An investor told management on the August call that the company had missed guidance on each of the last three calls. Management accepted there had been "certain misses" and pointed to the switch to equipment supply.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: six things to check behind the headline profit',
  blocks: [
    { exhibit: { type: 'table', title: 'Items to adjust for or ask about', head: ['Issue', 'What we found', 'Size (₹ crore)'], wide: [1], rows: [
      ['Investment gains in profit', 'FY26 other income includes a rise in the value of fund units that hold the service businesses being bought. It is not cash.', n0(FY26.fvGainOnInvestments)],
      ['Provisions for unpaid bills', `The allowance rose from ₹${n0(FY26.eclAllowancePrev)} cr to ₹${n0(FY26.eclAllowance)} cr, up ₹276 cr, in a year when the company changed how it calculates provisions on old bills. The other-expenses note shows a charge of ₹136 cr, including ₹26 cr on supplier advances. The difference is not explained in the notes we read.`, '276 and 136'],
      ['Headline EPS', 'The printed ₹2.65 counts profit that belongs to outside shareholders. The right figure on current shares is ₹2.34.', '44 of minorities'],
      ['High-seas sale', 'Goods bought and resold to a related party in Q4FY26 are in FY26 revenue. The matching purchases are in costs; the note does not give the profit on them.', '164'],
      ['Capex definition', 'The audited group cash flow line is ₹649 cr. Management\'s FY26 target of around ₹200 cr may cover less, so we use the audited figure.', '649'],
      ['Tax', `Tax of ₹210 cr was almost all deferred, so little cash was paid. The deferred-tax asset built on past business losses has been used up (₹${n0(FY26.businessLossDtaPrev)} cr a year ago, slightly negative now).`, '210'],
    ], source: 'AR FY26 consolidated notes 9, 14, 28, 35, 40, 70 and cash flow statement; Q3FY26 call; Screener.in' } },
    { p: `**The auditor gave a clean opinion but drew attention to four matters:** ₹55.8 cr of guarantees and loans to project companies whose government-awarded projects have lapsed; ₹114.8 cr of service revenue recognised but not yet billed; the company's view that no adjustment is needed for delays in commissioning; and the demerger accounting. Revenue recognition, provisions on receivables and inventory values were the key audit matters.` },
    { p: `**Tax losses.** We use the same approach as in our Suzlon report. Our forecasts charge a normal tax rate, even though little cash tax is due while old losses last. The difference from Suzlon is that Inox Wind has not booked large tax credits as profit, so its past EPS needs no adjustment for them. The remaining net deferred-tax asset is ₹${n0(FY26.netDta)} cr, or about ₹${n1(FY26.netDta / F.shares)} a share.` },
    { callout: '**Accounting flag: RED.** We found no evidence of misstatement and the audit opinion is clean. But profit has not turned into cash, the company\'s own EBITDA leaves out provisions and one-time costs, the notes we read do not explain why provisions rose by more than the charge shown, and sales to a group company are growing. Judge Inox Wind on cash collected, not on reported EBITDA.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At June 2026 the promoter group (the Jain family, through Inox Leasing and Finance, Devansh Trademart and Aryavardhan Trading) held ${D.ownership.categoriesPct.promoter}%. Foreign investors held ${D.ownership.categoriesPct.fii}%, Indian institutions ${D.ownership.categoriesPct.dii}% and the public ${D.ownership.categoriesPct.public}%. There were ${n0(D.ownership.shareholders)} shareholders. Institutions named in the company's August presentation include Capital Research, BlackRock, ICICI Prudential AMC, Bandhan, Nippon and HDFC mutual funds.` },
    ...base.blocks,
    { callout: '**So what:** asked on the August 2026 call whether the family would buy more shares after the stock\'s fall of more than 65% from its peak, management said it had no plans. Many small shareholders joined near the 2024 highs and are sitting on losses. Whether the promoters have pledged any shares is not stated in the documents we read.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a family group with many moving parts and a record of missed revenue guidance',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'Jain family, 44.18%; group led by executive director Devansh Jain', 'Committed holder, not buying'],
      ['Management', 'CEO Sanjeev Agarwal; CFO Shivam Tandon; whole-time directors Devansh Jain and Manoj Dixit', 'Neutral'],
      ['Keeping promises', 'FY26 total income was about 9% below the February 2026 guidance. On the August 2026 call management accepted there had been "certain misses", and pointed to better margins.', 'Weak'],
      ['Related parties', 'Sales to, a guarantee for and a proposed borrowing limit from Inox Clean, all disclosed (see "Dealings with the group")', 'Watch closely'],
      ['Group structure', 'Two listed companies, a third on the way, a merger, a demerger and several share issues in two years', 'Complex'],
      ['Disclosure', 'Megawatts executed no longer reported; no segment results; company EBITDA excludes provisions', 'Getting worse'],
      ['Share options', rup(C.governance.esop), 'Small dilution'],
      ['Use of capital', 'No dividend; ₹1,249 cr rights issue, of which ₹560 cr redeemed promoter preference shares', 'Mixed'],
    ], source: 'AR FY26; Q3FY26, Q4FY26 and Q1FY27 calls' } },
  ],
};

const withEps = ST.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our FY28E EPS is about ${Math.round((1 - F.eps[1] / stEps28) * 100)}% below the brokers' middle estimate`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', ...F.years], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Other income', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Finance cost', n0(A.interest[b]), '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}'],
      ['Profit before tax', n0(A.pbt[b]), '{{F.pbt.0|num}}', '{{F.pbt.1|num}}', '{{F.pbt.2|num}}'],
      ['Tax and minorities', n0(A.pbt[b] - A.pat[b]), '{{F.tax.0|num}}', '{{F.tax.1|num}}', '{{F.tax.2|num}}'],
      ['Net profit to owners', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n2(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers that publish estimates (₹)', head: ['Source (date)', 'FY27E', 'FY28E', 'GAM FY28E vs'], rows: [
      ...withEps.map(s => [`${s.broker} (${sd(s.date)})`, s.eps.FY27E ? n2(s.eps.FY27E) : '–', n2(s.eps.FY28E), `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`.replace('-', '−')]),
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', ''] },
    ], source: 'Broker notes as cited in the street chapter. JM Financial\'s figures are from before Q1FY27.' } },
    { p: `**Why we are lower.** (1) Revenue: we use ₹{{F.sales.0|num}} cr for FY27E against ₹6,534 cr at JM Financial and ₹6,846 cr at HDFC Securities, both written before the weak Q1. (2) Finance cost: we assume growth and capex are funded partly with debt, so interest rises to ₹{{F.interest.1|num}} cr in FY28E. (3) Outside shareholders: they take a larger share as Inox Green grows. HDFC Securities holds that share flat at ₹44 cr. (4) Other income falls once the investment gains stop. EPS still grows about ${Math.round(epsCagr)}% a year from FY26 to FY29E.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };
