// Thermax report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./THERMAX.ctx');
const { C, D, F, A, AS, n0, n1, b, SQ, QL, Q1, latest, epsCagr } = X;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: profit down 86% on one project; orders and backlog still growing',
  blocks: [
    { p: `Revenue ₹${n0(Q1.revenue)} cr (+${n1(Q1.revenueGrowth)}%), EBITDA ₹${n0(Q1.ebitda)} cr (${n1(Q1.ebitdaMargin)}%, against ${n1(Q1.ebitdaMarginPrior)}% a year earlier), profit before tax ₹${n0(Q1.pbt)} cr (₹${n0(Q1.pbtPrior)} cr), group profit ₹${n0(Q1.pat)} cr and owners' profit ₹${n1(Q1.patOwners)} cr, EPS ₹${Q1.eps}. The tax rate was ${Q1.taxRate}% because loss-making subsidiaries earn no tax credit. What went wrong (Q1FY27 call): a ₹${Q1.costOverrun} cr increase in the cost to complete the NRL project; ~₹${Q1.unshipped} cr of finished goods not shipped (Gulf freight); ~₹${Q1.commodityHit} cr of commodity inflation; a ₹${Q1.fepLoss} cr FEPL loss; ~₹${Q1.bioCngIdle} cr of idle Bio-CNG team cost; and no repeat of the ₹${Q1.psiPriorYear} cr state incentive (PSI) booked in Q1FY26 (ICICI Securities). Brokers called it a big miss (MOSL expected ₹110 cr of profit, PL ₹124 cr). Orders were ₹${n0(Q1.orderIntake)} cr (+${Q1.orderIntakeGrowth}%), the backlog ₹${n0(Q1.orderBook)} cr (+${Q1.orderBookGrowth}%).` },
    { exhibit: { type: 'table', title: 'What management said (Jul-2026 and May-2026 calls)', head: ['Topic', 'Comment'], wide: [1], rows: [
      ['Legacy projects', '"This is the last year we would have any exposure to those"; NRL slips into Q1FY28 but costs are absorbed; FGD: one plant handed over, one in Q2, the last in Q4FY27'],
      ['Rest of FY27', 'Q2, Q3 and Q4 "each one now should be a significant improvement over last year"; two or three quarters above ₹3,000 cr of revenue; US data-centre shipment recognised in Q3'],
      ['Orders', 'Expects FY27 orders above FY26 (₹13,871 cr): a second supercritical boiler, Africa and Middle East projects, two US data-centre cooling wins in Q3-Q4'],
      ['Margins', 'Industrial Infra: "line of sight to taking that business to 10% and beyond"; Chemicals double-digit EBITDA; Products margin pressure in Q2, recovery in H2'],
      ['FEPL', '"Not the right business for Thermax"; a partner to take "substantial majority" in FY27'],
      ['Capex', '~₹250 cr in FY27 for the core (regular ₹100-150 cr plus boiler and cooling lines; Q4FY26 call)'],
      ['Disclosure', 'Board members asked for early profit warnings; management "looking at very strongly" (no commitment)'],
    ], source: 'Q1FY27 call (31-Jul-2026); Q4FY26 call (8-May-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: Q4 is always the biggest', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Owners\' profit by quarter', unit: 'Net profit, owners (₹ crore)', x: QL, series: [{ name: 'Profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in (THERMAX.patch.js)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: conservative loss accounting, but too many surprises; watch the one-offs and the incentives',
  blocks: [
    { exhibit: { type: 'table', title: 'Exceptional items (consolidated, ₹ crore, pre-tax)', head: ['Year', 'Net gain', 'What it was', 'Source'], wide: [2], rows: C.exceptional.map(([y, v, t, s]) => [y, n0(v), t.replace(/Rs ?(?=\d)/g, '₹'), `${C.src[s].what}`]), source: 'Annual reports FY24 and FY26' } },
    { p: `Three points. (1) **Loss contracts are provided in full when seen** (Ind AS 115): the whole expected loss on NRL is booked as soon as it is estimated, so Q1FY27 carries the next four quarters' losses (Q1FY27 call). That is prudent, but it also means estimates were wrong twice on the same project. (2) **Incentives and one-offs flatter some periods:** a state package-scheme incentive (₹${Q1.psiPriorYear} cr in Q1FY26) runs only to the FY27-28 cycle (Q4FY26 call), and the FY24 and FY26 exceptional gains sit in Screener's other income. (3) **Cash conversion is lumpy:** operating cash flow was ₹${n0(A.cfo[b - 2])} cr in FY24, ₹${n0(A.cfo[b - 1])} cr in FY25 and ₹${n0(A.cfo[b])} cr in FY26 (${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit), driven by customer advances. The auditor is Price Waterhouse Chartered Accountants LLP, appointed in 2025 for five years.` },
    { callout: '**Accounting flag: AMBER.** The accounting itself looks conservative; the problem is forecasting. Profit has missed management\'s own guidance and brokers\' estimates repeatedly, so we haircut the street\'s margin path.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 promoters held ${D.ownership.categoriesPct.promoter}% (RDA Holdings, the Bhathena-Aga family company, ${C.ownershipMar26.rda}% at Mar-2026), foreign investors ${D.ownership.categoriesPct.fii}%, domestic institutions ${D.ownership.categoriesPct.dii}%, the public ${D.ownership.categoriesPct.public}% and others ${D.ownership.categoriesPct.others}% across ${n0(D.ownership.shareholders)} shareholders. The "others" are Thermax's 73 employee welfare trusts and its ESOP trust, which together hold 65.1 lakh shares (${C.ownershipMar26.trusts}%); Thermax counts them as treasury shares, so its reported EPS (₹63.95 in FY26) is ~6% higher than Screener's (₹60.47). Promoter holding has not changed in a decade and nothing is pledged.` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a steady family promoter and a strong board; execution, not integrity, is the issue',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'Bhathena-Aga family via RDA Holdings (54%); Chairperson Meher Pudumjee', 'Positive: long-term, no pledges'],
      ['Management', `${C.management.ceo}; ${C.management.cfo}. MD pay ${C.management.mdPayToMedian}x the median employee (FY26)`, 'Mixed: candid on mistakes, weak on forecasting'],
      ['Board', `Independent directors include ${C.management.independents}`, 'Positive'],
      ['Capital allocation', 'Green Solutions build-out (₹3,400 cr of assets) at ~zero return; FEPL now to be sold down; dividends 26-33% of profit', 'Mixed'],
      ['Disclosure', 'Segment data, project-execution profile (first shared in Q1FY27), order book by sector; no guidance and no profit warnings', 'Adequate'],
      ['Audit', C.management.auditor, 'Neutral'],
    ], source: 'AR FY26; Q1FY27 call and presentation' } },
  ],
};

const SB = latest.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our FY28E EPS is ~19% below MOSL and ICICI Securities and 6% below PL',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Other income', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Interest', n0(A.interest[b]), '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}'],
      ['Net profit (owners)', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹, 11.92 cr shares)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers that disclose estimates (₹, on 11.92 cr shares)', head: ['Source (date)', 'FY27E', 'FY28E', 'FY29E', 'GAM FY28E vs'], rows: [
      ...SB.map(s => [`${s.broker} (${s.date})${s.epsNote ? ', converted' : ''}`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**', ''] },
    ], source: 'ICICI Securities (31-Jul-2026; Rs53.2/93.4 on 11.27 cr shares, converted), MOSL (1-Aug-2026), PL (1-Aug-2026)' } },
    { p: `Why we are lower than MOSL and ICICI Securities: (1) EBITDA margin {{F.ebitdaMargin.1|pct}} in FY28E against their 10.5%, because Thermax has not yet delivered a year above 9.6% and steel, freight and styrene costs rose in 2026; (2) revenue growth of 13-16% a year, a little below MOSL's 19% CAGR, as the large boiler orders run over 40-45 months; (3) Green Solutions interest and depreciation keep rising until FEPL is sold down. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n1(A.eps[b])} to FY29E, mostly in FY28E when the legacy losses stop.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };
