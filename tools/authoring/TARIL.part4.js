// Transformers & Rectifiers report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance,
// forecasts vs street.
const X = require('./TARIL.ctx');
const { C, D, F, A, AS, n0, n1, n2, b, SQ, QL, Q1, FY26, withEps, epsCagr, rup } = X;
const { srcTxt } = require('./TARIL.part2');

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: record orders, but revenue +8%, profit −5% and FY27 guidance cut to +25%',
  blocks: [
    { p: `Consolidated revenue ₹${n1(Q1.revenue)} cr (+${Q1.revenueYoY}%), EBITDA ₹${n1(Q1.ebitda)} cr (${Q1.ebitdaPct}% on the Screener basis; ${Q1.ebitdaInclOiPct}% as the company reports it, including ₹${Q1.otherIncome} cr of other income), PBT ₹${n0(Q1.pbt)} cr, profit ₹${n1(Q1.pat)} cr (−5%; ₹${Q1.patOwners} cr to owners, EPS ₹${Q1.eps}). Standalone revenue ₹${n1(Q1.standaloneRev)} cr (+${Q1.standaloneRevYoY}%), EBITDA margin ${Q1.standaloneEbitdaPct}%, profit ₹${n1(Q1.standalonePat)} cr (−17%). Orders ₹${n0(Q1.orders)} cr (+${Q1.ordersYoY}%); order book ₹${n0(Q1.orderBook)} cr. Revenue was held back by the Changodar expansion (27% utilisation); management also raised inventory to cover raw material to Dec-2026, which will cost interest.` },
    { exhibit: { type: 'table', title: 'What management said (Jul-2026)', head: ['Topic', 'Comment', 'Source'], wide: [1], rows: C.guidance.map(([t, c, s]) => [t, rup(c), srcTxt(s)]), source: 'Q1FY27 call (21-Jul-2026) and presentation; Q4FY26 call (21-Apr-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: +8% in Q1FY27 after a weak Q2FY26', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly profit to owners: ₹62 cr in Q1FY27', unit: 'Net profit attributable (₹ crore)', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in (Profit for EPS)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: profit is real but cash is not following, and a slice of FY26 profit came from write-backs',
  blocks: [
    { p: `Five things to watch. (1) **Cash conversion:** FY26 operating cash flow was −₹${n0(-A.cfo[b])} cr against ₹${n0(A.pat[b])} cr of profit (standalone −₹58.6 cr); over FY22-26 cumulative operating cash flow was ₹${n0(A.cfo.slice(b - 4).reduce((s, x) => s + x, 0))} cr against ₹${n0(A.pat.slice(b - 4).reduce((s, x) => s + x, 0))} cr of profit. (2) **Other income:** of ₹60.9 cr in FY26, ₹24.7 cr was provisions no longer required and ₹7.1 cr balances written back, together ~9% of PBT (FY25: ₹0.6 cr). (3) **Subsidiaries:** consolidated profit exceeds standalone by ₹46.7 cr on ₹113 cr of extra revenue, because the subsidiaries sell mainly to TARIL at margins of 10-20%; intra-group sales are eliminated, but the margin depends on transfer prices the family sets, and one subsidiary is consolidated on management-certified rather than audited figures. (4) **Employee cost:** ESOP expense ₹10.3 cr and a large MD commission were booked in Q4FY26 (employee cost ₹38 cr in Q4 vs ₹22 cr in Q1FY27). (5) **Supplier financing:** ₹250 cr of suppliers' bills were paid early by banks and platforms and sit in borrowings, with recourse to TARIL. If that were still counted as trade payables, reported debt would be less than half as large; because it is debt, ICICI Direct's and our net-debt figures include it.` },
    { exhibit: { type: 'table', title: 'FY26 items behind the headline (₹ crore)', head: ['Item', 'FY25', 'FY26', 'Note'], rows: [
      ['Provisions no longer required (other income)', '0.2', '24.7', 'AR FY26 note 37'],
      ['Sundry balances written back (other income)', '0.4', '7.1', 'AR FY26 note 37'],
      ['Interest income', '4.6', '17.0', 'Mostly on unused QIP money'],
      ['Subsidiaries\' combined PAT (their own accounts)', '~32', '~46', 'Board report; 51%-owned Transpares and Triveni Transtech included'],
      ['Minority interest', '2', '8', 'Screener'],
      ['Vendor financing inside borrowings (recourse)', '90.3', '249.7', 'AR FY26 notes 27(c) and 29'],
      ['Receivables incl. those due after a year', '806', '1,095', 'AR FY26 note 55; current only: 469 and 887'],
      ['ESOP expense', '–', '10.3', 'AR FY26 (options granted 1-Aug-2025)'],
      ['Cash from operations', n0(A.cfo[b - 1]), n0(A.cfo[b]), 'Screener (consolidated)'],
    ], source: 'AR FY26 (standalone note 37 for other income; consolidated other income ₹60.85 cr; Board report for subsidiaries); Screener.in' } },
    { callout: '**Accounting flag: AMBER.** The auditor\'s opinion is unmodified and nothing suggests manipulation, but the gap between profit and cash, the one-off write-backs, the reliance on related-party subsidiaries (two of them 51% owned), and the differences the auditor lists between the stock, debtor and creditor statements given to banks and the books (debtors ₹802 cr reported against ₹881 cr in the books at Jun-2025) mean reported EPS overstates distributable earnings today. The auditor is a mid-sized Ahmedabad firm (Manubhai & Shah LLP).' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: rup(`At Jun-2026 the promoter group (the Mamtora family) held ${D.ownership.categoriesPct.promoter}%, foreign investors ${D.ownership.categoriesPct.fii}%, domestic institutions ${D.ownership.categoriesPct.dii}% and the public ${D.ownership.categoriesPct.public}% across ${n0(D.ownership.shareholders)} shareholders. ${D.ownership.history}`) },
    { p: rup(`**Pledge.** 4.22 crore shares held by a director, 21.8% of the promoter holding and 14% of the company, are pledged to TARIL's own banks as extra security for its working-capital lines (AR FY26 note 29, at Mar-2026; aggregators show the same 21.84% for Jun-2026). The promoters have pledged them to support the company, not to borrow for themselves, but if TARIL got into trouble with its banks a large block of stock could be sold at the worst moment.`) },
    ...base.blocks,
    { callout: '**So what:** institutions that bought the QIP and the 2024 rally have largely sold; the free float is now held mostly by retail investors, which makes the stock volatile (−56% from the Jan-2025 peak; +49% from the Jan-2026 low of ₹232 to ₹345 in Jul-2026) and means a few results can move it a lot in either direction.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance is the weakest area: an open World Bank sanctions case, pledged promoter shares, management churn and missed guidance',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', rup(C.governance.promoter), 'Mixed: large stake, but a fifth of it is pledged'],
      ['World Bank sanctions case', rup(C.governance.worldBank), '**Negative: serious and unresolved**'],
      ['Board', rup(C.governance.board), 'Family-dominated executive team'],
      ['Management changes', rup(C.governance.kmp), 'Negative: a professional CEO lasted six months'],
      ['Pay', rup(C.governance.pay), 'Negative: unclear disclosure'],
      ['Guidance and disclosure', 'FY26 revenue and order-book guidance missed; FY27 guidance cut within three months; unfinished capacity presented as current; regular calls and presentations; no margins by product', 'Negative on credibility'],
      ['Capital allocation', 'Two equity raises (₹620 cr) in nine months; ~3% payout; ₹900-1,000 cr backward integration; 51% acquisitions', 'Mixed: growth-first'],
      ['Audit', rup(C.governance.auditor), 'Adequate; bank-statement differences to watch'],
    ], source: 'AR FY26 (Board report, remuneration annexure, notes, auditor\'s report annexure, corporate-governance report); Q3FY26, Q4FY26 and Q1FY27 calls; Cleary Gottlieb (13-Nov-2025), Business Today (11-Nov-2025) and Power Peak Digest (17-Nov-2025) on the World Bank case' } },
    { callout: '**Governance flag: RED.** The World Bank\'s sanctions office did not just list a paperwork breach: its notice, as reported by a law firm and the press, alleged improper payments to officials and cited senior-management involvement (we could not open the original notice). TARIL disputes this and the listing was withdrawn within days so that it could reply, so nothing is proven; but we found no outcome by 30-Sep-2026 and the annual report does not mention the case. The direct business at risk is small (management says no orders on World Bank projects; exports are ~4% of revenue). The wider risk is that other development banks, and some customers, follow a final debarment.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our FY28E EPS sits between ICICI Direct and Sushil Finance; our FY27 revenue is below management\'s guidance',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Other income', `${n0(A.otherIncome[b])} (incl. ~32 of write-backs)`, '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Finance cost', n0(A.interest[b]), '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}'],
      ['Net profit to owners', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n2(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates (forecast net profit is after a ~3.5% allowance for minorities, folded into the tax line)' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers that disclose estimates (₹)', head: ['Source (date)', 'FY27E', 'FY28E', 'FY29E', 'GAM FY28E vs'], rows: [
      ...withEps.map(s => [`${s.broker} (${X.sd(s.date)})`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100) >= 0 ? '+' : ''}${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      ['Nuvama (22-Apr-26), implied by its target', '–', '11.8', '–', `${Math.round((F.eps[1] / 11.8 - 1) * 100) >= 0 ? '+' : ''}${Math.round((F.eps[1] / 11.8 - 1) * 100)}%`],
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**', ''] },
    ], source: 'ICICI Direct (22-Jul-2026), Sushil Finance (22-Jun-2026); Nuvama implied = ₹295 target ÷ 25x (Business Today, 22-Apr-2026). ICICI Direct and Sushil compute EPS on profit before minorities (~3% higher than ours on the same profit).' } },
    { p: `Why we differ: (1) revenue +{{F.salesGrowth.0|pct}} in FY27E against the +25% guidance, because Q1 grew 8% and guidance has been missed before; then +{{F.salesGrowth.1|pct}} and +{{F.salesGrowth.2|pct}} as utilisation recovers, faster than Sushil (+17% / +19%) because the order book is 2.6x revenue; (2) margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}, close to ICICI Direct and Sushil, with half of the promised backward-integration gain; (3) finance cost rising to ₹{{F.interest.2|num}} cr, because working capital keeps absorbing cash; (4) no repeat of FY26's ₹32 cr of write-backs. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n2(A.eps[b])} to FY29E.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };
