// MAPMYINDIA report, part 2b: industry and the tailwind test; the two product lines; competitive-advantage scorecard. As of 30-Sep-2026.
const X = require('./MAPMYINDIA.ctx');
const { D, SG, n0, n1, pc1, Y26, Q1, BUILD, PB } = X;
const SA = SG.annual, SQ = SG.quarterly, AEG = SG.aeg;
const g = (a, i, j) => (a[i] / a[j] - 1) * 100;

const industry = {
  id: 'industry', nav: 'Industry & tailwind test', kicker: 'Industry', title: 'Demand for location data is rising everywhere; the question is how much of it reaches a paid, Indian map',
  blocks: [
    { p: 'Digital maps are an input into many growing things: connected and electric cars, delivery and quick-commerce, fleet management, bank field verification, city planning, defence. Three kinds of supplier serve India. Global platforms (Google above all) give consumers maps free and sell APIs to companies. Indian specialists (MapmyIndia; newer entrants such as Ola Maps) sell India-built data and software. Government sources (Survey of India, ISRO imagery) supply base data, and since the 2021 geospatial guidelines have favoured Indian-owned providers for sensitive, high-accuracy data. We found no independent, dated market-size figure we trust for the Indian market, so we do not quote one; the company\'s own order book and unit data are the evidence we use.' },
    { exhibit: { type: 'table', title: 'The tailwind test: does the sector tailwind reach this company?', head: ['Tailwind', 'Does it reach MapmyIndia?', 'Evidence'], wide: [1, 2], rows: [
      ['More cars and two-wheelers with screens and connectivity', '**Partly.** Units rise, revenue per unit does not', `New vehicles with its software rose from ${n1(SA.vehiclesMn[2])} mn to ${n1(SA.vehiclesMn[3])} mn in FY26 (+16%), but automotive revenue grew only ${n1(g(AEG.annual.automotive, 1, 0))}% (₹${n0(AEG.annual.automotive[0])} cr to ₹${n0(AEG.annual.automotive[1])} cr), and one large car maker put the technology into fewer vehicles from H2FY26. Q1FY27 was better (+${Q1.automotiveYoYPct}%).`],
      ['E-commerce, quick-commerce and logistics need routing and address data', '**Not yet visible.**', `Enterprise revenue fell ${n1(-g(AEG.annual.enterprise, 1, 0))}% in FY26 and grew ${Q1.enterpriseYoYPct}% in Q1FY27. Management cites Amazon's quick-commerce service as a live customer, but the line has not grown in two years.`],
      ['Government digitisation, defence, sovereign data', '**Yes in orders, slow in cash.**', `Government revenue ₹${n0(AEG.annual.government[1])} cr (+${n1(g(AEG.annual.government, 1, 0))}%); open government order book "significantly past ₹200 crores" (Q4FY26 call). Orders were deferred in FY26, receivables are mostly government, and ₹4 cr was written off in Q1FY27.`],
      ['Fleet tracking and video telematics', '**Yes, at low margin.**', `IoT-led revenue +${n0(g(SA.iotLed, 3, 2))}% in FY26 and +${Q1.iotLedYoYPct}% in Q1FY27; EBITDA margin ${n0(SA.iotEbitda[3] / SA.iotLed[3] * 100)}%. Devices sold fell to ${n1(SA.iotDevicesLakh[3])} lakh from ${n1(SA.iotDevicesLakh[2])} lakh.`],
      ['AI assistants and autonomous systems need machine-readable maps', '**Too early to tell.**', 'Management calls AI a "golden era" and is building AI-native products; JM Financial noted in Feb-2026 that investment in navigation software and HD maps was pressing margins. No AI revenue is disclosed.'],
    ], source: 'Company presentations and calls (May and Aug-2026); JM Financial (Feb and Aug-2026); GAM' } },
    { callout: `**Verdict on the tailwind:** real, but it has not shown up in the high-margin line. Total revenue grew ${n1(Y26.revenueGrowthPct)}% in FY26 in a year when India sold more connected vehicles and delivery volumes kept growing. Either orders were only delayed (management's view, supported by a 17% larger order book) or free and bundled maps are capping what customers will pay (the bear view). The next two quarters, against a very weak base, will not settle it; map-led revenue for the full year FY27 will.` },
  ],
};

const products = {
  id: 'products', nav: 'Map-led and IoT-led', kicker: 'Product lines', title: 'Two product lines: the map earns ~47%, IoT ~16%, and IoT is where the growth is',
  blocks: [
    { p: `**Map-led (₹${n0(SA.mapLed[3])} cr, ${n0(SA.mapLed[3] / SA.revenue[3] * 100)}% of FY26 revenue).** Licences, royalties, subscriptions and projects built on the map. EBITDA margin ${n1(SA.mapEbitda[3] / SA.mapLed[3] * 100)}% in FY26 and ${n1(SA.mapEbitda[2] / SA.mapLed[2] * 100)}% in FY25. Revenue fell ${n1(-g(SA.mapLed, 3, 2))}% in FY26: the second and third quarters collapsed to ₹${n1(SQ.mapLed[3])} cr and ₹${n1(SQ.mapLed[4])} cr (from ₹${n1(SQ.mapLed[2])} cr in Q1) as government projects were deferred and the car maker's change took effect; the company called it a "temporary reduction in Map-led business including Geospatial business". Q4 recovered to ₹${n1(SQ.mapLed[5])} cr and Q1FY27 was ₹${n1(SQ.mapLed[6])} cr, +${Q1.mapLedYoYPct}% year on year. The fixed cost base means the margin moves with revenue: ${n1(SQ.mapMarginPct[3])}% in the weak Q2FY26, ${n1(SQ.mapMarginPct[6])}% in Q1FY27 even after the write-off.` },
    { p: `**IoT-led (₹${n0(SA.iotLed[3])} cr, ${n0(SA.iotLed[3] / SA.revenue[3] * 100)}%).** Devices (₹${n1(SA.iotHardware[3])} cr of hardware in FY26) and the software subscriptions that follow. Revenue grew ${n0(g(SA.iotLed, 3, 2))}% in FY26 with a ${n1(SA.iotEbitda[3] / SA.iotLed[3] * 100)}% margin (${n1(SA.iotEbitda[2] / SA.iotLed[2] * 100)}% in FY25), as software reached 66% of the line. Q1FY27 revenue was ₹${n1(Q1.iotLedCr)} cr (+${Q1.iotLedYoYPct}%), but hardware was ₹${n1(Q1.iotHardwareCr)} cr of it (₹${n1(Q1.iotHardwareYearAgoCr)} cr a year earlier) and the margin 13.1%. Management's explanation is fair: new deployments sell the device first and the subscription later. An analyst on the Q1 call pointed out that IoT service revenue fell three quarters in a row (₹37 cr in Q2FY26, ₹27 cr, ₹24 cr, then ₹18 cr in Q1FY27); management said billing cycles vary from monthly to multi-year and quarters are not comparable. We cannot verify that from outside.` },
    { pair: [
      { type: 'column', title: `Our build: Map-led ₹${n0(BUILD[2].map)} cr, IoT-led ₹${n0(BUILD[2].iot)} cr by FY29E`, unit: '₹ crore', x: ['FY25', 'FY26', ...BUILD.map(r => r.y)], series: [{ name: 'Map-led', values: [SA.mapLed[2], SA.mapLed[3], ...BUILD.map(r => Math.round(r.map))], fmt: 'num' }, { name: 'IoT-led', values: [SA.iotLed[2], SA.iotLed[3], ...BUILD.map(r => Math.round(r.iot))], fmt: 'num' }], labels: 'all', source: 'Company (FY25-26); GAM estimates' },
      { type: 'line', title: `IoT-led rises from ${n0(SA.iotLed[2] / SA.revenue[2] * 100)}% of revenue (FY25) to ${n0(BUILD[2].iotShare)}% (FY29E), which holds the blended margin down`, unit: '% of revenue', x: ['FY25', 'FY26', ...BUILD.map(r => r.y)], series: [{ name: 'IoT-led share of revenue', values: [SA.iotLed[2] / SA.revenue[2] * 100, SA.iotLed[3] / SA.revenue[3] * 100, ...BUILD.map(r => r.iotShare)], fmt: 'pct' }], labels: 'all', min: 0, max: 60, source: 'Company (FY25-26); GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Product-line build (₹ crore)', head: ['', 'FY25', 'FY26', ...BUILD.map(r => r.y)], rows: [
      ['Map-led revenue', n1(SA.mapLed[2]), n1(SA.mapLed[3]), ...BUILD.map(r => n1(r.map))],
      ['  growth', '–', pc1(g(SA.mapLed, 3, 2)), ...BUILD.map(r => pc1(r.mapG))],
      ['  EBITDA margin', n1(SA.mapEbitda[2] / SA.mapLed[2] * 100) + '%', n1(SA.mapEbitda[3] / SA.mapLed[3] * 100) + '%', ...BUILD.map(r => n1(r.mapM) + '%')],
      ['IoT-led revenue', n1(SA.iotLed[2]), n1(SA.iotLed[3]), ...BUILD.map(r => n1(r.iot))],
      ['  growth', '–', pc1(g(SA.iotLed, 3, 2)), ...BUILD.map(r => pc1(r.iotG))],
      ['  EBITDA margin', n1(SA.iotEbitda[2] / SA.iotLed[2] * 100) + '%', n1(SA.iotEbitda[3] / SA.iotLed[3] * 100) + '%', ...BUILD.map(r => n1(r.iotM) + '%')],
      { hl: true, cells: ['**Revenue**', `**${n1(SA.revenue[2])}**`, `**${n1(SA.revenue[3])}**`, ...BUILD.map(r => `**${n1(r.sales)}**`)] },
      ['EBITDA, company basis', n1(SA.ebitdaCompany[2]), n1(SA.ebitdaCompany[3]), ...BUILD.map(r => n1(r.ebitdaCo))],
      ['  margin', n1(SA.ebitdaCompany[2] / SA.revenue[2] * 100) + '%', n1(SA.ebitdaCompany[3] / SA.revenue[3] * 100) + '%', ...BUILD.map(r => n1(r.pctCo) + '%')],
      ['Less: share of JV and associate losses', '3.9', '6.7', ...BUILD.map(r => n1(r.jv))],
      { hl: true, cells: ['**EBITDA, Screener basis (our model)**', '**176**', '**169**', ...BUILD.map(r => `**${n1(r.ebitda)}**`)] },
    ], source: 'Company presentations (FY25-26; the two lines\' EBITDA sums to ₹180.0 cr and ₹175.5 cr); GAM estimates. ' + PB._why } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A real but narrow moat: the map is hard to copy, yet the company has not shown it can raise prices or defend volumes',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'Strength', 'Evidence, and what cuts against it'], wide: [2], rows: D.moat, source: 'Company disclosures to Aug-2026; GAM judgement. No independent market-share data was found (see gaps).' } },
    { callout: `**Honest verdict:** MapmyIndia has a moat against a new Indian entrant: nobody can rebuild 30 years of surveyed data quickly, and the state prefers a domestic supplier. It does not have a moat against Google, which has its own India map, gives it to consumers free and can bundle it into car software. The evidence of the last six quarters is mixed: customers and vehicles keep rising (${n0(SA.customers[3])}+ customers, ${n1(SA.vehiclesMn[3])} mn vehicles), retention is ${SA.retentionPct[3]}%, yet map-led revenue fell. A business with strong pricing power does not usually see that. We score it medium: a good niche franchise, not a monopoly on Indian location data.` },
  ],
};

module.exports = { industry, products, moat };
