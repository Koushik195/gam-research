// Gillette India report, part 3b: competitive advantage scorecard, and the Q1FY27 quarter.
const X = require('./GILLETTE.ctx');
const { C, D, SQ, Q1, n0, n1, F } = X;
const Q = SQ.at(-1), LY = SQ.find(q => q.q === 'Q1FY26'), PQ = SQ.at(-2);

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real moat in razors, built on a brand and an installed base; it belongs to P&G as much as to the listed company',
  blocks: [
    { verdicts: D.moat.map(([item, v, text]) => [item, v, text]), head: ['Source of advantage', 'Verdict', 'Evidence'], title: 'Moat scorecard', source: 'GAM Research, from annual reports, the 16-Jun-2026 analyst call and the 31-Aug-2026 AGM' },
    { p: 'The razor business has the classic features of a moat: a brand that is the name of the category, a handle that only takes its own cartridges, technology rivals cannot easily copy, and shelf space in more shops than anyone else. Returns confirm it: Grooming earns a ~30% segment margin on almost no capital. Two things limit it. First, the product competes with not shaving: beards, stubble and trimmers reduce cartridge use, and no brand strength fixes that. Second, the moat is licensed. The brand, the blade technology, the imported products and the shared sales system all come from P&G, which also decides the transfer prices, the royalty and the dividend. The 25% minority owns a claim on whatever P&G chooses to leave in the Indian company; so far that has been generous.' },
    { callout: '**Honest verdict:** a strong moat in razors and blades, none in toothbrushes or trimmers, and a governance structure in which the moat\'s economics can be moved between group companies. It deserves a premium to an average consumer company, not an unlimited one.' },
  ],
};

const quarter = {
  id: 'quarter', nav: 'Q1FY27 results', kicker: 'Latest quarter', title: `Q1FY27: revenue +${Q1.revenueYoY}%, profit +${Q1.patYoY}%; gross margin down ~${Math.round((Q1.grossMarginLy - Q1.grossMargin) * 100 / 10) * 10}bp, covered by a 24% cut in advertising and promotion`,
  blocks: [
    { p: `Gillette reported the June-2026 quarter on 30-Jul-2026. Revenue was ₹${n0(Q1.revenue)} cr (+${Q1.revenueYoY}%): Grooming ₹${n0(Q1.grooming)} cr (+${Q1.groomingYoY}%) and Oral Care ₹${n0(Q1.oral)} cr (+${Q1.oralYoY}%). EBITDA was ₹${n0(Q1.ebitda)} cr, a ${Q1.ebitdaMargin}% margin against ${Q1.ebitdaMarginLy}% a year earlier and ${PQ.ebitdaMarginPct}% in Q4FY26. Underneath, the mix of the margin changed a great deal: cost of goods rose from 30.6% to 37.5% of revenue (gross margin ${Q1.grossMarginLy}% → ${Q1.grossMargin}%), employee cost from ${Q1.employeePctLy}% to ${Q1.employeePct}%, while advertising and sales promotion fell from ₹${n0(LY.asp)} cr to ₹${n0(Q.asp)} cr (${Q1.aspPctLy}% → ${Q1.aspPct}% of revenue). Net profit was ₹${n0(Q1.pat)} cr (+${Q1.patYoY}%), EPS ₹${Q1.eps}. The press release gave no outlook; the company holds no results call.` },
    { exhibit: { type: 'table', title: 'Q1FY27 against the year-ago and previous quarters (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Revenue', n0(LY.revenue), n0(PQ.revenue), n0(Q.revenue), `+${Q.revenueGrowthPct}%`],
      ['Grooming', n0(LY.grooming), n0(PQ.grooming), n0(Q.grooming), `+${Q.groomingGrowthPct}%`],
      ['Oral Care', n0(LY.oral), n0(PQ.oral), n0(Q.oral), `+${Q.oralGrowthPct}%`],
      ['Gross margin', `${LY.grossMarginPct}%`, `${PQ.grossMarginPct}%`, `${Q.grossMarginPct}%`, `${n0((Q.grossMarginPct - LY.grossMarginPct) * 100)}bp`],
      ['Advertising and sales promotion', n0(LY.asp), n0(PQ.asp), n0(Q.asp), `${n0((Q.asp / LY.asp - 1) * 100)}%`],
      ['Employee cost', n0(LY.employee), n0(PQ.employee), n0(Q.employee), `+${n0((Q.employee / LY.employee - 1) * 100)}%`],
      { hl: true, cells: ['**EBITDA**', `**${n0(LY.ebitda)}**`, `**${n0(PQ.ebitda)}**`, `**${n0(Q.ebitda)}**`, `+${n0((Q.ebitda / LY.ebitda - 1) * 100)}%`] },
      ['EBITDA margin', `${LY.ebitdaMarginPct}%`, `${PQ.ebitdaMarginPct}%`, `${Q.ebitdaMarginPct}%`, `${n0((Q.ebitdaMarginPct - LY.ebitdaMarginPct) * 100)}bp`],
      ['Grooming segment margin', `${LY.groomingMarginPct}%`, `${PQ.groomingMarginPct}%`, `${Q.groomingMarginPct}%`, `+${n0((Q.groomingMarginPct - LY.groomingMarginPct) * 100)}bp`],
      ['Oral Care segment margin', `${LY.oralMarginPct}%`, `${PQ.oralMarginPct}%`, `${Q.oralMarginPct}%`, `${n0((Q.oralMarginPct - LY.oralMarginPct) * 100)}bp`],
      ['Other income', n1(LY.otherIncome), n1(PQ.otherIncome), n1(Q.otherIncome), `${n0((Q.otherIncome / LY.otherIncome - 1) * 100)}%`],
      { hl: true, cells: ['**Net profit**', `**${n0(LY.pat)}**`, `**${n0(PQ.pat)}**`, `**${n0(Q.pat)}**`, `+${n1((Q.pat / LY.pat - 1) * 100)}%`] },
    ], source: 'Unaudited results, 30-Jul-2026 (company accounts; EBITDA = PBT + finance cost + depreciation − other income)' } },
    { pair: [
      { type: 'column', title: `Revenue growth: +${Q.revenueGrowthPct}% in Q1FY27 after +${PQ.revenueGrowthPct}% in Q4FY26`, unit: 'Revenue growth YoY (%)', x: SQ.map(q => q.q), series: [{ name: 'Revenue growth', values: SQ.map(q => q.revenueGrowthPct), fmt: 'pct' }], labels: 'all', highlight: 'Q1FY27', source: 'Quarterly results filings' },
      { type: 'column', title: `Net profit: ₹${n0(Q.pat)} cr, +${n1((Q.pat / LY.pat - 1) * 100)}% YoY, the second-slowest growth in nine quarters`, unit: 'Net profit (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Net profit', values: SQ.map(q => Math.round(q.pat)), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Quarterly results filings' },
    ] },
    { callout: `**What we take from it.** Demand is fine: double-digit growth with the Bangladesh base effect gone and two launches in the market. The cost side has turned: a ~7-point fall in gross margin in one year is large, and holding the EBITDA margin by spending a quarter less on the brands is not a strategy that can be repeated for long in a business management describes as built on "superiority". Profit growth has slowed from +${n0((PQ.pat / SQ.find(q => q.q === 'Q4FY25').pat - 1) * 100)}% in Q4FY26 to +${n0((Q.pat / LY.pat - 1) * 100)}%. Our FY27E EPS growth of {{F.epsGrowth.0|chg}} extends that trend.` },
  ],
};

module.exports = { moat, quarter, _u: { C, F } };
