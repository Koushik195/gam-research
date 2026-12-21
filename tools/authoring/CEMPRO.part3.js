// CEMPRO report, part 3: order book, dependence on the owner's group and related-party terms, competitive position.
const X = require('./CEMPRO.ctx');
const { C, D, n0, n1, pc, Q1, FY26, F, A, b, BL, YRS } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const OB = C.orderBook, R = FY26.related, B = FY26.balance, TC = FY26.topCustomers;
const SRC = 'Cemindia presentations (29-Apr, 29-Jul and 20-Aug-2026) and calls (30-Apr and 29-Jul-2026)';
const cover = Q1.orderBook / FY26.revenue, ALLY = ['FY26', ...YRS];
const share = y => Math.round(BL[y].adani / (BL[y].adani + BL[y].others) * 100);
const g = (k, y, prev) => pc((BL[y][k] / BL[prev][k] - 1) * 100);

const orders = {
  id: 'orders', nav: 'Order book', kicker: 'Orders', title: `Order book ₹${n0(Q1.orderBook)} cr: ${n1(cover)} years of revenue, most of it not yet started`,
  blocks: [
    { p: `The order book was ₹${n0(OB.history[3][1])} cr at March 2025, ₹${n0(OB.history[4][1])} cr at March 2026 and ₹${n0(Q1.orderBook)} cr at June 2026. Orders won were ₹${n0(OB.inflow.FY25)} cr in FY25, ₹${n0(OB.inflow.FY26)} cr in FY26 and ₹${n0(OB.inflow.Q1FY27)} cr in the first quarter of FY27 alone, with ₹${n0(Q1.ordersJuly)} cr more in July and ₹${n0(Q1.l1)} cr where it was the lowest bidder. The aim for FY27 is ₹${n0(Q1.guidance.orderInflow)} cr. CARE counts about ₹10,000 cr of the FY26 orders and about ₹6,000 cr of the Q1FY27 orders as coming from Adani group companies.` },
    { pair: [
      { type: 'column', title: `Order book: ₹${n0(OB.history[0][1])} cr (Mar-19) to ₹${n0(Q1.orderBook)} cr (Jun-26)`, unit: 'Order book (₹ crore)', x: OB.history.map(r => r[0]), series: [{ name: 'Order book', values: OB.history.map(r => r[1]), fmt: 'num' }], labels: 'all', source: 'Cemindia presentation (20-Aug-2026); AR FY26 for Mar-25' },
      { type: 'column', title: 'Orders won: Q1FY27 alone was more than all of FY25', unit: 'Order inflow (₹ crore)', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Order inflow', values: [OB.inflow.FY25, OB.inflow.FY26, OB.inflow.Q1FY27], fmt: 'num' }], labels: 'all', source: SRC },
    ] },
    { exhibit: { type: 'table', title: 'Large orders won in the last two quarters (₹ crore)', head: ['Order', 'Quarter', 'Value'], wide: [0], rows: [
      ...OB.q1Orders.map(o => [o[0], 'Q1FY27', n0(o[1])]), { hl: true, cells: ['**Q1FY27 total**', '', `**${n0(Q1.orderInflow)}**`] },
      ...OB.q4Orders.map(o => [o[0], 'Q4FY26', n0(o[1])]), { hl: true, cells: ['**Q4FY26 total**', '', `**${n0(OB.q4Orders.reduce((s, o) => s + o[1], 0))}**`] },
    ], source: 'Cemindia Q4FY26 and Q1FY27 presentations' } },
    { bullets: [
      `**Most of the book is new.** CARE says about 71% of it is under 20% complete. The managing director said in July 2026 that about ₹10,000-12,000 cr of orders (the Munger road, the Pune and Delhi metros, Morsagar) produced no revenue in Q1 and that Vadhvan port had "zero production"; he expects these to start from Q3FY27.`,
      `**What the annual report implies for FY27.** The FY26 accounts say 25-30% of the March 2026 order book (₹6,100-7,400 cr) is expected to become revenue in FY27. Guidance of 25% growth needs ₹12,576 cr, so ₹5,000 cr or more has to come from orders won during FY27. Q1's ₹${n0(Q1.orderInflow)} cr of orders makes that possible; the first quarter's 6% growth shows it has not begun.`,
      `**How we use the book.** We forecast revenue growth of {{F.salesGrowth.0|pct}} in FY27E, below guidance, and {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} in FY28-29E, when the new jobs are in full production. Revenue from July 2026 to March 2029 on our forecasts is about ₹${n0(F.sales[0] - Q1.revenue + F.sales[1] + F.sales[2])} cr, against a June 2026 book of ₹${n0(Q1.orderBook)} cr: about ₹${n0(F.sales[0] - Q1.revenue + F.sales[1] + F.sales[2] - Q1.orderBook)} cr has to come from orders not yet won, which is less than half of the FY27 order aim.`,
    ] },
  ],
};

const group = {
  id: 'segments', nav: 'Dependence on the Adani group', kicker: 'Group dependence', title: `The owner is the largest client: ${n1(R.revenueAdaniPct)}% of FY26 revenue, ${Q1.adaniSharePct}% of the order book, ${Math.round(R.receivablesAdani / B.tradeReceivables * 100)}% of receivables`,
  blocks: [
    { p: `Adani group companies became related parties on 28-May-2025. In the ten months of FY26 that followed, revenue from them was ₹${n0(R.revenueAdani)} cr, ${n1(R.revenueAdaniPct)}% of the year's revenue. The company's five largest customers were ${n1(TC.top5Pct)}% of FY26 revenue (${n1(TC.top5PctPrev)}% in FY25) and the largest ${n1(TC.top1Pct)}%. The figures below are from the related-party note in the FY26 annual report, published in July 2026.` },
    { exhibit: { type: 'table', title: 'Dealings with Adani group companies, FY26 (₹ crore)', head: ['Item', 'With the group', 'Company total', 'Group share'], wide: [0], rows: [
      ['Revenue (28-May-2025 to 31-Mar-2026)', n0(R.revenueAdani), n0(FY26.revenue), `${n1(R.revenueAdaniPct)}%`],
      ['Trade receivables at 31-Mar-2026', n0(R.receivablesAdani), n0(B.tradeReceivables), `${Math.round(R.receivablesAdani / B.tradeReceivables * 100)}%`],
      ['Contract assets (unbilled work)', n0(R.contractAssetsAdani), n0(B.contractAssets), `${Math.round(R.contractAssetsAdani / B.contractAssets * 100)}%`],
      ['Contract liabilities (mainly advances from clients)', n0(R.contractLiabilitiesAdani), n0(B.contractLiabilities), `${Math.round(R.contractLiabilitiesAdani / B.contractLiabilities * 100)}%`],
      ['Advances received from the group during the year', n0(R.advancesReceivedInYear), '–', '–'],
      ['Purchases from the group (of which cement ₹' + n0(R.purchasesCement) + ' cr)', n0(R.purchasesAdani), n0(FY26.materials), `${n1(R.purchasesAdani / FY26.materials * 100)}% of materials`],
      ['Dividend paid to Renew Exim DMCC', n1(R.dividendToRenew), '–', '–'],
      ['Order book at 30-Jun-2026 (CARE)', n0(Q1.orderBook * Q1.adaniSharePct / 100), n0(Q1.orderBook), `${Q1.adaniSharePct}%`],
    ], source: 'Cemindia AR FY26, consolidated related-party note and credit-risk note; CARE Ratings (3-Sep-2026) for the order book share. The order-book amount is our arithmetic from CARE\'s percentage' } },
    { exhibit: { type: 'table', title: 'Largest group clients by FY26 revenue (₹ crore)', head: ['Client', 'Revenue'], wide: [0], rows: R.largest.map(l => [l[0], n0(l[1])]), source: 'Cemindia AR FY26, related-party note' } },
    { h: 'The terms, in the company\'s words' },
    { bullets: [
      'Annual report, FY26: "The transactions with related parties are made on terms equivalent to those that prevail in arm\'s length transactions. These transactions are approved by the audit committee." And: "Outstanding balances at the year-end are unsecured and interest free, unless specified."',
      'Managing director, 29-Jul-2026: "with Adani Group, it is a competitive bidding, and there is no fixed price. In certain cases, we get material free of cost."',
      'Managing director, 30-Apr-2026: "There is no special preference to us."',
      'The August 2026 presentation says the audit committee has only independent directors and lists independent third-party review and certification of related-party transactions as part of the governance plan.',
      'Not disclosed: the pricing basis, advance and payment terms of individual group contracts, and the margin on group work against other work. We record this as a data gap.',
    ] },
    { exhibit: { type: 'table', title: 'Our revenue build by client group (₹ crore)', head: ['', ...ALLY, 'FY27E growth', 'FY28E growth', 'FY29E growth'], rows: [
      ['Adani group companies', ...ALLY.map(y => n0(BL[y].adani)), g('adani', 'FY27E', 'FY26'), g('adani', 'FY28E', 'FY27E'), g('adani', 'FY29E', 'FY28E')],
      ['All other clients', ...ALLY.map(y => n0(BL[y].others)), g('others', 'FY27E', 'FY26'), g('others', 'FY28E', 'FY27E'), g('others', 'FY29E', 'FY28E')],
      { hl: true, cells: ['**Revenue**', `**${n0(A.sales[b])}**`, ...F.sales.map(v => `**${n0(v)}**`), ...F.salesGrowth.map(v => `**${pc(v)}**`)] },
      ['Group share of revenue', ...ALLY.map(y => `${share(y)}%`), '', '', ''],
    ], source: 'Cemindia AR FY26 (FY26 actual; ten months for the group); GAM estimates. The two rows sum to model revenue. The company does not publish this split for future years: the forecast split is ours' } },
    { callout: `**What we make of it.** The group share of revenue rises from ${share('FY26')}% to about ${share('FY29E')}% on our build, because ${Q1.adaniSharePct}% of the book is group work and most of it has not started. This cuts both ways. It gives Cemindia a flow of large orders no rival has, from clients that paid ₹${n0(R.advancesReceivedInYear)} cr of advances in FY26. It also means that the pace of the group's capital spending, the prices it agrees and the speed at which it pays decide Cemindia's growth, margin and cash, and that minority shareholders rely on the audit committee to test those terms. Nothing in the accounts or the audit report we read suggests the terms are other than stated. The dependence is the reason for our amber flags on governance and predictability, and it is why we do not give the stock a premium to its own since-control multiple.` },
  ],
};

const net = A.labels.map((_, j) => Math.round(A.pat[j] / A.sales[j] * 1000) / 10);
const RS = ['CEMPRO', 'AFCONS', ...X.CONS];
const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: a real edge in marine and deep-foundation work; the newest advantage belongs to the owner',
  blocks: [
    { p: rup(D.moat.verdict) },
    { verdicts: [
      ['Record and pre-qualification in marine and underground work', 'Strong', '100+ marine projects; about 40 km of underground metro; India\'s first under-river metro tunnel; the managing director counts three to five marine bidders', 'Keeps the field small on the jobs that matter most'],
      ['Owned specialist equipment', 'Moderate', '8 tunnel-boring machines (4 newly ordered), 4 jack-up barges, 46 piling rigs, 279 cranes', 'An entry barrier that costs capex: ₹350-400 cr planned for FY27'],
      ['Work from the owner\'s group', 'Strong, but not its own', `${Q1.adaniSharePct}% of the order book; about half of the ₹90,000 cr pipeline`, 'Lasts as long as the group keeps investing and keeps choosing Cemindia'],
      ['Pricing power', 'Weak', `Work is won by bids; hit rate about 15%; EBITDA margin was ${n1(A.ebitdaMargin[1])}-${n1(A.ebitdaMargin[3])}% in FY21-23 and ${n1(A.ebitdaMargin[b])}% in FY26`, 'Margin has improved with mix and scale; it has been at 10% for one year'],
      ['Credit and bank limits', 'Moderate', 'CARE AA- (Stable) since 3-Sep-2026; rated limits ₹10,064 cr', 'Enough guarantees to bid for larger jobs'],
      ['People', 'Moderate', `${n0(3315)} permanent employees at June 2026; management calls labour shortage "always a problem"`, 'Growth of 20-25% a year needs engineers and workers as well as orders'],
    ], head: ['Source of advantage', 'Strength', 'Evidence', 'So what'], title: 'Moat test', source: 'Cemindia AR FY26; presentation (20-Aug-2026); calls; CARE Ratings (3-Sep-2026); Screener.in; GAM Research' },
    { pair: [
      { type: 'hbar', title: 'Return on equity, FY26: Cemindia highest of the group', unit: 'ROE, FY26 (%); consolidated', x: RS.map(X.shortName), series: [{ name: 'ROE', values: RS.map(s => s === 'CEMPRO' ? Math.round(A.roe[b] * 10) / 10 : X.P[s]?.roe ?? null), fmt: 'pct' }], labels: 'all', highlight: X.shortName('CEMPRO'), source: 'Screener.in (FY26)' },
      { type: 'column', title: 'Cemindia: profit per ₹100 of revenue', unit: 'Net profit margin (%)', x: A.labels, series: [{ name: 'Net margin', values: net, fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated); GAM Research' },
    ] },
  ],
};

module.exports = { orders, group, moat };
