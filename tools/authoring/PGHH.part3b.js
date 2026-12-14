// P&G Hygiene and Health Care report, part 3b: competitive advantage scorecard, and the Q1FY27 quarter.
const X = require('./PGHH.ctx');
const { C, D, SQ, Q1, n0, n1, pc1 } = X;
const Q = SQ.at(-1), LY = SQ.find(q => q.q === 'Q1FY26'), PQ = SQ.at(-2), ppt = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}pp`;
const yo = k => pc1((Q[k] / LY[k] - 1) * 100), p1 = v => `${v.toFixed(1)}%`;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: two leading brands with deep distribution, but the larger one is losing ground',
  blocks: [
    { verdicts: D.moat, head: ['Source of advantage', 'Verdict', 'Evidence'], title: 'Moat scorecard', source: 'GAM Research, from annual reports, the analyst calls of June 2025 and June 2026, and the AGM of 8-Sep-2026' },
    { p: 'A market leader with 44% of pads and more than half of cough and cold has clear advantages: shoppers know the brands, shops must stock them, and P&G supplies the products. They show in an EBITDA margin above 20% in most years. But a moat should also protect market share. Pads have no lock-in: a shopper can try another brand next month, and she now has more than 50 new ones to try, many of them sold online where shelf space costs nothing.' },
    { callout: '**Honest verdict:** a good franchise whose protection is weaker than investors assumed when they paid 65-75 times earnings. We rate its competitive position AMBER. The proof we need is simple: Whisper’s share steady or rising for a full year.' },
  ],
};

const quarter = {
  id: 'quarter', nav: 'Q1FY27 results', kicker: 'Latest quarter', title: `Q1FY27: sales down ${n1(Math.abs(Q1.revenueYoY))}%, profit down ${n0(Math.abs(Q1.patYoY))}%, as input costs and more advertising hit together`,
  blocks: [
    { p: `The company reported the June 2026 quarter on 29-Jul-2026. Revenue was ₹${n0(Q1.revenue)} cr, ${n1(Math.abs(Q1.revenueYoY))}% below a year earlier and the second fall of about 5% in a row. Gross margin dropped from ${Q1.grossMarginLy}% to ${Q1.grossMargin}%. Advertising and promotion rose ${yo('asp').replace('+', '')}, from a very low base. EBITDA fell ${yo('ebitda').replace('−', '')} to ₹${n0(Q1.ebitda)} cr, and EPS was ₹${n1(Q1.eps)} against ₹${n1(LY.eps)}. Motilal Oswal had expected revenue of about ₹1,000 cr and a margin of 26.5%.` },
    { exhibit: { type: 'table', title: 'Q1FY27 against the year-ago and previous quarters (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Revenue', n0(LY.revenue), n0(PQ.revenue), n0(Q.revenue), pc1(Q.revenueGrowthPct)],
      ['Gross margin', p1(LY.grossMarginPct), p1(PQ.grossMarginPct), p1(Q.grossMarginPct), ppt(Q.grossMarginPct - LY.grossMarginPct)],
      ['Advertising and promotion', n0(LY.asp), n0(PQ.asp), n0(Q.asp), yo('asp')],
      ['Employee cost', n0(LY.employee), n0(PQ.employee), n0(Q.employee), yo('employee')],
      ['Other expenses', n0(LY.otherExp), n0(PQ.otherExp), n0(Q.otherExp), yo('otherExp')],
      { hl: true, cells: ['**EBITDA**', `**${n0(LY.ebitda)}**`, `**${n0(PQ.ebitda)}**`, `**${n0(Q.ebitda)}**`, yo('ebitda')] },
      ['EBITDA margin', p1(LY.ebitdaMarginPct), p1(PQ.ebitdaMarginPct), p1(Q.ebitdaMarginPct), ppt(Q.ebitdaMarginPct - LY.ebitdaMarginPct)],
      ['Other income', n1(LY.otherIncome), n1(PQ.otherIncome), n1(Q.otherIncome), yo('otherIncome')],
      { hl: true, cells: ['**Net profit**', `**${n0(LY.pat)}**`, `**${n0(PQ.pat)}**`, `**${n0(Q.pat)}**`, yo('pat')] },
    ], source: 'Unaudited results, 29-Jul-2026 (EBITDA = PBT + finance cost + depreciation − other income); GAM Research' } },
    { pair: [
      { type: 'column', title: 'Revenue growth: two quarters of −5% after a flat year', unit: 'Revenue growth YoY (%)', x: SQ.map(q => q.q), series: [{ name: 'Revenue growth', values: SQ.map(q => q.revenueGrowthPct), fmt: 'pct' }], labels: 'all', highlight: 'Q1FY27', source: 'Quarterly results filings' },
      { type: 'column', title: `Net profit: ₹${n0(Q.pat)} cr, the second lowest in nine quarters`, unit: 'Net profit (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Net profit', values: SQ.map(q => Math.round(q.pat)), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Quarterly results filings' },
    ] },
    { callout: `**What we take from it.** One bad quarter proves little in a business this uneven. Two things matter more. The fall in sales came on an easy base: sales had grown only ${n1(LY.revenueGrowthPct)}% in the year-ago quarter. And management told shareholders in September that short-term results "will still be mixed", while the Managing Director wrote that the year ahead "might continue to be challenging". Our FY27E forecast takes them at their word.` },
  ],
};

module.exports = { moat, quarter, _u: { C } };
