// GE Vernova T&D report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance, forecasts vs street.
const X = require('./GVT&D.ctx');
const { C, D, F, A, AS, n0, n1, b, SQ, QL, Q1, FY26, withEps, epsCagr, rup } = X;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +38%, but orders −30% and gross margin down 7 points',
  blocks: [
    { p: `Revenue ₹${n0(Q1.revenue)} cr (+${Q1.revenueYoY}%), EBITDA ₹${n0(Q1.ebitda)} cr (${Q1.ebitdaPct}% vs ${Q1.ebitdaPrevPct}% a year earlier), other income ₹${n1(Q1.otherIncome)} cr (+157% on the larger cash pile), PBT ₹${n0(Q1.pbt)} cr, profit ₹${n0(Q1.pat)} cr (+25%), EPS ₹${Q1.eps}. Revenue beat brokers (PL expected ₹1,678 cr, Emkay ₹1,660 cr) and EBITDA was slightly ahead, but the margin mix worsened: gross margin ${Q1.grossMarginPct}% vs ${Q1.grossMarginPrevPct}%. ${rup(Q1.marginBridge)}. Orders ₹${n0(Q1.orders)} cr (−30%), 46% exports; backlog ₹${n0(Q1.orderBook)} cr. Cash generated ₹${n0(Q1.cashGenerated)} cr; available cash ₹${n0(Q1.cashAvailable)} cr.` },
    { exhibit: { type: 'table', title: 'What management said (May, Aug and Sep 2026)', head: ['Topic', 'Comment', 'Source'], wide: [1], rows: [
      ...C.guidance.map(r => r.map(rup)),
      ['Pricing', '"We have been able to pass on [material costs] to the customer, but ... not ... extra margins"; transformer contracts carry IEEMA price-variation formulas, other products are priced on expected commodity costs with a 1-2 year lag', 'q1call'],
      ['Competition', 'Four Chinese GIS makers cleared: impact unknown until private TBCB negotiations start; oversupply possible if new Indian capacity serves only the domestic market', 'q1call'],
    ], source: 'Q4FY26 call (19-May-2026), Q1FY27 call (7-Aug-2026), investor deck (17-Sep-2026), PL management meet (22-Sep-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: +38% in Q1FY27', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'line', title: 'Gross margin: 48% to 41% in a year', unit: 'Gross margin (%, company)', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Gross margin', values: [48.4, 47.0, 41.3], fmt: 'pct' }], labels: 'all', min: 30, max: 55, source: 'Q1FY27 presentation (FY26: 45.3%)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts, but related-party flows and hedging need watching',
  blocks: [
    { p: `The accounts are simple: one company, no subsidiaries, no debt, few exceptional items (a ₹64 cr labour-code charge in FY26). Cash from operations was ₹${n0(A.cfo[b])} cr in FY26 (${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit) and ₹${n0(A.cfo[b - 1])} cr in FY25, helped by customer advances on the HVDC order. Four things to watch. (1) **Group charges**: ${rup(FY26.groupChargesSplit)}; a revenue-linked formula the parent sets. (2) **Cash pool**: ₹971 cr lent to a group company, repayable on demand, guaranteed by GE Vernova Inc. only until 31-Dec-2026; it earned 5.5-6.5% in FY26. (3) **FX**: a ₹78 cr FX loss in FY26 other expenses (₹50 cr mark-to-market in Q4) and a ₹245 cr loss on cash-flow hedges in other comprehensive income. (4) **Provisions**: expected-credit-loss provision ₹39 cr (₹77 cr in FY25) and warranty ₹21 cr (a ₹5 cr write-back in FY25), small but they move the margin by ~0.5-1 point.` },
    { exhibit: { type: 'table', title: 'Related-party and other items in FY26 (₹ crore)', head: ['Item', 'FY25', 'FY26', 'Note'], rows: [
      ['Technology licence fee (to GE Vernova Technology GmbH)', '63.7', '117.8', 'Other expenses'],
      ['Trademark fees and R&D services', '27.9', '42.5', 'Other expenses'],
      ['Corporate HQ charges', '50.0', '25.9', 'Other expenses'],
      ['Data management charges', '20.5', '32.0', 'Operating cost (not royalty, CFO)'],
      ['Interest earned on the cash-pool loan', '32.8', '39.4', 'Other income'],
      ['Loan to the cash pool at year end', '578', '971', 'Balance sheet (note 15)'],
    ], source: 'AR FY26 notes 15, 23, 29, 37' } },
    { callout: '**Accounting flag: AMBER.** Nothing suggests aggressive accounting, and the auditor (Deloitte) is a large firm. The flag reflects the related-party dependence: fees, cash pooling and export pricing are all set inside the group, and minority shareholders rely on audit-committee approval and the arm\'s-length statement in the notes.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 the GE Vernova group held ${D.ownership.categoriesPct.promoter}% (Grid Equipments 50.70% and GE Grid Alliance 0.30% at Mar-2026), foreign investors ${D.ownership.categoriesPct.fii}%, domestic institutions ${D.ownership.categoriesPct.dii}% and the public ${D.ownership.categoriesPct.public}% across ${n0(D.ownership.shareholders)} shareholders. At Mar-2026 mutual funds held ${D.ownership.categoriesMar26.mutualFunds}%, insurers ${D.ownership.categoriesMar26.insurance}% and individuals ${D.ownership.categoriesMar26.individuals}%. ${rup(D.ownership.ofs)} Between Mar and Jun-2026 foreign investors added 2.5 points and domestic institutions cut 2.9 points.` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: competent local management inside a group that sets fees, exports and cash use',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'GE Vernova (via Grid Equipments) 51%; sold 24% in 2024 at ₹1,400-1,550; the 51% is the level that keeps control', 'Neutral: a seller in 2024'],
      ['Management', `MD & CEO ${C.governance.md.split(';')[0].replace(' (MD & CEO)', '')}; CFO Sushil Kumar. ${C.governance.pay}`, 'Positive on execution'],
      ['Board', rup(C.governance.board), 'Majority of non-executives are parent nominees'],
      ['Related parties', 'Royalty/trademark/HQ ~3% of revenue; group cash pool ₹971 cr; RPT export orders approved by shareholders', 'Watch'],
      ['Capital allocation', '~21% payout; ~₹1,600 cr surplus cash "under evaluation"; capex on owned land', 'Mixed'],
      ['Disclosure', 'No order values for HVDC wins, no product-line split, no margin by customer type; regular calls and transcripts', 'Average'],
      ['Audit', rup(C.governance.auditor), 'Positive'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls' } },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our EPS is close to PL and below MOSL: we take management at its word on margins',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Other income', `${n0(A.otherIncome[b])} (91 before the labour-code charge)`, '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Net profit', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers that disclose estimates (₹)', head: ['Source (date)', 'FY27E', 'FY28E', 'FY29E', 'GAM FY28E vs'], rows: [
      ...withEps.map(s => [`${s.broker} (${X.sd(s.date)})`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**', ''] },
    ], source: 'PL (22-Sep-2026), Emkay (9-Aug-2026), MOSL (7-Aug-2026), ICICI Securities (20-May-2026)' } },
    { p: `Why we differ: (1) margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} against MOSL's ~27% and Emkay's 25.5-26%, because management guides mid-20s and a 20% baseline, the export share falls and HVDC grows; (2) revenue growth below PL's post-Barmer +42% for FY29E because Barmer was not yet an LOA and its early years are slow; (3) other income rises with cash (₹{{F.otherIncome.0|num}} cr in FY27E). EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n1(A.eps[b])} to FY29E: fast, but slower than the 50%+ of FY24-26.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };
