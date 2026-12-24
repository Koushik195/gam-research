// Aequs report, part 3: the two segments and our build, unit economics (segment EBITDA to operational EBITDA to net loss), moat.
const X = require('./AEQUS.ctx');
const { C, D, F, AJ, A, n0, n1, sa, sq, SQ, Q1, FY26, G } = X;
const f26 = sa('FY26'), f25 = sa('FY25');
const SEG = AJ.segments, sg = k => SEG.find(s => s.key === k);
const gr = k => sg(k).growth.map(v => (v >= 0 ? '+' : '−') + Math.abs(v) + '%').join(' / ');
const mg = k => sg(k).marginPct.map(v => (v >= 0 ? '' : '−') + Math.abs(v) + '%').join(' / ');
const QS = SQ.filter(q => q.aeroRev != null);
const r1 = v => Math.round(v * 10) / 10;

const segments = {
  id: 'segments', nav: 'Segments & our build', kicker: 'Segments', title: 'Aerospace is the profit engine; consumer is a start-up that loses ₹30-50 cr a quarter',
  blocks: [
    { h: 'Aerospace' },
    { p: sg('aero')._why },
    { p: `**Margin.** ${sg('aero')._marginWhy}` },
    { h: 'Consumer' },
    { p: sg('cons')._why },
    { p: `**Margin.** ${sg('cons')._marginWhy}` },
    { pair: [
      { type: 'column', title: 'Segment revenue by quarter', unit: '₹ crore', x: QS.map(q => q.q), series: [{ name: 'Aerospace', values: QS.map(q => q.aeroRev), fmt: 'num' }, { name: 'Consumer', values: QS.map(q => q.consRev), fmt: 'num' }], labels: 'all', source: 'Company presentations Q3FY26-Q1FY27' },
      { type: 'column', title: `Segment EBITDA by quarter: consumer −₹${n0(-Q1.consE)} cr in Q1FY27`, unit: '₹ crore', x: QS.map(q => q.q), series: [{ name: 'Aerospace', values: QS.map(q => q.aeroE), fmt: 'num' }, { name: 'Consumer', values: QS.map(q => q.consE), fmt: 'num' }], labels: 'all', source: 'As left' },
    ] },
    { exhibit: { type: 'table', title: 'Our build by segment (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Assumption FY27-29E'], wide: [0], rows: [
      ['Aerospace revenue', n0(f26.aeroRev), ...F.seg.aero.revenue.map(n0), `growth ${gr('aero')}`],
      ['Aerospace segment EBITDA', n0(f26.aeroE), ...F.seg.aero.adjEbitda.map(n0), `margin ${mg('aero')}`],
      ['Consumer revenue', n0(f26.consRev), ...F.seg.cons.revenue.map(n0), `growth ${gr('cons')}`],
      ['Consumer segment EBITDA', n0(f26.consE), ...F.seg.cons.adjEbitda.map(n0), `margin ${mg('cons')}`],
      ['Less: unallocated (corporate, other income inside segments)', n0(-f26.unalloc), ...F.unalloc.map(n0), 'see below'],
      { hl: true, cells: ['**EBITDA (ex other income)**', `**${n0(A.ebitda[X.b])}**`, '**{{F.ebitda.0|num}}**', '**{{F.ebitda.1|num}}**', '**{{F.ebitda.2|num}}**', 'margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}'] },
      { hl: true, cells: ['**Total revenue**', `**${n0(f26.rev)}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', 'growth {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}'] },
    ], source: 'Company presentations (FY26); GAM estimates. FY26 EBITDA is Screener operating profit (₹89 cr company operational EBITDA plus small reclassifications).' } },
    { p: `**Unallocated.** ${AJ._unallocWhy}` },
    { callout: `**Against guidance:** management guides FY27 revenue +${G.revenueGrowth[0]}-${G.revenueGrowth[1]}% and operational EBITDA about ${G.opEbitdaMultiple}x FY26 (~₹${n0(FY26.opEbitda * G.opEbitdaMultiple)} cr). We are at revenue {{F.salesGrowth.0|chg}} and EBITDA ₹{{F.ebitda.0|num}} cr: in line on aerospace, below on consumer, because consumer utilisation did not move in Q1 (${Q1.consUtil}%) and the guide needs ${G.consUtilQ4FY27[0]}-${G.consUtilQ4FY27[1]}% by Q4.` },
  ],
};

const economics = {
  id: 'economics', nav: 'Unit economics', kicker: 'Unit economics', title: `Three EBITDA numbers: segments ₹${n0(f26.segE)} cr, company ₹${n0(f26.coE)} cr, operational ₹${n0(f26.opE)} cr (FY26)`,
  blocks: [
    { p: `Aequs reports segment EBITDA (which includes the other income allocated to segments), a company EBITDA that includes all other income (₹${n0(FY26.otherIncome)} cr in FY26, of which ₹${n0(FY26.fxGain)} cr exchange gains), and an "operational" EBITDA that excludes other income. Screener's operating profit, which our model and our multiple history use, is close to the operational figure. Below EBITDA, depreciation on new plant (₹${n0(A.dep[X.b])} cr in FY26, ₹${n0(Q1.dep)} cr in Q1FY27) and finance cost take the rest, and tax is paid by the profitable aerospace entities.` },
    { exhibit: { type: 'table', title: 'From segment EBITDA to net loss (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      ['Revenue', n0(f25.rev), n0(f26.rev), n0(sq('Q1FY26').rev), n0(Q1.revenue)],
      ['Segment EBITDA (aerospace + consumer)', n0(f25.segE), n0(f26.segE), n0(sq('Q1FY26').aeroE + sq('Q1FY26').consE), n0(Q1.aeroE + Q1.consE)],
      ['Company EBITDA (incl. other income)', n0(f25.coE), n0(f26.coE), n0(sq('Q1FY26').coE), n0(Q1.coEbitda)],
      ['Other income', n0(f25.otherInc), n0(f26.otherInc), n0(sq('Q1FY26').otherInc), n0(Q1.otherIncome)],
      ['Operational EBITDA (ex other income)', n0(f25.opE), n0(f26.opE), n0(sq('Q1FY26').opE), n0(Q1.opEbitda)],
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat[2])}**`, `**${n0(FY26.pat)}**`, `**${n0(sq('Q1FY26').pat)}**`, `**${n0(Q1.pat)}**`] },
    ], source: 'Q4FY26 and Q1FY27 presentations; AR FY26; Screener.in (net profit)' } },
    { bullets: [
      `**Tax leak:** tax of ₹${n0(FY26.tax)} cr in FY26 and ₹${n0(Q1.tax)} cr in Q1FY27 on consolidated losses. ${AJ._taxWhy}`,
      `**Depreciation:** ${AJ._depWhy || 'depreciation at 9% of gross block'}`,
      `**Our path:** EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E; net profit {{F.pat.0|num}} / {{F.pat.1|num}} / {{F.pat.2|num}} cr.`,
    ] },
    { pair: [
      { type: 'line', title: 'Margins by quarter', unit: '% of revenue', x: QS.filter(q => q.opE != null).map(q => q.q), series: [{ name: 'Aerospace segment', values: QS.filter(q => q.opE != null).map(q => r1(q.aeroE / q.aeroRev * 100)), fmt: 'pct' }, { name: 'Operational EBITDA', values: QS.filter(q => q.opE != null).map(q => r1(q.opE / q.rev * 100)), fmt: 'pct' }], labels: 'all', source: 'Company presentations; GAM calculation' },
      { type: 'column', title: 'Net loss by quarter', unit: '₹ crore', x: QS.filter(q => q.pat != null).map(q => q.q), series: [{ name: 'Net profit', values: QS.filter(q => q.pat != null).map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
  ],
};

const moatRows = [
  ['Qualification on parts', '~5,740 aerospace parts approved; approvals take years to win and are rarely moved', 'Strong'],
  ['Vertical integration in one SEZ', 'Machining, forging, surface treatment and assembly at Belagavi; customers buy a "ship-set", not a part', 'Moderate-strong'],
  ['Order book', `US$${C.q1fy27.orderBookUsd} mn at Jun-26, about 3x FY26 aerospace revenue`, 'Strong'],
  ['Customer concentration', `Top two customers ${C.fy26.customer1Pct}% and ${C.fy26.customer2Pct}% of FY26 revenue`, 'Weak'],
  ['Consumer business', `Utilisation ${Q1.consUtil}%; a few large customers; no proprietary product`, 'Weak'],
  ['Balance sheet', `Net debt ₹${n0(X.J.netDebt)} cr at Jun-26 and capex ₹${n0(G.capexFY27)} cr in FY27; more equity needed`, 'Weak-moderate'],
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: real in aerospace qualifications; none yet in consumer',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: moatRows.map(r => [r[0], r[1], `**${r[2]}**`]), source: 'SBI Securities IPO note; AR FY26; Q1FY27 presentation and call; GAM Research' } },
    { p: D.moat },
    { h: 'What the bears say' },
    { bullets: D.critiques },
    { callout: '**Verdict:** a narrow but real moat in aerospace parts, the kind that compounds with build rates. The group as a whole does not yet earn its cost of capital, and its value depends on the consumer business reaching breakeven on time.' },
  ],
};

module.exports = { segments, economics, moat };
