// Bharat Electronics report, part 3: order book and programmes, exports and non-defence, subsidiaries/JVs, moat.
const X = require('./BEL.ctx');
const { C, D, F, A, n0, n1, pc, rup, SA, SQ, QL, b, BL, YRS, lineShare } = X;
const OB = C.orderBook.history, G = C.guidance, PO = G.platformOrders;
const obEnd = OB.at(-1)[1], obCover = obEnd / A.sales[b];

const orders = {
  id: 'orders', nav: 'Order book & programmes', kicker: 'Defence', title: 'The order book: big, but flat for three years; FY27 depends on QRSAM',
  blocks: [
    { p: `BEL's order book was ₹${n0(obEnd)} cr on 1-Jul-2026, ${n1(obCover)}x FY26 revenue. It has not grown since 1-Apr-2024 (₹75,934 cr): annual orders (₹${n0(C.fy26.ordersWon)} cr in FY26) have roughly matched revenue, so the book has fallen from 3.7x to 2.6x revenue. Q1FY27 orders were only ₹${n0(C.q1fy27.ordersWon)} cr; management says FY26's March-quarter orders came early and that FY27 will still exceed **₹55,000 cr**, of which ~₹30,000 cr is QRSAM, ~₹15,000 cr platform orders and the rest base orders, spares and AMCs. QRSAM was awaiting only Cabinet Committee on Security (CCS) approval on 27-Jul-2026: "maximum by September we will get" (CMD). By 30-Sep-2026 it had not been signed and no CCS approval had been reported. BEL's nine order announcements from April to September 2026 added up to ₹${n0(C.ordersFy27.sum)} cr, an eighth of the full-year target with half the year gone.` },
    { exhibit: { type: 'table', title: 'The FY27 order pipeline as management described it (₹ crore)', head: ['Programme', 'Size for BEL', 'Customer / status (27-Jul-2026)', 'Revenue starts'], wide: [2], rows: [
      ['QRSAM (quick-reaction surface-to-air missile)', '~30,000', 'Army and Air Force; all evaluations done, awaiting CCS', 'First order over 7-8 years (FOPM, trials, then bulk)'],
      ['Shatrughat and Samaghat', `~${n0(PO.shatrughatSamaghat)}`, 'Expected in "3 to 6 months"', '~2 years after signing'],
      ['HAMMER (with Safran)', `~${n0(PO.hammer)}+`, 'Expected in FY27', 'Execution over ~2 years'],
      ['Shakti Phase 4', `~${n0(PO.shaktiPhase4)}`, 'Expected in FY27', 'Execution over ~2 years'],
      ['NGC corvettes or P-75I submarines', 'Not quantified', 'CCS approval awaited; "100% probability of at least one"', 'After FY28'],
      ['Project Kusha (long-range air defence)', '40,000+', 'DRDO-led; BEL largest development partner; trials under way', 'Order FY28-29 at the earliest'],
    ], source: 'Q1FY27 earnings call (27-Jul-2026); Q4FY26 call (May-2026)' } },
    { pair: [
      { type: 'column', title: 'Order book cover has drifted down as revenue grew', unit: 'Order book ÷ that year\'s revenue (x)', x: SA.filter(a => a.orderBookEnd).map(a => a.fy), series: [{ name: 'Cover', values: SA.filter(a => a.orderBookEnd).map(a => Math.round(a.orderBookEnd / a.rev * 10) / 10), fmt: 'x' }], labels: 'all', source: 'AR FY26 (order book at 1 April); Screener.in revenue; GAM calculation' },
      { type: 'column', title: 'Revenue by quarter: Q4 carries a third of the year', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { exhibit: { type: 'column', title: `Apr-Sep 2026 order announcements: ₹${n0(C.ordersFy27.sum)} cr, no QRSAM`, unit: 'Orders announced (₹ crore)', x: C.ordersFy27.list.map(o => o[0].replace('-2026', '')), series: [{ name: 'Orders', values: C.ordersFy27.list.map(o => o[1]), fmt: 'num' }], labels: 'all', source: 'BEL press releases (bel-india.in), 22-Apr to 18-Sep-2026; the 5-May order was a ₹1,251 cr ground-based mobile ELINT system for the MoD' } },
    { bullets: [
      `**What gets executed in FY27.** LRSAM (₹2,100-2,300 cr of the ~₹3,000 cr left), Akash Army (~₹1,200 cr), D-29 EW, MPR Arudhra, BMP-2 upgrade and LCA LRUs (₹500-1,000 cr each), plus hundreds of base orders with 12-18-month cycles. The big FY27 orders do not drive FY27-28 revenue.`,
      '**Concentration.** The top seven programmes (fuzes, LRSAM, LCA LRUs, BMP-2, Ashwini radar, Mi-17 EW suite, Arudhra) make up ~₹20,000 cr of the book; the rest is spread over 400-500 line items. Army, Navy and Air Force are roughly a third each.',
      '**Programme risk.** Tejas deliveries are held up by engines, not by BEL\'s LRUs; if HAL asked BEL to slow down, ₹200-300 cr of revenue could shift by a few months (CMD). Supply of some LRSAM sub-components from the Middle East slipped 1-1.5 months in Q4FY26.',
    ] },
    { callout: `**Our view:** the book (2.6x revenue) and the base-order flow are enough for our FY27-28E revenue (+${Math.round(F.salesGrowth[0])}%, +${Math.round(F.salesGrowth[1])}%) without QRSAM. QRSAM and the platform orders matter for FY29 onwards and for the narrative. A further delay would not change our near-term numbers much, but it would leave FY27 orders well short of ₹55,000 cr and the book shrinking for a third year.` },
  ],
};

const beyond = {
  id: 'beyond', nav: 'Exports & non-defence', kicker: 'Diversification', title: 'Exports and non-defence: growing, still too small to move the needle',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Our revenue build: defence stays ~85% of revenue', unit: "Revenue by customer line (₹ '000 crore)", x: ['FY26', ...YRS], series: [{ name: 'Defence', values: ['FY26', ...YRS].map(y => Math.round(BL[y].defence / 100) / 10), fmt: 'n1' }, { name: 'Non-defence', values: ['FY26', ...YRS].map(y => Math.round(BL[y].nonDefence / 100) / 10), fmt: 'n1' }, { name: 'Exports', values: ['FY26', ...YRS].map(y => Math.round(BL[y].exports / 100) / 10), fmt: 'n1' }, { name: 'Others', values: ['FY26', ...YRS].map(y => Math.round(BL[y].others / 100) / 10), fmt: 'n1', color: '#8a8f98' }], minLabel: 1, source: 'AR FY26 (FY26 mix); GAM estimates' },
      { type: 'column', title: 'Exports: US$106 mn to US$142 mn in a year', unit: 'Export sales (US$ million)', x: ['FY25', 'FY26'], series: [{ name: 'Exports', values: [C.fy26.exportSalesUsdMnFy25, C.fy26.exportSalesUsdMn], fmt: 'n1' }], labels: 'all', source: 'AR FY26 (Directors\' report)' },
    ] },
    { bullets: [
      `**Exports.** US$${n1(C.fy26.exportSalesUsdMn)} mn of sales in FY26 (+34%) and a record US$${C.fy26.exportOrdersWonUsdMn} mn of export orders (France, USA, Sweden, Sri Lanka and others), leaving a US$${C.fy26.exportOrderBookUsdMn} mn book at 1-Apr-2026 (US$465 mn in July). Products: software-defined radios (a ~₹2,000 cr order last year), satcom, TR modules and airborne modules built to print for global OEMs, radars, EW and counter-drone systems. Target: >10% of revenue in 4-5 years; +1-2pp in the next 1-1.5 years. We model ${n1(lineShare('FY29E', 'exports'))}% by FY29E.`,
      `**Non-defence.** ₹${n0(C.profile.revenueMixFy26.nonDefence)} cr of FY26 turnover and ₹${n0(C.fy26.ordersNonDefence)} cr of orders: EVMs and VVPATs (lumpy, tied to election cycles), homeland security and smart cities, rail (a 5G solution for RDSO) and metro systems, ATM/ASMGCS for airports, space electronics, medical (via GE BE). Target 15-20% of revenue "over a period of time", but FY27 guidance is still 90:10 defence to non-defence. We model ${n1(lineShare('FY29E', 'nonDefence'))}% by FY29E.`,
      `**Subsidiaries and associates add little.** BEL-Thales (74%) earned ₹1 cr on ₹146 cr of FY26 revenue; GE BE (26%, CT and X-ray components with GE Healthcare) earned ₹154 cr on ₹1,922 cr, of which BEL's share is ~₹40 cr; BEL IAI AeroSystems (40%) supports Israeli-origin missile systems. Consolidated and standalone profit differ by under 1%.`,
    ] },
    { callout: 'Diversification is a sensible hedge against a single customer, but on our numbers defence is still ~85% of revenue in FY29E. The investment case rests on Indian defence orders and on BEL keeping its share of them.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a wide incumbency moat, no pricing power, and a slowly narrowing lead',
  blocks: [
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (company filings and calls to Sep-2026)' },
    { callout: '**Honest verdict:** BEL has a real moat, built on 70 years as the armed forces\' electronics house, scale across nine units, DRDO partnerships and system-integration skills that few Indian firms can match. But the moat protects volume, not price: MoD benchmarks prices, and the margin gains since FY23 came from indigenisation and cost. The lead is also narrowing at the edges: Adani won Netra Mk2, private firms are entering missiles and counter-drone, and DRDO transfers technology to more than one producer. We expect BEL to keep most of the big programmes and lose share in new subsystem contests.' },
  ],
};

module.exports = { orders, beyond, moat };
