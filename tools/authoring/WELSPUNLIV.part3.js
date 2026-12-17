// Welspun Living report, part 3: the home-textile core, flooring and the newer businesses, and the moat scorecard.
const X = require('./WELSPUNLIV.ctx');
const { C, SG, n0, n1, F, bld, LB } = X;
const SA = SG.annual, QS = SG.quarterly, FY = C.fy26, SEG = FY.segments, Q = C.q1fy27;
const a = fy => SA.find(r => r.fy === fy);
const yrs = SA.map(r => r.fy);
const SRC = 'Annual Report FY26 (segment note 28); Q4FY26 and Q1FY27 presentations';
const line = k => bld.map(r => r.lines.find(l => l.key === k).v);
const g = k => LB.lines.find(l => l.key === k).growth.map(v => (v > 0 ? '+' : '') + v + '%').join(' / ');

const core = {
  id: 'core', nav: 'Home textiles: the core', kicker: 'Core business', title: 'Home textiles: 92% of revenue and all of the profit; margin follows utilisation, cotton and the US duty',
  blocks: [
    { p: `Home textiles (towels, sheets, rugs, advanced textiles, pillows and the brands) had external revenue of ₹${n0(SEG.homeTextiles.external)} cr in FY26 and segment EBITDA of ₹${n0(SEG.homeTextiles.ebitda)} cr (company basis, including other income), down from ₹${n0(a('FY25').htEbitda)} cr in FY25. The fall of ₹${n0(a('FY25').htEbitda - SEG.homeTextiles.ebitda)} cr is the whole story of FY26: volumes fell as US buyers held back under a 50% duty, the company gave up price to share the duty, and fixed costs were spread over fewer tonnes.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹6,741 cr (FY20) → ₹9,399 cr (FY26), with two setbacks', unit: 'Revenue from operations (₹ crore)', x: [...yrs, ...F.years], series: [{ name: 'Revenue', values: [...SA.map(r => r.sales), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'line', title: 'Operating margin: 18% before FY22, 8-14% since', unit: 'Operating profit ÷ revenue (%, excluding other income)', x: [...yrs, ...F.years], series: [{ name: 'Margin', values: [...SA.map(r => r.screenerMargin), ...F.ebitdaMargin.map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
    ] },
    { exhibit: { type: 'table', title: 'Utilisation and margin move together', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Bath linen utilisation', a('FY25').bathUtil + '%', a('FY26').bathUtil + '%', '83%'],
      ['Bed linen utilisation', a('FY25').bedUtil + '%', a('FY26').bedUtil + '%', '60%'],
      ['Rugs and carpets utilisation', a('FY25').rugUtil + '%', a('FY26').rugUtil + '%', '74%'],
      ['Home-textile segment revenue (₹ cr)', n0(a('FY25').htRev), n0(a('FY26').htRev), n0(Q.segments.homeTextiles.rev)],
      ['Home-textile segment EBITDA (₹ cr, company basis)', n0(a('FY25').htEbitda), n0(a('FY26').htEbitda), n0(Q.segments.homeTextiles.ebitda)],
      { hl: true, cells: ['**Segment EBITDA margin**', `**${n1(a('FY25').htEbitda / a('FY25').htRev * 100)}%**`, `**${n1(a('FY26').htEbitda / a('FY26').htRev * 100)}%**`, `**${Q.segments.homeTextiles.margin}%**`] },
    ], source: `${SRC}. Bath capacity rose by 6,400 tonnes from July 2025, which lowers the FY26 utilisation figure a little.` } },
    { p: `**Why we stop at ${n1(F.ebitdaMargin[2])}% and not 15%.** Management's aim is a 15% EBITDA margin on its own basis (which includes other income, worth about 0.7 points). On Screener's basis the company earned 14.1% in FY24, a year with no extra US duty. Three things are different now: a 10% duty shared with customers; dearer cotton and man-made fibre (Q1FY27 gross margin down 246 bp); and bed linen at 60%. Against that, a ₹121 cr debottlenecking at Anjar, more branded sales and the US pillow plants help. We assume ${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')} for FY27-29E. MOFSL has 11.9% and 13.2% for FY27-28E.` },
    { exhibit: { type: 'table', title: 'Our revenue build (₹ crore)', head: ['Line', 'FY26', ...F.years, 'Growth assumed'], rows: [
      ['Home textiles: B2B', n0(LB.lines[0].fy26), ...line('htB2B').map(n0), g('htB2B')],
      ['Home textiles: branded and e-commerce', n0(LB.lines[1].fy26), ...line('htBranded').map(n0), g('htBranded')],
      ['Advanced textiles', n0(LB.lines[2].fy26), ...line('adv').map(n0), g('adv')],
      ['Flooring', n0(LB.lines[3].fy26), ...line('flooring').map(n0), g('flooring')],
      ['Other operating income and reconciling items', n0(FY.revenue - LB.lines.reduce((s, l) => s + l.fy26, 0)), ...bld.map(r => n0(r.other)), `${LB.otherPct[0]}% of the lines (FY26: 11.4%)`],
      { hl: true, cells: ['**Revenue from operations**', `**${n0(FY.revenue)}**`, ...bld.map(r => `**${n0(r.rev)}**`), F.salesGrowth.map(v => '+' + n1(v) + '%').join(' / ')] },
      ['EBITDA (Screener basis)', n0(FY.ebitdaScreener), ...bld.map(r => n0(r.ebitda)), 'Margin ' + bld.map(r => n1(r.margin) + '%').join(' / ')],
    ], source: 'FY26: Q4FY26 presentation p.11. Forecasts: GAM Research; the reasons for each growth rate are in assumptions.json and the forecasts chapter.' } },
    { callout: `**So what:** FY27E revenue of ₹${n0(F.sales[0])} cr is only ${n1((F.sales[0] / a('FY25').sales - 1) * 100)}% above FY25. We are forecasting a recovery of lost ground plus modest growth, in line with the "double-digit" guidance, and a margin that does not get back to FY24. If bed linen fills and the duty goes, there is upside to margin; our bull case carries it.` },
  ],
};

const growth = {
  id: 'growth', nav: 'Flooring and the newer businesses', kicker: 'Other businesses', title: 'Flooring has ₹1,569 cr of assets, runs at 40% and lost ₹64 cr before tax in FY26; pillows and brands are small but growing',
  blocks: [
    { p: `**Flooring.** The Hyderabad plant makes hard flooring (stone-plastic tiles) and soft flooring (carpet tiles, broadloom). It ran at 36% of effective capacity in FY26 (59% in FY25) and 40% in Q1FY27. Segment EBITDA was ₹${n0(SEG.flooring.ebitda)} cr and, after ₹${n0(SEG.flooring.dep)} cr of depreciation and ₹${n0(SEG.flooring.finance)} cr of interest, the segment lost ₹${n0(-SEG.flooring.pbt)} cr before tax (FY25: loss of ₹${n0(-SEG.fy25Flooring.pbt)} cr). Segment assets were ₹1,569 cr at Mar-2026, about 15% of the group's total assets, earning a loss. US tariffs and shipping through West Asia hurt the export business (B2B −23% in FY26, −8% in Q1FY27); the domestic branded business grew 18% and 14%. Management is moving the mix to soft flooring and to Australia, New Zealand and Canada and still speaks of ₹1,000 cr of revenue; it gave no date we can hold it to.` },
    { pair: [
      { type: 'column', title: 'Flooring: revenue and EBITDA by quarter', unit: '₹ crore (company basis, before eliminations)', x: QS.filter(q => q.flRev).map(q => q.q), series: [{ name: 'Revenue', values: QS.filter(q => q.flRev).map(q => Math.round(q.flRev)), fmt: 'num' }, { name: 'EBITDA', values: QS.filter(q => q.flRev).map(q => Math.round(q.flEbitda)), fmt: 'num' }], labels: 'all', source: 'Quarterly presentations (quarters for which the split was read)' },
      { type: 'column', title: 'Flooring: profit before tax', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Segment PBT', values: [Math.round(SEG.fy25Flooring.pbt), Math.round(SEG.flooring.pbt)], fmt: 'num' }], labels: 'all', source: 'AR FY26, segment note 28' },
    ] },
    { p: `**US pillows.** ${C.business.pillows} At the target this is about ₹500 cr, 4-5% of group revenue. The product is bulky and cheap to make near the customer, and it is outside the tariff. It is a sensible hedge, not a large profit pool.` },
    { p: `**Brands and India.** Branded sales were about 18% of the total in Q1FY27 (Christy +16%, the domestic consumer business +21%). ${C.business.domestic} **Advanced textiles** (₹${n0(C.business.mixFY26.advTextiles)} cr in FY26, −16%) has spunlace at 48% utilisation.` },
    { callout: `**So what:** none of these changes the valuation today. Flooring is the one that could: at 40% utilisation it costs about ₹${n0(-SEG.flooring.pbt)} cr a year before tax, roughly ₹${n1(-SEG.flooring.pbt * 0.74 / X.SH)} a share after tax. We assume flooring revenue grows ${g('flooring')} and do not model a turnaround separately; a filled plant is upside, an impairment is the downside.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat scorecard', kicker: 'Competitive position', title: 'Moat: scale and customer relationships are real; pricing power is not',
  blocks: [
    { verdicts: [
      ['Scale and integration', 'Strong', 'Among the largest towel and sheet capacities in the world (96,400 t of bath linen, 108 mn metres of bed linen); spinning to packing at Anjar; rank 1 in the US in towels and bath rugs.', 'A new entrant cannot match the cost quickly. Rivals of similar scale exist (Trident, Indo Count, Pakistani mills).'],
      ['Customer relationships', 'Moderate', 'Decades-long supply to the largest US retailers; innovation products about 25% of sales; 50 patents.', 'Sticky but concentrated: top ten customers 65% of sales. The buyer decides how a tariff is shared.'],
      ['Pricing power', 'Weak', 'The 2025 duty was shared "50-50"; FY26 margin fell from 12.3% to 8.4%; Q1FY27 gross margin −246 bp on raw materials.', 'Margins are set by cotton, duties and utilisation.'],
      ['Brands', 'Weak to moderate', 'Branded 18% of sales; Christy (UK), Spaces and licences. Domestic consumer business near breakeven.', 'Useful mix, small profit.'],
      ['Geographic spread', 'Weak, improving', '59% of revenue faces the US; non-US 41% in Q1FY27, target 50%+; UK FTA live.', 'One country\'s trade policy can halve profit, as FY26 showed.'],
      ['Return on capital', 'Weak', `ROE 15.8% / 13.7% / 4.2% in FY24-26; flooring's ₹1,569 cr of assets lose money.`, 'Returns above the cost of equity only in good years.'],
      ['Balance sheet', 'Strong', 'Net debt ₹775 cr at Mar-26 (company basis) against ₹1,603 cr a year earlier; CARE AA (stable); FY26 free cash flow ₹956 cr.', 'It can ride out a bad year and still buy back shares.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: `${SRC}; Q4FY26 and Q1FY27 calls; GAM Research judgement` },
    { callout: '**Overall: a cost and scale leader in a buyer\'s market.** That earns a place on the retailers\' supplier list, not a premium margin. We mark competitive position AMBER.' },
  ],
};

module.exports = { core, growth, moat };
