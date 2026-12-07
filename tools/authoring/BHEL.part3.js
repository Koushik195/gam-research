// BHEL report, part 3: order book and execution, the two segments (Power, Industry), moat.
const X = require('./BHEL.ctx');
const { C, D, F, A, n0, n1, pc, rup, SA, SQ, QL, b, BL, YRS, A26, A25, Q1 } = X;
const OB = C.orderBook.history, obEnd = OB.at(-1)[1], cover = obEnd / A.sales[b];
const ord = SA.filter(a => a.orders);
const q = k => SQ.find(x => x.q === k);

const orders = {
  id: 'orders', nav: 'Order book & execution', kicker: 'Orders', title: `A ₹${n0(Math.round(obEnd / 1000) * 1000)} cr order book, ${n1(cover)}x revenue: the question is execution, not demand`,
  blocks: [
    { p: `BHEL won ₹20,379 cr of orders in FY22 and ₹23,548 cr in FY23. Then the second thermal cycle arrived: ₹77,907 cr in FY24, ₹92,535 cr in FY25 and ₹75,916 cr in FY26, mostly supercritical 660-800 MW coal units for NTPC, state utilities and private developers (in FY26, for example, turbine-generator packages for Adani Power's 6x800 MW Assam and Kawai projects and the 3x800 MW Telangana Stage-II main plant). The order book went from ₹91,336 cr (Mar-23) to ₹${n0(A26.orderBookEnd)} cr (Mar-26) and ₹${n0(obEnd)} cr at 30-Jun-2026 after Q1FY27 orders of ₹${n0(Q1.orders)} cr, including the ~₹21,000 cr Meja 3x800 MW EPC (70-month schedule) and the Dangote gas-turbine export order. That is ${n1(cover)}x FY26 revenue: on our forecasts BHEL needs ~5 years to execute what it already holds.` },
    { pair: [
      { type: 'column', title: 'Orders: ~₹20,000 cr a year to ~₹80,000-90,000 cr', unit: 'Order inflow (₹ crore)', x: ord.map(a => a.fy), series: [{ name: 'Orders', values: ord.map(a => a.orders), fmt: 'num' }], labels: 'all', source: 'AR FY26 (Financial Performance Trend, Board\'s report)' },
      { type: 'column', title: 'Order book: ₹90,000 cr to ₹2.6 lakh cr in three years', unit: "Order book (₹ '000 crore)", x: OB.map(o => o[0]), series: [{ name: 'Order book', values: OB.map(o => Math.round(o[1] / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'AR FY26; Q1FY27 supplementary information (16-Jul-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'What is in the book (30-Jun-2026, ₹ crore)', head: ['Part', 'Size', 'Comment'], wide: [2], rows: [
      ['Power (81%)', `~${n0(obEnd * 0.81)}`, 'Mostly coal BTG/EPC won FY24-Q1FY27; plus nuclear ~12,000, hydro ~5,500, coal gasification ~8,000, spares & services ~4,000'],
      ['Industry (17%)', `~${n0(obEnd * 0.17)}`, 'Transportation ~15,000 (Vande Bharat, traction), transmission ~14,000 (HVDC, transformers), defence ~7,000 (SRGM)'],
      ['Exports (2%)', `~${n0(obEnd * 0.02)}`, 'Dangote (Nigeria) gas turbine generators; smaller orders in 94 countries'],
    ], source: 'Q1FY27 supplementary information (16-Jul-2026); sizes = company share × total, rounded' } },
    { pair: [
      { type: 'column', title: 'Execution: revenue ÷ opening order book has fallen to ~17%', unit: 'Revenue ÷ order book at the start of the year (%)', x: ord.slice(1).map(a => a.fy), series: [{ name: 'Execution rate', values: ord.slice(1).map((a, i) => Math.round(a.rev / ord[i].orderBookEnd * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'AR FY26; Screener.in revenue; GAM calculation' },
      { type: 'column', title: 'Revenue by quarter: Q4 carries a third of the year', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(x => x.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { callout: `**Our view:** demand is not the constraint for FY27-29E; execution is. Revenue was ~${Math.round(A26.rev / A25.orderBookEnd * 100)}% of the opening order book in FY26 against ~26% in FY23-24, because the new orders are early in multi-year schedules (Meja: 70 months). Our revenue (+${Math.round(F.salesGrowth[0])}% / +${Math.round(F.salesGrowth[1])}% / +${Math.round(F.salesGrowth[2])}%) needs ~17% of the opening book in FY27E, FY26's pace. BHEL raised shop utilisation 25% in FY26 and commissioned 8.9 GW; site work (civil, erection) by sub-contractors is where delays and liquidated damages arise.` },
  ],
};

const segments = {
  id: 'segments', nav: 'Power & Industry', kicker: 'Segments', title: 'Power drives the growth and the margin swing; Industry is steadier and earns more',
  blocks: [
    { exhibit: { type: 'table', title: 'Segment revenue and results (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['**Power revenue**', n0(A25.powerRev), n0(A26.powerRev), n0(q('Q1FY26').powerRev), n0(q('Q4FY26').powerRev), n0(q('Q1FY27').powerRev)],
      ['Power result (PBIT)', n0(A25.powerResult), n0(A26.powerResult), n0(q('Q1FY26').powerResult), n0(q('Q4FY26').powerResult), n0(q('Q1FY27').powerResult)],
      ['Power margin', ...[A25, A26, q('Q1FY26'), q('Q4FY26'), q('Q1FY27')].map(x => `${n1(x.powerResult / x.powerRev * 100)}%`)],
      ['**Industry revenue**', n0(A25.industryRev), n0(A26.industryRev), n0(q('Q1FY26').industryRev), n0(q('Q4FY26').industryRev), n0(q('Q1FY27').industryRev)],
      ['Industry result (PBIT)', n0(A25.industryResult), n0(A26.industryResult), n0(q('Q1FY26').industryResult), n0(q('Q4FY26').industryResult), n0(q('Q1FY27').industryResult)],
      ['Industry margin', ...[A25, A26, q('Q1FY26'), q('Q4FY26'), q('Q1FY27')].map(x => `${n1(x.industryResult / x.industryRev * 100)}%`)],
    ], source: 'AR FY26 and Q1FY27 results (segment results before unallocated costs and finance cost)' } },
    { pair: [
      { type: 'stacked', title: 'Our revenue build: Power ~79% of revenue by FY29E', unit: "Revenue by segment (₹ '000 crore)", x: ['FY26', ...YRS], series: [{ name: 'Power', values: ['FY26', ...YRS].map(y => Math.round(BL[y].power / 100) / 10), fmt: 'n1' }, { name: 'Industry', values: ['FY26', ...YRS].map(y => Math.round(BL[y].industry / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'AR FY26; GAM estimates' },
      { type: 'column', title: 'Power revenue: +52% in Q1FY27 as new orders hit manufacturing', unit: 'Revenue (₹ crore)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Power', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => X.yr(f).powerRev), fmt: 'num' }, { name: 'Industry', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => X.yr(f).industryRev), fmt: 'num' }], labels: 'none', source: 'AR FY26 (Financial Performance Trend)' },
    ] },
    { bullets: [
      `**Power** (₹${n0(A26.powerRev)} cr, +${Math.round((A26.powerRev / A25.powerRev - 1) * 100)}% in FY26): the segment result doubled to ₹${n0(A26.powerResult)} cr (${n1(A26.powerResult / A26.powerRev * 100)}% margin) as volumes rose on a fixed cost base. Quarters swing hard: a ₹510 cr loss in Q1FY26, ₹1,870 cr profit in Q4FY26, ₹563 cr in Q1FY27. The older, lower-priced orders are being completed while the FY24-26 orders enter execution (gross margin 31% in Q1FY27, +202bp: JM Financial).`,
      `**Industry** (₹${n0(A26.industryRev)} cr, +${Math.round((A26.industryRev / A25.industryRev - 1) * 100)}%): steadier, with a ${n1(A26.industryResult / A26.industryRev * 100)}% segment margin in FY26 (${n1(A25.industryResult / A25.industryRev * 100)}% in FY25) from transmission products, rail electrics, defence and industrial sets. Q1FY27 margin fell to ${n1(q('Q1FY27').industryResult / q('Q1FY27').industryRev * 100)}% (19% a year earlier). Industry orders rose 50% in FY26 to ₹16,660 cr (incl. the HVDC order) but were only ₹1,767 cr in Q1FY27.`,
      `**What we assume:** Power +25% / +22% / +17% and Industry +13% / +13% / +12% (FY27-29E), so Power rises to ~${Math.round(BL.FY29E.power / (BL.FY29E.power + BL.FY29E.industry) * 100)}% of revenue. Unallocated corporate costs (₹1,240 cr in FY26) are fixed-ish, which is part of the operating leverage.`,
    ] },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale and incumbency in coal; no pricing power; weaker elsewhere',
  blocks: [
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (AR FY26, results and broker notes to Sep-2026)' },
    { callout: '**Honest verdict:** BHEL has a narrow, cyclical moat. In coal BTG it is the default supplier, with the designs, plants and installed base that make it hard to displace, and that position is worth a lot while India orders 15-20 GW of coal a year. But it has never turned that position into steady returns: prices are bid, contracts are fixed-price, the customers are powerful state entities, and ROE was below 3% for most of the past decade. Outside coal (transmission, rail, nuclear) BHEL is one competitor among several, often against global OEMs. If coal ordering slows after FY28, the moat protects a shrinking market.' },
  ],
};

module.exports = { orders, segments, moat };
