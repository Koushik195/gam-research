// Nava report, part 2: what the company is, how it got here, and the markets it works in.
const X = require('./NAVA.ctx');
const { C, D, SA, yr, A26, n0, n1, zamShare } = X;
const B = C.business;
const fy = ['FY23', 'FY24', 'FY25', 'FY26'];
const rest = f => Math.round(yr(f).ebExEcl - yr(f).zamEb);
const sh = v => `${Math.round(v / A26.ebExEcl * 100)}%`;

const business = {
  id: 'business', nav: 'The business', kicker: 'Company', title: `A Zambian power producer with an Indian parent: Maamba earned ~${Math.round(zamShare('FY26'))}% of FY26 operating EBITDA`,
  blocks: [
    { p: `${B.summary} FY26: revenue ₹4,291 cr, EBITDA before other income ₹1,718 cr (₹${n0(A26.ebExEcl)} cr before the ₹137 cr credit-loss write-back), profit to owners ₹787 cr.` },
    { exhibit: { type: 'table', title: 'The businesses and how each earns', head: ['Business', 'Size (FY26 / Jun-26)', 'How it earns', 'FY26 EBITDA (₹ cr)*', 'Nava owns'], wide: [2], rows: [
      ['Maamba power (Zambia)', '300 MW coal, PLF 89.6%, 2,115 MU sold', '20-year US$ PPA with ZESCO (since 2016; tariff revised May-2022); surplus to the Southern African Power Pool', `${n0(A26.zamEb)} (power and mine, ${sh(A26.zamEb)})`, '65%'],
      ['Maamba coal mine', '~0.47 mt a year sold outside, plus the plant\'s fuel', 'Sells coal to Zambian industry; fuels both power phases at cost', 'inside Maamba', '65%'],
      ['India power', '414 MW (Telangana 114, Odisha 150, NBEIL 150); 2,274 MU', 'Merchant and short bilateral sales on the exchanges; part captive to the smelters', `${n0(A26.inpEb)} (with O&M services and corporate, ${sh(A26.inpEb)})`, '100%'],
      ['Ferro alloys', '175,000 t a year; 134,410 t SiMn sold', 'Silico-manganese to Japanese mills (annual contracts), Indian steelmakers (quarterly) and spot', `${n0(A26.fapEb)} (${sh(A26.fapEb)})`, '100%'],
      ['Maamba Phase II (building)', '300 MW, US$400 m', 'PPA with ZESCO for 100% of output at 9.5 US cents/kWh; US$180-200 m revenue a year', 'From Q2FY28', '65%'],
      ['Maamba solar (building)', '100 MW, US$90 m', '20-year ZESCO PPA at 7.80 US cents/kWh; US$20-22 m a year', 'From Oct-2026', '65%'],
      ['Agribusiness (building)', 'Avocado 1,100 ha; sugar 4,500 ha cane, 2,500 TCD', 'Export avocados; sugar, ethanol and power in Zambia (US$55-60 m a year)', `${n0(A26.othEb)} (others)`, '100%'],
    ], source: 'AR FY26 (MD&A, note 37, AOC-1); Q1FY27 presentation and call. *Before other income and ECL movements; Zambia from Maamba\'s own US$ accounts, India = the residual (GAM).' } },
    { pair: [
      { type: 'stacked', title: 'EBITDA before other income and ECL: Zambia vs the rest', unit: '₹ crore', x: fy, series: [{ name: 'Zambia (Maamba, 100%)', values: fy.map(f => Math.round(yr(f).zamEb)), fmt: 'num' }, { name: 'India power, ferro alloys, services, others', values: fy.map(rest), fmt: 'num' }], labels: 'none', source: 'AR FY23-FY26; Maamba US$ EBITDA less its other income and ECL write-backs at the year\'s average rupee rate; GAM' },
      { type: 'hbar', title: 'FY26 revenue by customer location', unit: '₹ crore', x: ['Zambia', 'India', 'Japan', 'USA', 'UAE', 'Hong Kong', 'Rest of world'], series: [{ name: 'Revenue', values: [2185.5, 1399.6, 383.0, 139.2, 96.5, 62.4, 24.7], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 37 (geographic information)' },
    ] },
    { callout: `**Why the structure matters:** three things follow from Nava's shape. (1) One customer: Maamba's power, Phase II and the solar plant all sell to ZESCO, so the group's credit is Zambia's power utility. (2) A minority partner: ZCCM-IH owns 35% of Maamba and the solar company, so of every ₹100 Maamba earns, ₹35 belongs to the Zambian state. (3) A long cash path: profit reaches Nava's shareholders through Maamba's dividends to Nava Global in Singapore, then Nava Global's dividends and buybacks to Nava in India, where they are taxed again.` },
  ],
};

const history = {
  id: 'history', nav: 'How it got here', kicker: 'History', title: 'From ferro alloys to Zambian power, a near-miss with ZESCO, and a clean balance sheet by FY24',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened'], wide: [1], rows: C.history, source: 'AR FY24 (company history), AR FY23-FY26, BSE filings' } },
    { p: `${B.arrears}` },
    { pair: [
      { type: 'column', title: 'ZESCO arrears under the award: collected', unit: 'US$ million outstanding', x: ['Mar-25', 'Mar-26', 'Jun-26', '14-Aug-26'], series: [{ name: 'Arrears', values: [160.6, 28.0, 18.4, 13.4], fmt: 'n1' }], labels: 'all', source: 'AR FY26; Q1FY27 presentation and call. US$490.1 m collected by Mar-26 (US$274.0 m by Mar-24).' },
      { type: 'line', title: 'Maamba has run at ~90% load factor through it all', unit: 'Plant load factor (%)', x: [...fy, 'Q1FY27'], series: [{ name: 'Maamba 300 MW', values: [...fy.map(f => yr(f).melPlf), 89.3], fmt: 'n1' }], labels: 'all', min: 60, max: 100, source: 'AR FY24, AR FY26; Q1FY27 presentation' },
    ] },
    { callout: '**What the history teaches:** Maamba\'s problem was never the plant; it was being paid. Between 2019 and 2022 ZESCO paid only part of its bills while Maamba serviced US$ project debt, and the stock traded at 2-4x forward EBITDA. The Dec-2022 award, the 2024 debt prepayment and US$490 m of collections reset that. The same counterparty now buys Phase II and the solar output.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Markets', kicker: 'Industry', title: 'Three markets: a hydro-short Zambian grid, India\'s merchant power exchanges, and silico-manganese',
  blocks: [
    { p: `**Zambia.** ${D.industry.zambia}` },
    { p: `**India power.** ${D.industry.india}` },
    { p: `**Ferro alloys.** ${D.industry.ferro}` },
    { p: `**Competition.** ${D.competition}` },
    { exhibit: { type: 'table', title: 'What moves each business', head: ['Business', 'Main driver', 'What we watch'], wide: [1, 2], rows: [
      ['Maamba power', 'Availability (~90%), the PPA tariff and its indexation, ZESCO paying on time', 'Monthly ZESCO collections, receivables (US$67.9 m at Jun-26), kwacha (local costs, deferred tax)'],
      ['Maamba coal', 'External sales volume and price; mining cost', 'External coal sales (472 kt FY26), stripping costs'],
      ['India power', 'Exchange and bilateral prices; coal cost (Singareni, MCL)', 'Load factor (85% Q1FY27), evening-peak prices, captive demand from the smelters'],
      ['Ferro alloys', 'Silico-manganese price vs manganese ore and power cost', 'Export realisations (Japan), Odisha uptime'],
      ['Projects', 'Commissioning dates and cost', 'Phase II (Q2FY28 guided), solar (end-Sep-2026 guided), sugar (Q4FY28)'],
    ], source: 'GAM Research; AR FY26; Q1FY27 call' } },
  ],
};

module.exports = { business, history, industry };
