// K.P.R. Mill report, part 2: what the company does, history, industry, tailwind test.
const X = require('./KPRMILL.ctx2');
const { C, D, SA, SQ, n0, n1, Q1, FY26 } = X;
const B = C.business, IN = D.industry, T = C.trade, G = FY26.geography, SEG = FY26.segments, PR = FY26.products;
const S26 = 'Annual Report FY26 (accounts signed 12-May-2026; AGM 29-Jul-2026); Q4FY26 presentation (14-May-2026); Q1FY27 presentation (13-Aug-2026)';
const shareOf = v => n0(v / FY26.revenue * 100);
const exportPct = G.overseas / (G.india + G.overseas) * 100;
const fy = ['FY25', 'FY26'];

const business = {
  id: 'business', nav: 'What KPR Mill does', kicker: 'The business', title: 'One company from cotton bale to T-shirt, with a sugar and ethanol business beside it',
  blocks: [
    { p: `${B.what} ${B.capacity}` },
    { p: `In FY26 the textile segment was ₹${n0(SEG.textile.rev)} cr of the ₹${n0(FY26.revenue)} cr revenue (${shareOf(SEG.textile.rev)}%) and ₹${n0(SEG.textile.ebit)} cr of the ₹${n0(SEG.textile.ebit + SEG.sugar.ebit + SEG.others.ebit)} cr segment profit (${n0(SEG.textile.ebit / (SEG.textile.ebit + SEG.sugar.ebit + SEG.others.ebit) * 100)}%). Sugar, ethanol and power were ₹${n0(SEG.sugar.rev)} cr (${shareOf(SEG.sugar.rev)}%) and ₹${n0(SEG.sugar.ebit)} cr of profit. Inside textiles, garments are the largest line (₹${n0(PR.garment)} cr in the audited accounts, ₹3,179 cr in the company's presentation, which adds export incentives), then yarn (₹${n0(PR.yarn)} cr), fabric (₹${n0(PR.fabric)} cr) and cotton waste (₹${n0(PR.cottonWaste)} cr). ${B.chain} Sales outside India were ₹${n0(G.overseas)} cr, ${n0(exportPct)}% of product and service sales; ${n1(G.europe / G.overseas * 100)}% of that went to Europe.` },
    { pair: [
      { type: 'stacked', title: 'Garments are 48% of revenue; sugar and ethanol 16%', unit: 'Revenue by product line (₹ crore), company presentation; others = balance', x: fy, series: [{ name: 'Garments', values: SA.map(r => r.garments), fmt: 'num' }, { name: 'Yarn and fabric', values: SA.map(r => r.yarnFabric), fmt: 'num' }, { name: 'Sugar', values: SA.map(r => r.sugar), fmt: 'num' }, { name: 'Ethanol', values: SA.map(r => r.ethanol), fmt: 'num' }, { name: 'Others', values: SA.map(r => r.others), fmt: 'num', color: '#8c8c8c' }], labels: 'all', source: 'Q4FY26 investor presentation; AR FY26' },
      { type: 'column', title: 'Exports: Europe 58% to 65%, North America 21% to 14% since FY25', unit: 'Share of export revenue (%)', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Europe', values: [60.8, 59.5, 58.2, 63.1, 64.9], fmt: 'pct' }, { name: 'North America', values: [19.5, 18.8, 21.0, 15.7, 14.4], fmt: 'pct' }, { name: 'Australia', values: [13.9, 16.0, 15.0, 14.8, 13.2], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 investor presentation' },
    ] },
    { exhibit: { type: 'table', title: 'The business at a glance', head: ['', ''], wide: [1], rows: [
      ['People', B.people], ['Customers', B.customers], ['Own brand', B.retail], ['Other business', B.others], ['Subsidiaries', B.subsidiaries], ['Credit rating', B.ratingAgency],
    ], source: S26 + '; PL Capital (9-Sep-2026)' } },
    { callout: `**Two definitions to keep apart.** The company's "EBITDA" includes other income: ₹${n0(FY26.ebitdaInclOther)} cr and 20.7% in FY26. Screener, the brokers and this report exclude it: ₹${n0(FY26.ebitdaExOther)} cr and 19.1%. And the company's presentation shows garment sales of ₹3,179 cr where the audited product note shows ₹${n0(PR.garment)} cr; the difference appears to be export incentives (₹${n0(PR.exportIncentives)} cr) and related income. We use the presentation series for the product lines because it is the only one published every quarter.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'Forty years, three brothers, two big investment rounds',
  blocks: [
    { p: 'KPR Mill has grown by building plants, not buying companies. The events that changed the numbers are below. Two matter most for today\'s investor: the FY22-FY23 investment round, after which earnings stopped growing, and the promoters\' share sales of 2024 and 2025.' },
    { exhibit: { type: 'table', title: 'Key events and their effect on the numbers', head: ['When', 'What happened', 'Effect'], wide: [1], rows: C.history.map(h => [h.year, h.event, h.impact || '–']), source: S26 + '; Screener.in; Business Standard (25-Sep-2024); PTI (21-May-2025); PL Capital (9-Sep-2026)' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Three industries in one company: garments, yarn, and sugar',
  blocks: [
    { p: IN.shape },
    { p: `${IN.yarn} ${IN.sugar}` },
    { exhibit: { type: 'table', title: 'What drives each business', head: ['Driver', 'Evidence to 30-Sep-2026'], wide: [1], rows: [
      ['Trade access', IN.trade], ['US market', T.us], ['Europe and the UK', `${T.uk} ${T.eu}`], ['Yarn spread', T.yarn], ['Sugar and ethanol', IN.sugar], ['New risks', IN.risksNow],
    ], source: 'PL Capital (9-Sep-2026); HDFC Sky (25-Jul-2026); ICICI Direct (27-May-2026); AR FY26; Q1FY27 presentation' } },
    { pair: [
      { type: 'column', title: 'Textile revenue by quarter: flat at ₹1,450-1,500 cr in three of the last five quarters', unit: 'Textile segment revenue (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Textile', values: SQ.map(q => q.textileRev), fmt: 'num' }], labels: 'all', source: 'Quarterly results as charted by Motilal Oswal (10-Aug-2026)' },
      { type: 'column', title: 'Sugar segment revenue by quarter: ₹420 cr in Q1FY27, the highest in the series', unit: 'Sugar segment revenue incl. ethanol and power (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Sugar', values: SQ.map(q => q.sugarRev), fmt: 'num' }], labels: 'all', source: 'Quarterly results as charted by Motilal Oswal (10-Aug-2026)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach KPR Mill?', title: 'The trade deals point straight at KPR Mill; the numbers do not show them yet',
  blocks: [
    { p: 'The case for Indian garment exporters in 2026 rests on three tailwinds: duty-free access to the UK and, later, the EU; buyers moving orders away from China and Bangladesh; and a lower US tariff. KPR Mill, with nearly two-thirds of its exports going to Europe, is the listed company most exposed to the first. We test each against what has been reported.' },
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach KPR Mill?', 'Evidence'], wide: [2], rows: [
      ['UK agreement (in force 15-Jul-2026)', '**Should, from Q2FY27**', 'Too recent for any reported quarter: the first full quarter with duty-free access is Q3FY27. The company does not disclose UK sales separately from Europe.'],
      ['EU agreement (concluded Jan-2026, not yet ratified)', '**Not before 2027**', `Europe was ${n1(Q1.exportMix.europe)}% of exports in Q1FY27. The 8-12% duty goes only when the agreement starts; until then buyers have no reason to pay more. Part of the saved duty will go to the buyer, not the maker.`],
      ['Lower US tariff (10% since Feb-2026)', '**Not yet**', `North America fell from 21.0% of exports in FY25 to 15.7% in FY26 and ${n1(Q1.exportMix.northAmerica)}% in Q1FY27, the first full quarter after the cut. In rupees it fell from ₹${n0(G.northAmericaFy25)} cr to ₹${n0(G.northAmerica)} cr in FY26.`],
      ['Orders moving to India', '**Not in volumes**', `Garment volume fell 9.8% in Q4FY26 and ${n1((1 - Q1.lines.garmentsMn / Q1.lines.garmentsMnLy) * 100)}% in Q1FY27; value per piece fell from ₹${n0(Q1.lines.garmentsLy / Q1.lines.garmentsMnLy * 10)} to ₹${n0(Q1.lines.garments / Q1.lines.garmentsMn * 10)}. FY26 as a whole was +4.5% in volume at 89% utilisation.`],
      ['Yarn demand from Asia', '**Yes**', `Yarn and fabric sales rose ${n0((Q1.lines.yarnFabric / Q1.lines.yarnFabricLy - 1) * 100)}% in Q1FY27 on ${n0((1 - Q1.lines.yarnFabricT / Q1.lines.yarnFabricTLy) * 100)}% lower volume: the gain is price. Gross margin rose 4.8 points.`],
      ['Ethanol blending', '**Yes, for now**', `Ethanol sales were ₹${Q1.lines.ethanol} cr in Q1FY27 against ₹${Q1.lines.ethanolLy} cr; 43% of FY26's whole volume in one quarter. Timing of supplies moves this line a lot.`],
    ], source: 'Q4FY26 and Q1FY27 investor presentations; AR FY26 note 44; ICICI Direct (27-May-2026); PL Capital (9-Sep-2026); GAM Research' } },
    { callout: '**So what:** the tailwinds are real and KPR Mill is well placed for them, but as of 30-Sep-2026 they are a forecast, not a result. What lifted Q1FY27 was yarn prices and ethanol, the two most cyclical parts of the company. We give credit for the trade deals from FY28, when Odisha adds capacity and the EU agreement may be in force (garment volume +10% a year), and none in FY27.' },
  ],
};

module.exports = { business, history, industry, tailwind };
