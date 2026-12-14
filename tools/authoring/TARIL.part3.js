// Transformers & Rectifiers report, part 3: orders and order book, capacity and utilisation, backward integration and the
// subsidiaries, moat scorecard.
const X = require('./TARIL.ctx');
const { C, D, F, A, AS, BL, n0, n1, b, SA, SQ, Q1, FY26, rup } = X;
const { srcTxt } = require('./TARIL.part2');
const OB = SA.filter(a => a.orderBookEnd);

const orders = {
  id: 'orders', nav: 'Orders & order book', kicker: 'Demand', title: `Order book ₹${n0(Q1.orderBook)} cr (2.6x revenue): plenty of work, as long as the factories deliver it`,
  blocks: [
    { p: `The order book grew from ₹1,148 cr (Mar-2022) to ₹5,132 cr (Mar-2025), then stalled: FY26 orders were only ₹${n0(FY26.orders)} cr (Q4 just ₹${n0(FY26.q4Orders)} cr) and the book (₹5,450 cr in Dec-2025) ended at ₹${n0(FY26.orderBook)} cr against the ~₹8,000 cr management had promised in Jan-2026. Management said it was "deliberately not taking orders" beyond an 18-24 month delivery window and was choosing better-priced, better-paying work. Q1FY27 then brought ₹${n0(Q1.orders)} cr (+218%), including a single POWERGRID order above ₹1,000 cr (30-month delivery, an exception), GETCO ₹228 cr, RRVPNL ₹175 cr and a ~₹150 cr US export order, lifting the book to a record ₹${n0(Q1.orderBook)} cr. Enquiries under negotiation are ₹23,000 cr (80% domestic); the historical win rate is 10-15%.` },
    { pair: [
      { type: 'column', title: 'Order book at year end', unit: '₹ crore', x: [...OB.map(a => a.fy), 'Jun-26'], series: [{ name: 'Order book', values: [...OB.map(a => a.orderBookEnd), Q1.orderBook], fmt: 'num' }, { name: 'Revenue', values: [...OB.map(a => a.rev), null], fmt: 'num' }], labels: 'none', source: 'Q1FY27 investor presentation; Screener.in' },
      { type: 'column', title: 'Order book by customer (Mar-2026): utilities and EPC 77%', unit: '% of the ₹5,008 cr order book', x: ['State utilities', 'EPC players', 'Central utilities', 'Export', 'Industrial', 'Renewable', 'Other'], series: [{ name: 'Share', values: [31.4, 31.9, 13.2, 9.4, 8.1, 5.4, 0.6], fmt: 'pct' }], labels: 'all', source: 'AR FY26 Board report (export incl. third-party export 0.8%)' },
    ] },
    { callout: `**So what:** orders are not the constraint. Our FY27E revenue (₹{{F.sales.0|num}} cr) is ~${Math.round(F.sales[0] / Q1.orderBook * 100)}% of the Jun-2026 order book; FY28E needs the book to keep growing roughly in line with revenue, which ~₹2,500-3,500 cr of orders a year would do (management targets ~30% growth in orders). The risk is the mix: a ₹1,000 cr single-shot POWERGRID order won on L1 price, over 30 months, with copper and CRGO bought in advance, is not obviously high-margin work.` },
  ],
};

const capacity = {
  id: 'capacity', nav: 'Capacity & execution', kicker: 'Execution', title: 'The 75,000 MVA headline includes expansion that is not finished; about 40,000 MVA was running, at 27-57% in the two big plants in Q1FY27',
  blocks: [
    { p: rup(`**Read the capacity number with care.** The company presents 75,000+ MVA a year (Moraiya 40,000, Changodar 35,000, Odhav 2,000), and in Jul-2026 the MD called it "the current manufacturing capacity". But in Jan-2026 the then-CFO gave current capacity as ~40,200 MVA (Moraiya 27,000, Changodar 12,000, Odhav 1,200) with 37,000 MVA still to be added (15,000 at Changodar, 22,000 at Moraiya), and in Jul-2026 neither addition was complete: Changodar was due in Aug-2026 and Moraiya in Q3FY27. Record FY26 output of ${n0(X.A26.mvaProduced)} MVA (FY25: ${n0(X.A25.mvaProduced)}) is ~84% of the old capacity but only ~44% of the headline. Management says the full capacity supports Rs5,000-6,000 cr of revenue.`) },
    { p: rup(`**Q1FY27.** Changodar ran at 27% because its ~Rs150 cr expansion and modernisation, due in Q1FY27 when the year began, slipped to Aug-2026 (monsoon, labour shortages, engineering changes). Moraiya ran at 57%, which management first put down to "no major reason" and then to raw-material constraints during the West Asia disruption. If these percentages are on the enlarged capacity, part of the low figure is simply unfinished plant. Management expects 60-65% utilisation in FY27 and 80-85% from FY28, and growth to pick up from Q3FY27.`) },
    { exhibit: { type: 'table', title: 'Plants as the company presents them (Q1FY27)', head: ['Plant', 'Capacity (MVA a year)', 'Products', 'Utilisation Q1FY27'], wide: [2], rows: [
      ['Moraiya', '40,000', 'Large power transformers to 1,000 MVA / 1,200 kV, reactors to 765 kV, generator transformers to 500 MVA, large furnace transformers', `${Q1.utilMoraiya}%`],
      ['Changodar', '35,000', 'Medium power transformers to 160 MVA / 220 kV, renewable, furnace (to 100 MVA), rectifier and traction transformers', `${Q1.utilChangodar}% (expansion)`],
      ['Odhav', '2,000', 'Up to 10 MVA / 66 kV, incl. distribution transformers', `${Q1.utilOdhav}%`],
    ], source: 'Q1FY27 investor presentation (slide 24); Q1FY27 call. The plant capacities sum to 77,000 MVA and appear to include the unfinished 37,000 MVA expansion (Q3FY26, Q4FY26 and Q1FY27 calls).' } },
    { exhibit: { type: 'table', title: 'What management said, and what happened', head: ['When', 'Said', 'Outcome', 'Source'], wide: [1, 2], rows: C.guidanceRecord.map(([w, s, o, src]) => [w, rup(s), rup(o), srcTxt(src)]), source: 'Earnings call transcripts (Jan, Apr and Jul-2026)' } },
    { callout: '**Our view:** the delays look operational rather than structural, and the order book is there. But management has missed or cut its revenue guidance for two years running and both plant expansions have slipped, so we model revenue growth of {{F.salesGrowth.0|pct}} in FY27 (guidance +25%) and assume utilisation reaches management\'s targets about a year late.' },
  ],
};

const integration = {
  id: 'integration', nav: 'Backward integration', kicker: 'Margin lever', title: 'Backward integration: ₹900-1,000 cr to make 80-85% of its own inputs; +200-300 bps of margin promised from FY28',
  blocks: [
    { exhibit: { type: 'table', title: 'The backward-integration programme', head: ['Facility', 'Phase I / II capacity', 'Target', 'Status at 30-Sep-2026'], rows: [
      ['CRGO processing (Triveni Transtech, 51%)', '20,000 / 40,000 t a year', 'Acquired 28-Jan-2025', 'Operating; supplies CRGO to TARIL'],
      ['CTC (continuously transposed copper conductor)', '8,000 / 24,000 t', 'Q2FY27', 'Under construction'],
      ['Pressboard and insulation', '5,000 / 10,000 t', 'Q3FY27', 'Under construction'],
      ['RIP bushings ("a large bottleneck")', '3,000 / 6,000 units', 'Q4FY27', 'Under construction'],
      ['Fabrication (tanks)', '25,000 / 50,000 t', 'Q1FY28', 'Under construction'],
    ], source: 'Q1FY27 investor presentation (slide 25) and call (21-Jul-2026)' } },
    { p: rup(`**What it is worth.** Today the subsidiaries supply bushings up to 245 kV, tanks, radiators and CRGO, 10-15% of raw material by value; after the programme, 80-85%. Management expects +200-300 bps of EBITDA margin gradually from FY28 and, in phase II, Rs800-1,000 cr of sales to third parties (35-40% of output). The group already shows the effect: FY26 consolidated EBITDA margin (company basis, incl. other income) was 17.7% against 15.4% standalone, and the six subsidiaries earned Rs46 cr of profit, a sixth of the group's, on ~Rs320 cr of sales, most of it to TARIL itself. **Funding:** ~Rs145 cr of unused QIP money, ~Rs500 cr of finance leases and internal accruals; "no increase" in debt intended (CFO).`) },
    { callout: `**Our forecast:** EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (Screener basis), i.e. about half of the promised 200-300 bps by FY29E. Three reasons: the plants are new to the company and the timelines have already slipped once; in-house supply saves the supplier's margin but adds fixed cost and depreciation (FY28E depreciation ₹{{F.dep.1|num}} cr vs ₹${n0(A.dep[b])} cr in FY26); and in an L1 tender market lower costs tend to be competed away. Third-party sales of components are not in our numbers.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat scorecard', title: 'A narrow edge in high-voltage approvals and niche products; no pricing power in an L1 tender market',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Score', 'Evidence'], wide: [2], rows: D.moat.map(r => r.map(rup)), source: 'GAM Research based on company filings and calls' } },
    { callout: '**Verdict:** no wide moat. TARIL is one of 8-10 Indian makers qualified for EHV transformers and has real niches (furnace, rectifier, 1,200 kV), which matter while transformers are scarce. But it wins tenders on price, earned 6-11% margins for a decade before the shortage, and every rival is adding capacity. Backward integration can lower its costs; it cannot make it a price-setter. Returns should settle above the pre-2024 level, not at the FY25 peak.' },
  ],
};

module.exports = { orders, capacity, integration, moat };
