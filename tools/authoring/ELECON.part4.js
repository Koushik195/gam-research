// Elecon Engineering report, part 4: Q1FY27, earnings quality, ownership, governance, forecasts vs street.
const X = require('./ELECON.ctx');
const { C, D, F, A, n0, n1, b, SQ, QL, Q1, FY26, epsCagr, epsCore, latest } = X;
const MG = C.management, OI = FY26.otherIncomeNote;
const yy = (a, p) => `${a >= p ? '+' : ''}${Math.round((a / p - 1) * 100)}%`;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +12%, EBITDA +4%, profit +2% (adjusted); a record order book and cautious guidance',
  blocks: [
    { p: `Revenue ₹${Q1.revenue} cr (+${Q1.yoyAdj}% on Q1FY26 excluding the ₹25 cr arbitration award; +${Q1.yoyReported}% reported), gross margin ${Q1.grossMargin}% (${Q1.grossMarginPrior}%), EBITDA ₹${Q1.ebitda} cr (+3.9% adjusted; margin ${Q1.margin}% vs ${Q1.marginPriorAdj}%), other income ₹${Q1.otherIncome} cr, depreciation ₹${Q1.dep} cr (₹25 cr), finance cost ₹${Q1.finance} cr, PBT ₹${Q1.pbt} cr, tax ₹${Q1.tax} cr, PAT ₹${Q1.pat} cr (+2.3% on the adjusted ₹69 cr; reported Q1FY26 ₹175 cr included the Eimco gain and arbitration income), EPS ₹${Q1.eps}. Gear revenue ₹${Q1.gear[0]} cr (+16%), MHE ₹${Q1.mhe[0]} cr (${yy(Q1.mhe[0], Q1.mhePriorAdj[0])}); India ₹${Q1.domestic} cr (flat), overseas ₹${Q1.overseas} cr (+22%). Order intake ₹${Q1.intake} cr (+23%); open orders ₹${n0(Q1.ob)} cr (+37%). Net cash ~₹${Q1.netCash} cr. The stock fell as much as 6% during results day (Business Today, 10-Jul-2026), Emkay downgraded it to Add on the guidance, and the price slid from ₹511 (10-Jul) to ₹419 (31-Jul) before recovering to ₹${n0(X.price)} by 30-Sep.` },
    { exhibit: { type: 'table', title: 'What management said (Q4FY26 call, 16-Apr-2026; Q1FY27 call, 13-Jul-2026)', head: ['Topic', 'Comment'], wide: [1], rows: C.guidance.map(([t, c]) => [t, c]), source: 'Transcripts and presentations as cited' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: Q4 is the peak; Q4FY26 fell 7%', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly net profit: Q1FY26 inflated, Q4FY26 wiped out by one-offs', unit: 'Net profit (₹ crore)', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in (Q1FY26 incl. the Eimco gain and arbitration; Q4FY26 after the goodwill impairment)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: cash-backed, with three FY26 one-offs to strip out',
  blocks: [
    { p: `Cash from operations was ₹${n0(A.cfo[b])} cr in FY26 (${Math.round(A.cfo[b] / A.pat[b] * 100)}% of reported profit) and ₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr over FY22-26 against ₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr of profit. FY26 conversion dipped as receivables grew with MHE. **Other income** of ₹${n1(FY26.otherIncomeCo)} cr (company basis) was interest ₹${n1(OI.interestDeposits + OI.interestTax + OI.interestInvestments + OI.interestOthers)} cr (of which investments ₹${n1(OI.interestInvestments)} cr; 'others' ₹${n1(OI.interestOthers)} cr includes the ₹10 cr arbitration settlement), fair-value and sale gains on investments ₹${n1(OI.fvtplGain + OI.saleOfInvestments)} cr, rent ₹${n1(OI.rent)} cr, FX gains ₹${n1(OI.fxGain)} cr and insurance claims ₹${n1(OI.insurance)} cr (AR FY26 note 28). **One-offs:** +₹25 cr arbitration in revenue and +₹10 cr in other income, +₹80.5 cr Eimco reclassification gain, -₹101.8 cr goodwill impairment; EPS before them ₹${n1(epsCore[2026])} (FY26) vs ₹${n1(epsCore[2025])} (FY25).` },
    { p: '**Judgement areas.** Revenue cut-off on dispatches (₹70 cr of goods shipped in June could not be booked because title had not passed), provisions for liquidated damages and warranties on MHE contracts (warranty provisions of ~₹25 cr at Mar-2026), and the fair value of the Eimco stake (now through OCI). The Benzlers-Radicon goodwill is gone, so there is no impairment risk left there. Disputed tax claims not provided for total ~₹107 cr gross (excise and service tax ₹49 cr, income tax ₹47 cr, GST ₹10 cr; AR FY26 note 42), about 5% of net worth: worth knowing, not alarming.' },
    { callout: '**Accounting flag: GREEN.** Profits turn into cash over time and the FY26 one-offs are disclosed and explained. Compare years on EPS before one-offs; note that Screener books the exceptional items inside other income.' },
  ],
};

const OW = D.ownership;
const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 the promoter group held ${OW.categoriesPct.promoter}%, foreign investors ${OW.categoriesPct.fii}%, domestic institutions ${OW.categoriesPct.dii}% and the public ${OW.categoriesPct.public}% across ${n0(OW.shareholders)} shareholders. ${OW.change}.` },
    { exhibit: { type: 'table', title: 'Named holders', head: ['Holder', '% of shares', 'As of / source'], wide: [0], rows: OW.named.map(([h, p, s]) => [h, p.toFixed(2) + '%', s]), source: 'AR FY26 notes on share capital (holders above 5% and the promoter list, Mar-2026); Jun-2026 categories from the BSE shareholding pattern' } },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a founding family in control, a big CMD pay cheque, a clean balance sheet',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'Promoter group 59.28%, mostly through Aakaaish Investments (46.62%) and K B Investments (8.67%); unchanged for years', 'Aligned'],
      ['Management', `${MG.cmd}; ${MG.ed}; ${MG.cfo}; ${MG.heads}`, 'Experienced; CFO change in 2026'],
      ['Pay', `CMD pay ₹${FY26.cmdPay.total} cr in FY26 incl. ₹${FY26.cmdPay.commission} cr commission (₹${FY26.cmdPay.commissionFY25} cr in FY25), ${FY26.cmdPay.medianMultiple}x the median employee and ~6% of consolidated profit (AR FY26)`, '**High**'],
      ['Track record', 'Delivered the FY21-25 turnaround (exit from EPC, debt repaid); FY26 revenue guidance was cut by up to ~5% in Jan-2026 and FY27 guidance came late and cautious', 'Good, uneven'],
      ['Capital allocation', 'Net cash ~₹700 cr, 13% payout; ₹400 cr capex; Benzlers-Radicon goodwill fully written off after 15 years', 'Conservative; one costly acquisition'],
      ['Disclosure', 'Quarterly presentations with segment revenue, EBIT, orders and geography; calls answer detailed questions (geography, BOM costs, catalogue share)', 'Good'],
      ['Credit', FY26.credit, 'Strong'],
    ], source: 'AR FY26; Q3FY26 and Q1FY27 presentations; call transcripts' } },
    { callout: '**Governance flag: AMBER.** Nothing in the accounts troubles us and disclosure is better than most mid-caps. The amber is the CMD\'s pay (a commission of ₹15-17 cr a year on profits of ₹340-415 cr) and a board only half independent (four of eight directors), where two of the others have served since 1977 and 2008 and the CMD is also an executive director of listed group company Eimco Elecon (AR FY26); the 2010-11 acquisition is a reminder that capital has not always been well spent.' },
  ],
};

const SB = latest.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: below the brokers, because we do not assume the margin comes back',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (consolidated)', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Depreciation', n0(A.dep[b]), '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}'],
      ['Other income', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Net profit', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates. FY26 other income is net of exceptional items (Screener basis).' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs the brokers (₹)', head: ['', 'FY27E', 'FY28E', 'FY29E', 'Date'], rows: [
      { hl: true, cells: ['**GAM**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '**{{F.eps.2|n1}}**', '30-Sep-2026'] },
      ...SB.map(s => [s.broker, s.eps.FY27E != null ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), s.eps.FY29E != null ? n1(s.eps.FY29E) : '–', s.date.split('-').reverse().join('-')]),
      ['Axis Securities (Pick of the Week)', '18.1', '26.6', '–', '26-09-2026'],
    ], source: 'Broker notes as listed in the street table' } },
    { p: `Why we are lower: (1) revenue {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}}, built by division: gears +12% then +13-14% (order book +47%), MHE +10% on the ex-arbitration base then +11-12%; this is near Emkay (₹${n0(26521 / 10)} cr FY27E) but well below Axis's June numbers (₹3,085 cr), which assume the order book converts at once (its September note is down to ₹2,685 cr); (2) a Screener-basis EBITDA margin of {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}, against Axis's 24-25% and Emkay's 21.1-22.9%; (3) depreciation rising to ~₹{{F.dep.2|num}} cr with the capex. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n1(epsCore[2026])} before one-offs.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };
