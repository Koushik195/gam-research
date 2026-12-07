// Mazagon Dock report, part 3: order book run-off, the submarine pipeline (P-75(I), extra Scorpenes), Colombo Dockyard, moat.
const X = require('./MAZDOCK.ctx');
const { C, D, F, A, n0, n1, rup, SQ, QL, b, BL, YRS, OBM, shortDate } = X;
const OB = C.orderBook.history, obEnd = OB.at(-1)[1], PL = C.pipeline;

const orders = {
  id: 'orders', nav: 'Order book run-off', kicker: 'Order book', title: `The order book: ₹${n0(OB[0][1])} cr (2022) to ₹${n0(obEnd)} cr, and what it can still deliver`,
  blocks: [
    { p: `MDL's order book was ₹${n0(obEnd)} cr on 30-Jun-2026, ${n1(obEnd / A.sales[b])}x FY26 revenue. It has fallen every year since FY22 because almost nothing large was added after the P-17A frigates (2015): the Coast Guard ships (₹2,991 cr, 2023-24), three ONGC contracts (~₹6,500 cr), the AIP retrofit (₹1,990 cr, Dec-2024), six Navi Merchants vessels (US$85 mn) and a methanol supply vessel for SCI (₹364 cr, Mar-2026). In Q1FY27 the book fell by ₹${n0(OB.at(-2)[1] - obEnd)} cr while standalone revenue was ₹${n0(C.q1fy27.standalone.revenue)} cr; the difference (~20%) is price escalation and extra work that is added to contracts as they are executed. Much of what is left is the tail of finished programmes: ₹7,587 cr on P-17A (all four delivered; guarantee repairs are ~10% of ship cost, CMD), ₹1,678 cr on P-75 and ₹283 cr on P-15B.` },
    { pair: [
      { type: 'column', title: 'The book fell by about ₹2,300-3,700 cr a quarter since Sep-2025', unit: 'Order book (₹ crore)', x: OB.map(o => o[0].replace(/^\d+-/, '')), series: [{ name: 'Order book', values: OB.map(o => o[1]), fmt: 'num' }], labels: 'all', source: rup(C.orderBook.src) },
      { type: 'column', title: 'Revenue by quarter: Q1FY27 standalone +5.5%', unit: 'Revenue (₹ crore, consolidated)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); Colombo Dockyard from Q4FY26' },
    ] },
    { exhibit: { type: 'table', title: 'Our revenue build (₹ crore)', head: ['Source', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Order book at 30-Jun-2026 (incl. escalation)', n0(BL.FY26.existing), ...YRS.map(y => n0(BL[y].existing)), 'FY26 = standalone revenue; run-off of the ₹18,218 cr book'],
      ['Other new orders (Coast Guard, offshore, commercial, refits)', '–', ...YRS.map(y => n0(BL[y].newOrders)), '~₹3,000-4,000 cr a year won, executed over 2-4 years'],
      ['P-75(I) submarines', '–', ...YRS.map(y => n0(BL[y].p75i)), 'Signed by Mar-2027 (our assumption); 2% / 6% of ~₹70,000 cr'],
      ['Colombo Dockyard (51%)', n0(BL.FY26.cdplc), ...YRS.map(y => n0(BL[y].cdplc)), 'From 19-Jan-2026; ~₹860 cr trailing revenue'],
      { hl: true, cells: ['**Total revenue**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}'] },
    ], source: 'GAM Research estimates; FY26 from AR FY26 (standalone ₹12,840 cr) and Screener (consolidated ₹13,006 cr)' } },
    { callout: `**Our view:** the book can carry FY27 (Q1 ran at ~₹2,800 cr standalone) but not FY28. Management's Oct-2025 guide of ~5% growth in FY27 assumed both submarine contracts by Mar-2026; without them we expect revenue of {{F.sales.0|num}} cr in FY27E and {{F.sales.1|num}} cr in FY28E even with P-75(I) signed in H2FY27. Nirmal Bang (FY27 revenue +8%) and Kotak (revenue falls for two years) see the same squeeze; the consensus (₹${n0(D.street.consensus.fy27Revenue)} cr for FY27E) does not.` },
  ],
};

const tl = rows => rows.map(([d, t, u]) => [shortDate(d), rup(t)]);
const pipeline = {
  id: 'pipeline', nav: 'Submarines: P-75(I)', kicker: 'Pipeline', title: 'P-75(I) and the extra Scorpenes: the orders that matter, both still unsigned on 30-Sep-2026',
  blocks: [
    { p: `**P-75(I)** is six air-independent-propulsion submarines, designed by Germany's TKMS and built by MDL. It received a fresh acceptance of necessity in 2018 (benchmarked then at ₹43,000 cr, ThePrint); MDL-TKMS was the only compliant bid by Jan-2025, and cost negotiations ended in Jan-2026. The Finance Ministry cleared ~₹70,000 cr in May-2026 (as reported; HDFC Securities puts the order at ~₹99,000 cr). On 30-Sep-2026 the Cabinet Committee on Security had not approved it. Management says revenue starts ~6 months after signing, after a ~1-year preparatory period; the first boat is due ~7 years after signing. **The three extra Scorpenes** (~₹36,000 cr) were negotiated in 2025 but never sanctioned; one report (Nov-2025) said the Ministry dropped them on cost, and the CMD could only say they were "at the sanction stage" with no update.` },
    { exhibit: { type: 'table', title: 'P-75(I): how "imminent" has moved', head: ['Date', 'What was reported'], wide: [1], rows: tl(PL.p75i.timeline), source: 'Sources as dated: The Defense Post, ThePrint, MDL Q2FY26 call, Yahoo/Reuters, idrw, Sahi, Army Recognition' } },
    { exhibit: { type: 'table', title: 'Three more Scorpenes: negotiated, never sanctioned', head: ['Date', 'What was reported'], wide: [1], rows: tl(PL.p75addon.timeline), source: 'ThePrint, MDL Q2FY26 call, idrw, ICICI Direct' } },
    { bullets: [
      `**What P-75(I) does to the numbers.** At ~₹70,000 cr over 9-10 years it is worth ~₹7,000 cr of revenue a year at the peak, more than half of FY26 revenue, at the 12-15% margin management guides for new work. We put ₹${n0(BL['FY28E'].p75i)} cr in FY28E and ₹${n0(BL['FY29E'].p75i)} cr in FY29E. A large signing advance would add cash and interest income that we do not model (terms undisclosed).`,
      '**Timing risk is the norm, not the exception.** P-75 itself was signed in 2005 and its last boat delivered in Jan-2025; P-75(I) was re-approved in 2018 and is still waiting for the last approval. Every quarter of delay pushes revenue out a quarter and leaves the yard under-used.',
      '**Other orders.** P-17B (seven frigates, ~US$8 bn) had its RFP issued on 16-Sep-2026 to several yards; next-generation destroyers await approval of necessity; Landing Platform Docks await an RFP. None can add revenue before FY29.',
    ] },
    { callout: '**Our view:** P-75(I) will probably be signed (the money is approved and MDL is the only bidder), and it secures FY29-35. But it does not rescue FY27-28, and its margin will be that of a new programme. The bulls\' FY28E EPS of ₹81-88 needs both a quick signing and fast revenue booking.' },
  ],
};

const colombo = {
  id: 'colombo', nav: 'Colombo Dockyard', kicker: 'Acquisition', title: 'Colombo Dockyard: a cheap foothold in Sri Lanka that adds revenue and losses',
  blocks: [
    { p: `MDL agreed in Jun-2025 to buy at least 51% of Colombo Dockyard PLC (CDPLC), Sri Lanka's largest shipyard (listed in Colombo; builds cable-laying ships and bulk carriers and repairs ships), from Japan's Onomichi Dockyard and through new shares, for up to US$52.96 mn. It took 41.73% through a rights issue on 19-Jan-2026 and passed 51% through a mandatory offer in Mar-2026, for ₹236.95 cr in all (the stake was worth ₹741 cr at the Colombo market price at Mar-2026, AR FY26). CDPLC lost money heavily before the deal (pre-tax loss LKR4.9 bn on LKR25.5 bn of revenue in its last full year; debt above LKR28 bn, per Daily FT, Jun-2025). Management expects ~15% margins once it is run by MDL and +50% revenue in two years (Oct-2025 call). It won a cable-ship order from the UK's Global Marine Systems in Jul-2026.` },
    { bullets: [
      `**Numbers so far.** Consolidated less standalone revenue: ~₹166 cr in Jan-Mar 2026 and ~₹${n0(C.q1fy27.cdplcRevenue)} cr in Q1FY27. The 49% minority's share of losses was −₹4.9 cr in FY26 (AR). Consolidated borrowings of ₹${n0(A.borrowings[b])} cr at Mar-2026 are CDPLC's.`,
      '**Our model:** ₹1,000-1,300 cr of revenue in FY27-29E at a low margin (inside our company margin). Minorities stay small, so we use consolidated EPS without adjustment.',
      '**Why it matters:** repair revenue and a regional base are useful, and the price was small (~1.6% of MDL\'s FY26 net worth). But it is a turnaround, run from a different country, at the same time as MDL needs every manager on P-75(I).',
    ] },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real submarine moat, no pricing power, and no control over timing',
  blocks: [
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (company filings, calls and press to Sep-2026)' },
    { callout: '**Honest verdict:** MDL has the strongest position of any Indian yard in submarines and destroyers, and that is a real moat: nobody else can build P-75(I). But the moat protects its share of orders, not their timing or their price. The customer (also its 81% owner) decides when to order, benchmarks the price and splits frigate orders across yards. A moat that cannot prevent a two-year revenue dip is worth less than the FY26 earnings suggest.' },
  ],
};

module.exports = { orders, pipeline, colombo, moat };
