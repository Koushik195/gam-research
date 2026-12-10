// Timken India report, part 4: Q1FY27, earnings quality, ownership, governance, forecasts vs street.
const X = require('./TIMKEN.ctx');
const { C, D, F, A, AS, n0, n1, b, SQ, QL, Q1, latest, epsCagr, ONE } = X;
const RP = C.relatedParty, MG = C.management, F26 = C.fy26, EQ = Q1.endMarkets, EP = Q1.endMarketsQ1FY26;
const yy = k => `${EQ[k] >= EP[k] ? '+' : ''}${Math.round((EQ[k] / EP[k] - 1) * 100)}%`;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +15%, gross margin +100 bp, process and exports lead',
  blocks: [
    { p: `Consolidated revenue ₹${n0(Q1.revenueCons)} cr (+${n1((Q1.revenueCons / Q1.revenueConsPrior - 1) * 100)}%), EBITDA ₹${Q1.ebitdaCons} cr (${Q1.opmCons}% margin, Screener), PBT ₹${Q1.pbtCons} cr, net profit ₹${Q1.patCons} cr, EPS ₹${Q1.epsCons}. Standalone revenue ₹${n1(Q1.revenueSA)} cr (+${Q1.revenueSAYoY}%), PBT ₹${Q1.pbtSA} cr (₹${Q1.pbtSAPrior} cr), gross margin ${Q1.grossMargin}% (+100 bp) as price increases reached truck and off-highway customers despite ~₹5,000/t higher steel. Depreciation was ₹31 cr against ₹21 cr a year earlier, now that all Bharuch lines are capitalised. By end-market: rail ₹${EQ.rail} cr (${yy('rail')}), mobile ₹${EQ.mobile} cr (${yy('mobile')}), distribution ₹${EQ.distribution} cr (${yy('distribution')}), process ₹${EQ.process} cr (${yy('process')}), exports ~₹${EQ.exports} cr (${yy('exports')}).` },
    { exhibit: { type: 'table', title: 'What management said (Q4FY26 call, 19-May-2026; Q1FY27 call, 05-Aug-2026)', head: ['Topic', 'Comment'], wide: [1], rows: C.guidance.map(([t, c]) => [t, c]), source: 'Call transcripts as cited' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: Q4 is always the peak', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated from Q3FY25)' },
      { type: 'column', title: 'Quarterly net profit: Q3FY26 hit by Bharuch ramp-up, labour codes, lower other income', unit: 'Net profit (₹ crore)', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in (Q4FY25 includes the APA one-offs)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: cash-backed profits; transfer pricing and one tax true-up are the judgement areas',
  blocks: [
    { p: `Cash from operations was ₹${n0(A.cfo[b])} cr in FY26 (${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit) and ₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr over FY22-26 against ₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr of profit; FY22's weak conversion (₹${n0(A.cfo[b - 4])} cr) came as working capital grew with the 56% revenue jump. Deloitte Haskins & Sells gave a clean opinion. There were no exceptional items in FY26; the labour-code charge (~₹5 cr in Q3FY26) sits in employee cost.` },
    { p: `**One-offs in FY25.** EPS of ₹${n1(A.eps[b - 1])} included ₹${n1(ONE.bapaRevenue)} cr of revenue from the bilateral Advance Pricing Agreement for FY20-24 and a ₹${n1(ONE.taxReversal)} cr reversal of a tax provision (AR FY25), together ~₹${n1(ONE.epsImpact)} a share. **Transfer pricing** is the main judgement: ${Math.round(RP.salesToGroup / F26.revenueSA * 100)}% of revenue is sold to and ${Math.round(RP.purchasesFromGroup / F26.revenueSA * 100)}% bought from Timken companies, and ₹${n1(F26.contingent.directTax)} cr of direct-tax disputes are mainly transfer-pricing adjustments. **Contingent liabilities** include a ₹${n1(F26.contingent.providentFund)} cr Provident Fund damages claim under appeal (not provided).` },
    { callout: '**Accounting flag: GREEN**, with two judgement areas: arm\'s-length pricing on the half of the P&L that flows to and from the Timken group, and the ₹104 cr PF claim.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 The Timken Company (through ${D.ownership.promoterEntity}) held ${D.ownership.categoriesPct.promoter}%, domestic institutions ${D.ownership.categoriesPct.dii}%, foreign investors ${D.ownership.categoriesPct.fii}% and the public ${D.ownership.categoriesPct.public}% across ${n0(D.ownership.shareholders)} shareholders; no pledges. ${D.ownership.change}. Timken Singapore received ₹${n1(F26.dividendToParentFY26)} cr of the FY25 dividend. A 51% stake leaves a larger free float than most MNC subsidiaries (often 65-75%).` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a long-tenured CMD, clean books, and a parent that sets the terms',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'The Timken Company 51.05% via Timken Singapore; sold 6.6% in Jun-2024', 'Positive for technology; parent priorities rule'],
      ['Management', `${MG.cmd}; ${MG.cfo}`, 'Experienced; candid on calls'],
      ['Capital allocation', '~₹940 cr capex FY24-26 (Bharuch yet to earn); ₹128.8 cr GGB bought from the parent; payout ~5% except FY25', 'Mixed'],
      ['Related parties', `Royalty ${RP.royaltyPctSales}% of revenue; group purchases ~a third and sales ~a fifth of revenue; APA with tax authorities`, 'Watch'],
      ['Disclosure', 'Quarterly calls with end-market revenue; no segment margins', 'Good for an MNC subsidiary'],
      ['Audit', MG.auditor, 'Neutral'],
    ], source: 'AR FY26; call transcripts' } },
  ],
};

const SB = latest.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our FY28E EPS is ~12% below the brokers: we assume a slower margin recovery',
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
    ], source: 'Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers (₹)', head: ['Source (date)', 'FY27E', 'FY28E', 'GAM FY28E vs'], rows: [
      ...SB.map(s => [`${s.broker} (${s.date})`, n1(s.eps.FY27E), n1(s.eps.FY28E), `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      ['Bloomberg consensus (via MNCL, May-2026)', '72.2', '85.1', `${Math.round((F.eps[1] / 85.1 - 1) * 100)}%`],
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', ''] },
    ], source: 'ICICI Direct (06-Aug-2026, standalone basis); MNCL (25-May-2026, consolidated)' } },
    { p: `Why: (1) revenue {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}}, in line with MNCL for FY27E and a little below ICICI Direct's 13.5% a year, because rail is slow; (2) EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}, against 21% in both brokers' FY28E, because rail and PSU contracts reprice only on renewal and export margins may have peaked; (3) depreciation rises with the new plants (₹{{F.dep.0|num}} cr in FY27E). EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n1(A.eps[b])}.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };
