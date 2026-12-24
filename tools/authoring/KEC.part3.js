// KEC report, part 3: order book, businesses in numbers, competitive position.
const X = require('./KEC.ctx');
const { C, D, n0, n1, pc, rup, SA, SQ, QL, A26, A25, Q1, FY26, F } = X;
const OB = C.orderBook, SRC = 'KEC investor presentations (Q4FY23 to Q1FY27); Q1FY27 call (11-Aug-2026)';
const mix = Q1.bookMix, cover = Q1.orderBook / A26.rev;
const qg = (k, q) => { const i = QL.indexOf(q); return i >= 4 && SQ[i - 4][k] ? Math.round((SQ[i][k] / SQ[i - 4][k] - 1) * 100) : null; };
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], ya = l => SA.find(a => a.fy === l);
const LINES = [['T&D (KEC)', 'tdRev'], ['SAE Towers', 'saeRev'], ['Civil', 'civilRev'], ['Transportation', 'transportRev'], ['Cables & conductors', 'cablesRev'], ['Renewables', 'renewRev'], ['Oil & gas pipelines', 'oilGasRev'], ['Inter-business eliminations', 'interSbu']];
const cell = v => v == null ? '–' : n0(v);

const orders = {
  id: 'orders', nav: 'Order book', kicker: 'Orders', title: `Order book ₹${n0(Q1.orderBook)} cr: ${n1(cover)} years of revenue, and not the constraint`,
  blocks: [
    { p: `KEC's order book was ₹${n0(Q1.orderBook)} cr in August 2026, with about ₹${n0(Q1.l1)} cr more where it is the lowest bidder (L1), against FY26 revenue of ₹${n0(A26.rev)} cr. Orders won were ₹${n0(FY26.orderIntake)} cr in FY26 and ₹${n0(Q1.orderIntakeYtd)} cr in FY27 to the date of the results; management aims at about ₹30,000 cr for the year, 60-70% of it T&D. ${mix.td + mix.sae}% of the book is T&D and SAE; ${mix.international}% is outside India, and about ${Q1.middleEastShare}% of book plus L1 is in Saudi Arabia and the UAE. The book has never been KEC's problem: it was ₹${n0(OB.history[0][1])} cr in March 2023, when margin was 4.6%. What matters is the price at which the work was won and the cost at which it is built.` },
    { pair: [
      { type: 'column', title: `Order book: ₹${n0(OB.history[0][1])} cr to ₹${n0(Q1.orderBook)} cr`, unit: 'Order book (₹ crore)', x: OB.history.map(r => r[0]), series: [{ name: 'Order book', values: OB.history.map(r => r[1]), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: 'Orders won: ₹25,280 cr in FY26, a record', unit: 'Order intake (₹ crore)', x: OB.intake.map(r => r[0]), series: [{ name: 'Order intake', values: OB.intake.map(r => r[1]), fmt: 'num' }], labels: 'all', source: SRC },
    ] },
    { exhibit: { type: 'table', title: 'Order book by business, Aug-2026', head: ['Business', 'Share of book', 'Approx. ₹ crore', 'Comment'], wide: [3], rows: [
      ['T&D (KEC)', `${mix.td}%`, n0(Q1.orderBook * mix.td / 100), 'India 765 kV and HVDC lines, substations; Saudi Arabia and UAE; largest-ever order (₹3,000 cr+) in the Gulf'],
      ['SAE Towers', `${mix.sae}%`, n0(Q1.orderBook * mix.sae / 100), 'US, Mexico and Brazil tower and pole supply; ₹1,650 cr of orders in Q1FY27'],
      ['Civil', `${mix.civil}%`, n0(Q1.orderBook * mix.civil / 100), `Buildings, factories, data centres, thermal civil works; includes ₹1,200-1,300 cr of Jal Jeevan Mission water work on which payment is overdue`],
      ['Transportation', `${mix.transport}%`, n0(Q1.orderBook * mix.transport / 100), 'Being run down; KEC bids only for technology-led railway work (Kavach, signalling, tunnel ventilation)'],
      ['Cables, renewables, oil & gas', `${mix.cables + mix.renewables + mix.oilGas}%`, n0(Q1.orderBook * (mix.cables + mix.renewables + mix.oilGas) / 100), 'Short-cycle cable orders; one or two solar EPC jobs'],
      { hl: true, cells: ['**Total**', '**100%**', `**${n0(Q1.orderBook)}**`, `India ${mix.domestic}% / international ${mix.international}%`] },
    ], source: 'KEC Q1FY27 presentation (10-Aug-2026; shares read from the chart, small slices approximate); PL (12-Aug-2026)' } },
    { callout: `**How we use the book.** Order book plus L1 of about ₹${n0(Q1.orderBookPlusL1)} cr is ${n1(Q1.orderBookPlusL1 / A26.rev)} years of revenue, enough for the 12-15% growth management guides. KEC grew 8% in FY26 and nothing in Q1FY27 with the same cover, because sites, shipping and client payments, not orders, set the pace. We forecast revenue growth of {{F.salesGrowth.0|pct}} in FY27E, well below guidance, and {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} after.` },
  ],
};

const segments = {
  id: 'segments', nav: 'Businesses in numbers', kicker: 'Segments', title: 'T&D carried all the growth; civil and railways shrank; no business reports its margin',
  blocks: [
    { exhibit: { type: 'table', title: 'Revenue by business (₹ crore)', head: ['Business', ...L5, 'FY26 growth', 'Q1FY27', 'Q1 growth'], rows: [
      ...LINES.map(([name, k]) => [name, ...L5.map(l => cell(ya(l)[k])), k === 'interSbu' || !A25[k] ? '' : pc((A26[k] / A25[k] - 1) * 100), cell(SQ.at(-1)[k]), k === 'interSbu' || qg(k, 'Q1FY27') == null ? '' : pc(qg(k, 'Q1FY27'))]),
      { hl: true, cells: ['**Revenue**', ...L5.map(l => `**${n0(ya(l).rev)}**`), `**${pc((A26.rev / A25.rev - 1) * 100)}**`, `**${n0(SQ.at(-1).rev)}**`, `**${pc(qg('rev', 'Q1FY27'))}**`] },
      ['EBITDA margin (company)', ...L5.map(l => n1(ya(l).opm) + '%'), '', n1(SQ.at(-1).opm) + '%', ''],
    ], source: `${SRC}. Renewables was inside T&D or not shown separately in FY22` } },
    { pair: [
      { type: 'stacked', title: 'T&D is two-thirds of revenue again', unit: 'Revenue (₹ crore)', x: L5, series: [{ name: 'T&D incl. SAE', values: L5.map(l => ya(l).tdTotalRev), fmt: 'num' }, { name: 'Civil', values: L5.map(l => ya(l).civilRev), fmt: 'num' }, { name: 'Transportation', values: L5.map(l => ya(l).transportRev), fmt: 'num' }, { name: 'Cables and others', values: L5.map(l => ya(l).rev - ya(l).tdTotalRev - ya(l).civilRev - ya(l).transportRev), fmt: 'num' }], labels: 'none', source: SRC },
      { type: 'line', title: 'Quarterly EBITDA margin: 5.8% in Q1FY27, lowest in nine quarters', unit: 'EBITDA margin (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 4, max: 9, source: SRC },
    ] },
    { exhibit: { type: 'table', title: 'What each business is doing', head: ['Business', 'Now', 'Our forecast'], wide: [1, 2], rows: [
      ['T&D (KEC)', `₹${n0(A26.tdRev)} cr, +22% in FY26; Q1FY27 ${pc(qg('tdRev', 'Q1FY27'))} as ~₹${Q1.revenueDeferred} cr of Gulf revenue slipped. Intake ₹${n0(FY26.tdIntake)} cr in FY26 (T&D total)`, `₹${n0(X.BL.FY27E.td)} / ${n0(X.BL.FY28E.td)} / ${n0(X.BL.FY29E.td)} cr (FY27-29E): slow first half, then the book converts`],
      ['SAE Towers', `₹${n0(A26.saeRev)} cr, +36%; orders ₹1,650 cr in Q1FY27; the US utility market is tight on tower supply`, `₹${n0(X.BL.FY27E.sae)} / ${n0(X.BL.FY28E.sae)} / ${n0(X.BL.FY29E.sae)} cr: the fastest-growing line`],
      ['Civil', `₹${n0(A26.civilRev)} cr, −15%: labour shortages, slow water jobs, clients short of funds`, `₹${n0(X.BL.FY27E.civil)} / ${n0(X.BL.FY28E.civil)} / ${n0(X.BL.FY29E.civil)} cr: recovery from a ₹10,000 cr+ book, below management's hopes`],
      ['Transportation', `₹${n0(A26.transportRev)} cr, −26%; Q1FY27 ${pc(qg('transportRev', 'Q1FY27'))}`, `₹${n0(X.BL.FY27E.transport)} / ${n0(X.BL.FY28E.transport)} / ${n0(X.BL.FY29E.transport)} cr: run-down continues, then flat`],
      ['Cables & conductors', `₹${n0(A26.cablesRev)} cr, +23%; Q1FY27 ${pc(qg('cablesRev', 'Q1FY27'))}; ~₹3,000 cr possible on present assets (management)`, `₹${n0(X.BL.FY27E.cables)} / ${n0(X.BL.FY28E.cables)} / ${n0(X.BL.FY29E.cables)} cr`],
      ['Renewables, oil & gas', `₹${n0(A26.renewRev + A26.oilGasRev)} cr together, down from ₹${n0(A25.renewRev + A25.oilGasRev)} cr`, `₹${n0(X.BL.FY27E.renew + X.BL.FY27E.oilGas)} / ${n0(X.BL.FY28E.renew + X.BL.FY28E.oilGas)} / ${n0(X.BL.FY29E.renew + X.BL.FY29E.oilGas)} cr: selective bidding`],
    ], source: `${SRC}; GAM estimates` } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: qualified everywhere, protected nowhere',
  blocks: [
    { p: 'A transmission contractor\'s advantages are pre-qualification (few firms may bid for 765 kV or HVDC lines), its own tower supply, and a record of finishing. KEC has all three, and so do Kalpataru Projects and L&T. None of them stops a rival from bidding lower. The test of a moat is margin and return on capital through the cycle, and KEC fails it: EBITDA margin of 4.6-7.1% in FY23-26 against 8-9% at Kalpataru (Screener basis), and a return on equity of about 10%.' },
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Source of advantage', 'Strength', 'Evidence', 'So what'], title: 'Moat test', source: 'AR FY26; KEC presentations; Screener.in; GAM Research' },
    { pair: [
      { type: 'hbar', title: 'Return on equity, FY26: KEC lowest of the group', unit: 'ROE, FY26 (%)', x: ['KEC', ...X.SET].map(X.shortName), series: [{ name: 'ROE', values: ['KEC', ...X.SET].map(s => X.P[s]?.roe ?? null), fmt: 'pct' }], labels: 'all', highlight: 'KEC International', source: 'Screener.in (consolidated, FY26)' },
      { type: 'column', title: 'KEC: profit per ₹100 of revenue', unit: 'Net profit margin (%)', x: X.A.labels.slice(-8), series: [{ name: 'Net margin', values: X.A.labels.slice(-8).map((_, i) => { const j = X.b - 7 + i; return Math.round(X.A.pat[j] / X.A.sales[j] * 1000) / 10; }), fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated); GAM Research' },
    ] },
  ],
};

module.exports = { orders, segments, moat };
