// KEI Industries report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./KEI.ctx');
const { C, D, SA, SQ, QL, n0, n1 } = X;
const fy26 = SA.at(-1), PR = C.profile, F26 = C.fy26, Q1 = C.q1fy27;
const m = (r, v) => n1(r / v * 100) + '%';
const segTot = fy26.cwRev + fy26.ssRev + fy26.epcRev;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A power-cable maker that has turned itself into a retail and export cable company',
  blocks: [
    { p: `KEI turns copper and aluminium into power cables (low-tension LT, high-tension HT and extra-high-voltage EHV up to 400kV), control and instrumentation cables, house wires and winding wires, and sells a small amount of stainless steel wire and turnkey cabling projects (EPC). In FY26 Cables & Wires was ₹${n0(fy26.cwRev)} cr of gross segment revenue (${m(fy26.cwRev, segTot)}), EPC ₹${n0(fy26.epcRev)} cr and stainless steel wire ₹${n0(fy26.ssRev)} cr. Three customer groups matter: dealers and distributors (${F26.dealerPct}% of sales, ₹${n0(F26.dealerSales)} cr, through ${n0(F26.dealers)} active dealers), domestic institutions (utilities, EPC contractors, industry; ₹${n0(F26.instDomestic)} cr, of which EHV ₹${n0(F26.ehvDomestic)} cr) and exports (₹${n0(F26.exports)} cr, +45%). Metal is most of the cost and is passed on, so revenue moves with copper prices while profit depends on volume, mix and the spread over metal. Capacity: ${PR.capacity.split(' (')[0]}. The Gupta family owns 35%.` },
    { pair: [
      { type: 'hbar', title: 'Cables & Wires is 94% of gross segment revenue', unit: 'FY26 segment revenue, gross (₹ crore)', x: ['Cables & Wires', 'EPC Projects', 'Stainless steel wire'], series: [{ name: 'Revenue', values: [fy26.cwRev, fy26.epcRev, fy26.ssRev].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 38' },
      { type: 'hbar', title: 'Who buys: dealers 54%, then institutions and exports', unit: 'FY26 sales by channel (₹ crore, management)', x: ['Dealers and distributors', 'Domestic institutional (excl. EHV)', 'Exports', 'EHV (domestic)', 'EPC (other than cable)', 'Stainless steel wire'], series: [{ name: 'Sales', values: [F26.dealerSales, F26.instDomestic - F26.ehvDomestic, F26.exports, F26.ehvDomestic, F26.epcExCable, F26.ssWire], fmt: 'num' }], labels: 'all', source: 'Q4FY26 call (5-May-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'Segments at a glance (FY26)', head: ['Segment', 'Products', 'Revenue (₹ cr, gross)', 'EBIT margin', 'What drives it'], wide: [1, 4], rows: [
      ['Cables & Wires', 'LT, HT and EHV power cables; control, instrumentation, rubber, solar and submersible cables; house and winding wires', n0(fy26.cwRev), m(fy26.cwRes, fy26.cwRev), 'Construction and housing (wires), power T&D, renewables, data centres, industry, exports; copper and aluminium (passed on)'],
      ['EPC Projects', 'Turnkey survey, supply, laying and commissioning, mostly EHV and power-distribution cabling', n0(fy26.epcRev), m(fy26.epcRes, fy26.epcRev), 'Utility projects; deliberately shrunk since FY24 (working capital); order book ₹271 cr'],
      ['Stainless steel wire', 'Stainless steel wire for industrial uses (9,000 MT)', n0(fy26.ssRev), m(fy26.ssRes, fy26.ssRev), 'Industrial demand; flat for four years'],
    ], source: 'AR FY26 note 38 and p.40; Q1FY27 call' } },
    { callout: `**So what:** this is a cable company: Cables & Wires earned ₹${n0(fy26.cwRes)} cr of the ₹${n0(fy26.cwRes + fy26.ssRes + fy26.epcRes)} cr segment profit in FY26 (${Math.round(fy26.cwRes / (fy26.cwRes + fy26.ssRes + fy26.epcRes) * 100)}%). The strategy of the last five years has been to move from projects to shelves and ships: EPC fell from 25% of gross segment revenue (FY20) to 5%, dealers rose to 54-59% of sales and exports to 16%.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a debt-laden project company to a net-cash retail cable brand; one equity raise on the way',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: C.history.map(h => [h.year, h.event, h.impact]), source: 'AR FY26; company calls; Screener.in prices; press as cited in the research file' } },
    { callout: `**Corporate actions:** one QIP (28-Nov-2024: ${n0(C.qip.shares)} shares at ₹${n0(C.qip.price)}, ₹2,000 cr) took the share count from 9.03 cr to ${C.qip.sharesAfter} cr (face value ₹2); small employee-option allotments otherwise. No bonus, split or buyback in the period. Of the QIP money, ₹303 cr was still unspent at Jun-2026. Dividend ₹4.50 a share for FY26 (interim, treated as final), under 5% of profit.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: strong power and building demand; new money arriving in wires',
  blocks: [
    { p: D.industry.demand },
    { pair: [
      { type: 'stacked', title: 'Quarterly gross segment revenue: cables carry every quarter', unit: 'Segment revenue, gross (₹ crore)', x: QL, series: [{ name: 'Cables & Wires', values: SQ.map(q => Math.round(q.cwRev)), fmt: 'num' }, { name: 'EPC', values: SQ.map(q => Math.round(q.epcRev)), fmt: 'num' }, { name: 'SS wire', values: SQ.map(q => Math.round(q.ssRev)), fmt: 'num' }], minLabel: 700, source: 'Quarterly results (segment notes)' },
      { type: 'column', title: 'EHV cable sales: +47% in Q1FY27 to ₹186 cr', unit: 'EHV cable sales (₹ crore, management)', x: SQ.filter(q => q.ehv).map(q => q.q), series: [{ name: 'EHV', values: SQ.filter(q => q.ehv).map(q => q.ehv), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 calls' },
    ] },
    { exhibit: { type: 'table', title: 'New competition', head: ['Who', 'What and when'], wide: [1], rows: D.competition.map(c => [c.who, c.what]), source: 'Business Standard (27-Feb-2025, 20-Mar-2025); Kotak Neo (4-Sep-2026); KEI Q3FY26 and Q1FY27 calls' } },
    { p: `Why it matters for KEI: house wires are the most branded and most profitable slice of retail, and the easiest for a newcomer with a building-materials dealer network to enter. KEI\'s growth of the last five years came from exactly that channel (dealer share 51% to 59% in a year). Power, EHV and export cables need approvals and a track record that newcomers lack; KEI says no new player is entering cables and that brands take 5-7 years to build in wires (Q3FY26 call). The listed cable stocks fell on each announcement: KEI -20% in the week of the UltraTech news (Feb-2025) and -13% in the week Ultravolt started (Sep-2026).` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach KEI? Yes in EHV and exports; less than peers in Q1FY27 because of capacity',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['Power transmission and distribution', 'Yes', 'Yes', `EHV sales +82% in FY26 (₹${n0(F26.ehvDomestic)} cr) and +47% in Q1FY27; EHV earns ~15% operating margin vs 10.5-11% elsewhere; EHV order book ₹793 cr`],
      ['Housing and real estate', 'Yes', 'Yes', `Dealer sales +25% in FY26 and +42% in Q1FY27; dealer share ${Q1.dealerPct}% vs ${Q1.dealerPctPrev}%`],
      ['Copper and aluminium inflation', 'Yes', 'Partly', 'FY26 revenue +21% on volume +6%; peers grew value 33-35% in Q1FY27 on >28% pricing, KEI only 24%'],
      ['Exports (US, Europe, Middle East)', 'Yes, lumpy', 'Yes', `Exports ₹${n0(F26.exports)} cr in FY26 (+45%); Q1FY27 down 7% on the Iran war and US duties; order book ₹822 cr`],
      ['Data centres and renewables', 'Yes', 'Too early to separate', 'Named by management as demand drivers; no disclosure of the amount'],
      ['EPC projects', 'No (by choice)', 'No', 'EPC (other than cable) ₹311 cr in FY26, ₹43 cr in Q1FY27; a loss in Q1FY27'],
    ], source: 'Company presentations and calls (May and Aug-2026); GAM Research' } },
    { callout: '**Verdict:** the tailwinds reach KEI, and at the high-margin end (EHV, exports, retail). The constraint has been capacity, not demand: FY26 volume grew 6% with the plants full, and in Q1FY27 KEI grew slower than peers. Sanand (₹6,000 cr revenue potential) and Salarpur are the answer; whether KEI catches up in FY27-28 is the main thing to watch.' },
  ],
};

module.exports = { business, history, industry, tailwind };
