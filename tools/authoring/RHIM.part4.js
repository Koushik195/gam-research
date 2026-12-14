// RHI Magnesita India report, part 4: Q1FY27 and guidance, earnings quality, ownership, related parties, governance, forecasts.
const X = require('./RHIM.ctx');
const { C, D, F, A, AS, BL, n0, n1, pc, b, SQ, QL, latest, epsCagr, epsCore, epsRep, EXC, WSH } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const q = C.q1fy27, g = C.guidance, RP = C.relatedParties, GV = C.governance;
const mn = latest.find(s => s.broker === 'Monarch Networth');

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: profit up 83% on price, while tonnes fell 6%',
  blocks: [
    { p: `Revenue was ₹${n0(q.revenue)} cr (+6%). EBITDA before other income was ₹${n0(q.ebitdaScreener)} cr, a ${q.marginScreener}% margin against 10.6% a year earlier. On the company's measure, which adds ₹${q.otherIncome} cr of other income, it was ${q.marginCompany}%. Net profit was ₹${q.pat} cr (+83%), EPS ₹${q.eps}, with no exceptional items. Monarch Networth had expected ₹50 cr of profit. Shipments fell to ${q.volumeKt} kt (${pc(q.volumeGrowth)}); realisation rose ${q.realisationGrowth}%. Management put the gain down to surcharges, a better mix (iron-making and flow control) and cost savings.` },
    { exhibit: { type: 'table', title: 'What management has promised for FY27', head: ['Item', 'Guidance', 'Our view'], wide: [1, 2], rows: [
      ['EBITDA margin', g.margin, 'We use {{F.ebitdaMargin.0|pct}} before other income, about 13.4% on their basis'],
      ['Volume', g.volume, 'We use +3.5%; Q1 was −6%'],
      ['Capex', rup(g.capex), '₹130 cr'],
      ['Projects', g.projects, 'Part of the coke-oven work is in our H2 volume'],
      ['Recycling venture', rup(g.minpro), 'In FY28-29E margins, small'],
    ], source: 'Q4FY26 call (30-May-2026); Q1FY27 call (12-Aug-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: around ₹1,000 cr', unit: '₹ crore', x: QL, series: [{ name: 'Revenue', values: SQ.map(s => s.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly EBITDA swings by half from quarter to quarter', unit: '₹ crore, before other income', x: QL, series: [{ name: 'EBITDA', values: SQ.map(s => s.opEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { callout: 'One good quarter is not a trend. Q3FY26 also reached 13%, and the next quarter fell to 9%. The Q2 and Q3 margins matter more than Q1.' },
  ],
};

const Y = [2022, 2023, 2024, 2025, 2026];
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: cash is good, but "one-off" charges have come three times in four years',
  blocks: [
    { exhibit: { type: 'table', title: 'From reported EPS to the EPS we value on (₹ per share)', head: ['', ...Y.map(y => 'FY' + (y - 2000))], rows: [
      ['Reported EPS (accounts)', '16.7', '−27.9', '−4.9', '9.8', '−18.5'],
      ['Goodwill impairment (₹ cr)', ...Y.map(y => (EXC[y] ? n0(EXC[y]) : '–'))],
      ['Average shares (cr)', '16.10', ...Y.slice(1).map(y => (WSH[y] || 20.65).toFixed(2))],
      { hl: true, cells: ['**EPS before exceptional items**', ...Y.map(y => `**${n1(epsCore[y])}**`)] },
    ], source: 'Annual reports FY22-26; GAM Research. The accounts show no tax relief on the impairments, so the full charge is added back' } },
    { p: `**Why we value on EPS before the charges.** Goodwill write-offs take no cash and do not repeat in the same form: the Dalmia goodwill is now zero. Our forecasts carry none. But a reader should also see the reported figures, so the valuation section shows what the multiple would be on those.` },
    { exhibit: { type: 'table', title: 'What we checked', head: ['Point', 'Finding', 'View'], wide: [1], rows: [
      ['Cash against profit', `FY24-26 operating cash flow ₹${n0(A.cfo.slice(b - 2).reduce((s, v) => s + v, 0))} cr against ₹${n0([2024, 2025, 2026].reduce((s, y) => s + epsCore[y] * (WSH[y] || 20.65), 0))} cr of profit before impairments`, 'Good'],
      ['Remaining goodwill', '₹324 cr, of which ₹311 cr is Hi-Tech, tested against the whole listed company; the CFO says there is "enough headroom"', 'Watch'],
      ['Bought intangibles', '₹932 cr of customer relationships and similar, written off at ~₹84 cr a year: about ₹3 a share after tax that is not a cash cost', 'Profit understates cash earnings'],
      ['Other income in FY26', '₹28.6 cr, of which ₹20 cr came from closing old Dalmia agreements', 'Not repeated in our numbers'],
      ['Company "adjusted EBITDA"', 'Includes other income, which added 0.7-0.9 points of margin', 'We use EBITDA before other income'],
      ['Supplier finance', '₹64 cr under a scheme started in October 2025, shown in borrowings', 'Fairly presented'],
      ['Performance bonuses', '₹87 cr of FY26 revenue was performance bonus, paid late and depending on how well linings last (₹84 cr in FY25)', 'Adds to quarterly swings'],
      ['Auditor\'s focus', 'Goodwill impairment and revenue recognition were key audit matters; the opinion was unqualified', 'Neutral'],
    ], source: 'AR FY26 (notes 12 and 28(c), other-income and revenue notes, auditor\'s report); Q1FY27 call; GAM Research' } },
    { callout: '**Accounting flag: AMBER.** The cash flow supports the profits. But reported profit has been a loss in three of the last four years, and management called an earlier charge a one-timer before taking a larger one.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: rup(`At June 2026 the promoter group held ${D.ownership.categoriesPct.promoter}%, foreign investors ${D.ownership.categoriesPct.fii}%, domestic institutions ${D.ownership.categoriesPct.dii}% and the public ${D.ownership.categoriesPct.public}%, across ${n0(D.ownership.shareholders)} shareholders. ${D.ownership.named}`) },
    ...base.blocks,
    { p: `**The September block sale.** On 22 September 2026 Dalmia Bharat Refractories sold 2.29 cr shares (11.11%) at ₹360, for ₹826 cr. Its holding fell from 12.54% to 1.43%. SBI Mutual Fund took 1.66 cr shares (8.07%); Bandhan and Nippon India mutual funds and ChrysCapital's Clarus Capital also bought (Upstox, 23-Sep-2026). In our view this is mildly good: a known seller has gone, and long-term funds took the shares. But the seller of the business chose to take ₹360 for shares it had accepted at ₹632.50.` },
  ],
});

const related = {
  id: 'related', nav: 'Dealings with the parent', kicker: 'Related parties', title: 'Dealings with the parent: useful and large, but the pricing terms are not disclosed',
  blocks: [
    { p: rup(`RHIM buys products from its parent group, sells some back, and pays it for technology, trademarks and IT. Purchases, royalty, IT and commission came to about Rs515 cr in FY26, some 14% of operating costs. The company states that all of these were ${RP.wording.replace(/^"|"$/g, '"').replace('All related party transactions entered during the year were ', '')} (AR FY26 note 36).`) },
    { exhibit: { type: 'table', title: 'Transactions with the RHI Magnesita group (₹ crore)', head: ['Item', 'FY26', 'FY25'], rows: RP.rows.map(([t, a, c]) => [rup(t), a >= 100 ? n0(a) : n1(a), c == null ? 'n.a.' : c >= 100 ? n0(c) : n1(c)]), source: 'AR FY26 note 36 (PDF pp.299-304)' } },
    { pair: [
      { type: 'column', title: 'IT and royalty charges: up 40% in a year', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'IT and software', values: [29.6, 51.0], fmt: 'n1' }, { name: 'Royalty', values: [31.9, 35.1], fmt: 'n1' }], labels: 'all', source: 'AR FY26 note 36' },
      { type: 'column', title: 'Buying and selling with the group roughly balance', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Bought from the group', values: [392, 404], fmt: 'num' }, { name: 'Sold to the group', values: [339, 352], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 36' },
    ] },
    { p: `In June 2026 shareholders approved the larger dealings with RHI Magnesita GmbH by postal ballot, as the listing rules require (AR FY26). The annual report does not give the royalty rate or the pricing formula, so an outside investor cannot check the terms.` },
    { callout: '**So what:** the royalty (0.9% of revenue) is modest for access to the world leader\'s technology. The item to watch is IT charges, which rose 72% in one year to ₹51 cr, equal to about 11% of EBITDA.' },
  ],
};

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: no red flags found, but a new CEO, a new auditor and a costly deal to live down',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Controlling owner', 'RHI Magnesita group, 56.07%, unchanged since 2023; paid ₹716.83 a share for new stock in June 2023', 'Positive: committed, and has lost money alongside'],
      ['New chief executive', rup(GV.ceo.fact), 'Neutral: customer-side experience is useful; strategy not yet set out'],
      ['Auditor', rup(`${GV.auditor.fact}. The annual report says this was "primarily on account of a change in the audit firm at the Group level", and that the audit committee confirmed no other concerns were raised`), 'Neutral: mid-term exits deserve attention, but the parent changed auditors too and the term was due to end in 2027'],
      ['Capital allocation', 'The 2023 Dalmia deal: 54% of the price written off in four years', 'Negative'],
      ['Guidance', 'Margin guidance missed in FY25 and FY26; FY24 impairment described as a one-timer', 'Negative'],
      ['Related parties', 'About 14% of costs; described as arm\'s length; pricing terms not disclosed', 'Watch'],
      ['Whistle-blower complaints', '12 received in FY26; 2 unresolved at March 2026 (AR FY26)', 'Neutral'],
      ['Disclosure', 'Tonnes, price and production every quarter; only one segment, no profit by product or customer industry', 'Mixed'],
    ], source: 'AR FY26 (PDF pp.129-134, 168, 299-304); Q4FY24, Q2FY26 and Q1FY27 calls' } },
    { callout: '**Governance flag: AMBER.** We found nothing that suggests wrongdoing. The flag reflects poor deal-making, missed guidance, two senior changes in one quarter (CEO and auditor) and dependence on the parent\'s terms.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: below the street, because we give less credit for margins`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Shipments (kt)', '523', ...F.years.map(y => n0(BL[y].volumeKt))],
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA (before other income)', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Depreciation and amortisation', n0(A.dep[b]), ...F.dep.map(n0)],
      ['Other income', '29', ...F.otherIncome.map(n0)],
      ['Net profit (FY26: before impairment)', '173', '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹; FY26 before impairment)**', `**${epsCore[2026].toFixed(1)}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Annual report FY26; Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'GAM against Monarch Networth', head: ['', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['EPS: Monarch Networth (₹)', ...F.years.map(y => n1(mn.eps[y]))],
      ['EPS: GAM (₹)', '{{F.eps.0|n2}}', '{{F.eps.1|n2}}', '{{F.eps.2|n2}}'],
      { hl: true, cells: ['**GAM vs Monarch**', ...F.years.map((y, i) => `**${pc((F.eps[i] / mn.eps[y] - 1) * 100)}**`)] },
      ['EBITDA margin: Monarch / GAM', ...F.years.map((y, i) => `${n1(mn.ebitda[y] / mn.sales[y] * 100)}% / ${n1(AS.ebitdaMargin[i])}%`)],
    ], source: 'Monarch Networth (13-Aug-2026); GAM estimates. Nuvama\'s EPS is not published in the report we could read' } },
    { p: `EPS grows about ${Math.round(epsCagr)}% a year from FY26's ₹${n1(epsCore[2026])} to FY29E. That looks fast, but it starts from a low base: FY29E EPS of ₹${n1(F.eps[2])} is only ${Math.round((F.eps[2] / 16.71 - 1) * 100)}% above FY22's ₹16.7, seven years earlier. Of the rise in EBITDA to FY29E, roughly ${Math.round((F.sales[2] - A.sales[b]) * A.ebitdaMargin[b] / 100 / (F.ebitda[2] - A.ebitda[b]) * 100)}% comes from more sales and the rest from a better margin.` },
  ],
};

module.exports = { q1, quality, ownership, related, governance, forecasts };
