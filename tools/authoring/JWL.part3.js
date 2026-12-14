// JWL report, part 3: revenue build by business, the order book, and the moat scorecard.
const X = require('./JWL.ctx');
const { C, D, AS, n0, n1, rup, SA, SQ, BL, YRS, LBL, LINES, blSum, F } = X;
const OB = C.orderBook.history, pk = OB.reduce((a, o) => (o[1] > a[1] ? o : a)), end = OB.at(-1);
const W = AS.businessLines, A3 = SA.slice(-3), T = C.fy26.standalone.revenue;
const trk = C.track.map(r => r.map(rup));

const segments = {
  id: 'segments', nav: 'Business by business', kicker: 'Segments', title: 'Where the revenue comes from, and what we assume for each line',
  blocks: [
    { exhibit: { type: 'table', title: 'Our revenue build (₹ crore)', head: ['', 'FY26', ...YRS], rows: [
      ...LINES.map(k => [LBL[k], ...['FY26', ...YRS].map(y => n0(BL[y][k]))]),
      { hl: true, cells: ['**Total (consolidated)**', ...['FY26', ...YRS].map(y => `**${n0(blSum(y))}**`)] },
      ['growth', '−26%', '{{F.salesGrowth.0|chg}}', '{{F.salesGrowth.1|chg}}', '{{F.salesGrowth.2|chg}}'],
    ], source: 'AR FY26 (product table, AOC-1) for FY26; GAM Research estimates. Wheelsets are shown after removing sales to Jupiter itself (our derivation).' } },
    { pair: [
      { type: 'stacked', title: 'Product revenue: wagons made the boom and the bust', unit: 'Standalone revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Wagons', values: SA.map(a => Math.round(a.wagRev)), fmt: 'num' }, { name: 'Truck bodies', values: SA.map(a => Math.round(a.cvRev)), fmt: 'num' }, { name: 'Containers, crossings, other', values: SA.map(a => Math.round(a.ctRev + a.cmsRev + a.othRev)), fmt: 'num' }], labels: 'none', source: 'Annual reports FY22-FY26 (MD&A product tables)' },
      { type: 'column', title: 'Wheelsets sold: 5,290 in Q4, 1,282 in Q1FY27', unit: 'Wheelsets (number)', x: SQ.map(q => q.q), series: [{ name: 'Wheelsets', values: SQ.map(q => q.wheelsets), fmt: 'num' }], labels: 'all', source: 'Quarterly results presentations' },
    ] },
    { h: 'Wagons' }, { p: rup(W._wagWhy) },
    { h: 'Truck bodies, containers, crossings' }, { p: rup(W._cvcWhy) },
    { h: 'Wheelsets and the Odisha plant' }, { p: rup(W._whlWhy) },
    { h: 'Batteries and brakes' }, { p: rup(W._nwWhy) },
    { callout: `**The wheelset drop is the line to watch.** Wheelset sales to outsiders are the group's best business: revenue outside the parent fell from ~₹135 cr in Q4FY26 to ~₹52 cr in Q1FY27, and that is why the group's margin (9.7%) was below the parent's (10.6%). We assume it recovers from Q2. If it stays at the Q1 level, FY27E revenue would be ~₹150 cr lower.` },
  ],
};

const orders = {
  id: 'orders', nav: 'Order book', kicker: 'Order book', title: `The order book has shrunk for nine quarters: ₹${n0(pk[1])} cr to ₹${n0(end[1])} cr`,
  blocks: [
    { pair: [
      { type: 'column', title: `Order book: −${Math.round((1 - end[1] / pk[1]) * 100)}% since March 2024`, unit: 'Order book (₹ crore)', x: OB.map(o => o[0]), series: [{ name: 'Order book', values: OB.map(o => o[1]), fmt: 'num' }], labels: 'all', source: 'Quarterly results presentations, Jun-2023 to Aug-2026' },
      { type: 'hbar', title: 'What is in it (Jun-2026, approximate)', unit: '₹ crore', x: C.orderBook.mix.map(r => r[0].replace(/ \(.*/, '')), series: [{ name: 'Jun-2026', values: C.orderBook.mix.map(r => r[1]), fmt: 'num' }], labels: 'all', source: 'Q1FY27 call (rounded by management; the parts add to slightly more than the total)' },
    ] },
    { bullets: [
      `**Coverage looks fine on paper:** ₹${n0(end[1])} cr is ${n1(end[1] / C.fy26.revenueConsol)} years of FY26 revenue. But only about ₹3,000 cr is wagons, and ~₹400 cr of the battery orders is a project JEM must build and own, so it will not turn into sales quickly.`,
      '**It is not being replaced:** Q1FY27 brought ₹475 cr of orders against ₹671 cr of revenue.',
      '**The mix has changed:** of about 7,400 wagons on order in March 2026, ~5,400 were for private buyers and only ~2,000 for the Railways. The Railways part of the last big tender is nearly finished.',
      '**What would change it:** a one-lakh-wagon tender (₹40,000 cr, as reported in May 2026) split among the makers could add several thousand crore for Jupiter. Management expected it by the end of 2026 when asked in June, and gave no date in August.',
    ] },
    { exhibit: { type: 'table', title: 'Guidance against results', head: ['Item', 'Guided', 'What happened'], rows: trk, source: 'Q4FY25 call (May-2025), Q3FY26 and Q4FY26 calls; AR FY26' } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat scorecard: useful integration, no pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Verdict', 'Evidence'], wide: [2], rows: D.moat.map(r => r.map(rup)), source: 'AR FY26; company presentations and calls; GAM Research' } },
    { callout: '**Verdict: a thin moat today, a possible one in wheels.** Jupiter makes more of a wagon in-house than most, but it sells into tenders where the lowest price wins, and ROE fell from 27% (FY24) to 6% (FY26) when volumes dropped. A working forged-wheel plant with a 10-year export contract would be a real advantage. It is 18 months away, mostly debt-funded, and a rival plant (Titagarh with Ramkrishna Forgings) is due first.' },
  ],
};
if (A3.length !== 3 || !T || !F) throw new Error('JWL part3');
module.exports = { segments, orders, moat };
