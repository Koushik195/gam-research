// CEMPRO report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test, orders,
// group dependence, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary, notes).
// Shared inputs in CEMPRO.ctx.js / ctx1.js / ctx2.js. Forecast and valuation figures are live tokens that follow assumptions.json.
const X = require('./CEMPRO.ctx');
const md = v => String(Math.round(v * 100) / 100); // median shown to two decimals (12.45x), so the arithmetic reads true
const { C, F, V, A, n0, n1, pc1, SQ, QL, b, price, OWN, OWNC, OWNPRE, MULT, ALT, altTp, epsSep, sector5, subsets, rating, medTp, fwdNow, sepNow, fwd, Q1, FY26, trailPe, ratingAt, upAt, pc } = X;
const P2 = require('./CEMPRO.part2'), P3 = require('./CEMPRO.part3'), P4 = require('./CEMPRO.part4'), P5 = require('./CEMPRO.part5'), P6 = require('./CEMPRO.part6');
const peMult = MULT.base, OB = C.orderBook.history, R = FY26.related, MIX = C.orderBook.jun26Mix;

const cover = {
  headline: 'A stronger contractor under a new owner, at a price that already pays for the next three years',
  lead: `Cemindia Projects (ITD Cementation India until August 2025) builds ports, metro tunnels, airports, industrial plants and data centres. In May 2025 Renew Exim DMCC, an Adani group company, took control from the Thai parent and now holds 67.46%. Orders followed: the book was ₹${n0(OB[3][1])} cr at March 2025 and ₹${n0(Q1.orderBook)} cr at June 2026, ${n1(Q1.orderBook / FY26.revenue)} times FY26 revenue, and ${Q1.adaniSharePct}% of it is work for the group. FY26 EPS rose 60% to ₹${FY26.eps.toFixed(2)}. The share price has gone from about ₹533 before the deal to ₹${n0(price)}, which is ${n1(trailPe)}x trailing earnings. The one broker target we found (ICICI Securities, Buy, ₹${n0(medTp)}) values the stock on **P/E**, and so do we. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. Our house rule applies **${peMult}x** (the stock's ${md(OWN.med)}x median one-year-forward P/E since April 2021, adjusted ${pc1(sector5)} for how construction peers trade against their own history) to **Sep-28E EPS of ₹${n1(epsSep.base)}** and gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** **Read the target with this in mind.** Most of that five-year window is from before the change of owner, when the market paid a median ${n1(OWNPRE.med)}x; since control passed it has paid ${n1(OWNC.med)}x. We think the change of owner is a lasting break. On the since-control window (${ALT.control}x after the same peers' move) the value is **₹${n0(altTp.control)} (${pc(upAt(altTp.control))})**, and that is the figure we would underwrite. It is still below the price, so the rating is ${ratingAt(altTp.control)} on either number.`,
  arguments: [
    { h: 'The business is better than it was', p: `Revenue ₹${n0(A.sales[b])} cr in FY26 against ₹${n0(A.sales[2])} cr in FY22; EBITDA margin before other income ${n1(A.ebitdaMargin[b])}% against ${n1(A.ebitdaMargin[2])}%; return on equity ${n1(A.roe[b])}%; CARE raised the credit rating to AA- on 3-Sep-2026. In marine work management counts only three to five bidders.` },
    { h: 'Growth now depends on one client group', p: `Adani group companies were ${n1(R.revenueAdaniPct)}% of FY26 revenue (in ten months), ${Q1.adaniSharePct}% of the June 2026 order book, about ₹6,000 cr of Q1FY27's ₹${n0(Q1.orderInflow)} cr of orders and ${Math.round(R.receivablesAdani / FY26.balance.tradeReceivables * 100)}% of trade receivables. The company says the work is won by competitive bidding at arm's length.` },
    { h: 'FY26 is a flattering base', p: `FY26 profit included about ₹150 cr of old claims, a ₹53 cr currency gain and provisions released on finished metro jobs. Q1FY27 revenue grew 6% and profit 3%, against guidance of 25% revenue growth; about 71% of the book is under 20% complete (CARE). We model {{F.salesGrowth.0|pct}} growth in FY27E and {{F.ebitdaMargin.0|pct}} margin.` },
    { h: 'Valuation: the price is ahead of any window we test', p: `At ₹${n0(price)} the stock is at ${n1(fwdNow)}x our FY28E EPS and ${n1(sepNow)}x Sep-28E, against a forward median of ${md(OWN.med)}x since 2021 and ${n1(OWNC.med)}x since the change of control. Construction peers trade ${Math.abs(sector5).toFixed(1)}% below their own medians. Targets from the windows we test run from ₹${n0(Math.min(...Object.values(altTp)))} to ₹${n0(Math.max(...Object.values(altTp)))}; only the two that ignore the sector's de-rating or use the last six months reach the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): revenue growth against the 25% guidance after +6% in Q1, the margin without claims, and net debt.',
    'The fund-raising: the board approved raising up to ₹5,000 cr in July 2026. Size, price and use will decide how much EPS is diluted and how much cash is added; nothing had been issued by 30-Sep-2026.',
    'Start of work on the large new orders (Vadhvan port, the Munger road, the Delhi and Pune metros, Morsagar), which management expects from Q3FY27.',
    'Order inflow against the ₹25,000 cr aim for FY27 (₹8,519 cr in Q1 and ₹1,247 cr in July), and the share that comes from outside the group.',
    'Collection of the ₹888 cr due from group companies at March 2026, half of it from the Ganga Expressway company.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const yoy = SQ.slice(4).map((q, i) => Math.round((q.rev / SQ[i].rev - 1) * 100));
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: 3.5 times in six years; we assume 19-25% a year to FY29E', unit: 'Consolidated revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates' },
      { type: 'column', title: `Order book: ₹${n0(OB[3][1])} cr (Mar-25) to ₹${n0(Q1.orderBook)} cr (Jun-26)`, unit: 'Order book (₹ crore)', x: OB.map(o => o[0]), series: [{ name: 'Order book', values: OB.map(o => o[1]), fmt: 'num' }], labels: 'all', source: 'Cemindia presentation (20-Aug-2026); AR FY26 for Mar-25. Mar-20, Mar-21 and Mar-23 not shown (see data gaps)' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 8% in FY21-23, 10.1% in FY26; we model 10.0-10.3%', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 14, source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly revenue growth: +17% in Q4FY26, +6% in Q1FY27', unit: 'Revenue growth, year on year (%)', x: QL.slice(4), series: [{ name: 'Growth', values: yoy, fmt: 'pct0' }], labels: 'all', source: 'Screener.in (consolidated quarters)' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹0.9 in FY21, ₹34.8 in FY26; FY27E is nearly flat', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates' },
      { type: 'hbar', title: 'Order book by type of work, June 2026', unit: `₹ crore; total ₹${n0(Q1.orderBook)} cr, ${Q1.adaniSharePct}% from Adani group companies`, x: MIX.map(m => m[0]), series: [{ name: 'Order book', values: MIX.map(m => m[1]), fmt: 'num' }], labels: 'all', source: 'Cemindia Q1FY27 presentation (29-Jul-2026); CARE Ratings (3-Sep-2026) for the group share' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${md(OWN.med)}x median since 2021, ${n1(OWNC.med)}x since the change of control, ${n1(fwdNow)}x today`, unit: 'Price ÷ next full-year EPS (x)', x: [...fwd.map(x => x[0]), X.ASOF], series: [{ name: 'Forward P/E', values: [...fwd.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${md(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); realised EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} against the one broker target and our since-control value', unit: `₹ per share; CMP ₹${n0(price)}`, x: ['ICICI Securities (Aug-26)', 'GAM, since-control window', 'GAM (base)'], series: [{ name: 'Target', values: [medTp, altTp.control, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'StreetInsider headline for the ICICI Securities initiation (August 2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.group, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
