// Kaynes Technology report, part 3: the business lines (core EMS, metering, OSAT + PCB), the OSAT and PCB projects,
// the smart-metering business, the moat.
const X = require('./KAYNES.ctx');
const { C, D, SA, SQ, LINES, F, n0 } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const f26 = SA.find(r => r.fy === 'FY26'), f25 = SA.find(r => r.fy === 'FY25');
const q1 = SQ.find(q => q.q === 'Q1FY27'), q0 = SQ.find(q => q.q === 'Q1FY26');
const g = (a, c) => `${Math.round((a / c - 1) * 100)}%`;

const segments = {
  id: 'lines', nav: 'Business lines', kicker: 'Business lines', title: 'Three businesses with three different economics: EMS earns, metering absorbs cash, OSAT/PCB is still capex',
  blocks: [
    { p: `Kaynes reports one segment, but on its calls it now splits revenue between core EMS and smart metering, and from Q3FY27 OSAT and PCB will add a third line. Core EMS (including the overseas units) grew from ₹${n0(f25.ems)} cr in FY25 to ₹${n0(f26.ems)} cr in FY26 (+${g(f26.ems, f25.ems)}) and to ₹${n0(q1.ems)} cr in Q1FY27 (+${g(q1.ems, q0.ems)} on our split; the MD quoted +53% for standalone EMS on a different base). Smart metering grew from ₹${n0(f25.metering)} cr (half a year) to ₹${n0(f26.metering)} cr and fell to ₹${n0(q1.metering)} cr in Q1FY27 (−12%) by choice.` },
    { exhibit: { type: 'table', title: 'Business line by business line: what we model (₹ crore)', head: ['Line', 'FY26', 'Q1FY27 YoY', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [6], rows: [
      ['Core EMS (India + overseas)', n0(f26.ems), `+${g(q1.ems, q0.ems)}`, n0(LINES.ems[0]), n0(LINES.ems[1]), n0(LINES.ems[2]), 'Twice the industry\'s 15-17% (management); order book ₹8,904 cr; full year of August Electronics; component shortages cap volumes'],
      ['Smart metering (Gridcrest)', n0(f26.metering), '−12%', n0(LINES.metering[0]), n0(LINES.metering[1]), n0(LINES.metering[2]), 'No new install-and-operate orders; ~35 lakh meters to finish; divestment of the service arm possible (not modelled)'],
      ['OSAT + bare PCB (external)', '–', '–', n0(LINES.osatPcb[0]), n0(LINES.osatPcb[1]), n0(LINES.osatPcb[2]), 'Management: ₹450-500 cr in FY27 from Q3; we assume less after two cuts to the targets'],
      { hl: true, cells: ['**Total revenue**', `**${n0(f26.total)}**`, '**+40%**', '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', 'Street FY28E ₹6,771-7,270 cr; we are 11-17% lower'] },
    ], source: 'Q4FY26 and Q1FY27 calls; segments.json; GAM estimates' } },
    { pair: [
      { type: 'column', title: 'Core EMS revenue by quarter (₹ cr)', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Core EMS', values: SQ.map(q => q.ems), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 calls' },
      { type: 'column', title: 'Our revenue build: metering shrinks, OSAT/PCB adds from FY28E', unit: '₹ crore', x: ['FY26', ...F.years], series: [{ name: 'Core EMS', values: [f26.ems, ...LINES.ems.map(Math.round)], fmt: 'num' }, { name: 'Metering', values: [f26.metering, ...LINES.metering.map(Math.round)], fmt: 'num' }, { name: 'OSAT + PCB', values: [0, ...LINES.osatPcb], fmt: 'num' }], labels: 'none', source: 'GAM estimates' },
    ] },
    { callout: '**So what:** the part of Kaynes that the market used to pay 80-100x for, the high-reliability EMS business, is still growing well and, on management\'s numbers, generating cash. The two newer parts change the picture: metering is a cash sink until the receivables are collected, and OSAT/PCB will cost depreciation, interest and start-up losses before they add profit. Our forecasts give the EMS business most of the credit and the others little until they prove themselves.' },
  ],
};

const O = C.osat, P = C.pcb;
const capacity = {
  id: 'osat', nav: 'OSAT & PCB', kicker: 'Growth projects', title: 'OSAT and bare PCB: ₹1,200 cr in the ground, 70% subsidy on OSAT, targets cut twice',
  blocks: [
    { p: `**OSAT (semiconductor assembly and test).** ${rup(O.entity)}. ${rup(O.economics)}` },
    { p: `**Bare PCBs.** ${rup(P.entity)}. ${rup(P.economics)}` },
    { exhibit: { type: 'table', title: 'What management has said about OSAT and PCB, and what we assume', head: ['When', 'OSAT', 'PCB', 'Comment'], wide: [3], rows: [
      ['Before May-2026 (as reported by ICICI Direct)', '~₹1,000 cr in the first year of operation', '~₹500 cr', 'Original first-year ambitions'],
      ['Q4FY26 call (14-May-2026)', '₹250-300 cr in FY27; export-led', '₹300-400 cr in FY27', '"We have not given any guidance like this. This is our first year" (Executive Vice Chairman)'],
      ['Q1FY27 call (8-Aug-2026)', 'Unit 2 and Circuits operational by Q3FY27; Mitsui partnership', 'Whole initial capacity requested by one global customer', '₹450-500 cr combined in FY27; "minor timing slippage" from West Asia disruption'],
      { hl: true, cells: ['**GAM**', `**₹${n0(LINES.osatPcb[0])} cr / ₹${n0(LINES.osatPcb[1])} cr / ₹${n0(LINES.osatPcb[2])} cr (FY27-29E, combined, external only)**`, '', 'Margin dilution in FY27E from start-up costs; capex net of subsidy receipts'] },
    ], source: 'ICICI Direct (18-May-2026); Q4FY26 call; Q1FY27 call; PL and Motilal Oswal (Aug-2026)' } },
    { callout: '**So what:** these are real, strategic assets, well subsidised (OSAT) and early in a market India wants to build. But packaging plants and PCB lines are capital-heavy and run at low utilisation for a year or two; customer qualification in semiconductors is slow. Kaynes has already cut the first-year numbers twice. We treat them as an option that starts paying in FY28-29E, not as a near-term earnings driver.' },
  ],
};

const MT = C.metering;
const metering = {
  id: 'metering', nav: 'Smart metering', kicker: 'The problem child', title: 'Smart metering: a good-margin product wrapped in a slow-paying project',
  blocks: [
    { p: `${rup(MT.entity)}. ${rup(MT.model)}` },
    { exhibit: { type: 'table', title: 'Smart metering in numbers', head: ['', 'Value', 'Source'], wide: [2], rows: [
      ['Revenue H2FY25 (first six months owned)', '₹533 cr', 'Business update call (8-Dec-2025)'],
      ['Revenue FY26', '₹971 cr (~27% of group)', 'Q4FY26 call (14-May-2026)'],
      ['Receivables at Mar-2026 (incl. ~₹250 cr non-current)', '~₹1,365 cr (89% of group trade receivables)', 'Q4FY26 call; ICICI Direct (18-May-2026)'],
      ['Revenue Q1FY27', '₹204 cr (−12%)', 'Q1FY27 call (8-Aug-2026)'],
      ['Q1FY27 sales vs collections', 'Sales ~₹240 cr (incl. GST) vs collections ₹88 cr', 'Q1FY27 call'],
      ['Receivables at Jun-2026', '₹1,311 cr; ₹200 cr collected in the first week of July', 'Q1FY27 call'],
      ['Securitisation', '~₹40 cr discounted per quarter with one bank', 'Q4FY26 call'],
      ['Gridcrest profit FY26', '~₹49 cr (13.5% of group profit)', 'AR FY26 (Schedule III additional information)'],
    ], source: 'As shown' } },
    { callout: '**So what:** the meter itself is a good product for an EMS company and Kaynes was already the supplier before it bought Iskraemeco. The install-and-operate (AMISP) contracts are the trouble: Kaynes is paid only as meters go live, installation in rural areas has been slow, and state utilities pay late. Management has promised a cash turnaround "by end of this year" and a strategy by February 2027. Until then this business adds revenue at the cost of cash, and it is the main reason the stock lost its premium.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: narrow but real in high-reliability EMS; none yet in metering, OSAT or PCB',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat.map(r => r.map(rup)), source: 'GAM Research, from AR FY26, the Q4FY26 and Q1FY27 calls and presentations' } },
    { callout: '**Verdict: a narrow moat in the core.** Qualification for defence, rail, aerospace and industrial programmes takes years and customers rarely switch, which is why Kaynes earns ~15-16% EBITDA where consumer EMS earns 4-10%. That edge does not extend to smart-meter installation (a project business), and it is not yet visible in OSAT or PCB. Scale is small against global EMS firms and the balance sheet is stretched. The core franchise deserves a premium; the group, today, deserves a discount for execution and disclosure.' },
  ],
};

module.exports = { segments, capacity, metering, moat };
