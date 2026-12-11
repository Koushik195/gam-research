// Gallantt Ispat report, part 3: unit economics (volume, EBITDA per tonne, the forecast build) and the
// competitive-advantage scorecard.
const X = require('./GALLANTT.ctx');
const { D, F, A, b, n0, n1, QS, A26, A25, shares, MULT } = X;
const q = id => QS.find(r => r.q === id);

const economics = {
  id: 'economics', nav: 'Unit economics', kicker: 'Unit economics', title: `About ₹${n0(A26.eptCompany)} of EBITDA a tonne, down from a peak of ₹11,068 in Q1FY26; we model ₹{{F.ebitda.0|num}} cr of FY27E EBITDA`,
  blocks: [
    { p: `Gallantt does not publish realisation or cost per tonne by plant. What it does publish is EBITDA per tonne of finished steel sold, including other income: ₹${n0(A25.eptCompany)} in FY25, ₹${n0(A26.eptCompany)} in FY26, ₹${n0(q('Q1FY26').eptCompany)} in Q1FY26, ₹${n0(q('Q4FY26').eptCompany)} in Q4FY26 and ₹${n0(q('Q1FY27').eptCompany)} in Q1FY27. Why the fall from Q1FY26: revenue rose 2% on flat TMT volume (191.8 kt both years), but raw-material cost rose 9%, half from buying ore outside during the pellet plant's annual shutdown and half from coal and sea freight; employee cost rose 24% (Q1FY27 call, 28-Jul-2026). Operating EBITDA (before other income) was ₹${n0(q('Q1FY27').ebitdaScreener)} cr on ₹${n0(q('Q1FY27').consRev)} cr of revenue (${n1(q('Q1FY27').ebitdaScreener / q('Q1FY27').consRev * 100)}%).` },
    { exhibit: { type: 'table', title: 'Quarterly revenue, EBITDA and unit EBITDA', head: ['Quarter', 'Revenue (₹ cr)', 'Operating EBITDA (₹ cr)', 'Margin', 'TMT sold (kt)', 'Company EBITDA/t (₹, incl. other income)', 'Net profit (₹ cr)'], rows: QS.map(r => [r.q, n0(r.consRev), n0(r.ebitdaScreener), n1(r.ebitdaScreener / r.consRev * 100) + '%', r.tmtSalesKt ? n1(r.tmtSalesKt) : '–', r.eptCompany ? n0(r.eptCompany) : '–', n0(r.pat)]), source: 'Screener.in (consolidated); Q1FY27 investor presentation pp.13, 17 (27-Jul-2026); "–" = not disclosed' } },
    { exhibit: { type: 'table', title: 'Our build (₹ crore)', head: ['', 'FY25', 'FY26', ...F.years], rows: [
      ['Revenue', n0(A.sales[b - 1]), n0(A.sales[b]), ...F.sales.map(n0)],
      ['growth', n1(A.salesGrowth[b - 1]) + '%', n1(A.salesGrowth[b]) + '%', ...F.salesGrowth.map(v => n1(v) + '%')],
      ['Operating EBITDA', n0(A.ebitda[b - 1]), n0(A.ebitda[b]), ...F.ebitda.map(n0)],
      ['margin', n1(A.ebitdaMargin[b - 1]) + '%', n1(A.ebitdaMargin[b]) + '%', ...F.ebitdaMargin.map(v => n1(v) + '%')],
      ['Steel capacity (kt, year-end)', '993', '993', '1,229', '1,229', '1,229'],
      ['Driver of the year', 'Pellet plant at full run', 'Consolidation; incentive income down', 'Monsoon Q2; expansion from H2', 'First full year of +23% capacity', 'Mines (a third of the benefit); solar'],
    ], source: 'Screener.in; GAM estimates. Reasoning for each driver in the Excel model\'s Assumptions sheet.' } },
    { bullets: [
      `**Volume:** FY27E revenue +${n1(F.salesGrowth[0])}% (H1 flat to slightly up; H2 ~8% above H2FY26 as the new capacity starts), FY28E +${n1(F.salesGrowth[1])}% (the first full year of 1.23 mtpa; ~₹${n0(F.sales[1])} cr, inside management's ₹5,300-5,400 cr), FY29E +${n1(F.salesGrowth[2])}%.`,
      `**Margin:** ${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')} in FY27-29E against 16.2% in FY25-26. Each 1 point on FY28E revenue is ~₹${n0(F.sales[1] / 100)} cr of EBITDA, or ~₹${n0(F.sales[1] / 100 * MULT.base / shares)} a share at our multiple.`,
      '**Mines:** management\'s ~₹2,000 a tonne on ~1.1-1.2 mt of steel would be ~₹220-240 cr a year of EBITDA. We take about a third in FY29E (≈1 point of margin) because the blocks are still being explored and the FY28 start is, in management\'s own word, "aggressive".',
      '**Price:** we assume flat rebar prices from the Q1FY27 level. A ₹1,000 a tonne change on ~1 mt of finished steel is ~₹100 cr of EBITDA, about 12% of our FY28E.',
    ] },
  ],
};

const SOWHAT = [
  'Protects margin against merchant induction-furnace mills; Shyam, Sarda and Godawari have the same edge.',
  'The source of the FY24-25 margin step; Kutch lacks it, so the two plants earn differently.',
  'Helps volume and a small premium; not pricing power in a commodity.',
  'Freight savings in its home markets; no raw-material advantage yet.',
  'The one possible step-change; unproven and capital-heavy.',
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a regional cost edge and a brand, not a moat',
  blocks: [
    { verdicts: D.moat.map(([a, v, e], i) => [a, v, e, SOWHAT[i]]), head: ['Source of advantage', 'Verdict', 'Evidence', 'So what'], title: 'Advantage scorecard', source: 'Company presentations and calls as cited; GAM' },
    { callout: '**Honest verdict:** there is no moat. Gallantt is a well-integrated regional rebar maker with a known brand and a dealer network. That earns it a margin above merchant mills and high utilisation. It does not give it pricing power: EBITDA per tonne fell ~21% in a year when rebar prices and coal moved against it. Captive iron ore could add a structural cost edge from FY28-29, but today it is a plan, not an asset.' },
  ],
};

module.exports = { economics, moat };
