// K.P.R. Mill report, part 3: garments, yarn and fabric, sugar and ethanol, margin, competitive advantage.
const X = require('./KPRMILL.ctx2');
const { C, D, F, AJ, SA, SQ, LINES, BL, n0, n1, Q1, FY26 } = X;
const V26 = FY26.volumes, L = Q1.lines, SEG = FY26.segments, CO = FY26.costs, G = C.guidance;
const yrs = ['FY26', ...F.years];
const QX = SQ.filter(q => q.garments != null);
const per = (v, n) => v / n * 10; // ₹ cr ÷ mn pieces × 10 = ₹ per piece
const sugarRoa = SEG.sugar.ebit / SEG.sugar.assets * 100, textileRoa = SEG.textile.ebit / SEG.textile.assets * 100;

const garments = {
  id: 'garments', nav: 'Garments', kicker: 'The main engine', title: 'Garments: the largest capacity in India, full for years, and soft for the last two quarters',
  blocks: [
    { p: `Garments are why investors pay a premium for KPR Mill. The company sold ${n1(V26.garmentsMn)} million pieces in FY26 (+${n1((V26.garmentsMn / V26.garmentsMnFy25 - 1) * 100)}%) for ₹${n0(V26.garmentsValue)} cr (+${n1((V26.garmentsValue / V26.garmentsValueFy25 - 1) * 100)}%), about ₹${n0(per(V26.garmentsValue, V26.garmentsMn))} a piece, from 204 million pieces of capacity. PL Capital puts volume growth at about 14% a year over FY17-FY26 (58 million pieces to 181 million) with value per piece up only ~3% a year, and five-year average utilisation at ~89%. This is a volume business in basic knitwear: about ₹160-175 a piece against ₹500-600 at Gokaldas Exports and Pearl Global. The margin comes from making its own yarn and fabric and from very long production runs, not from price.` },
    { p: `The last two quarters broke the pattern. Volume fell 9.8% in Q4FY26 (47.8 million pieces) and ${n1((1 - L.garmentsMn / L.garmentsMnLy) * 100)}% in Q1FY27 (${n1(L.garmentsMn)} million), and in Q1FY27 sales value fell ${n0((1 - L.garments / L.garmentsLy) * 100)}% to ₹${L.garments} cr because value per piece dropped to ₹${n0(per(L.garments, L.garmentsMn))} from ₹${n0(per(L.garmentsLy, L.garmentsMnLy))}. The company gave no explanation (it holds no results call). North America's share of exports fell again, to ${n1(Q1.exportMix.northAmerica)}%. Against that, the board has just approved the largest garment expansion in the company's history: ${G.capex}` },
    { pair: [
      { type: 'column', title: 'Garment volume: 50.0 mn pieces in Q1FY26, 47.8 mn in Q4FY26, 49.5 mn in Q1FY27', unit: 'Garments sold (million pieces); quarters for which the split was read', x: QX.map(q => q.q), series: [{ name: 'Pieces', values: QX.map(q => q.garmentsMn), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 investor presentation; ICICI Direct (27-May-2026)' },
      { type: 'column', title: 'Value per piece: ₹192 in Q1FY26, ₹181 in Q1FY27', unit: 'Garment sales ÷ pieces (₹ per piece)', x: QX.map(q => q.q), series: [{ name: 'Value per piece', values: QX.map(q => Math.round(per(q.garments, q.garmentsMn))), fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation; ICICI Direct (27-May-2026); GAM calculation' },
    ] },
    { callout: `**Our garment forecast:** ${AJ.build._garmentsWhy}` },
  ],
};

const others = {
  id: 'lines', nav: 'Yarn, sugar & ethanol', kicker: 'The other lines', title: 'Yarn and ethanol carried Q1FY27; both are price and policy takers',
  blocks: [
    { p: `**Yarn and fabric** (₹${n0(V26.yarnFabricValue)} cr in FY26, 31% of revenue) is what is left after the garment factories take their share. Volume is steady at 78,000-79,000 tonnes a year; the price follows the market. In Q1FY27 the line grew ${n0((L.yarnFabric / L.yarnFabricLy - 1) * 100)}% to ₹${L.yarnFabric} cr on ${n0((1 - L.yarnFabricT / L.yarnFabricTLy) * 100)}% less volume. ${C.trade.yarn} This is the reason the group's gross margin rose 4.8 points in the quarter. Spreads like this do not last: FY22's 25% margin was the last such episode, and it was gone by FY23.` },
    { p: `**Sugar and ethanol** (segment revenue ₹${n0(SEG.sugar.rev)} cr in FY26) is a separate business in Karnataka. ${FY26.sugarOps} Segment profit before interest was ₹${n0(SEG.sugar.ebit)} cr in FY26 and ₹${n0(SEG.sugar.ebitFy25)} cr in FY25 on ₹${n0(SEG.sugar.assets)} cr of segment assets: a pre-tax return of ${n1(sugarRoa)}%, against ${n1(textileRoa)}% on textile assets. In Q1FY27 the segment's margin was ${Q1.sugarEbitMargin}% (0.3% a year earlier) as ethanol sales more than doubled.` },
    { pair: [
      { type: 'column', title: 'Ethanol: ₹92 cr in Q1FY26, ₹212 cr in Q1FY27', unit: 'Sales (₹ crore); quarters for which the split was read', x: QX.map(q => q.q), series: [{ name: 'Sugar', values: QX.map(q => q.sugar), fmt: 'num' }, { name: 'Ethanol', values: QX.map(q => q.ethanol), fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation; ICICI Direct (27-May-2026)' },
      { type: 'stacked', title: `Our build: ₹${n0(BL.base.total)} cr in FY26 to ₹${n0(LINES.total[2])} cr in FY29E`, unit: 'Revenue by product line (₹ crore)', x: yrs, series: [{ name: 'Garments', values: [BL.base.garments, ...LINES.garments].map(Math.round), fmt: 'num' }, { name: 'Yarn and fabric', values: [BL.base.yarnFabric, ...LINES.yarnFabric].map(Math.round), fmt: 'num' }, { name: 'Sugar', values: [BL.base.sugar, ...LINES.sugar].map(Math.round), fmt: 'num' }, { name: 'Ethanol', values: [BL.base.ethanol, ...LINES.ethanol].map(Math.round), fmt: 'num' }, { name: 'Others', values: [BL.base.others, ...LINES.others].map(Math.round), fmt: 'num', color: '#8c8c8c' }], labels: 'none', source: 'Q4FY26 investor presentation; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Product-line forecast (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [5], rows: [
      ['Garments', n0(BL.base.garments), ...LINES.garments.map(n0), AJ.build._garmentsWhy],
      ['Yarn and fabric', n0(BL.base.yarnFabric), ...LINES.yarnFabric.map(n0), AJ.build._yarnFabricWhy],
      ['Sugar', n0(BL.base.sugar), ...LINES.sugar.map(n0), AJ.build._sugarWhy],
      ['Ethanol', n0(BL.base.ethanol), ...LINES.ethanol.map(n0), AJ.build._ethanolWhy],
      ['Others', n0(BL.base.others), ...LINES.others.map(n0), AJ.build._othersWhy],
      { hl: true, cells: ['**Revenue**', `**${n0(BL.base.total)}**`, ...LINES.total.map(v => `**${n0(v)}**`), AJ._revenueWhy] },
    ], source: 'Q4FY26 and Q1FY27 investor presentations; AR FY26 note 27; GAM estimates' } },
  ],
};

const margin = {
  id: 'margin', nav: 'Costs & margin', kicker: 'The margin question', title: 'Why the margin fell from 25% to 19%, and why we stop at 20.6%',
  blocks: [
    { p: `The EBITDA margin before other income was 25.3% in FY22 and has been 20.6%, 20.4%, 19.5% and 19.1% in the four years since. Three things explain the fall. The yarn spread of FY22 was exceptional. Sugar and ethanol, added in FY22-FY23, earn less: the sugar segment's profit margin was ${n1(SEG.sugar.ebitFy25 / SEG.sugar.revFy25 * 100)}% in FY25 and ${n1(SEG.sugar.ebit / SEG.sugar.rev * 100)}% in FY26 against ${n1(SEG.textile.ebitFy25 / SEG.textile.revFy25 * 100)}% and ${n1(SEG.textile.ebit / SEG.textile.rev * 100)}% for textiles. And people cost more: staff cost rose ${n1((CO.employee / CO.employeeFy25 - 1) * 100)}% in FY26 to ₹${n0(CO.employee)} cr, ${n1(CO.employee / FY26.revenue * 100)}% of revenue, and another ${Q1.employeeCostYoY}% in Q1FY27 (Motilal Oswal). The textile segment's margin itself fell 1.4 points in FY26.` },
    { pair: [
      { type: 'column', title: 'Segment profit margin: textiles 17-19%, sugar 0-16% by quarter', unit: 'Segment EBIT margin (%), quarters read from the broker chart', x: SQ.filter(q => q.textileEbitMargin != null).map(q => q.q), series: [{ name: 'Textile', values: SQ.filter(q => q.textileEbitMargin != null).map(q => q.textileEbitMargin), fmt: 'pct' }, { name: 'Sugar', values: SQ.filter(q => q.textileEbitMargin != null).map(q => q.sugarEbitMargin), fmt: 'pct' }], labels: 'all', source: 'Motilal Oswal (10-Aug-2026); ICICI Direct (27-May-2026)' },
      { type: 'line', title: 'Our margin path: 20.0% in FY27E, 20.6% by FY29E', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 15, max: 28, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { exhibit: { type: 'table', title: 'What moves the margin from here', head: ['Lever', 'Direction', 'Evidence'], wide: [2], rows: [
      ['Yarn-cotton spread', 'Up now, uncertain later', 'Gross margin 40.7% in Q1FY27, +4.8 points; yarn prices +35% in eight months. The annual report expects "a gradual recovery in cotton yarn spreads" with "reasonably stable cotton prices".'],
      ['Garment mix', 'Up from FY28', 'Garments are the highest-margin line and grow fastest in our build once Odisha starts (Q1FY28); the sweater unit adds a higher-value product.'],
      ['Garment pricing', 'Down', 'Value per piece −6% in Q1FY27. Duty savings in the UK and EU will be shared with buyers.'],
      ['Staff cost', 'Down', `+${n1((CO.employee / CO.employeeFy25 - 1) * 100)}% in FY26, +${Q1.employeeCostYoY}% in Q1FY27, with flat garment volume. Odisha will carry start-up costs in FY28.`],
      ['Ethanol volume', 'Up in FY27', 'High-margin by-product; Q1FY27 volume 2.2 times a year earlier. Prices are set by the government.'],
      ['Energy', 'Neutral', 'Most textile power is captive wind, solar and co-generation; the annual report flags higher energy costs from the Middle East conflict.'],
    ], source: 'AR FY26; Motilal Oswal (10-Aug-2026); ICICI Direct (27-May-2026); Q1FY27 presentation' } },
    { callout: `**Our margin call:** ${AJ._marginWhy}` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A real cost advantage in basic knitwear; none in sugar; no brand yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(r => [r.source, r.evidence, `**${r.verdict}**`]), source: 'AR FY26; PL Capital (9-Sep-2026); company presentations; GAM Research' } },
    { callout: '**Honest verdict: a narrow but real moat, in one product.** Making basic knitted garments in very large runs from its own yarn, with a stable, housed workforce and its own power, gives KPR Mill a textile margin of 17-19% and a group ROCE of 20%, which very few textile companies reach. That is an operating advantage, not pricing power: the buyers are large retailers, value per piece has grown 3% a year, and it fell in the latest quarter. The sugar business has no advantage at all and dilutes returns. And the advantage has not produced earnings growth since FY22, which is what the current multiple is paying for.' },
  ],
};

module.exports = { garments, others, margin, moat };
