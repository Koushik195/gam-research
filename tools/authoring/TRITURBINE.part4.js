// Triveni Turbine report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance, forecasts vs street.
const X = require('./TRITURBINE.ctx');
const { C, D, F, A, n0, n1, b, SQ, QL, Q1, latest, epsCagr, epsCagrAdj, epsAdj26 } = X;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +19%, profit −21%; management promises a back-ended year',
  blocks: [
    { p: `Revenue ₹${n0(Q1.revenue)} cr (+${n1(Q1.revenueGrowth)}%; domestic +27%, exports +11%), EBITDA ₹${n0(Q1.ebitdaScreener)} cr (${n1(Q1.ebitdaMarginScreener)}% against ${n1(Q1.ebitdaMarginScreenerPrior)}%; Triveni's own EBITDA including other income ${n1(Q1.ebitdaMarginCompany)}% against ${n1(Q1.ebitdaMarginCompanyPrior)}%), gross margin ${Q1.grossMargin}% (${Q1.grossMarginPrior}%), profit before tax ₹${n0(Q1.pbt)} cr (₹${n0(Q1.pbtPrior)} cr), net profit ₹${n1(Q1.pat)} cr (₹${n1(Q1.patPrior)} cr), EPS ₹${Q1.eps}. Other income (₹${n0(Q1.otherIncome)} cr) held up PBT. Why (Q1FY27 call): orders taken a year earlier at lower margins, a domestic-heavy mix, ~40% of the remaining ₹175 cr NTPC CO2-storage order executed at near-zero margin, export dispatches deferred by freight, and a loss in the US subsidiary. Orders ₹${n0(Q1.orderBooking)} cr (+6%); order book ₹${n0(Q1.orderBook)} cr (+5%).` },
    { exhibit: { type: 'table', title: 'What management said (May-2026 and Aug-2026 calls)', head: ['Topic', 'Comment'], wide: [1], rows: C.guidance.map(([t, c]) => [t, c.replace(/Rs ?(?=\d)/g, '₹')]).concat([
      ['NTPC CO2 storage', 'Strategic technology-validation order with Energy Dome technology, taken "at negligible and near zero margins"; commissioning by end-Q2 or early-Q3FY27'],
      ['Working capital', 'Receivables fell in Q1FY27 and working capital turned negative again; cash rose (Q1FY27 call)'],
    ]), source: 'Q4FY26 call (22-May-2026); Q1FY27 call (17-Aug-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: Q4 is the biggest, Q1 the smallest', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Net profit by quarter: Q1FY27 the lowest in nine quarters', unit: 'Net profit (₹ crore)', x: QL, series: [{ name: 'Profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts and real cash, with one big one-off in FY22 and rising receivables',
  blocks: [
    { exhibit: { type: 'table', title: 'Exceptional items (consolidated, ₹ crore, pre-tax)', head: ['Year', 'Amount', 'What it was', 'Source'], wide: [2], rows: C.exceptional.map(([y, v, t, s]) => [y, n1(v), t.replace(/Rs ?(?=\d)/g, '₹'), `${C.src[s].what}`]), source: 'Annual reports FY22 and FY26' } },
    { p: `Four points. (1) **One-offs are identified and small except FY22:** the GE settlement added ~₹4.6 a share to FY22 EPS; we strip it when we talk about growth (FY26 adjusted EPS ₹${n1(epsAdj26)} before the labour-code charge). (2) **Revenue recognition:** product revenue is mostly recognised on dispatch; one turnkey project is on percentage of completion, which lifted other current assets from ₹54 cr to ₹210 cr at Mar-2026, mainly unbilled revenue to be billed after year end (AR FY26 MD&A). (3) **Cash conversion fell:** cash from operations was ₹${n0(A.cfo[b - 2])} cr in FY24, ₹${n0(A.cfo[b - 1])} cr in FY25 and ₹${n0(A.cfo[b])} cr in FY26 against profit of ₹${n0(A.pat[b])} cr, because receivables rose from ₹363 cr to ₹639 cr (84 days); management says this reversed in Q1FY27. (4) **Mark-to-market:** hedging losses on the rupee (~₹8.5 cr in Q4FY26) can recur (Q4FY26 call). Auditor: ${C.management.auditor}; no qualifications noted.` },
    { callout: '**Accounting flag: GREEN.** Simple business, conservative balance sheet, one-offs disclosed. The thing to watch is working capital, not the accounting.' },
  ],
};

const OM = C.ownershipMar26;
const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 promoters held ${D.ownership.categoriesPct.promoter}%, foreign investors ${D.ownership.categoriesPct.fii}%, domestic institutions ${D.ownership.categoriesPct.dii}% and the public ${D.ownership.categoriesPct.public}% across ${n0(D.ownership.shareholders)} shareholders; no pledges. The promoter stake is held by the Sawhney family (Mar-2026, AR FY26): ${OM.named.map(([n, p]) => `${n} ${p}%`).join(', ')}. Triveni Engineering, the family's sugar company, sold its 21.85% in Sep-2022 (about 10% to Rati Sawhney at ₹229 a share and 11.85% to institutions at ₹226.70), so the family holds Triveni Turbine directly. The largest outside holder at Mar-2026 was ICICI Prudential Energy Opportunities Fund (${OM.icicipruEnergy}%). Foreign holdings fell from 28.3% (Dec-2024) to ${D.ownership.categoriesPct.fii}% as domestic funds rose from 10.9% to ${D.ownership.categoriesPct.dii}%.` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a family-run, debt-free company with a capable board; pay is high and one vote was contested',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'Sawhney family 55.84%, no pledges; Triveni Engineering exited in 2022 at market prices', 'Positive'],
      ['Management', `${C.management.chair}; ${C.management.md}; ${C.management.ceo}; ${C.management.cfo}`, 'Positive: long record, candid on misses'],
      ['Pay', `Nikhil Sawhney ${C.management.payToMedian['Nikhil Sawhney']}x and Dhruv Sawhney ${C.management.payToMedian['Dhruv M. Sawhney']}x the median employee (${C.management.medianEmployeePay}); Nikhil Sawhney's re-appointment drew 15% votes against`, 'Mixed'],
      ['Board', C.management.board, 'Positive'],
      ['Capital allocation', 'Asset-light; ₹190 cr buyback (2022); dividends 36-43% of profit in FY25-26; small bolt-on (TSE, South Africa)', 'Positive'],
      ['Disclosure', 'Product/aftermarket and domestic/export splits of revenue, orders and order book every quarter; enquiry book half-yearly; no numeric guidance', 'Good'],
      ['Audit', C.management.auditor, 'Neutral'],
    ], source: 'AR FY26; Q1FY27 presentation and call' } },
  ],
};

const SB = latest.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our FY28E EPS is ${Math.round((1 - F.eps[1] / 16.2) * 100)}% below PL and ${Math.round((1 - F.eps[1] / 15.1) * 100)}% below MOSL`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Other income', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Net profit', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹, 31.79 cr shares)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers that disclose estimates (₹)', head: ['Source (date)', 'FY27E', 'FY28E', 'FY29E', 'GAM FY28E vs'], rows: [
      ...SB.map(s => [`${s.broker} (${s.date})${s.epsNote ? ', implied' : ''}`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**', ''] },
    ], source: 'PL (12-Aug-2026); MOSL (11-Aug-2026; EPS implied from its published P/Es at ₹601)' } },
    { p: `Why we are lower: (1) revenue growth of 11% / 17% / 15%, below MOSL's 18% CAGR, because order intake has been flat for five quarters and the product order book is shrinking; (2) EBITDA margin {{F.ebitdaMargin.1|pct}} in FY28E, a little below PL's 22.0%, as the FY25 peak (21.9%) came with an unusually high aftermarket share. EPS grows ~${Math.round(epsCagr)}% a year from FY26's reported ₹${n1(A.eps[b])} (~${Math.round(epsCagrAdj)}% from adjusted ₹${n1(epsAdj26)}) to FY29E, almost all of it in FY28-29E.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };
