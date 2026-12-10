// Syrma SGS report, part 3: the verticals and the mix levers (exports, ODM), the PCB project and new ventures, the moat.
const X = require('./SYRMA.ctx');
const { C, D, SA, SQ, QL, LINES, F, n0, n1 } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const f26 = SA.find(r => r.fy === 'FY26'), f25 = SA.find(r => r.fy === 'FY25');
const g = k => `${n1((f26[k] / f25[k] - 1) * 100)}%`;
const qy = (k, i) => (SQ[i][k] / SQ[i - 4][k] - 1) * 100; // YoY for quarter i
const last = SQ.length - 1;

const segments = {
  id: 'verticals', nav: 'The verticals', kicker: 'Verticals', title: 'Five verticals, two margin levers: exports and own designs',
  blocks: [
    { p: `Syrma does not disclose margins by vertical, so the useful questions are which verticals grow and how much of the business is exported or designed in-house. In FY26 automotive grew ${g('auto')}, industrial ${g('industrial')} (with ~₹170 cr from Elcome after 16-Dec-2025), healthcare ${g('healthcare')}, IT and railways ${g('itRail')} and consumer only ${g('consumer')}. In Q1FY27 everything accelerated: automotive +${Math.round(qy('auto', last))}%, consumer +${Math.round(qy('consumer', last))}% (front-loaded schedules), healthcare +${Math.round(qy('healthcare', last))}%, industrial +${Math.round(qy('industrial', last))}%, IT and railways +${Math.round(qy('itRail', last))}%.` },
    { exhibit: { type: 'table', title: 'Vertical by vertical: what we model', head: ['Vertical', 'FY26 (₹ cr)', 'Q1FY27 YoY', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [6], rows: [
      ['Automotive', n0(f26.auto), `+${Math.round(qy('auto', last))}%`, n0(LINES.auto[0]), n0(LINES.auto[1]), n0(LINES.auto[2]), 'EV and charging; 5 new auto clients in Q1; a global client from FY28'],
      ['Consumer', n0(f26.consumer), `+${Math.round(qy('consumer', last))}%`, n0(LINES.consumer[0]), n0(LINES.consumer[1]), n0(LINES.consumer[2]), 'Capped at ~30% of revenue; Q1 front-loaded'],
      ['Healthcare', n0(f26.healthcare), `+${Math.round(qy('healthcare', last))}%`, n0(LINES.healthcare[0]), n0(LINES.healthcare[1]), n0(LINES.healthcare[2]), 'MedTech (Johari, 51%) +50% guided; new Jodhpur capacity'],
      ['Industrial (incl. Elcome)', n0(f26.industrial), `+${Math.round(qy('industrial', last))}%`, n0(LINES.industrial[0]), n0(LINES.industrial[1]), n0(LINES.industrial[2]), 'Full year of Elcome (~₹155 cr extra); smart meters slowed; power and data-centre boards'],
      ['IT & railways', n0(f26.itRail), `+${Math.round(qy('itRail', last))}%`, n0(LINES.itRail[0]), n0(LINES.itRail[1]), n0(LINES.itRail[2]), 'Laptops (PLI 2.0), memory, server boards; volatile quarter to quarter'],
      ['Bare PCB (new)', '–', '–', n0(LINES.pcb[0]), n0(LINES.pcb[1]), n0(LINES.pcb[2]), 'Our assumption: external sales from Apr-2027'],
      { hl: true, cells: ['**Total revenue**', `**${n0(f26.total)}**`, '**+68%**', '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', 'Management: 35%+ in FY27, 30-35% after, PCB on top'] },
    ], source: 'Company presentations (verticals); Q4FY26 and Q1FY27 calls; GAM estimates' } },
    { pair: [
      { type: 'column', title: 'Exports: ~₹850 cr (FY25) to ~₹1,200 cr (FY26); target ₹1,500-1,600 cr', unit: '₹ crore (approx.)', x: ['FY25', 'FY26', 'FY27 target (mid)'], series: [{ name: 'Exports', values: [f25.exports, f26.exports, 1550], fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 calls; FY25 back-calculated from +41% growth' },
      { type: 'column', title: 'Own-design (ODM) revenue: ₹453 cr to ₹825 cr in a year', unit: '₹ crore', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'ODM', values: [f25.odm, f26.odm, SQ[last - 4].odm, SQ[last].odm], fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 calls' },
    ] },
    { callout: '**So what:** the FY26 margin jump came from mix: exports (~25% of revenue) and ODM (~17%) both carry "superior" margins (MD), while consumer fell to 30% of sales. Management wants ODM at 25% "over several years" and exports up 25-30% a year. The risk is the reverse: Q1FY27 consumer jumped to 34% of revenue and the margin dipped to 10.2%.' },
  ],
};

const P = C.pcb;
const capacity = {
  id: 'pcb', nav: 'PCB & new ventures', kicker: 'Growth projects', title: 'The PCB plant: ₹1,600 cr over 3-5 years, half paid by subsidies, profitable only when full',
  blocks: [
    { p: `${rup(P.entity)}. ${rup(P.phases)} ${rup(P.economics)}` },
    { exhibit: { type: 'table', title: 'New ventures and what they could add', head: ['Venture', 'Status at 30-Sep-2026', 'What management says', 'In our numbers'], wide: [1, 2], rows: [
      ['Bare PCB, phase 1 (75% JV with Shinhyup)', 'Building 65-70% complete (Jul-2026); equipment from Oct-2026', 'Commercial production Apr-2027; 1-1.5x gross asset turn; 15-18% EBITDA at full ramp', `₹${n0(LINES.pcb[1])} cr / ₹${n0(LINES.pcb[2])} cr revenue in FY28E / FY29E; capex ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr (group)`],
      ['Phase 2: HDI, flex PCB, copper-clad laminate', 'ECMS approval received', '~₹800 cr over FY28-FY30', 'Capex only; no revenue before FY30'],
      ['Elcome (60%, defence and maritime)', 'Consolidated from 16-Dec-2025', '30-35% growth; "very high-margin" ODM; long working capital', 'Inside industrial'],
      ['Elemaster JV (60%)', 'Shares allotted 14-Apr-2026', 'High-reliability PCBA for railway, industrial, medical', 'Inside industrial; small'],
      ['Kaga JV (60%)', 'Agreed in Q1FY27; initial ₹24-25 cr equity', '₹300-500 cr revenue in 3-5 years', 'Not separately modelled'],
      ['Solar inverters', 'Ksolare deal dropped (May-2026); greenfield under study', 'A "focus area"', 'Nothing'],
      ['Semiconductors (ISM 2.0)', 'Only with a "credible partner"; none signed', 'Interested in packaging and back-end', 'Nothing'],
    ], source: 'AR FY26; Q4FY26 call (12-May-2026); Q1FY27 call (30-Jul-2026)' } },
    { callout: '**So what:** the PCB plant moves Syrma one layer down the value chain into a product India imports. It is capital-heavy (asset turn ~1.5x vs ~5x for assembly) and starts at low utilisation, so it dilutes returns in FY28-FY29 even if subsidies arrive on time. We include modest external revenue and the full gross capex; the 50% ECMS subsidy and the JV partner\'s 25% would improve cash flow if and when they come.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: narrow. Diversification and design help; scale and pricing power do not',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat.map(r => r.map(rup)), source: 'GAM Research, from AR FY26 and the Q4FY26 and Q1FY27 calls' } },
    { callout: '**Verdict: a narrow moat at best.** Syrma\'s edge is breadth (five verticals, 350+ customers, a quarter exported) and a growing design layer (ODM, MedTech, defence). That makes it stickier than a pure assembler. But it has no scale advantage against Dixon or global EMS firms, components are passed through without a mark-up, and its largest customers dual-source. Returns above the cost of capital depend on keeping the mix rich, not on a structural barrier.' },
  ],
};

module.exports = { segments, capacity, moat };
