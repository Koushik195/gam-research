// Balrampur report, part 4: Q1FY27 and what management said (guidance), earnings quality, ownership (Jun-2026).
const X = require('./BALRAMCHIN.ctx2');
const { n0, n1, n2, C, D, Q1, FY26, FY25, A, b, rup } = X;
const q = Q1, p = Q1.q1fy26, G = C.guidance, OW = D.ownership;
const yoy = (a, c) => `${a >= c ? '+' : '−'}${Math.abs((a / c - 1) * 100).toFixed(1)}%`;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: a quiet off-season quarter (profit −14%), but the call was about what came after it: sugar at ₹48-49, a likely ban on sugar-route ethanol, a cane price rise and PLA in December',
  blocks: [
    { p: `Q1 is the off-season, so it says little about the year. Revenue rose ${yoy(q.revenue, p.revenue)} to ₹${n0(q.revenue)} cr on higher sugar prices (₹${q.sugar.real}/kg vs ₹${p.sugarReal}) and more litres (${q.distillery.sales} vs ${p.distSales} cr). Standalone EBITDA fell to ₹${n1(q.ebitdaStandalone)} cr from ₹${n1(p.ebitdaStandalone)} cr: sugar PBIT ₹${n1(q.sugar.pbit)} cr (₹${n1(p.sugarPbit)} cr) as stock carried at the higher ₹400 cane price was sold, PLA start-up costs (₹${n1(-q.plaPbit)} cr loss), and ₹11.6 cr of mark-to-market losses on forward contracts and interest-rate swaps. Lower tax (25.8% standalone vs 31.8%) and higher other income (₹14.9 cr incl. ₹6.1 cr of exchange gains and ₹1.8 cr of interest on the issue money) cushioned it: consolidated profit ₹${n1(q.patConsolidated)} cr (−14%), EPS ₹${q.eps}. The call (12-Aug-2026) mattered more: the CMD said the 2025-26 season had turned out 'tighter than anticipated', that the sugar price base 'has moved up, firmly, sustainably', and that a ban on B-heavy and juice diversion, a higher cane price and higher sugar prices would net out positive for Balrampur.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change', 'Comment'], wide: [4], rows: [
      ['Revenue', n0(p.revenue), n0(q.revenue), yoy(q.revenue, p.revenue), 'Sugar +4.9%, distillery +16.9%'],
      ['Sugar sold (lakh qtl) / realisation (₹/kg)', `${p.sugarSales} / ${p.sugarReal}`, `${q.sugar.sales} / ${q.sugar.real}`, `${yoy(q.sugar.sales, p.sugarSales)} / ${yoy(q.sugar.real, p.sugarReal)}`, 'Stock costed at ₹37.19/kg at Jun-26'],
      ['Sugar PBIT', n1(p.sugarPbit), n1(q.sugar.pbit), yoy(q.sugar.pbit, p.sugarPbit), 'Higher cane cost in the stock sold; Maizapur off-season cost kept in sugar'],
      ['Alcohol sold (cr litres) / realisation (₹)', `${p.distSales} / ${p.distReal}`, `${q.distillery.sales} / ${q.distillery.real}`, `${yoy(q.distillery.sales, p.distSales)} / ${yoy(q.distillery.real, p.distReal)}`, 'B-heavy and maize, little juice ethanol'],
      ['Distillery PBIT', n1(p.distPbit), n1(q.distillery.pbit), yoy(q.distillery.pbit, p.distPbit), ''],
      ['PLA PBIT', n1(p.plaPbit), n1(q.plaPbit), '–', 'Business development, swap MTM ₹4.57 cr'],
      ['Standalone EBITDA', n1(p.ebitdaStandalone), n1(q.ebitdaStandalone), yoy(q.ebitdaStandalone, p.ebitdaStandalone), `Margin ${q.ebitdaMarginStandalone}% vs 8.7%`],
      { hl: true, cells: ['**Consolidated net profit**', `**${n1(p.patConsolidated)}**`, `**${n1(q.patConsolidated)}**`, `**${yoy(q.patConsolidated, p.patConsolidated)}**`, 'Incl. Auxilo ₹6.3 cr (₹9.7 cr)'] },
    ], source: 'Q1FY27 presentation (11-Aug-2026) pp.6-18; chinimandi (consolidated profit)' } },
    { exhibit: { type: 'table', title: 'What management guided (as of 30-Sep-2026)', head: ['Topic', 'What they said'], wide: [1], rows: [
      ['Sugar', rup(G.sugar)], ['Distillery', rup(G.distillery)], ['PLA', rup(G.pla)], ['Capex', rup(G.capex)],
      ['Balance sheet', `PLA term loans ₹1,086 cr at Jun-26 (₹1,650 cr planned), repayable from Q3FY29; CRISIL AA+/Stable`],
    ], source: G.src } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: AMBER. Clean audit and honest seasonal disclosure; watch inventory valuation in a falling market, internal transfer prices, capitalised PLA interest, Auxilo gains and a tax rate that moved from 34% to 26%',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting flags', head: ['Item', 'What we found', 'Flag'], wide: [1], rows: [
      ['Inventory valuation', `Sugar held at weighted-average cost (₹36.70/kg at Mar-26, ₹37.19 at Jun-26) unless net realisable value is lower; at ₹45-49 market prices there is a large unrealised margin in stock; a price fall below cost would force write-downs (as in past gluts)`, 'Green now, Amber in a downturn'],
      ['Inter-segment transfer prices', 'The sugar division sells molasses, syrup, bagasse and power to the distillery at set prices (B-heavy molasses ₹1,360/qtl, C-heavy ₹800/qtl from Oct-2025); raising them moved profit from distillery to sugar. No group effect, but segment margins are partly a pricing choice', 'Amber'],
      ['Capitalised interest', `₹${n1(FY26.capitalisedInterest)} cr of finance cost capitalised into PLA in FY26 (₹5.5 cr expensed on long-term loans); it reaches the P&L only through depreciation after commissioning, and then the 5% subvention offsets most of it`, 'Amber'],
      ['Associate gains', 'Deemed-disposal gains on Auxilo Finserve (₹140 cr in FY24, ₹56.7 cr in FY25) were in consolidated profit; we exclude them from EPS history and the P/E median', 'Amber'],
      ['Tax', `Effective rate ${n1(FY25.taxRateStandalone)}% (FY25, MAT credit booked), ${n1(FY26.taxRateStandalone)}% (FY26, MAT credit used up), 25.8% in Q1FY27 standalone; a move to the 25.17% regime looks likely but is not stated`, 'Amber'],
      ['Cash conversion', `Operating cash flow ÷ EBITDA ${[35, 70, 96].join('% / ')}% (FY24-26, Screener): driven by March sugar stock`, 'Green'],
      ['Derivatives and FX', 'Forward contracts hedge foreign-currency PLA capex; interest-rate swaps on PLA loans; mark-to-market swings run through other expenses/income (Q1FY27: −₹11.6 cr expenses, +₹6.1 cr income)', 'Green (small)'],
      ['Segment changes', 'Co-generation folded into Sugar from FY26; PLA and Others reported separately; FY25 restated', 'Green'],
      ['Audit', 'Unmodified opinions on FY26 standalone and consolidated statements', 'Green'],
    ], source: 'AR FY26 notes 2, 28, 33, 36, 38; Q1FY27 presentation; Screener.in' } },
    { callout: '**So what for the model.** We forecast no exceptional items, no inventory write-down (base case) and a 26% tax rate; PLA depreciation and interest start in Q4FY27. The single most important accounting judgement for FY27 is how much of the higher sugar price shows up in Q2-Q3 as low-cost stock is sold: it flatters FY27 relative to FY28.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At June 2026 the Saraogi family held ${OW.promoters}% (no shares pledged), unchanged for three years because the promoters took ₹193 cr of the ₹450 cr issue, their pro rata share. Within the family, most of the Chairman's shares moved into the Saraogi Family Trust during FY26 (it received ₹18.4 cr of the FY26 dividend; Mr Saraogi ₹1.9 cr against ₹18.6 cr a year earlier), a succession step. Domestic institutions own ${OW.diis}% (up from 20.9% in March 2023: mutual funds and insurers buying), foreign investors ${OW.fiis}% (down from 13.5%), and ${n0(OW.shareholders)} individual and other shareholders the remaining ${OW.public}%. Named holders above 1% were not available to us (category totals only).` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Shareholding by category (%)', head: ['Category', ...OW.trend.map(t => t[0])], rows: [
      ['Promoters', ...OW.trend.map(t => n2(t[1]))], ['Foreign institutions', ...OW.trend.map(t => n2(t[2]))], ['Domestic institutions', ...OW.trend.map(t => n2(t[3]))],
    ], source: OW.src } },
  ],
});

module.exports = { guidance, quality, ownership };
