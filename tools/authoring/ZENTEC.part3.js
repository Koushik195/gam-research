// Zen Technologies report, part 3: order book, products & options, competitive advantage.
const X = require('./ZENTEC.ctx');
const { C, D, F, A, n0, n1, rup, SA, SQ, b, Q1, FY26, G } = X;
const OB = C.orderBook.q;
const exec4 = OB.slice(-4).reduce((s, r) => s + r[3], 0);
const cover = (Q1.orderBookEnd + Q1.julyOrder) / A.sales[b];

const orders = {
  id: 'orders', nav: 'Order book', kicker: 'Orders', title: 'The order book: from ₹692 cr to ~₹1,400 cr; FY28 still needs orders not yet won',
  blocks: [
    { p: `Zen's revenue follows its order intake with a lag of 6-12 months. FY24 closed with a ₹1,402 cr book; the company then executed ₹930 cr in FY25 while winning only ₹221 cr (₹1.7 cr in Q3FY25), so the book fell to ₹692 cr and FY26 revenue fell 29%. Orders returned in H2FY26 (₹586 cr in Q3 and ₹431 cr in Q4, much of it counter-drone after Operation Sindoor), and the book stood at ₹${n0(Q1.orderBookEnd)} cr at Jun-26 (equipment ₹${n0(Q1.orderBookEquipment)} cr, AMC ₹${n0(Q1.orderBookAmc)} cr). With the ₹${Q1.julyOrder} cr July simulator order it is ~₹${n0(Q1.orderBookEnd + Q1.julyOrder)} cr, ${n1(cover)}x FY26 revenue. The AMC part (~₹318 cr) is billed over many years, so the executable equipment book is ~₹1,100 cr: roughly our FY27E revenue of ₹{{F.sales.0|num}} cr including subsidiaries and AMC.` },
    { exhibit: { type: 'table', title: 'Order book movement by quarter (₹ crore)', head: ['Quarter', 'Opening', 'New orders', 'Executed', 'Closing'], rows: OB.map(r => [r[0], n0(r[1]), n0(r[2]), n0(r[3]), n0(r[4])]), source: rup(C.orderBook.src) + '. ' + rup(C.orderBook.qNote) } },
    { pair: [
      { type: 'column', title: 'New orders vs revenue executed, by quarter', unit: '₹ crore', x: OB.map(r => r[0]), series: [{ name: 'New orders', values: OB.map(r => Math.round(r[2])), fmt: 'num' }, { name: 'Executed', values: OB.map(r => Math.round(r[3])), fmt: 'num' }], labels: 'none', source: 'Zen quarterly investor presentations' },
      { type: 'stacked', title: 'Mix of the book: counter-drone shrank as it was delivered', unit: 'Order book by type (₹ crore)', x: ['Jun-24', 'Mar-25'], series: [{ name: 'Training simulators', values: [C.orderBook.mixJun24.training, C.orderBook.mixMar25.training], fmt: 'num' }, { name: 'Anti-drone systems', values: [C.orderBook.mixJun24.antiDrone, C.orderBook.mixMar25.antiDrone], fmt: 'num' }], labels: 'all', source: 'Q1FY25 and Q4FY25 investor presentations (later presentations split equipment/AMC only)' },
    ] },
    { callout: `**Our view:** management wants a ~₹2,500 cr book at Mar-27 after executing FY27, i.e. ~₹2,000-2,300 cr of FY27 inflows (FY26: ₹${n0(FY26.ordersWon)} cr; Q1FY27: ₹${n0(Q1.orders)} cr). Our FY28E revenue (₹{{F.sales.1|num}} cr) assumes ~₹1,700-2,000 cr of FY27 inflows: more than FY26, less than the goal. Management's ₹4,000 cr of FY27-28 revenue would need ~₹3,000 cr in FY28 and inflows well above anything Zen has achieved; the CMD himself said "what I have learned from frequent prediction is not to make any prediction" on FY27 orders (27-Jul-2026). Over the last four quarters Zen executed ₹${n0(exec4)} cr.` },
  ],
};

const products = {
  id: 'products', nav: 'Products & options', kicker: 'Growth options', title: 'The options: Air Force simulators, interceptor drones, hard-kill, robotics, exports; none yet large',
  blocks: [
    { exhibit: { type: 'table', title: 'What management is working on (as described on 4-May and 27-Jul-2026)', head: ['Product / market', 'Status', 'Size (management)', 'In our numbers?'], wide: [1], rows: [
      ['Simulator orders (Army, Navy)', `₹${Q1.julyOrder} cr tank-gunnery integration order (July-2026); two more orders expected`, '₹700-800 cr "incoming"; army + navy market ~₹25,000 cr', 'Partly (FY28E equipment ₹940 cr)'],
      ['Counter-drone (incl. AI-powered, wider frequency, radar)', 'Combat use in Op Sindoor; repeat and upgrade orders received', '"At least a couple of thousand crores" of tenders', 'Partly'],
      ['Hard-kill (L-70/ZU-23 integration, 30mm programmable ammunition, CIWS with AiTuring)', '~₹40 cr of hard-kill orders; ammunition and Arms Act licences', 'Not quantified', 'Small'],
      ['HyperStrike interceptor drone', 'Launched May-2026; ~400 km/h; production to start in FY27; ~US$10,000 a unit target price', 'Capacity 5,000 a month per shift', 'No'],
      ['Air Force simulators (C295)', 'R&D done; shortlisting for future tenders; OEM partnerships "at an advanced stage"', 'Not quantified', 'No'],
      ['Vector Technics (drone propulsion)', 'Capacity ~3 lakh units; "very small turnover" in FY26, ~50% exports', '~₹300 cr if capacity is used (CMD)', 'Small (subsidiaries)'],
      ['Vrishabh UGV, smart-border suite, cyber suite', 'Launched; trials with customers pending', '"At least two to three years" to mature (CFO)', 'No'],
      ['US and EU', 'FOCI/ITAR clearances; sub-contracting through primes', 'US$100 m "in the third year" (modest ambition)', 'No'],
    ], source: 'Q4FY26 call (4-May-2026); Q1FY27 call (27-Jul-2026) and presentation' } },
    { callout: '**So what:** Zen has more products than ever, and several (interceptor drones, hard-kill, naval simulators) fit what the forces are now buying. But its revenue still comes from two lines (simulators and counter-drone) and a handful of customers, and management\'s timelines have repeatedly slipped (the simulator pipeline has been "expected" for several quarters). We include what the order book and a moderate inflow assumption support; the options are the bull case.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a deep simulator catalogue and an early counter-drone lead, but no control over timing',
  blocks: [
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (company filings and calls to Sep-2026)' },
    { callout: '**Honest verdict:** Zen has a genuine niche moat. Few companies anywhere make simulators for Indian (often Russian-origin) equipment across the army, and its counter-drone system is battle-tested and designed in India, which matters under IDDM rules. That is why it earns 35-40% margins at volume. But it is a narrow moat in small markets: the Ministry of Defence decides when tenders come, counter-drone technology changes every year and rivals are many, and a single customer was 61% of FY25 revenue. We score the competitive position GREEN and predictability RED.' },
  ],
};

module.exports = { orders, products, moat };
