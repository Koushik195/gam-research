// KEI Industries report, part 3: one chapter per segment (Cables & Wires; EPC and stainless steel wire) and the moat scorecard.
const X = require('./KEI.ctx');
const { C, SA, SQ, QL, F, n0, n1, segM, Q1 } = X;
const mg = (r, v) => Math.round(r / v * 1000) / 10;
const fy26 = SA.at(-1), SEG = F.seg, F26 = C.fy26;

const cables = {
  id: 'cables', nav: 'Cables & wires', kicker: 'Segment: Cables & Wires', title: 'Cables & wires: margin finally broke out of 10-11%; volume waits for Sanand',
  blocks: [
    { p: `Cables & Wires (C&W) gross revenue rose from ₹${n0(SA[0].cwRev)} cr (FY20) to ₹${n0(fy26.cwRev)} cr (FY26) and segment EBIT from ₹${n0(SA[0].cwRes)} cr to ₹${n0(fy26.cwRes)} cr. The EBIT margin sat at 9-11.5% for six years and broke out only recently: ${SQ.slice(-5).map(q => `${q.q} ${n1(mg(q.cwRes, q.cwRev))}%`).join(', ')}. Management credits three things: more EHV (operating margin ~15% vs 10.5% for institutional LT/MV cable, ~11% retail, >11% exports), a higher dealer share (${Q1.dealerPct}% of sales vs ${Q1.dealerPctPrev}% a year earlier) and operating leverage. In FY26 volume grew only ${F26.volumeGrowth}% (copper cables +15%, aluminium flat; Q4FY26 ~2%) because the Rajasthan plants were full; revenue grew 22% on metal prices (average copper +16.9%). In Q1FY27 C&W sales rose ${n1(Q1.cwYoY)}%: domestic +${n1(Q1.cwDomesticYoY)}%, exports ${n1(Q1.cwExportsYoY)}% (Middle East orders held up by the Iran war; US duties). Peers grew 33-35%. Sanand phase 1 (LT/HT, from Dec-2025) was ~50% used by August; management expects ₹1,500-2,000 cr of Sanand revenue in FY27 and 17-18% volume growth.` },
    { pair: [
      { type: 'column', title: `C&W revenue: ₹${n0(SA[0].cwRev)} cr (FY20) to ₹${n0(fy26.cwRev)} cr (FY26)`, unit: 'C&W segment revenue, gross (₹ crore)', x: SA.map(r => r.fy), series: [{ name: 'Revenue', values: SA.map(r => Math.round(r.cwRev)), fmt: 'num' }], labels: 'all', source: 'Annual segment notes; AR FY26 note 38' },
      { type: 'line', title: 'C&W EBIT margin: 10-11% for years, 13.6% in Q1FY27', unit: 'C&W EBIT margin (%), quarterly', x: QL, series: [{ name: 'EBIT margin', values: SQ.map(q => mg(q.cwRes, q.cwRev)), fmt: 'pct' }], labels: 'all', min: 8, max: 15, source: 'Quarterly results (segment notes)' },
    ] },
    { exhibit: { type: 'table', title: 'C&W: what moves volume and margin (management, Q1FY27 and Q4FY26 calls)', head: ['Driver', 'Effect', 'Latest'], wide: [1, 2], rows: [
      ['Capacity', 'Volume is capped by plant capacity, not demand', 'FY26 volume +6.2% (plants full); Sanand phase 1 ~50% used; EHV line by Mar-2027; Salarpur ₹700 cr by FY29'],
      ['EHV share', 'EHV operating margin ~15%', `EHV ₹${Q1.ehv} cr in Q1FY27 (+47%); order book ₹793 cr; domestic EHV market >₹3,000 cr, rivals Universal Cables and imports`],
      ['Dealer share', 'Retail ~11% margin, low working capital', `${Q1.dealerPct}% of Q1FY27 sales (51.18% a year earlier); ${n0(Q1.dealers)} active dealers; IPL and brand spend`],
      ['Exports', 'Margin >11%; lumpy', `₹${n0(F26.exports)} cr in FY26 (+45%); Q1FY27 −7%; export order book ₹822 cr`],
      ['Metal prices', 'Pass-through; inventory gains when rising', 'Average copper +16.9%, aluminium +9.9% in FY26'],
    ], source: 'Q4FY26 call (5-May-2026); Q1FY27 call (4-Aug-2026)' } },
    { callout: `**Our forecast:** revenue +{{as.segments.0.growth.0|pct}} / +{{as.segments.0.growth.1|pct}} / +{{as.segments.0.growth.2|pct}} (FY27-29E) as Sanand fills (70-75% use in FY28 is ~₹4,000 cr of revenue on management's numbers) with metal flat after FY27, and EBIT margin ${segM('cw').map(n1).join(' / ')}%: below the 13.6% of Q1FY27, because Q1 is above management's own 11-12% guidance, Sanand's depreciation is still arriving and Ultravolt started in house wires on 1-Sep-2026. C&W EBIT of ₹{{F.seg.cw.adjEbitda.1|num}} cr in FY28E; each 1 point of C&W margin in FY28E is ~₹${n0(SEG.cw.revenue[1] / 100)} cr of EBIT (~₹${n0(SEG.cw.revenue[1] / 100 * 0.744 / F.shares)} of EPS).` },
  ],
};

const epc = {
  id: 'epc', nav: 'EPC & SS wire', kicker: 'Segments: EPC and stainless steel wire', title: 'EPC is being wound down on purpose; stainless steel wire is a small, flat sideline',
  blocks: [
    { p: `EPC (turnkey cabling of transmission and distribution projects) was ₹${n0(SA[0].epcRev)} cr of gross segment revenue in FY20 and ₹1,215 cr as late as FY24; KEI has shrunk it to ₹${n0(fy26.epcRev)} cr (FY26) because projects tie up working capital and earn less than retail. EPC sales other than cable were ₹${F26.epcExCable} cr in FY26 and ₹${Q1.epcExCable} cr in Q1FY27 (₹${Q1.epcExCablePrev} cr a year earlier); the EPC order book was ₹${Q1.orderEpc} cr at Jun-2026. The EBIT margin fell from 9-12% (FY20-FY25) to ${n1(mg(fy26.epcRes, fy26.epcRev))}% in FY26 and a loss of ₹5 cr in Q1FY27. Stainless steel wire (9,000 MT, 91% used) earns ₹${n0(fy26.ssRev)} cr of revenue and ₹${n0(fy26.ssRes)} cr of EBIT; it has not grown since FY22.` },
    { pair: [
      { type: 'column', title: 'EPC gross revenue: ₹1,215 cr (FY24) to ₹561 cr (FY26)', unit: 'EPC segment revenue, gross (₹ crore)', x: SA.map(r => r.fy), series: [{ name: 'EPC', values: SA.map(r => Math.round(r.epcRev)), fmt: 'num' }], labels: 'all', source: 'Annual segment notes' },
      { type: 'line', title: 'EPC EBIT margin: 9-12% to 3.5% (FY26)', unit: 'Segment EBIT margin (%)', x: SA.map(r => r.fy), series: [{ name: 'EPC', values: SA.map(r => mg(r.epcRes, r.epcRev)), fmt: 'pct' }, { name: 'SS wire', values: SA.map(r => mg(r.ssRes, r.ssRev)), fmt: 'pct' }], labels: 'last', source: 'Annual segment notes' },
    ] },
    { callout: `**Our forecast:** EPC revenue {{as.segments.2.growth.0|pct}} in FY27E then flat, EBIT margin ${segM('epc').map(n1).join(' / ')}%; stainless steel wire +4-5% at 6%. Together they are ~${Math.round((SEG.epc.adjEbitda[1] + SEG.ss.adjEbitda[1]) / (SEG.cw.adjEbitda[1] + SEG.epc.adjEbitda[1] + SEG.ss.adjEbitda[1]) * 100)}% of FY28E segment profit: neither moves the valuation.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real in EHV and approvals; ordinary in house wires',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: [
      ['EHV capability', 'One of few Indian EHV makers (up to 400kV); domestic market >₹3,000 cr shared with Universal Cables and imports; ~15% margin', 'Strong'],
      ['Approvals and track record', '2,000+ institutional customers a year; utility, consultant and export approvals; cable buyers need pre-qualification', 'Strong in power cables'],
      ['Distribution', `${n0(Q1.dealers)} active dealers; dealer sales 59% of Q1FY27; but KEI\'s wire business (₹3,500-4,000 cr, management) is smaller than Polycab\'s or Havells\'`, 'Moderate'],
      ['Brand', 'IPL and brand spend; KEI prices 3-4% below competitors in wires (management, via press)', 'Moderate, improving'],
      ['Cost and scale', 'Large plants, buying power in copper; but capacity, not cost, has limited growth', 'Moderate'],
      ['Threat of entry', 'UltraTech (production since 1-Sep-2026) and Adani have capital and dealer networks; entrants start in house wires', 'Rising risk'],
    ], source: 'AR FY26; company calls; Trade Brains (23-Sep-2026); GAM Research' } },
    { callout: '**Verdict:** a narrow but real moat at the top of the voltage ladder (EHV, utility approvals, exports), and no moat to speak of in house wires, where KEI is a price-taker that discounts to the leaders. Returns (ROCE 20-27%) are good, not exceptional, for a business with this capital intensity. We assume the EHV and export edge holds and the retail margin drifts down as Ultravolt ramps up.' },
  ],
};

module.exports = { cables, epc, moat };
