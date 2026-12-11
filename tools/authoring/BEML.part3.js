// BEML report, part 3: the three business groups (revenue history and our build), the order book, and the moat scorecard.
const X = require('./BEML.ctx');
const { C, D, AS, n0, n1, rup, SA, BL, YRS, LBL } = X;
const OB = C.orderBook.history, G = C.guidance;
const L5 = SA.filter(a => a.mc != null);
const gr = (k, y0, y1) => Math.round((BL[y1][k] / BL[y0][k] - 1) * 100);

const groups = {
  id: 'groups', nav: 'The three businesses', kicker: 'Business groups', title: 'Rail & Metro is the growth engine, Defence the steady climber, Mining the cyclical base',
  blocks: [
    { exhibit: { type: 'table', title: 'Revenue by business group (₹ crore)', head: ['', ...L5.map(a => a.fy), ...YRS], rows: BL._lines.map(k => [LBL[k], ...L5.map(a => n0(a[k])), ...YRS.map(y => n0(BL[y][k]))]).concat([{ hl: true, cells: ['**Total**', ...L5.map(a => `**${n0(a.rev)}**`), ...YRS.map(y => `**${n0(X.blSum(y))}**`)] }]), source: 'Investor presentation (10-Jun-2026) for FY22-26; GAM Research estimates for FY27-29E' } },
    { h: 'Rail & Metro' },
    { p: `Rail & Metro revenue fell from ₹${n0(L5[0].rm)} cr (FY22, Mumbai and Delhi metro cars) to ₹${n0(L5[3].rm)} cr in FY25 as old orders finished and new ones were still in prototype; it recovered to ₹${n0(L5[4].rm)} cr in FY26 and grew 178% in Q1FY27. The book is the largest it has been: ₹11,320 cr at Mar-2026 (Vande Bharat sleeper rakes, 600 LHB coaches, Bengaluru Phase-2 driverless sets, two 280 km/h trainsets, the first export order). ${rup(AS.businessLines._rmWhy)}` },
    { h: 'Defence & Aerospace' },
    { p: `Defence revenue is lumpy (₹${n0(L5[0].def)} cr in FY22, ₹${n0(L5[1].def)} cr in FY23, ₹${n0(L5[2].def)} cr in FY24, ₹${n0(L5[3].def)} cr in FY25, ₹${n0(L5[4].def)} cr in FY26) because it follows a few large vehicle and ARV orders. ${rup(AS.businessLines._defWhy)} We grow it ${gr('def', 'FY26', 'FY27E')}%, ${gr('def', 'FY27E', 'FY28E')}% and ${gr('def', 'FY28E', 'FY29E')}%.` },
    { h: 'Mining & Construction' },
    { p: `Mining & Construction was half of revenue in FY22-25 and the most profitable on management's description (high-end machines and spares). ${rup(AS.businessLines._mcWhy)}` },
    { callout: `**Our build vs management:** we have ₹{{F.sales.0|num}} cr for FY27E ({{F.salesGrowth.0|chg}}), below the "high 20s" guide, because mining is falling and Q1 is only ~15% of a typical year. Rail & Metro is ${Math.round(BL.FY27E.rm / X.blSum('FY27E') * 100)}% of our FY27E revenue and ${Math.round(BL.FY29E.rm / X.blSum('FY29E') * 100)}% of FY29E; management's medium-term mix is 65-70% rail + defence.` },
  ],
};

const orders = {
  id: 'orders', nav: 'Order book', kicker: 'Order book', title: `A record ₹${n0(OB.at(-1)[1])} cr book, two-thirds rail; but the FY26 target was missed by ~₹4,000 cr`,
  blocks: [
    { pair: [
      { type: 'column', title: 'Order book nearly doubled since Mar-2023', unit: 'Order book (₹ crore)', x: OB.map(o => o[0].replace(/^\d+-/, '')), series: [{ name: 'Order book', values: OB.map(o => o[1]), fmt: 'num' }], labels: 'all', source: rup(C.orderBook.src) },
      { type: 'hbar', title: 'The book by business (Aug-2026)', unit: 'Share of the order book (%)', x: ['Rail & Metro', 'Defence', 'Exports', 'Mining & Construction'], series: [{ name: 'Share', values: [65, 25, 6, 4], fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 call (13-Aug-2026)' },
    ] },
    { bullets: [
      `**Size:** ₹${n0(OB.at(-2)[1])} cr at Mar-2026 (3.7x FY26 revenue), ₹${n0(OB.at(-1)[1])} cr at 1-Jul-2026. About ₹5,500 cr was executable in FY27 at the start of the year, "first time in the history of the company" (CMD).`,
      `**Inflow:** ₹4,154 cr in FY26 (AR); ₹1,181 cr in Q1FY27 (half defence). Management had expected a ₹20,000 cr book at Mar-2026 and fell short by ~₹4,000 cr (export, MoD and mining orders slipped; 16 HSR sets not finalised).`,
      `**FY27 target:** ${rup(G.orders)}`,
      '**What the book does not tell you:** its margin. The two contracts that caused FY26\'s losses were in the book for years; the CMD says current metro, rail and defence projects are not loss-making.',
    ] },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat scorecard: incumbency and government preference, not cost or pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Verdict', 'Evidence'], wide: [2], rows: D.moat.map(r => r.map(rup)), source: 'AR FY26; company calls; Screener.in; GAM Research' } },
    { callout: '**Verdict: a narrow moat.** BEML wins because government buyers prefer an Indian, state-owned supplier with a long record, and because few Indian firms can build metro cars, 200-tonne trucks and missile carriers. That keeps the order book full. It has not produced pricing power: margins are thin, contracts are fixed-price, and the best year earned a 15-16% ROCE. If there is a moat, it protects revenue, not returns.' },
  ],
};

module.exports = { groups, orders, moat };
