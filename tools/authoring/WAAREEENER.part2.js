// Waaree Energies report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./WAAREEENER.ctx');
const { C, D, A, n0, n1, b, FY26, Q1, A25, A26 } = X;
const S26 = FY26.segments, S25 = FY26.segmentsFY25;
const m = (r, s) => `${n1(r / s * 100)}%`;

const business = {
  id: 'business', nav: 'What Waaree does', kicker: 'The business', title: 'What Waaree does: makes solar modules and cells, builds solar plants, and is adding most of the rest of the energy chain',
  blocks: [
    { p: `Waaree Energies (founded 1990, Mumbai; listed Oct-2024) makes crystalline-silicon solar modules: ~24.2 GW of lines in Gujarat and Noida and 1.6 GW in Brookshire, Texas, with 5.4 GW of solar cells at Chikhli, Gujarat. It sells to utilities, independent power producers and corporates (${Q1.mix.utilityIppCi}% of Q1FY27 revenue), through a retail network of franchisees and dealers for rooftops (${Q1.mix.retail}%), overseas (${Q1.mix.overseas}%: ₹${n0(Q1.usDomestic)} cr made in the US, ₹${n0(Q1.exportIndia)} cr exported from India), and through EPC and O&M (${Q1.mix.epcOmTd}%). The EPC arm is Waaree Renewable Technologies (WRTL), a listed 74.46% subsidiary that bought ~55% of Associated Power Structures (towers and T&D EPC) in Q1FY27. Newer subsidiaries make battery containers (5.15 GWh), inverters, transformers and electrolysers, and Waaree Forever Energies develops its own renewable projects.` },
    { exhibit: { type: 'table', title: 'Segments (Ind AS 108, consolidated, ₹ crore)', head: ['Segment', 'FY25 revenue', 'FY25 EBITDA', 'margin', 'FY26 revenue', 'FY26 EBITDA', 'margin'], rows: [
      ['Solar PV modules (incl. cells, US, retail)', n0(S25.pv.rev), n0(S25.pv.result), m(S25.pv.result, S25.pv.rev), n0(S26.pv.rev), n0(S26.pv.result), m(S26.pv.result, S26.pv.rev)],
      ['EPC (mainly WRTL)', n0(S25.epc.rev), n0(S25.epc.result), m(S25.epc.result, S25.epc.rev), n0(S26.epc.rev), n0(S26.epc.result), m(S26.epc.result, S26.epc.rev)],
      ['Generation of power', n0(S25.power.rev), n0(S25.power.result), '', n0(S26.power.rev), n0(S26.power.result), ''],
      ['Inter-segment elimination', n0(S25.elim.rev), n0(S25.elim.result), '', n0(S26.elim.rev), n0(S26.elim.result), ''],
      { hl: true, cells: ['**Group**', `**${n0(A.sales[b - 1])}**`, `**${n0(A.ebitda[b - 1])}**`, `**${n1(A.ebitdaMargin[b - 1])}%**`, `**${n0(A.sales[b])}**`, `**${n0(A.ebitda[b])}**`, `**${n1(A.ebitdaMargin[b])}%**`] },
    ], source: 'AR FY26 note 46 (segment result before depreciation, finance cost and other income)' } },
    { pair: [
      { type: 'column', title: 'Revenue mix: retail up from 21% to 30% in a year', unit: '% of revenue', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Utility/IPP/C&I', values: [52.1, FY26.mix.utilityIppCi, Q1.mix.utilityIppCi], fmt: 'pct' }, { name: 'Overseas', values: [16.7, FY26.mix.overseas, Q1.mix.overseas], fmt: 'pct' }, { name: 'Retail', values: [20.7, FY26.mix.retail, Q1.mix.retail], fmt: 'pct' }, { name: 'EPC, O&M, T&D', values: [10.5, FY26.mix.epcOm, Q1.mix.epcOmTd], fmt: 'pct' }], labels: 'none', source: 'Q1FY27 presentation slide 6' },
      { type: 'column', title: 'Module production: 7.1 GW (FY25) to 12.65 GW (FY26)', unit: 'GW', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Module production', values: [A25.modProdGW, A26.modProdGW, Q1.moduleProductionGW], fmt: 'n1' }, { name: 'Cell production', values: [A25.cellProdGW, A26.cellProdGW, Q1.cellProductionGW], fmt: 'n1' }], labels: 'all', source: 'Company; Emkay (31-Jul-2026)' },
    ] },
    { callout: '**So what:** Waaree is still, above all, a module maker: 88% of FY26 segment revenue and 91% of segment EBITDA. The new businesses are where the capex goes, not yet where the profit comes from.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: from a 30 MW line in 2007 to the largest module maker outside China, funded by placements and an IPO',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and corporate actions', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1990-2007', 'Founded by Hitesh Doshi in 1990; entered solar with a 30 MW module line (2007)', 'Small, low-margin assembly business until FY22'],
      ['2017-2025', 'Module capacity 500 MW (2017), 2 GW (2021) and 22.8 GW (2025) on the company timeline; acquired Indosolar through insolvency (CIRP)', 'Revenue ~₹2,000 cr, EBITDA margin 4-5% (FY20-22)'],
      ['FY23-FY24', 'Two private placements of ~₹1,000 cr each (Screener: ₹1,040 cr FY23, ₹1,004 cr FY24); US export boom', 'Revenue +137% (FY23), +69% (FY24); margin 12-14%'],
      ['Oct-2024', `IPO at ₹1,503: ₹3,600 cr fresh issue + ₹721 cr offer for sale; listed 28-Oct-2024`, 'Net cash ₹6,614 cr at Mar-2025; shares 26.3 cr to 28.7 cr'],
      ['FY25-FY26', '5.4 GW cell plant (Chikhli); 1.6 GW Texas module plant; Meyer Burger\'s Arizona line bought (~₹164 cr); Oman polysilicon stake; transformer and smart-meter acquisitions', 'Revenue +84% and margin 22.3% in FY26; depreciation 2.5x'],
      ['FY26', 'US CBP opens an EAPA case on module exports since Jan-2021; ₹294.78 cr provided', 'Exceptional charge; auditor emphasis of matter'],
      ['Apr-Jul 2026', 'Samakhiali +3 GW modules; BESS container line 5.15 GWh; WRTL buys ~55% of APSPL (₹1,225 cr); 10 GW ingot-wafer construction (Nagpur, ₹6,200 cr); ₹10,000 cr fund-raise approved', 'Capex ₹22,000 cr still to come in FY27-29'],
    ], source: 'AR FY26 (timeline, notes 62, 64); Q4FY26 and Q1FY27 calls and presentations; Screener.in' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: strong demand, a capacity glut in modules, and rules that decide who earns the margin',
  blocks: [
    { p: D.industry.demand },
    { p: D.industry.supply },
    { p: D.industry.pricing },
    { p: D.industry.us },
    { exhibit: { type: 'table', title: 'The rules that set Waaree\'s margins', head: ['Rule', 'What it does', 'Status at 30-Sep-2026'], wide: [1, 2], rows: [
      ['ALMM List-I (modules)', 'Government-linked projects must use listed Indian modules', 'In force since 2022'],
      ['ALMM List-II (cells)', 'Listed modules must also use listed Indian cells (DCR-like)', 'Effective 1-Jun-2026, with a ~six-month window for some non-DCR contracts'],
      ['ALMM List-III (wafers)', 'Extends the requirement to wafers', 'Expected from Jun-2028'],
      ['DCR schemes (PM Surya Ghar, PM-KUSUM, CPSU)', 'Domestic cells and modules required', 'In force; DCR modules $0.20-0.25/Wp'],
      ['US IRA 45X, UFLPA, FEOC', 'Credits for US-made modules; bars on Chinese-linked supply', '$0.07/Wp credit; Waaree booked ₹350 cr in FY26'],
      ['US AD/CVD on India, Indonesia, Laos', 'Duties on imported cells and modules', 'Final: AD 123.04%, CVD 126.09% for India (11-Sep-2026); ITC vote due mid-October'],
    ], source: 'Q1FY27 and Q4FY26 calls; Q1FY27 presentation slide 18; AR FY26 note 32; pv magazine USA (11-Sep-2026)' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Waaree?', title: 'Tailwind test: demand reaches Waaree; the margin depends on staying ahead of the rules',
  blocks: [
    { exhibit: { type: 'table', title: 'Sector tailwind vs what reaches Waaree', head: ['Tailwind', 'Reaches Waaree?', 'Evidence'], wide: [2], rows: [
      ['India solar build-out (26 GW in H1CY26)', 'Yes', 'Domestic India 40% of a ₹61,500 cr order book; module sales 3.6 GW in Q1FY27 (+89%)'],
      ['ALMM-II and DCR', 'Yes, from H2FY27', 'Own cells 5.4 to 15.4 GW; integration ~20% to ~65%; rivals adding cells too'],
      ['Rooftop subsidy (PM Surya Ghar)', 'Yes', 'Retail ₹2,289 cr in Q1FY27 (+130%); FY27 guided ₹9,000-10,000 cr'],
      ['US demand for non-Chinese modules', 'Partly', 'Texas plant (59% utilised) and 45X credits; exports from India hit by AD/CVD and slow customs clearance'],
      ['Storage, T&D, hydrogen', 'Not yet', 'Order books of ₹295 cr (transformers) and ~₹155 cr (electrolysers); BESS orders starting'],
    ], source: 'Q1FY27 presentation and call; GAM Research' } },
    { callout: '**Verdict:** the volume tailwind clearly reaches Waaree. The margin tailwind is a race: Waaree is ahead on cells and in the US, but every policy rent it earns invites capacity, and the FY26 margin (22.3%) is more likely a high than a base.' },
  ],
};

module.exports = { business, history, industry, tailwind };
