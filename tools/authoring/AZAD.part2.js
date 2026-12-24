// Azad Engineering report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./AZAD.ctx');
const { C, D, SG, A, b, n0, n1, pc, rup, BL, lineShare } = X;
const SA = SG.annual, SQ = SG.quarterly;
const f26 = SA.find(r => r.fy === 'FY26'), f25 = SA.find(r => r.fy === 'FY25');

const business = {
  id: 'business', nav: 'What Azad does', kicker: 'The business', title: 'Azad machines the blades inside other people\'s turbines: 81% energy, 17% aerospace, 93% exported',
  blocks: [
    { p: `Azad Engineering, in Hyderabad, makes highly engineered, precision-forged and machined parts that cannot fail: mainly the 3D rotating and stationary airfoils (blades and vanes) of gas, steam and nuclear turbines, plus aero-engine, auxiliary-power-unit, hydraulic and missile parts, and some oil and gas drilling components. It holds ~1,700 qualified parts and 45+ qualified special processes. In FY26 the standalone company sold ₹${n0(f26.standalone)} cr: Energy & Oil & Gas ₹${n0(f26.energy)} cr (${n1(f26.energy / f26.standalone * 100)}%), Aerospace & Defence ₹${n0(f26.aero)} cr (${n1(f26.aero / f26.standalone * 100)}%), others ₹${n0(f26.other)} cr; ${f26.exportsPct}% was exported to 12+ countries. Two customers each bought more than 10% of revenue.` },
    { pair: [
      { type: 'column', title: 'Energy is four-fifths of revenue', unit: 'Standalone revenue by vertical (₹ crore)', x: ['Energy & Oil & Gas', 'Aerospace & Defence', 'Others'], series: [{ name: 'FY25', values: [f25.energy, f25.aero, f25.other], fmt: 'num' }, { name: 'FY26', values: [f26.energy, f26.aero, f26.other], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation p.8' },
      { type: 'column', title: 'Quarterly: both verticals up ~25% in Q1FY27', unit: 'Standalone revenue (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Energy & Oil & Gas', values: SQ.map(q => q.energy), fmt: 'num' }, { name: 'Aerospace & Defence', values: SQ.map(q => q.aero), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations (pp.7-8)' },
    ] },
    { exhibit: { type: 'table', title: 'Who buys from Azad', head: ['Vertical', 'Customers (CARE, 22-Jun-2026)', 'What Azad supplies'], wide: [1, 2], rows: [
      ['Energy', 'GE Vernova, Mitsubishi Heavy Industries, Siemens Energy, Arabelle (EDF), MAN Energy Solutions, BHEL, Toshiba', 'Compressor and turbine airfoils, last-stage blades, nuclear turbine blades; from FY26, hot-section nozzle vanes for MHI'],
      ['Aerospace & Defence', 'Honeywell, GE Aviation, Eaton, Boeing, Rolls-Royce, Pratt & Whitney Canada, Rafael, HAL, GTRE (DRDO)', 'Engine and APU parts, air-generation and valve assemblies, actuator and hydraulic parts, missile airframe parts; a complete turbojet engine for GTRE'],
      ['Oil & Gas', 'Baker Hughes (Nuovo Pignone)', 'Drilling slips, bits and subsystems; turbomachinery airfoils'],
    ], source: 'CARE Ratings (22-Jun-2026); Q1FY27 presentation pp.13-15' } },
    { exhibit: { type: 'table', title: 'Contracts that make up the order book (as disclosed)', head: ['Customer', 'Contract'], wide: [1], rows: C.contracts.map(([a, c]) => [a, rup(c)]), source: rup(C.contractsSrc) } },
    { callout: `**The model in one line:** Azad wins a part number after a 30-48-month qualification, then supplies it for the life of the programme under a long-term contract. The order book (₹${n0(C.orderBook.total)} cr at Mar-2026: energy ₹${n0(C.orderBook.energy)} cr, aerospace ₹${n0(C.orderBook.aerospace)} cr) is a multi-year rolling schedule, not a backlog to be delivered in a year; at 25%+ growth management says it would be consumed in about five years.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a Hyderabad job shop to six dedicated OEM plants; listed in Dec-2023, a QIP 15 months later',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and corporate actions', head: ['When', 'What happened'], wide: [1], rows: C.history.map(([w, h]) => [w, rup(h)]), source: 'AR FY26; Q4FY26/Q1FY27 presentations; Business Standard (28-Dec-2023); SAST disclosure (17-Jun-2025); Business Today (29-Sep-2026)' } },
    { exhibit: { type: 'table', title: 'What the corporate actions did to the numbers', head: ['Action', 'Impact'], wide: [1], rows: [
      ['Convertible debentures (to FY24)', 'One-off finance cost ₹29.5 cr (FY23) and ₹28.7 cr (FY24); FY23 EPS ₹1.55. Not repeated since FY25'],
      ['IPO, Dec-2023 (₹740 cr at ₹524)', 'Borrowings fell from ₹301 cr (Mar-23) to ₹39 cr (Mar-24) as the debentures were cleared and the fresh-issue money came in; net worth ₹204 cr to ₹645 cr'],
      ['QIP, Mar-2025 (₹700 cr at ₹1,280)', '+54.7 lakh shares (to 6.46 cr); cash ₹697 cr at Mar-2025; ₹156 cr of the capex money unspent at Mar-2026 (AR note 42)'],
      ['Promoter sale, Jun-2025 (4.90%)', 'No new shares; promoter 60.3% to 55.4%; free float up'],
      ['Two 50.99% subsidiaries (2024)', 'Azad Prime and Azad VTC add special processes and machining; ₹12.6 cr of FY26 revenue; small minorities (AZAD.patch.js uses profit attributable to owners)'],
    ], source: 'Q4FY26 presentation p.28 (restated P&L); AR FY26; Screener.in' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: rup(D.industry.title),
  blocks: [
    { p: rup(D.industry.p1) },
    { p: rup(D.industry.p2) },
    { exhibit: { type: 'table', title: 'Why the barriers are high (and what they do not protect against)', head: ['Barrier', 'What it means for Azad'], wide: [1], rows: [
      ['Qualification time', '30-48 months per part; a separate approval for each component; requalification when a line moves. Protects existing part numbers well'],
      ['Zero-defect requirements', 'Some parts at zero defects per million; Azad says it has delivered 3 million+ parts to that standard (Q1FY27 presentation p.16)'],
      ['Capital', 'Dedicated plants (7,200-7,600 sq m each), special processes in-house (heat treatment, coatings, shot peening; NADCAP for coatings and heat treatment)'],
      ['What it does not stop', 'OEMs keeping work in-house; global specialists many times larger (CARE names AECC Aero Science & Tech, Pietro Rosa, Wuxi); OEMs dual-sourcing new parts'],
    ], source: 'Q1FY27 presentation; CARE (22-Jun-2026); AR FY26 Chairman\'s letter' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Azad?', title: 'The gas-turbine boom reaches Azad through its customers\' capacity plans; aerospace is still mostly qualification',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach Azad?', 'Evidence (to 30-Sep-2026)', 'Verdict'], wide: [2], rows: [
      ['Gas-turbine super-cycle (data centres, grid firming)', 'Yes, directly', 'Dedicated plants for GE Vernova (Steam, then two for Gas Power in Sep-2026), Siemens Energy, MHI, Baker Hughes; energy order book ₹3,966 cr; energy revenue +34% in FY26, +27% in Q1FY27', 'GREEN'],
      ['Hot-section components', 'Starting', 'MHI single-source nozzle-vane contract (eight years); the facility is 7-8 months from completion (Aug-2026); other OEMs interested (management)', 'AMBER'],
      ['Commercial aero-engine demand', 'Partly', 'Rolls-Royce first qualification batch due in Q2FY27; Pratt & Whitney Canada and Safran (MoU) qualifying; A&D +25% in FY26 and Q1FY27, 17% of revenue', 'AMBER'],
      ['Indian defence indigenisation', 'Option value', 'Turbojet engine delivered to GTRE on 22-Jul-2026; testing next; volumes and prices not disclosed ("2 digits or 4 digits, we don\'t know")', 'AMBER'],
      ['Weak rupee', 'Yes, modestly', '~93% exported; management: rupee could help "to an extent of 5%, 6%" but imports partly offset; forex gains booked below EBITDA', 'GREEN'],
      ['Nuclear', 'Small', 'EDF/Arabelle-qualified nuclear airfoils (~USD 40 Mn contract)', 'AMBER'],
    ], source: 'Q1FY27 and Q4FY26 calls and presentations; CARE (22-Jun-2026); ICICI Securities (29-Sep-2026)' } },
    { callout: '**Our verdict:** the energy tailwind is real and already in the numbers; it is why the plants exist. Aerospace and the turbojet are options on top. What limits Azad is not demand but how fast it can qualify, staff (150-200 hires a month) and fund (working capital) each new line.' },
  ],
};

module.exports = { business, history, industry, tailwind, lineShare, BL, A, b, pc };
