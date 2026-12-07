// Waaree Energies report, part 3: modules & cells, US & exports, EPC and new businesses, moat scorecard.
const X = require('./WAAREEENER.ctx');
const { C, D, AS, n0, n1, SQ, Q1, FY26, BL, WRTL, price } = X;
const SQ6 = SQ.filter(q => q.pv);

const modules = {
  id: 'modules', nav: 'Modules & cells', kicker: 'Core business', title: 'Modules and cells: DCR pricing makes own cells worth ~$0.05/Wp; the ramp to 15.4 GW decides FY28',
  blocks: [
    { p: `The economics are simple. A non-DCR module sold for $0.13-0.14/Wp in Q1FY27 and a DCR module (with Indian cells) for $0.20-0.25/Wp. Imported cells cost $0.040-0.045/Wp, Waaree's own cells cost $0.07-0.08 to make, and Indian DCR cells sell for $0.12-0.13 (Q1FY27 call). So every gigawatt Waaree makes with its own cells for a DCR buyer earns far more than one assembled from bought cells; integrated module lines run at 35-41% gross margin. In Q1FY27 Waaree made only ${Q1.cellProductionGW} GW of cells against ${Q1.moduleProductionGW} GW of modules, bought DCR cells from rivals to meet orders ("putting the money on the table to the other side", Q4FY26 call), and sold more non-DCR modules on the spot market at low prices.` },
    { p: `The fix is under way: the 5.4 GW Chikhli line is moving to ~1.3-1.4 GW a quarter, and a 10 GW line at Unn (all equipment on site, ALMM-II applied) should start in H2FY27, taking cells to 15.4 GW against 24.2 GW of Indian module lines. Management guides ~10 GW of cell output and 16-18 GW of modules in FY28, with the remaining 4-6 GW of modules aimed at exports and non-DCR buyers. Ingot-wafer (10 GW, Nagpur, ₹6,200 cr) follows in FY28 for ALMM-III, and a 2,500 TPD glass plant (₹3,900 cr) in FY29.` },
    { pair: [
      { type: 'column', title: 'Solar PV segment: revenue up, EBIT down for three quarters', unit: 'Solar PV segment (₹ crore)', x: SQ6.map(q => q.q), series: [{ name: 'Revenue', values: SQ6.map(q => q.pv), fmt: 'num' }, { name: 'EBIT', values: SQ6.map(q => q.pvEbit), fmt: 'num' }], labels: 'none', source: 'Emkay (31-Jul-2026), company segment data; Q1FY27 ex the US tariff refund' },
      { type: 'column', title: 'Cell vs module output: integration only ~25% in Q1FY27', unit: 'GW per quarter', x: SQ6.map(q => q.q), series: [{ name: 'Modules', values: SQ6.map(q => q.modProdGW), fmt: 'n1' }, { name: 'Cells', values: SQ6.map(q => q.cellProdGW), fmt: 'n1' }], labels: 'all', source: 'Emkay (31-Jul-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'Capacity today and planned', head: ['Product', 'Mar-2026 / Jun-2026', 'Planned', 'Timing'], rows: [
      ['Modules, India', '24.2 GW', '~24.2 GW', 'Samakhiali +3 GW added Apr-2026'],
      ['Modules, USA', '1.6 GW (Texas)', '4.2 GW', 'Texas phase II and Arizona: from Q2FY27'],
      ['Solar cells', '5.4 GW (Chikhli)', '15.4 GW', '10 GW Unn line: H2FY27'],
      ['Ingots and wafers', '–', '10 GW', 'FY28 (Nagpur)'],
      ['Solar glass', '–', '2,500 TPD', 'FY29'],
      ['BESS (cells, packs, containers)', '5.15 GWh containers', '20 GWh', '3.5 GWh cells FY27; 16.5 GWh FY28-29'],
    ], source: 'AR FY26 p.60; Q1FY27 presentation slides 8, 15, 21' } },
    { callout: `**Our view:** cell integration is the single biggest swing in FY28 earnings, and management has delivered capacity on time before. But the DCR premium is a rent that rivals are chasing with their own ALMM-II cells; we model the PV segment growing ₹${n0(BL.FY27E.pv)} → ₹${n0(BL.FY29E.pv)} cr (FY27-29E) at a group EBITDA margin of {{F.ebitdaMargin.1|pct}} in FY28E, not a return to Q3FY26's 25.5%.` },
  ],
};

const us = {
  id: 'us', nav: 'US & exports', kicker: 'Overseas', title: 'US & exports: higher margins, a Texas plant, and a trade case that changes the route',
  blocks: [
    { p: `Overseas revenue was ₹8,755 cr in FY26 (33% of revenue) and ₹${n0(Q1.overseas)} cr in Q1FY27, of which ₹${n0(Q1.usDomestic)} cr came from US-made modules and only ₹${n0(Q1.exportIndia)} cr from Indian exports (customs clearances in the US took longer than usual). The US is 36% of the order book and exports from India another 24%. Per watt, management says exports earn $0.04-0.05 of EBITDA and US-made modules $0.07-0.08 including the IRA 45X credit (booked at $0.055-0.06 net; ₹350 cr in FY26; $12-13 mn on ~230 MW in Q1FY27).` },
    { p: `Two US legal processes overhang this. (1) Anti-dumping and countervailing duties on cells and modules from India, Indonesia and Laos: Commerce's final determinations (11-Sep-2026) set 123.04% AD and 126.09% CVD for Indian producers; the ITC's final injury vote was due in mid-October 2026. Waaree says it serves US customers from Texas and ships modules made with non-Indian cells (e.g. Ethiopia, Oman, ~10% duty) rather than Indian cells (Q4FY26 call). (2) US Customs' EAPA investigation into whether components in modules exported since Jan-2021 evaded duties: ₹294.78 cr provided in FY26; the auditor drew attention to the uncertainty.` },
    { callout: '**So what:** the US remains the best-paying market, but Waaree increasingly earns it as a US manufacturer (with US costs and a 45X credit that depends on US policy) rather than as an Indian exporter. We assume overseas revenue grows slower than the group and do not model a large EAPA charge beyond the provision; a bigger one is a bear-case risk.' },
  ],
};

const newbiz = {
  id: 'newbiz', nav: 'EPC & new businesses', kicker: 'Adjacencies', title: 'EPC and new businesses: WRTL is profitable; BESS, inverters, transformers and electrolysers are mostly capex so far',
  blocks: [
    { p: `**EPC (WRTL).** EPC revenue was ₹${n0(FY26.segments.epc.rev)} cr in FY26 at an ${n1(FY26.segments.epc.result / FY26.segments.epc.rev * 100)}% segment EBITDA margin and ₹${n0(Q1.segments.epc)} cr in Q1FY27 (+55%). The ~55% APSPL purchase (₹1,225 cr) adds transmission towers and T&D EPC; the unexecuted EPC book was ~₹5,300 cr including ₹2,700 cr+ from APSPL. WRTL's market value at the 30-Sep-2026 close was ~₹${n0(WRTL.mcap)} cr; Waaree's 74.46% was worth ₹${n0(WRTL.stakeValue)} cr (₹${n0(WRTL.perShare)} a Waaree share, ${Math.round(WRTL.perShare / price * 100)}% of the price). Because WRTL is consolidated, we do not value it separately; its minorities are deducted through our tax-plus-minorities rate in EPS and at Mar-26 book (₹574 cr) in the EV/EBITDA valuation.` },
    { p: `**New businesses.** BESS: 5.15 GWh container line live at Rola; 3.5 GWh of cells and packs in FY27 and 20 GWh by FY28-29 (₹10,000 cr outlay, ~₹1,000 cr equity raised in the subsidiary). Inverters: 3.05 GW (Sarodhi). Transformers: 9,530 MVA (order book ₹295 cr). Electrolysers: 1 GW planned (PLI ₹444 cr; order book ~₹155 cr). IPP: 1,000+ MW of PPAs signed, ₹3,250 cr+ committed. We put ₹${n0(BL.FY27E.newbiz)} / ${n0(BL.FY28E.newbiz)} / ${n0(BL.FY29E.newbiz)} cr of revenue on these in FY27-29E.` },
    { callout: '**Our view:** management is building many businesses at once. That widens the total market (management: ~$1 trn to ~$2 trn by 2030) but also the ways to misallocate capital. BESS cells for FEOC-compliant markets ($75-80/kWh vs $50-55 for Chinese cells) is the most interesting; it is also the one with the least track record.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat scorecard', title: 'Competitive advantage: scale and speed, yes; a durable moat, not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'Company filings and calls; GAM Research' } },
    { callout: '**Verdict: narrow, policy-dependent advantage.** Waaree is the scale leader and has executed capacity faster than peers, which matters in a market gated by ALMM lists and DCR. But module and cell making are global commodities with Chinese cost leadership ($0.025-0.03/Wp cheaper on modules, management says), and the rents Waaree earns are set by governments. If there is a moat, it is in being first to each new rule, which has to be won again every few years.' },
  ],
};

module.exports = { modules, us, newbiz, moat };
