// Havells India report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./HAVELLS.ctx');
const { C, D, SA, SQ, QL, A, b, n0, n1 } = X;
const fy26 = SA.at(-1);
const mix = [['Cables & Wires', fy26.cabRev], ['ECD', fy26.ecdRev], ['Lloyd', fy26.lloydRev], ['Switchgears', fy26.swRev], ['Lighting', fy26.litRev], ['Renewables', fy26.renRev], ['Others', fy26.othRev]];
const ebitMix = [['Cables & Wires', fy26.cabRes], ['Switchgears', fy26.swRes], ['ECD', fy26.ecdRes], ['Lighting', fy26.litRes], ['Renewables', fy26.renRes], ['Others', fy26.othRes], ['Lloyd', fy26.lloydRes]];

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'An electricals franchise with an appliance business attached',
  blocks: [
    { p: `Havells sells the things that go into an Indian home or building after the walls are up: switchgear and switches, wires and cables, LED lights, fans, water heaters, coolers and small appliances, and, under the Lloyd brand, air conditioners, refrigerators, washing machines and TVs. It reports seven segments from Q1FY27. In FY26 (consolidated, realigned) Cables & Wires was ₹${n0(fy26.cabRev)} cr of the ₹${n0(fy26.rev)} cr revenue (39%), Electrical Consumer Durables (ECD) ₹${n0(fy26.ecdRev)} cr, Lloyd ₹${n0(fy26.lloydRev)} cr, Switchgears ₹${n0(fy26.swRev)} cr, Lighting ₹${n0(fy26.litRev)} cr, Renewables ₹${n0(fy26.renRev)} cr and Others (motors, pumps) ₹${n0(fy26.othRev)} cr. It has 17 plants, four research centres, ~20,700 dealers and six brands (Havells, Lloyd, Havells Crabtree, Standard, REO, Havells Studio); the Gupta family, the founders, owns 59%.` },
    { pair: [
      { type: 'hbar', title: 'Cables are 39% of revenue; Lloyd 18%', unit: 'FY26 revenue (₹ crore, consolidated, realigned segments)', x: mix.map(m => m[0]), series: [{ name: 'Revenue', values: mix.map(m => Math.round(m[1])), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 5; PL Capital restatement of the realigned segments (20-Jul-2026)' },
      { type: 'hbar', title: 'Cables and switchgear earn 80% of segment profit; Lloyd loses money', unit: 'FY26 segment result (EBIT, ₹ crore)', x: ebitMix.map(m => m[0]), series: [{ name: 'Segment EBIT', values: ebitMix.map(m => Math.round(m[1])), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 5; PL Capital restatement' },
    ] },
    { exhibit: { type: 'table', title: 'Segments at a glance (FY26, consolidated)', head: ['Segment', 'Products', 'Revenue (₹ cr)', 'EBIT margin', 'What drives it'], wide: [1, 4], rows: [
      ['Switchgears', 'MCBs, distribution boards, switches, industrial switchgear, capacitors', n0(fy26.swRev), n1(fy26.swRes / fy26.swRev * 100) + '%', 'Construction, electrician loyalty, exports (~15%)'],
      ['Cables & Wires', 'House wires, power and flexible cables', n0(fy26.cabRev), n1(fy26.cabRes / fy26.cabRev * 100) + '%', 'Copper and aluminium prices (passed through), power and housing capex'],
      ['Lighting & Fixtures', 'Consumer and professional LED luminaires', n0(fy26.litRev), n1(fy26.litRes / fy26.litRev * 100) + '%', 'LED price deflation, projects'],
      ['ECD', 'Fans, water heaters, coolers, kitchen and grooming appliances, water purifiers', n0(fy26.ecdRev), n1(fy26.ecdRes / fy26.ecdRev * 100) + '%', 'Summer, energy norms, advertising'],
      ['Renewables', 'Solar panels and inverters, solar pumps, EV chargers', n0(fy26.renRev), n1(fy26.renRes / fy26.renRev * 100) + '%', 'Rooftop solar subsidy, Goldi Solar supply'],
      ['Others', 'Industrial motors, pumps', n0(fy26.othRev), n1(fy26.othRes / fy26.othRev * 100) + '%', 'Industrial and farm demand'],
      ['Lloyd Consumer', 'Room ACs, refrigerators, washing machines, TVs', n0(fy26.lloydRev), n1(fy26.lloydRes / fy26.lloydRev * 100) + '%', 'Summer, competition, scale'],
    ], source: 'AR FY26 note 5 and MD&A; PL Capital (realigned FY26 figures)' } },
    { callout: '**So what:** two businesses earn the money. Switchgear (11% of revenue, ~23% EBIT margin) and cables (39%, ~11-13%) made ₹1,727 cr of the ₹2,160 cr segment profit in FY26. Everything Havells has added since 2017 (Lloyd, solar, more appliances) has grown revenue but diluted margins.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a 1958 trading shop to a seven-segment company; the big bet was Lloyd',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: C.history.map(h => [h.year, h.event, h.year === 'FY17' ? 'Lloyd losses in FY22-FY24 and FY26 (₹680 cr in those four years) diluted the margin' : h.year === 'FY26' && /Goldi/.test(h.event) ? '₹283 cr gain in Q4FY26 other income; deposit interest fell (₹218 cr to ₹132 cr)' : h.year === 'FY26' && /HPL/.test(h.event) ? 'Intangible assets +₹130 cr; no amortisation (indefinite life)' : h.year === 'FY26' ? 'Lloyd capex ₹458 cr in FY26' : h.year === 'FY27' ? 'Segment history restated only for FY26; earlier years not comparable' : '–']), source: 'AR FY26 notes 4, 5, 7; MD&A; Q4FY26 and Q1FY27 calls' } },
    { callout: '**Corporate actions:** no bonus, split or buyback in the period we cover; the share count (62.7 cr, face value ₹1) moves only through small employee-scheme allotments. Dividends: ₹10 a share for FY25 and FY26.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: infrastructure demand strong, consumer demand weather-driven',
  blocks: [
    { p: D.industry.demand + ' ' + D.industry.cables },
    { p: D.industry.cooling + ' ' + D.industry.costs + ' ' + D.industry.solar },
    { pair: [
      { type: 'stacked', title: 'Quarterly revenue: cables lead, Lloyd swings with the summer', unit: 'Revenue (₹ crore, standalone)', x: QL, series: [{ name: 'Cables & Wires', values: SQ.map(q => q.cabRev), fmt: 'num' }, { name: 'Lloyd', values: SQ.map(q => q.lloydRev), fmt: 'num' }, { name: 'ECD + Renewables + Others', values: SQ.map(q => q.ecdGrpRev), fmt: 'num' }, { name: 'Switchgears + Lighting', values: SQ.map(q => q.swRev + q.litRev), fmt: 'num' }], minLabel: 600, source: 'Company information updates (standalone)' },
      { type: 'line', title: 'Lloyd revenue: ₹1,924 cr in Q1FY25, ₹1,262 cr in Q1FY26, ₹1,460 cr in Q1FY27', unit: 'Lloyd revenue (₹ crore, standalone)', x: QL, series: [{ name: 'Lloyd', values: SQ.map(q => q.lloydRev), fmt: 'num' }], labels: 'all', source: 'Company information updates' },
    ] },
    { p: `Competition: ${D.industry.competition}` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Havells? In cables and solar yes; in profit, not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['Power, data-centre and housing capex', 'Yes', 'Yes, partly', 'Cables revenue +21% in FY26 and +27% in Q1FY27; EBIT margin 13.1% in FY26 (inventory gains), 10.4% in Q1FY27; volumes flat in Q1'],
      ['Rooftop solar (PM Surya Ghar)', 'Yes', 'Barely', 'Renewables ₹94 cr to ₹314 cr a quarter in a year; EBIT margin 2.7% in Q1FY27'],
      ['Premiumisation in fans and appliances', 'Some', 'No', 'ECD revenue +12% in Q1FY27, but EBIT margin 5.2% vs 17% in FY21'],
      ['Under-penetrated ACs and white goods', 'Yes, in good summers', 'No', 'Lloyd +35% in FY25, -23% in FY26; loss in four of five years'],
      ['GST cut and income-tax relief', 'Some', 'Unclear', 'Helped festive demand in FY26 (AR MD&A), offset by commodity inflation'],
      ['Commodity inflation passed on', 'Yes (prices +7-8%)', 'With a lag', 'Contribution margin 18.3% in Q1FY27 vs 19.7%'],
    ], source: 'Company filings and calls; GAM Research' } },
    { callout: '**Verdict:** the sector tailwinds reach Havells\' revenue. They reach profit mainly through cables, where the gain partly reflects metal prices rather than volume. The consumer side (ECD, Lloyd) has absorbed more cost than it has passed on.' },
  ],
};

module.exports = { business, history, industry, tailwind };
