// ABB India report, part 3: orders and backlog, one chapter per segment (Electrification, Motion, Process Automation; Robotics
// in the history chapter), and the moat scorecard. Forecasts from assumptions.json segments (checked in ABB.ctx.js).
const X = require('./ABB.ctx');
const { C, D, F, AS, n0, n1, SA, SQ, yr } = X;
const YH = SA.map(a => a.fy), YF = ['CY26E', 'CY27E', 'CY28E'], YR = [...YH, ...YF];
const segF = k => F.seg[k], mF = k => segF(k).adjEbitda.map((x, i) => Math.round(x / segF(k).revenue[i] * 1000) / 10);
const rev = (k, kr) => [...SA.map(a => a[kr]), ...segF(k).revenue.map(Math.round)];
const mar = (k, km) => [...SA.map(a => a[km]), ...mF(k)];
const gF = k => segF(k).revenue.map((x, i) => Math.round((x / (i ? segF(k).revenue[i - 1] : AS.segments.find(s => s.key === k).base) - 1) * 100));
const g3 = k => gF(k).map(v => `+${v}%`).join(' / '), m3 = k => mF(k).map(v => `${v}%`).join(' / ');
const QS = SQ.map(q => q.q), c25 = yr('CY25'), q2 = C.q2cy26, h1 = C.h1cy26;
const H1Q = SQ.filter(q => /CY26$/.test(q.q)), h1m = (kr, ks) => Math.round(H1Q.reduce((s, q) => s + q[ks], 0) / H1Q.reduce((s, q) => s + q[kr], 0) * 1000) / 10;
const segPair = (k, kr, km, name, mMin, mMax) => ({ pair: [
  { type: 'column', title: `${name} revenue: ${g3(k)} in CY26-28E on our numbers`, unit: 'Segment revenue (₹ crore); CY26-28E = GAM', x: YR, series: [{ name, values: rev(k, kr), fmt: 'num' }], labels: 'all', source: 'AR 2021-2025 segment notes; GAM estimates' },
  { type: 'line', title: `${name} EBIT margin: the 2026 squeeze and our recovery path`, unit: 'Segment result / revenue (%); CY26-28E = GAM', x: [...YH, 'H1CY26', ...YF], series: [{ name: 'Margin', values: [...SA.map(a => a[km]), h1m(kr, km.replace('Margin', 'Result')), ...mF(k)], fmt: 'pct' }], labels: 'all', min: mMin, max: mMax, source: 'AR segment notes; PL Capital / MOSL (quarters, restated); GAM estimates' },
] });

const orders = {
  id: 'orders', nav: 'Orders & backlog', kicker: 'Order book', title: 'Orders +36% in H1CY26 and a record ₹11,898 cr backlog: growth is visible; the price at which it was won is the question',
  blocks: [
    { p: `Orders grew from ₹${n0(SA[0].orders)} cr in CY21 to ₹${n0(c25.orders)} cr in CY25 (incl. Robotics' ₹${n0(c25.raOrders)} cr, lifted by a large one-time automotive order in Q4CY25) and ~₹${n0(h1.orders)} cr in H1CY26 alone (+${h1.ordersGrowthPct}%), with Q2CY26 at ₹${n0(q2.orders)} cr (+${q2.ordersGrowthPct}%: Electrification +77%, Motion +26%, Automation +24%). The backlog reached ₹${n0(q2.backlog)} cr at Jun-2026 (+${q2.backlogGrowthPct}%), split Motion ${q2.backlogMix.MO}%, Electrification ${q2.backlogMix.EL}%, Process Automation ${q2.backlogMix.PA}%. Management says ~40% of it is executable in the next two quarters and the rest over 2027. Book-to-bill has been above 1.0 in every year since CY21 (${SA.map(a => a.bookToBill.toFixed(2)).join(', ')}).` },
    { p: `**Base vs large orders.** ABB India used to split orders into base (under USD 15 mn) and large; it stopped emphasising the split in 2026 and gives no year-by-year history (gap). What we know: in Q4CY25 base orders grew 27% and total orders 52%; 30-35% of the Dec-2025 backlog was large orders (rail, metals, data-centre projects) to be executed over about two years; in Q2CY26 there were no large orders, so all of the +50% was base business. Data centres were ~10-11% of the Dec-2025 backlog and 15-17% of Q2CY26 orders.` },
    { pair: [
      { type: 'column', title: 'Orders and revenue: book-to-bill above 1 every year', unit: '₹ crore (as reported, incl. Robotics)', x: YH, series: [{ name: 'Orders', values: SA.map(a => a.orders), fmt: 'num' }, { name: 'Revenue', values: SA.map(a => a.revReported), fmt: 'num' }], labels: 'none', source: 'AR 2025 five-year summary' },
      { type: 'column', title: 'Backlog by segment (year end)', unit: '₹ crore', x: YH, series: [{ name: 'Electrification', values: SA.map(a => a.elBacklog), fmt: 'num' }, { name: 'Motion', values: SA.map(a => a.moBacklog), fmt: 'num' }, { name: 'Process Automation', values: SA.map(a => a.paBacklog), fmt: 'num' }, { name: 'Robotics', values: SA.map(a => a.raBacklog), fmt: 'num' }], labels: 'none', source: 'AR MD&A segment tables 2021-2025' },
    ] },
    { exhibit: { type: 'table', title: 'Q2CY26 orders by end market', head: ['End market', 'Share of Q2CY26 orders'], rows: [['Data centres', q2.orderMix.dataCentres], ['Metals & mining', q2.orderMix.metalsMining + '%'], ['Oil & gas', q2.orderMix.oilGas + '%'], ['Buildings & infrastructure', q2.orderMix.buildingsInfra + '%'], ['Renewables', q2.orderMix.renewables + '%'], ['Others (rail, water, process, exports, etc.)', 'balance']], source: 'Q2CY26 call (31-Jul-2026)' } },
    { callout: '**So what:** revenue growth of 15-18% a year to CY28E needs no heroic assumptions; the backlog covers most of CY26E-27E. Margin is the risk: large orders bid in 2025 at lower metal prices and a stronger rupee are executed in 2026-27.' },
  ],
};

const el = {
  id: 'electrification', nav: 'Electrification', kicker: 'Segment 1', title: `Electrification: the growth engine (data centres, buildings); EBIT margin from 22.9% (CY24) to 14.8% (Q2CY26)`,
  blocks: [
    { p: `Electrification revenue grew from ₹${n0(SA[0].elRev)} cr (CY21) to ₹${n0(c25.elRev)} cr (CY25), ${Math.round((Math.pow(c25.elRev / SA[0].elRev, 1 / 4) - 1) * 100)}% a year, and +23% in H1CY26 (Q2 +30.9% to ₹1,804 cr). Its EBIT margin rose from ${SA[0].elMargin}% to ${yr('CY24').elMargin}% in CY24, slipped to ${c25.elMargin}% in CY25 and fell to 15.1% / 14.8% in Q1/Q2CY26. Management blamed copper, silver and aluminium prices, imported material bought to bridge quality-control-order gaps, and the rupee; it took two list-price increases. Orders rose 77% in Q2CY26 and the segment backlog reached ~₹4,850 cr.` },
    segPair('el', 'elRev', 'elMargin', 'Electrification', 10, 26),
    { callout: `**Our forecast:** revenue ${g3('el')} (CY26-28E) and EBIT margin ${m3('el')}: a recovery as price increases and repriced orders come through, but well below the CY24-25 level (20.5-22.9%), which had favourable metal costs.` },
  ],
};

const mo = {
  id: 'motion', nav: 'Motion', kicker: 'Segment 2', title: 'Motion: motors, drives and rail traction; the largest backlog and the sharpest margin fall',
  blocks: [
    { p: `Motion revenue grew from ₹${n0(SA[0].moRev)} cr (CY21) to ₹${n0(c25.moRev)} cr (CY25) and +11% in H1CY26 (Q2 +16.6% to ₹1,269 cr). Its EBIT margin went from ${SA[0].moMargin}% (CY21) to ${yr('CY24').moMargin}% (CY24), ${c25.moMargin}% (CY25) and 12.0% in Q2CY26. Motors are copper-heavy, and rail propulsion orders (Vande Bharat, locomotives, metros) are long, fixed-price and competitive. Motion holds ~41% of the backlog (~₹4,900 cr) and its orders grew 26% in Q2CY26 on railways, exports and industry.` },
    segPair('mo', 'moRev', 'moMargin', 'Motion', 8, 25),
    { callout: `**Our forecast:** revenue ${g3('mo')} and EBIT margin ${m3('mo')}. The CY24 peak (22.1%) came with cheap copper and a richer mix of drives; we do not assume a return.` },
  ],
};

const pa = {
  id: 'automation', nav: 'Process Automation', kicker: 'Segment 3', title: 'Process Automation: smallest and slowest; revenue fell in CY25 and H1CY26, but orders turned up in Q2',
  blocks: [
    { p: `Process Automation (control systems, measurement and analytics, marine and ports, energy industries) grew from ₹${n0(SA[0].paRev)} cr (CY21) to ₹${n0(yr('CY24').paRev)} cr (CY24), then fell to ₹${n0(c25.paRev)} cr (CY25) and −5% in H1CY26 as large process projects ended. The 2022 sale of the high-margin turbocharger business took a service line out. EBIT margin: ${SA[0].paMargin}% (CY21), ${yr('CY24').paMargin}% (CY24), ${c25.paMargin}% (CY25), 14.6% (Q2CY26). Orders rose 24% in Q2CY26 (automotive, marine, process); backlog ~₹2,210 cr.` },
    segPair('pa', 'paRev', 'paMargin', 'Process Automation', 8, 22),
    { callout: `**Our forecast:** revenue ${g3('pa')} and EBIT margin ${m3('pa')}. The ABB group's proposed acquisition of Rotork (flow control) is not part of ABB India; any India read-across was not disclosed by 30-Sep-2026.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat scorecard', title: 'A strong but rented moat: the brand and technology are the parent\'s; the factories and channel are ABB India\'s',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Verdict', 'Evidence', 'So what'], wide: [2, 3], rows: D.moat, source: 'AR 2025; Q2CY26 call; GAM Research' } },
    { callout: '**Our read:** ABB India wins share and orders, but 2025-26 showed it cannot hold margins when input costs jump. The moat protects the top line more than the bottom line, which is why we value it below its CY24-25 multiples.' },
  ],
};

module.exports = { orders, el, mo, pa, moat };
