// Schneider Electric Infrastructure report, part 3: orders and backlog, the margin squeeze, the parent, the moat scorecard.
const X = require('./SCHNEIDER.ctx');
const { C, D, A, F, n0, n1, b, SA, SQ, Q1, FY26, rup } = X;
const G = FY26.groupCharges, G0 = FY26.groupChargesPrev, gsum = o => o.trademark + o.dataManagement + o.managementSupport + o.sharedServices;

const orders = {
  id: 'orders', nav: 'Orders & backlog', kicker: 'Orders', title: 'Orders: +27% in FY26 and a record Q1FY27, but the backlog is still only ~8 months of revenue',
  blocks: [
    { p: `Orders were ~₹2,375 cr in FY24 (derived), ₹2,693 cr in FY25 (+13%) and ₹${n0(FY26.orders)} cr in FY26 (+27%); Q1FY27 brought a record ₹${n0(Q1.orders)} cr, flat on a strong Q1FY26 but up sharply on Q4FY26, when management turned down orders without price protection. The backlog rose to ₹${n0(FY26.orderBook)} cr at Mar-2026 (+50%) and ~₹${n0(Q1.orderBook)} cr at Jun-2026 (+33%). Even so, it is ~${n1(Q1.orderBook / A.sales[b] * 12)} months of FY26 revenue: most of the business is products turned in weeks or months, so revenue depends on orders booked during the year, not on a long backlog. Revenue also lagged orders: in Q4FY26 customers deferred 10-12% of deliveries (MD), and in FY26 revenue grew 10% against orders +27%.` },
    { pair: [
      { type: 'column', title: 'Order backlog at period end', unit: '₹ crore (Mar-25 and Jun-25 derived)', x: SQ.filter(q => q.orderBookEnd).map(q => q.q), series: [{ name: 'Backlog', values: SQ.filter(q => q.orderBookEnd).map(q => q.orderBookEnd), fmt: 'num' }], labels: 'all', source: 'Company calls; GAM derivations from stated growth' },
      { type: 'column', title: 'Book-to-bill above 1 in five of the last six quarters', unit: 'Orders ÷ revenue (x)', x: SQ.filter(q => q.orders).map(q => q.q), series: [{ name: 'Book-to-bill', values: SQ.filter(q => q.orders).map(q => Math.round(q.orders / q.rev * 100) / 100), fmt: 'n2' }], labels: 'all', source: 'Company calls; Screener.in; GAM' },
    ] },
    { callout: `**What we take from it:** the order book supports our revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} (FY27-29E), with capacity arriving in calendar 2027. We stay below the street on revenue because FY26 showed conversion lags and because management has stopped taking orders it cannot price.` },
  ],
};

const margins = {
  id: 'margins', nav: 'The margin squeeze', kicker: 'Margins', title: 'Why the margin fell from 17% to 5% in two quarters, and what it takes to recover',
  blocks: [
    { p: `Gross margin (company) was 39.1% in FY25, 37.5% in FY26, 36.6% in Q4FY26 and about 36% in Q1FY27 (down ~2.7 points year on year, Goldman Sachs). Management gives four reasons. (1) **Metals:** copper and aluminium rose 30%+ and steel ~10% in FY26 (Q4 call); orders booked before Dec-2025 were at firm prices with ~6-month execution, and only 20-25% of contracts carry price-variation clauses; utility tenders often do not allow them. (2) **Rupee:** ~8% weaker in early FY27; imports are 10-15% of material cost, partly hedged by exports of a similar size. (3) **Mix:** low-margin modernisation projects grew faster than spares and maintenance contracts. (4) **Operating leverage:** fixed costs rise in April, and FY26 Q4 and FY27 Q1 revenue was flat to +5%, so EBITDA margin fell to 7.6% and 5.2% (Screener basis).` },
    { exhibit: { type: 'table', title: 'The margin bridge FY25 → FY26 → Q1FY27 (% of revenue)', head: ['', 'FY25', 'FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Gross margin (company)', '39.1', '37.5', '36.6', '~36'],
      ['Employee cost', '11.4', '11.6', '15.1', 'higher (April increments)'],
      ['Other expenses (incl. group charges)', '12.2', '12.4', '13.0', 'higher (FX on group recharges)'],
      ['Operating EBITDA (company, incl. other income)', '15.4', '13.4', '8.4', 'n.d.'],
      { hl: true, cells: ['**EBITDA (Screener, excl. other income)**', `**${A.ebitdaMargin[b - 1].toFixed(1)}**`, `**${A.ebitdaMargin[b].toFixed(1)}**`, '**7.6**', `**${Q1.ebitdaPct}**`] },
    ], source: 'Q4FY26 presentation (FY and Q4 P&L slides); Q1FY27 call; Goldman Sachs (17-Aug-2026); Screener.in' } },
    { callout: '**What has to happen:** legacy fixed-price orders (booked before Dec-2025) run off, price increases taken in Q1FY27 stick, and metal prices stop rising. We assume that, and model ~12% for Q2-Q4FY27 and {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY28-29E. The risk is that the 20-25% share of price-protected contracts does not change because utility tenders do not allow it.' },
  ],
};

const parent = {
  id: 'parent', nav: 'The parent', kicker: 'Schneider Electric and the minority', title: `The parent charges ~₹${n1(gsum(G))} cr a year, funds the balance sheet and supplies the technology`,
  blocks: [
    { exhibit: { type: 'table', title: 'What the company pays the Schneider group (₹ crore)', head: ['Item', 'FY25', 'FY26', 'Change'], rows: [
      ['Trademark fees', n1(G0.trademark), n1(G.trademark), `${Math.round((G.trademark / G0.trademark - 1) * 100)}%`],
      ['Data management charges', n1(G0.dataManagement), n1(G.dataManagement), `${Math.round((G.dataManagement / G0.dataManagement - 1) * 100)}%`],
      ['Management support charges', n1(G0.managementSupport), n1(G.managementSupport), `+${Math.round((G.managementSupport / G0.managementSupport - 1) * 100)}%`],
      ['Shared services costs', n1(G0.sharedServices), n1(G.sharedServices), `+${Math.round((G.sharedServices / G0.sharedServices - 1) * 100)}%`],
      { hl: true, cells: ['**Total (other expenses)**', `**${n1(gsum(G0))}**`, `**${n1(gsum(G))}**`, `**+${Math.round((gsum(G) / gsum(G0) - 1) * 100)}%** (revenue +10%)`] },
      ['as % of revenue', `${n1(gsum(G0) / 2636.7 * 100)}%`, `${n1(gsum(G) / FY26.revenue * 100)}%`, ''],
      ['Royalty', n1(G0.royalty), n1(G.royalty), ''],
    ], source: 'AR FY26 note 27 (other expenses); management support and shared services are group recharges, not all of which are separately described' } },
    { p: rup(`Other links: ${C.governance.rpt}. ${C.governance.cashPool}. Funding: Rs242 cr ICD and Rs201 cr of 8% preference shares from group companies (AR note 12). The promoter group holds exactly 75%, the most allowed under minimum public shareholding rules, so it cannot buy more shares without a delisting or a merger.`) },
    { callout: '**So what:** the parent is both the reason the company exists (brand, technology, export channel) and the largest claim on its gross profit. Group charges grew 17% in FY26 against revenue +10%, and management support charges nearly doubled. Minority shareholders have had no dividend; the value they hold is a claim on future profit after these charges.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat scorecard', title: 'A strong brand and range in a crowded market: no moat that shows in the margin',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Score', 'Evidence'], wide: [2], rows: D.moat.map(r => r.map(rup)), source: 'GAM Research based on company filings and calls' } },
    { callout: '**Verdict:** no economic moat. The Schneider name and digital range win specifications in data centres and private industry, but most volume is sold in competitive tenders, the best margin in the company\'s history is 14.5%, and the company lost 1.6 points of gross margin in one year of metal inflation. Returns are good today (ROCE 30% in FY26) because the asset base is small, not because pricing is protected.' },
  ],
};

module.exports = { orders, margins, parent, moat };
