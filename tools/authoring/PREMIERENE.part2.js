// Premier Energies report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./PREMIERENE.ctx');
const { C, D, A, n0, n1, b, FY26, Q1, A25, A26 } = X;
const RS = FY26.revenueSplit, cells26 = RS.cellsMfg + RS.cellsTraded, mods26 = RS.modulesMfg + RS.modulesTraded;
const pct = v => `${n1(v / A.sales[b] * 100)}%`;

const business = {
  id: 'business', nav: 'What Premier does', kicker: 'The business', title: 'What Premier does: makes solar cells and modules for India\'s DCR market, and is adding transformers, wafers and storage',
  blocks: [
    { p: `Premier Energies (founded 1995, Hyderabad; listed Sep-2024) makes crystalline-silicon solar cells and modules in Telangana: 3.6 GW of cells (2 GW Mono PERC and 1.6 GW TOPCon) and 11.1 GW of modules, including the 5.6 GW automated Seetharampur plant opened in Mar-2026. A 7 GW TOPCon cell line at Naidupeta, Andhra Pradesh, was being commissioned in Aug-Sep 2026. It sells cells to other module makers who need Indian cells for DCR projects, and DCR modules (made with its own cells) to rooftop installers through distributors (PM Surya Ghar), to PM-KUSUM pump and feeder projects, and to C&I and utility developers. In FY26 cells were ₹${n0(cells26)} cr (${pct(cells26)} of revenue), modules ₹${n0(mods26)} cr (${pct(mods26)}) and EPC and other ₹${n0(A.sales[b] - cells26 - mods26)} cr; ${n1(RS.india / A.sales[b] * 100)}% was sold in India. Since 3-Apr-2026 it also owns 51% of Transcon Ind (transformers, 6.75 GVA going to 16.75 GVA).` },
    { exhibit: { type: 'table', title: 'Revenue by product (consolidated, ₹ crore)', head: ['Product', 'FY25', 'share', 'FY26', 'share', 'Q1FY27', 'share'], rows: [
      ['Solar cells (made + traded)', n0(A25.cells), `${n1(A25.cells / A25.rev * 100)}%`, n0(A26.cells), `${n1(A26.cells / A26.rev * 100)}%`, n0(Q1.mix.cells), `${Q1.mix.cellsPct}%`],
      ['Solar modules (made + traded)', n0(A25.modules), `${n1(A25.modules / A25.rev * 100)}%`, n0(A26.modules), `${n1(A26.modules / A26.rev * 100)}%`, n0(Q1.mix.modules), `${Q1.mix.modulesPct}%`],
      ['Transformers (Transcon, from Apr-2026)', '–', '', '–', '', n0(Q1.segments.transformers.rev), `${n1(Q1.segments.transformers.rev / Q1.revenue * 100)}%`],
      ['EPC, power, wafers/accessories, scrap', n0(A25.epcOther), `${n1(A25.epcOther / A25.rev * 100)}%`, n0(A26.epcOther), `${n1(A26.epcOther / A26.rev * 100)}%`, '', ''],
      { hl: true, cells: ['**Group**', `**${n0(A.sales[b - 1])}**`, '', `**${n0(A.sales[b])}**`, '', `**${n0(Q1.revenue)}**`, ''] },
    ], source: 'AR FY26 note 23 (FY25-26); Q1FY27 segment note and PL (7-Aug-2026) for Q1FY27 (cells and modules rounded)' } },
    { pair: [
      { type: 'column', title: 'Exports almost gone: 4% of revenue (FY25) to 0.8% (FY26)', unit: 'Revenue outside India (₹ crore)', x: ['FY25', 'FY26'], series: [{ name: 'Outside India', values: [A25.exports, A26.exports], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 40' },
      { type: 'column', title: 'Production: cells 2.3 GW and modules 3.6 GW in FY26', unit: 'MW', x: ['FY25', 'FY26', 'Q1FY27 x4'], series: [{ name: 'Cells', values: [A25.cellProdMW, A26.cellProdMW, Q1.cellProductionMW * 4], fmt: 'num' }, { name: 'Modules', values: [A25.modProdMW, A26.modProdMW, Q1.moduleProductionMW * 4], fmt: 'num' }], labels: 'all', source: 'Q4FY26 deck (FY26), Q1FY27 deck (FY25 read from its chart; Q1FY27)' },
    ] },
    { callout: '**So what:** Premier is a cell company that also makes modules. Its edge in FY25-26 was having Indian cells when the DCR market needed them; module making on its own is, in management\'s words, no longer profitable. Transformers add diversification but were only ~4% of Q1FY27 revenue.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: 30 years of small-scale solar, then a PE-funded scale-up, an IPO at 2.4x listing pop, and a transformer acquisition',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and corporate actions', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1995-2011', 'Incorporated 1995; first module line (1999); first cell line (75 MW, 2011)', 'Small, low-margin business'],
      ['FY22-FY23', 'GEF Capital (South Asia Growth Fund II) invests, incl. convertible debentures under a Dec-2022 shareholders\' agreement; cell and module capacity added; losses in FY22-23', 'Revenue ₹743-1,429 cr; EBITDA margin 4-5%'],
      ['Apr-2024', 'Bonus issue 0.268:1; GEF\'s CCDs converted into 8.80 cr shares', 'Shares 26.3 cr to ~42 cr before the IPO'],
      ['Sep-2024', 'IPO at ₹450: ₹1,291 cr fresh issue + ₹1,539 cr offer for sale; listed 3-Sep-2024; first weekly close ₹1,096', 'Net cash at Mar-2025; shares 45.1 cr'],
      ['FY25-FY26', 'Accelerated depreciation on old Mono PERC lines; 1.2 GW TOPCon cell line (Jun-2025); 5.6 GW Seetharampur module plant (Mar-2026)', 'Depreciation ₹498 cr (FY25) then ₹452 cr (FY26); module capacity 5.1 to 11.1 GW'],
      ['Oct-2025 to Apr-2026', 'Transcon: 34.21% (Dec-2025, ₹250 cr), 51% (3-Apr-2026, another ₹250 cr); KSolare (inverters) deal signed then dropped; HeliosAnthos EPC JV (51%)', 'Transcon consolidated from Q1FY27; minorities appear'],
      ['May-2026', 'Promoters (Surenderpal Singh Saluja and family) sell ~5.3% in block deals at ~₹955 (~₹2,290 cr)', 'Promoter group 63.9% to 58.5%'],
      ['Aug-Sep 2026', '7 GW TOPCon cell line at Naidupeta: trial runs, first revenue targeted for Sep-2026; ₹5,000 cr equity enabling resolution at the AGM', 'Cells 3.6 to 10.6 GW'],
    ], source: 'AR FY26 (notes 5.1, 12, 44, 45); Q4FY26 and Q1FY27 decks and calls; Q1FY27 deck slide 30 (timeline); NSE block deal reports' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: strong demand, a glut in modules, a shortage of Indian cells, and rules that decide who earns the margin',
  blocks: [
    { p: D.industry.demand },
    { p: D.industry.supply },
    { p: D.industry.pricing },
    { p: D.industry.us },
    { exhibit: { type: 'table', title: 'The rules that set Premier\'s margins', head: ['Rule', 'What it does', 'Status at 30-Sep-2026'], wide: [1, 2], rows: [
      ['ALMM List-I (modules)', 'Government-linked projects must use listed Indian modules', 'In force since 2022'],
      ['ALMM List-II (cells)', 'Listed modules must also use listed Indian cells', 'Rooftop and open-access projects completed after May-2026; C&I and non-subsidy rooftop exempt until Dec-2026; utility projects bid after the cut-off (others grandfathered to FY28-29)'],
      ['ALMM List-III (ingot-wafers)', 'Extends the requirement to wafers', 'Projects completed after May-2028 (rooftop, open access)'],
      ['DCR schemes (PM Surya Ghar, PM-KUSUM, CPSU)', 'Indian cells and modules required', 'In force; KUSUM and PM Surya Ghar phases end Mar-2027, successor schemes discussed'],
      ['BESS localisation (draft)', '50-60% local content proposed from Apr-2027, 60-90% from Apr-2030', 'Draft; Premier is pacing its BESS capex until rules are final'],
      ['US AD/CVD on India', 'Duties on imported Indian cells and modules', 'Final: AD 123.04%, CVD 126.09% (11-Sep-2026); Premier exports almost nothing'],
    ], source: 'Q4FY26 deck slides 14-16; Q1FY27 deck slide 11; Q4FY26 and Q1FY27 calls; pv magazine USA (11-Sep-2026)' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Premier?', title: 'Tailwind test: DCR demand reaches Premier in full; the margin depends on how fast rivals build cells',
  blocks: [
    { exhibit: { type: 'table', title: 'Sector tailwind vs what reaches Premier', head: ['Tailwind', 'Reaches Premier?', 'Evidence'], wide: [2], rows: [
      ['DCR demand (rooftop, KUSUM, C&I after Dec-2026)', 'Yes', 'DCR modules sold out for FY27, selling into FY28; cells 58% of a ₹15,000 cr order book'],
      ['ALMM-II and ALMM-III', 'Yes', 'Cells 3.6 to 10.6 GW; 10 GW ingot-wafers by Dec-2028 for ALMM-III'],
      ['Utility-scale solar', 'Partly', 'Grandfathered projects can still use imported cells until FY28-29; non-DCR modules are unprofitable'],
      ['Grid equipment and data centres', 'Yes, small', 'Transcon: ₹106 cr in Q1FY27, 27% EBITDA margin incl. other income; capacity to 16.75 GVA'],
      ['Exports (US, Europe)', 'No, for now', '0.8% of FY26 revenue; US duties ~249%; US cell JV 24-30 months away; Europe office being set up'],
      ['Storage (BESS)', 'Not yet', '6 GWh phase 1 under construction; technology partner not chosen at 30-Sep'],
    ], source: 'Q1FY27 presentation and call; AR FY26; GAM Research' } },
    { callout: '**Verdict:** the DCR tailwind reaches Premier more directly than any listed peer, because cells are what it makes best. But the tailwind is a policy shortage, and the industry is building its way out of it; Premier\'s answer is scale (10.6 GW), low capex and wafers before ALMM-III.' },
  ],
};

module.exports = { business, history, industry, tailwind };
