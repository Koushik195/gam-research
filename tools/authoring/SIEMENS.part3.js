// Siemens report, part 3: the three segments, orders and backlog, moat.
const X = require('./SIEMENS.ctx');
const { C, D, F, AS, n0, n1, pc, SA, SQ, QL, A26, Q1, segRev, segE } = X;
const yr = X.yr, s24 = yr('Sep24'), s25 = yr('Sep25');
const q = k => SQ.find(x => x.q === k), q0 = q('Q1FY26'), q1 = q('Q1FY27');
const sg = k => AS.segments.find(s => s.key === k);
const YRS = ['FY27E', 'FY28E', 'FY29E'];
const row = (name, key, revK, resK) => [
  [`**${name} revenue**`, n0(s24[revK]), n0(s25[revK]), n0(A26[revK]), n0(q0[revK]), n0(q1[revK]), ...YRS.map((_, i) => n0(segRev(key, i)))],
  [`${name} EBIT margin`, ...[s24, s25, A26, q0, q1].map(x => `${n1(x[resK] / x[revK] * 100)}%`), ...YRS.map((_, i) => `${n1(segE(key, i) / segRev(key, i) * 100)}%`)],
];

const segments = {
  id: 'segments', nav: 'Segments', kicker: 'Segments', title: 'Smart Infrastructure carries the profit; Digital Industries lost half its margin; Mobility is the growth engine',
  blocks: [
    { exhibit: { type: 'table', title: 'Segment revenue (₹ crore) and EBIT margin: history and our forecasts', head: ['', 'Sep-24 yr', 'Sep-25 yr', 'FY26', 'Q1FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...row('Smart Infrastructure', 'si', 'siRev', 'siResult'), ...row('Mobility', 'mo', 'moRev', 'moResult'), ...row('Digital Industries', 'di', 'diRev', 'diResult'),
    ], source: 'AR 2024-26 note 47 (Sep-24 year); Q4 FY2025 results (Sep-25 year); quarterly segment results (FY26 = sum of Jun-25 to Mar-26); GAM estimates' } },
    { pair: [
      { type: 'column', title: 'Revenue by segment and quarter: all three growing', unit: 'Segment revenue (₹ crore)', x: QL, series: [{ name: 'Smart Infrastructure', values: SQ.map(x => Math.round(x.siRev)), fmt: 'num' }, { name: 'Digital Industries', values: SQ.map(x => Math.round(x.diRev)), fmt: 'num' }, { name: 'Mobility', values: SQ.map(x => Math.round(x.moRev)), fmt: 'num' }], labels: 'none', source: 'Quarterly segment results' },
      { type: 'stacked', title: 'Our build: Smart Infrastructure stays ~55% of revenue', unit: "Segment revenue (₹ '000 crore)", x: ['FY26', ...YRS], series: [['Smart Infrastructure', 'si', 'siRev'], ['Digital Industries', 'di', 'diRev'], ['Mobility', 'mo', 'moRev']].map(([name, key, h]) => ({ name, values: [Math.round(A26[h] / 100) / 10, ...YRS.map((_, i) => Math.round(segRev(key, i) / 100) / 10)], fmt: 'n1' })), labels: 'all', source: 'Quarterly segment results; GAM estimates' },
    ] },
    { bullets: [
      `**Smart Infrastructure** (₹${n0(A26.siRev)} cr in FY26): the core. Switchgear, electrical products and building technology for utilities, data centres, offices and factories. EBIT held at 13.2-13.4% in the Sep-2024 and Sep-2025 years and 14.4% as late as the Dec-2025 quarter, then fell to ${n1(q('Q4FY26').siMargin)}% (Mar-2026) and ${n1(q1.siMargin)}% (Q1FY27) as copper and silver prices rose and the rupee weakened against the euro; management took two price increases, "not all of it has stuck" (Q6 call). ${AS.segments[0]._marginWhy.split('. We assume')[1] ? 'We assume' + AS.segments[0]._marginWhy.split('. We assume')[1] : ''}`,
      `**Digital Industries** (₹${n0(A26.diRev)} cr): automation hardware and software, largely imported from the parent. Revenue fell in the Sep-2025 year as private capex stalled, then rose ${pc((q1.diRev / q0.diRev - 1) * 100)} in Q1FY27 (solar-cell, metals, electronics, pharma customers, PL). The margin collapsed from 12.0% (Sep-2024 year) to ${n1(A26.diResult / A26.diRev * 100)}% in FY26 (1.0% in the Dec-2025 quarter): euro costs, semiconductor prices and transfer pricing set by the group (Dec-2025 presentation). We assume ${sg('di').marginPct.map(m => n1(m) + '%').join(' / ')}.`,
      `**Mobility** (₹${n0(A26.moRev)} cr): the 1,200-locomotive contract (40 delivered by Mar-2026, 80 a year in 2026-27, 100 a year from 2028), metro and high-speed-rail signalling, and bogies. Lumpy margins (3.8-11.1% a quarter in FY26); Q1FY27's ${n1(q1.moMargin)}% includes a ₹${C.q1fy27.oneOffMobilityCr} cr one-off (6.0% without). Loco and bogie contracts have price-variation clauses. We assume revenue +${sg('mo').growth[0]}% in FY27E as the loco run-rate doubles, then +15%, and EBIT of ${sg('mo').marginPct.map(m => n1(m) + '%').join(' / ')}.`,
    ] },
  ],
};

const OBK = [['Sep-24', s24.orders, s24.orderBookEnd], ['Sep-25', s25.orders, s25.orderBookEnd]];
const orders = {
  id: 'orders', nav: 'Orders & backlog', kicker: 'Orders', title: `A record ₹${n0(Q1.orderBook)} cr backlog, ~2.7x revenue, but much of it is one locomotive contract`,
  blocks: [
    { p: `New orders were ₹${n0(s24.orders)} cr in the Sep-2024 year and ₹${n0(s25.orders)} cr in the Sep-2025 year (continuing operations incl. motors; book-to-bill 1.02 in DI, 1.12 in SI and 1.49 in Mobility in FY25, Dec-2025 presentation). In the Mar-2026 quarter orders rose 32.6% to ₹6,730 cr (SI book-to-bill 1.15, Mobility 3.37 including the ₹1,825 cr bogie allocation from the parent), and in Q1FY27 they rose ${Q1.ordersYoY}% to ₹${n0(Q1.orders)} cr (${Q1.ordersYoYExLarge}% without the large rail order in Q1FY26). The backlog reached ₹${n0(Q1.orderBook)} cr at 30-Jun-2026, about 2.7x FY26 revenue. That looks like more visibility than it is: a large part is the 1,200-locomotive contract, which runs to 2035 with 35 years of maintenance, and the bogie allocation only starts in 2029. Management has not given the contract's value after the Q6 "value adjustment".` },
    { pair: [
      { type: 'column', title: 'Backlog: ₹39,770 cr (Sep-24) to ₹46,670 cr (Jun-26)', unit: 'Order backlog (₹ crore)', x: ['Sep-24', 'Sep-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Backlog', values: [s24.orderBookEnd, s25.orderBookEnd, 45030, Q1.orderBook], fmt: 'num' }], labels: 'all', source: 'Company presentations (Dec-2025, May-2026); PL/MOSL Q1FY27 notes' },
      { type: 'column', title: 'Orders: ₹16,630 cr to ₹20,040 cr a year (Sep-years)', unit: 'New orders (₹ crore)', x: OBK.map(o => o[0] + ' yr'), series: [{ name: 'Orders', values: OBK.map(o => o[1]), fmt: 'num' }], labels: 'all', source: 'Q4 & 12M FY2025 presentation (12-Dec-2025); incl. Low Voltage Motors' },
    ] },
    { callout: `**Our view:** our revenue (+{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}) is covered by orders in SI and DI only if short-cycle ordering keeps growing at ~15%: these businesses turn over their backlog in months, not years. Mobility's backlog is long and safe but slow. The backlog tells you demand is healthy; it does not tell you at what margin it will be delivered.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: brand, breadth and the parent\'s technology; weak pricing power right now',
  blocks: [
    { verdicts: D.moat, head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (AR 2024-26, presentations and broker notes to Sep-2026)' },
    { callout: '**Honest verdict:** Siemens has a real but borrowed moat. Customers specify Siemens for its brand, breadth and technology, and few rivals can sell switchgear, automation, software and rail systems as one package. But the technology and brand belong to Siemens AG, which licenses them for ~0.5% of turnover and sets the prices of the components it supplies, so the Indian company\'s margin is partly the parent\'s decision. In short-cycle products the moat did not protect margins in 2025-26: when costs rose, Siemens could not pass them on fast enough. That is the test for FY27-28.' },
  ],
};

module.exports = { segments, orders, moat };
