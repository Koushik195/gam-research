// KPIL report, part 3: order book, businesses in numbers, competitive position.
const X = require('./KPIL.ctx');
const { C, D, n0, n1, pc, rup, SA, SQ, QL, A26, A25, Q1, FY26, BL, CG } = X;
const { NAME, KEY } = require('./KPIL.part2');
const OB = C.orderBook, SRC = 'KPIL investor presentations (Q4FY23 to Q1FY27); Q1FY27 call (11-Aug-2026)';
const mix = Q1.bookMix, BB = Q1.bookByBusiness, cover = Q1.orderBook / A26.rev;
const qg = (k, q) => { const i = QL.indexOf(q); return i >= 4 && SQ[i - 4][k] ? Math.round((SQ[i][k] / SQ[i - 4][k] - 1) * 100) : null; };
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], ya = l => SA.find(a => a.fy === l);
const LN = ['td', 'bf', 'og', 'water', 'rail', 'urban', 'others'];
const cell = v => v == null ? '–' : n0(v);
const f3 = k => `₹${n0(BL.FY27E[k])} / ${n0(BL.FY28E[k])} / ${n0(BL.FY29E[k])} cr`;
const yrs = (bk, k) => `${n1(bk / A26[k])}x FY26 revenue`;

const orders = {
  id: 'orders', nav: 'Order book', kicker: 'Orders', title: `Order book ₹${n0(Q1.orderBook)} cr: ${n1(cover)} years of revenue, but it has stopped growing`,
  blocks: [
    { p: `Kalpataru's order book was ₹${n0(Q1.orderBook)} cr at June 2026, with about ₹${n0(Q1.l1)} cr more where it is the lowest bidder (L1), against FY26 revenue of ₹${n0(A26.rev)} cr. The book grew fast in FY23 and FY24 (orders of ₹${n0(OB.intake[0][1])} cr and ₹${n0(OB.intake[1][1])} cr) and has been flat since: ₹${n0(OB.history[3][1])} cr at March 2025, ₹${n0(OB.history[4][1])} cr at March 2026. Orders won were ₹${n0(FY26.orderIntake)} cr in FY26, a little below revenue, and ₹${n0(Q1.orderIntakeYtd)} cr in FY27 to the date of the results. Management guides to ₹30,000 cr for FY27 and says it may raise that after the second quarter. ${mix.td + mix.bf}% of the book is T&D and buildings; ${100 - Q1.bookGeo.india}% is outside India.` },
    { pair: [
      { type: 'column', title: `Order book: ₹${n0(OB.history[0][1])} cr to ₹${n0(Q1.orderBook)} cr; flat for 15 months`, unit: 'Order book (₹ crore)', x: OB.history.map(r => r[0]), series: [{ name: 'Order book', values: OB.history.map(r => r[1]), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'hbar', title: 'Where the order book is, June 2026', unit: '% of order book', x: ['India', 'Africa', 'Americas', 'Middle East', 'Europe', 'Rest of Asia'], series: [{ name: 'Share', values: [Q1.bookGeo.india, Q1.bookGeo.africa, Q1.bookGeo.americas, Q1.bookGeo.middleEast, Q1.bookGeo.europe, Q1.bookGeo.restOfAsia], fmt: 'pct0' }], labels: 'all', source: 'KPIL Q1FY27 presentation (11-Aug-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'Order book by business, June 2026', head: ['Business', 'Share of book', '₹ crore', 'Cover', 'Comment'], wide: [4], rows: [
      ['Power T&D', `${mix.td}%`, n0(BB.td), yrs(BB.td, 'tdRev'), `India 765 kV and HVDC lines, substations; Nordics (Linjemontage book ₹${n0(Q1.lmgBook)} cr), Africa, Latin America, the Middle East`],
      ['Buildings & factories', `${mix.bf}%`, n0(BB.bf), yrs(BB.bf, 'bfRev'), `Residential towers for large developers, data centres, airports, industrial plants; intake ₹${n0(FY26.bfIntake)} cr in FY26`],
      ['Water', `${mix.water}%`, n0(BB.water), yrs(BB.water, 'waterRev'), `About ₹${n0(Q1.jjmBook)} cr is Jal Jeevan Mission work that moves only as states pay`],
      ['Oil & gas', `${mix.oilGas}%`, n0(BB.oilGas), yrs(BB.oilGas, 'ogRev'), 'Running down; large Middle East bids awaited'],
      ['Urban infrastructure', `${mix.urban}%`, n0(BB.urban), yrs(BB.urban, 'urbanRev'), 'Metro and tunnel jobs; six tunnel-boring machines in use'],
      ['Railways', `${mix.rail}%`, n0(BB.rail), yrs(BB.rail, 'railRev'), 'Selective bidding; old projects being closed'],
      { hl: true, cells: ['**Total**', '**100%**', `**${n0(Q1.orderBook)}**`, `**${n1(cover)}x**`, `India ${Q1.bookGeo.india}% / international ${100 - Q1.bookGeo.india}%`] },
    ], source: 'KPIL Q1FY27 presentation (11-Aug-2026) and call' } },
    { callout: `**How we use the book.** ${n1(cover)} years of cover supports growth of 10-12% a year, not 15-20%, unless order intake picks up: for the book to hold its cover at our FY27E revenue, Kalpataru needs about ₹${n0(Math.round(X.F.sales[0] * 1.1 / 500) * 500)} cr of orders this year. Two parts of the book convert slowly (water, ₹${n0(BB.water)} cr; older railway jobs). We forecast revenue growth of {{F.salesGrowth.0|pct}} in FY27E, below the "at least 15% on an annualised basis" management guides, and {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} after.` },
  ],
};

const segments = {
  id: 'segments', nav: 'Businesses in numbers', kicker: 'Segments', title: 'T&D and buildings carried the growth; water halved from its peak; no business reports its margin',
  blocks: [
    { exhibit: { type: 'table', title: 'Revenue by business (₹ crore)', head: ['Business', ...L5, 'FY26 growth', 'Q1FY27', 'Q1 growth'], rows: [
      ...LN.map(k => [NAME[k], ...L5.map(l => cell(ya(l)[KEY[k]])), pc((A26[KEY[k]] / A25[KEY[k]] - 1) * 100), cell(SQ.at(-1)[KEY[k]]), qg(KEY[k], 'Q1FY27') == null ? '' : pc(qg(KEY[k], 'Q1FY27'))]),
      { hl: true, cells: ['**Revenue**', ...L5.map(l => `**${n0(ya(l).rev)}**`), `**${pc((A26.rev / A25.rev - 1) * 100)}**`, `**${n0(SQ.at(-1).rev)}**`, `**${pc(qg('rev', 'Q1FY27'))}**`] },
      ['EBITDA margin (company)', ...L5.map(l => n1(ya(l).opm) + '%'), '', n1(SQ.at(-1).opm) + '%', ''],
    ], source: `${SRC}. T&D includes Linjemontage and, to FY26, Fasttel (Brazil, ₹358 cr in FY26, nil from FY27)` } },
    { pair: [
      { type: 'stacked', title: 'T&D and buildings are 72% of revenue', unit: 'Revenue (₹ crore)', x: L5, series: [{ name: 'Power T&D', values: L5.map(l => ya(l).tdRev), fmt: 'num' }, { name: 'Buildings & factories', values: L5.map(l => ya(l).bfRev), fmt: 'num' }, { name: 'Water', values: L5.map(l => ya(l).waterRev), fmt: 'num' }, { name: 'Oil & gas, railways, urban, others', values: L5.map(l => ya(l).rev - ya(l).tdRev - ya(l).bfRev - ya(l).waterRev), fmt: 'num' }], labels: 'none', source: SRC },
      { type: 'line', title: `Quarterly EBITDA margin: ${n1(SQ.at(-1).opm)}% in Q1FY27, the best of nine quarters`, unit: 'EBITDA margin (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 6, max: 10, source: 'Screener.in (consolidated quarters); KPIL presentations' },
    ] },
    { exhibit: { type: 'table', title: 'What each business is doing', head: ['Business', 'Now', 'Our forecast (FY27-29E)'], wide: [1, 2], rows: [
      ['Power T&D', `₹${n0(A26.tdRev)} cr, ${pc((A26.tdRev / A25.tdRev - 1) * 100)} in FY26; Q1FY27 ${pc(qg('tdRev', 'Q1FY27'))} reported, about +10% without Brazil; management expects 20%+ for the year`, `${f3('td')}: +15% / +14% / +12% on the base without Brazil`],
      ['Buildings & factories', `₹${n0(A26.bfRev)} cr, ${pc((A26.bfRev / A25.bfRev - 1) * 100)}; Q1FY27 ${pc(qg('bfRev', 'Q1FY27'))}`, `${f3('bf')}: growth slows as the base grows`],
      ['Oil & gas', `₹${n0(A26.ogRev)} cr, ${pc((A26.ogRev / A25.ogRev - 1) * 100)}; Q1FY27 ${pc(qg('ogRev', 'Q1FY27'))}`, `${f3('og')}: the book is short; new awards rebuild revenue only in FY29E`],
      ['Water', `₹${n0(A26.waterRev)} cr, ${pc((A26.waterRev / A25.waterRev - 1) * 100)}; Q1FY27 ${pc(qg('waterRev', 'Q1FY27'))}`, `${f3('water')}: tied to collections`],
      ['Railways', `₹${n0(A26.railRev)} cr; Q1FY27 ${pc(qg('railRev', 'Q1FY27'))}`, `${f3('rail')}: run-down, then flat`],
      ['Urban infrastructure', `₹${n0(A26.urbanRev)} cr, ${pc((A26.urbanRev / A25.urbanRev - 1) * 100)}; Q1FY27 ${pc(qg('urbanRev', 'Q1FY27'))}`, `${f3('urban')}`],
      ['Others', `₹${n0(A26.othersRev)} cr; Q1FY27 ₹${n0(SQ.at(-1).othersRev)} cr after the sale of Vindhyachal Expressway`, `${f3('others')}: non-core assets being sold or closed`],
    ], source: `${SRC}; GAM estimates` } },
  ],
};

const SET = ['KPIL', 'KEC', 'NCC', ...CG];
const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: qualified for the largest jobs and better financed than its rival, but a price-taker',
  blocks: [
    { p: `A contractor's advantages are pre-qualification (few firms may bid for 765 kV or HVDC lines, tunnels or large pipelines), its own tower supply and equipment, a record of finishing, and a balance sheet that banks will back with guarantees. Kalpataru has all four. None of them stops a rival from bidding lower, and the proof is the margin: ${n1(ya('FY22').opm)}-${n1(ya('FY26').opm)}% for five years with no upward trend. Its real edge over its closest peer, KEC International, is financial: net debt of ₹${n0(Q1.netDebt)} cr and ${Q1.nwcDays} days of working capital.` },
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Source of advantage', 'Strength', 'Evidence', 'So what'], title: 'Moat test', source: 'AR FY26; KPIL presentations; KEC Q1FY27 presentation for the comparison; Screener.in; GAM Research' },
    { pair: [
      { type: 'hbar', title: 'Return on equity, FY26: below the equipment makers', unit: 'ROE, FY26 (%)', x: SET.map(X.shortName), series: [{ name: 'ROE', values: SET.map(s => X.P[s]?.roe ?? null), fmt: 'pct' }], labels: 'all', highlight: X.shortName('KPIL'), source: 'Screener.in (consolidated, FY26)' },
      { type: 'column', title: 'Kalpataru: profit per ₹100 of revenue', unit: 'Net profit margin (%)', x: X.A.labels.slice(-8), series: [{ name: 'Net margin', values: X.A.labels.slice(-8).map((_, i) => { const j = X.b - 7 + i; return Math.round(X.A.pat[j] / X.A.sales[j] * 1000) / 10; }), fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated); GAM Research' },
    ] },
  ],
};

module.exports = { orders, segments, moat };
