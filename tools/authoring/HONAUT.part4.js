// Honeywell Automation India report, part 4: Q1FY27, earnings quality, ownership, governance, forecasts vs street.
const X = require('./HONAUT.ctx');
const { C, D, F, A, AS, n0, n1, b, SQ, QL, Q1, latest, epsCagr } = X;
const RP = C.relatedParty, MG = C.management, F26 = C.fy26, CTC = F26.costToComplete;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: flat revenue, a better margin, profit +21%',
  blocks: [
    { p: `Revenue ₹${n0(Q1.revenue)} cr (+${Q1.revenueYoY}% year on year, +${Q1.revenueQoQ}% on Q4), EBITDA ₹${Q1.ebitdaScreener} cr (${Q1.opm}% margin against ${Q1.opmPrior}% a year earlier), other income ₹${Q1.otherIncome} cr, PBT ₹${n1(Q1.pbt)} cr (+${Q1.pbtYoY}%), net profit ₹${n1(Q1.pat)} cr (+${Q1.patYoY}%), EPS ₹${Q1.eps}. Employee cost rose ${Q1.employeeYoY}% to ₹${n1(Q1.employeeCost)} cr; material cost fell to 59% of revenue (63% a year earlier, Screener). Results came out on 29-Jul-2026, the day of the AGM; the shares rose 7% intraday. HAIL gives no order intake, no call and no guidance each quarter, so the margin improvement cannot be split between lower loss provisions, mix and services.` },
    { exhibit: { type: 'table', title: 'What management said (AR FY26, filed 07-Jul-2026; AGM 29-Jul-2026)', head: ['Topic', 'Comment'], wide: [1], rows: [
      ['Growth aim', '"The company maintains its growth trajectory of targeting 2x GDP growth while balancing profit rate along with its portfolio mix" (Chairman)'],
      ['Parent', '"While the portfolio separation of Aerospace and Advanced materials did not have any significant impact on the companies\' operations, the company will benefit with the focused attention and synergies of the pure play automation behemoth" (MD)'],
      ['Domestic', 'Opportunities in infrastructure, energy transition, gigafactories, semiconductors, pharma, data centres; FY27 private demand may be "wait-and-watch" (MD&A)'],
      ['Exports', 'Workforce visa dynamics, tariffs and local-manufacturing preferences shape global demand; HAIL must stay "competitive in retaining fair share" (MD)'],
      ['Orders', `External order book +14.1% to ₹${n0(F26.orderBook)} cr (MD&A)`],
      ['Cash flow', `Operating cash flow ₹${n1(F26.cfo)} cr, ${F26.cfoToPat}% of profit (MD)`],
    ], source: 'AR FY26 (Chairman\'s and MD\'s letters, MD&A)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: ~₹1,150-1,200 cr for five quarters', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly net profit: higher since Q4FY26', unit: 'Net profit (₹ crore)', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in (Q3FY26 after the labour-code charge)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: cash-backed profits; project accounting and transfer pricing are the judgement areas',
  blocks: [
    { p: `Cash from operations was ₹${n0(A.cfo[b])} cr in FY26 (${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit) and ₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr over FY22-26 against ₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr of profit; deposit interest (₹${n1(F26.treasury.interestIncome)} cr in FY26) sits in investing cash flow, so operating cash covers the operating profit well. ₹${n0(F26.overTime)} cr of revenue (81%) is recognised over time on estimated costs to complete; the auditor (Walker Chandiok, from FY26) gave a clean opinion. Bad debts and impairments were ₹${n1(F26.badDebts)} cr (₹${n1(F26.badDebtsFY25)} cr in FY25) and warranty cost jumped to ₹${n1(F26.warranty)} cr from ₹${n1(F26.warrantyFY25)} cr.` },
    { p: `**Provisions for loss-making contracts**: additions ₹${n1(CTC.additions)} cr, utilised ₹${n1(CTC.utilised)} cr, reversed ₹${n1(CTC.reversed)} cr in FY26, closing ₹${n1(CTC.closing)} cr (AR note 35). This is honest accounting (losses booked when foreseen) but it shows the problem was not one-off: FY26 additions were higher than FY25's. **Related parties**: sales to Honeywell companies ₹${n0(RP.salesToGroup)} cr (~${RP.groupShareOfSales}% of revenue), purchases ₹${n0(RP.purchasesFromGroup)} cr, overhead allocations ₹${n1(RP.overheadAlloc)} cr; material ones are approved by shareholders each year (AGM 29-Jul-2026). ${F26.labourCode}.` },
    { callout: '**Accounting flag: GREEN**, with two judgement areas: cost-to-complete estimates on fixed-price projects, and arm\'s-length pricing on the 40% of revenue that comes from the parent group.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 Honeywell (through HAIL Mauritius) held ${D.ownership.categoriesPct.promoter}%, domestic institutions ${D.ownership.categoriesPct.dii}%, foreign investors ${D.ownership.categoriesPct.fii}% and the public ${D.ownership.categoriesPct.public}% across ${n0(D.ownership.shareholders)} shareholders. At Mar-2026 mutual funds held ${D.ownership.categoriesMar26.mutualFunds}%, insurers ${D.ownership.categoriesMar26.insurance}% and resident individuals ${D.ownership.categoriesMar26.residentIndividuals}% (AR FY26). The free float is 25%, and the share price (₹33,460) keeps retail participation small. Honeywell received ₹${n1(C.fy26.dividendToParent)} cr of dividends in FY26.` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a quiet, well-run subsidiary with a new CFO and a parent in transition',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'Honeywell 75% throughout our data; three Honeywell nominees on a six-member board', 'Positive: technology and global projects; parent priorities rule'],
      ['Management', `MD ${MG.md}. CFO ${MG.cfo}`, 'Two leadership changes in two years'],
      ['Board', `Chair ${MG.chair}; independents: Dr. Ganesh Natarajan, Neera Saggi`, 'Minimum independence (2 of 6)'],
      ['Capital allocation', 'Capex <1% of revenue; payout 16-23%; ₹3,806 cr idle in deposits; no buybacks', 'Weak: cash dilutes ROE'],
      ['Related parties', 'Sales to group ~40% of revenue; overhead allocations ₹158 cr; annual shareholder approval of limits', 'Watch'],
      ['Disclosure', 'No earnings calls, no order intake, no business-line data; AGM is the only Q&A', 'Poor'],
      ['Audit', MG.auditor, 'Neutral'],
    ], source: 'AR FY26 and AGM notice' } },
  ],
};

const SB = latest.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our FY28E EPS sits between the two brokers: a margin recovery, but no return to FY21',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Other income (deposit interest)', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Net profit', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'FY28E EPS: GAM vs brokers (₹; broker EPS implied from the multiples quoted in press reports)', head: ['Source (date)', 'FY28E', 'GAM FY28E vs'], rows: [
      ...SB.map(s => [`${s.broker} (${s.date})`, n0(s.eps.FY28E), `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.1|num}}**', ''] },
    ], source: 'JM Financial and Antique via Trade Brains (21-May-2026) and Univest; JM implied from "34x FY28E" at ₹35,140; Antique from ₹34,369 ÷ 45x' } },
    { p: `Why: (1) revenue {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}}, below Antique's 13% CAGR for FY26-28, because Q1FY27 grew 1.8% and exports depend on Honeywell; (2) EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}, back to FY24 levels as loss provisions fade, above Antique's ~13% but well below what JM's EPS implies (JM's Nov-2025 note had 15.9% for FY28E); (3) other income at ~${AS.treasuryYield[0]}% on growing net cash. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n0(A.eps[b])}.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };
