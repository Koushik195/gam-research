// R R Kabel report, part 3: one chapter per segment (Wires & Cables; FMEG) and the moat scorecard.
const X = require('./RRKABEL.ctx');
const { C, SA, SQ, QL, F, n0, n1, segM, Q1, AS } = X;
const mg = (r, v) => Math.round(r / v * 1000) / 10;
const fy26 = SA.at(-1), SEG = F.seg;
const tax = 1 - AS.taxRate[1] / 100;

const wires = {
  id: 'wires', nav: 'Wires & cables', kicker: 'Segment: Wires & Cables', title: 'Wires & cables: volume +16-17% and a margin that has risen 250bp in five quarters',
  blocks: [
    { p: `W&C revenue rose from ₹${n0(SA[0].wcRev)} cr (FY23) to ₹${n0(fy26.wcRev)} cr (FY26) and segment EBIT from ₹${n0(SA[0].wcRes)} cr to ₹${n0(fy26.wcRes)} cr. The EBIT margin was ${SA.map(r => `${n1(mg(r.wcRes, r.wcRev))}% (${r.fy})`).join(', ')}; by quarter ${SQ.slice(-5).map(q => `${q.q} ${n1(mg(q.wcRes, q.wcRev))}%`).join(', ')}. Management credits scale and fixed-cost absorption first, then mix and cost programmes, and says Q1FY27 had no inventory gain (Q1FY27 call). Volume grew ~16% in FY26 (Q4FY26 ~10% on a high base) and ${Q1.volume}% in Q1FY27, cables >${Q1.cableVol}% and wires ~${Q1.wireVol}%, against industry growth of 10-12%. The margin mix is unusual: domestic wires and export cables earn 11-12%, domestic cables 6-7% and export wires ~5% (Q1FY27 call). Project RRise targets 18% volume CAGR and a 10.5% W&C margin by FY28 (+300bp on FY25); ~9.5% is the FY27 marker (Q4FY26 call).` },
    { pair: [
      { type: 'column', title: `W&C revenue: ₹${n0(SA[0].wcRev)} cr (FY23) to ₹${n0(fy26.wcRev)} cr (FY26)`, unit: 'W&C segment revenue (₹ crore)', x: SA.map(r => r.fy), series: [{ name: 'Revenue', values: SA.map(r => Math.round(r.wcRev)), fmt: 'num' }], labels: 'all', source: 'Annual reports (segment notes)' },
      { type: 'line', title: 'W&C EBIT margin by quarter: 9.9% in Q1FY27', unit: 'W&C EBIT margin (%), quarterly', x: QL, series: [{ name: 'EBIT margin', values: SQ.map(q => mg(q.wcRes, q.wcRev)), fmt: 'pct' }], labels: 'all', min: 4, max: 11, source: 'Company presentations (segment results)' },
    ] },
    { exhibit: { type: 'table', title: 'W&C: what moves volume and margin (management, Q4FY26 and Q1FY27 calls)', head: ['Driver', 'Effect', 'Latest'], wide: [1, 2], rows: [
      ['Cable capacity', 'Cables are ~90% used; growth needs new lines', '₹1,200 cr capex FY26-28 (80% cables), lines added every six months; Waghodia cable lines in FY27; 220kV capability planned'],
      ['Wire demand and competition', 'Wires earn the best domestic margin', 'Wire volume ~12% in Q1FY27; plants 65-70% used; Ultravolt production from 1-Sep-2026'],
      ['Exports', 'Export cables 11-12%; export wires ~5%', `${Q1.exportPct}% of Q1FY27 revenue; Middle East ~40% of exports, normal again from May-June 2026; US ~a new opportunity once tariffs settle`],
      ['Domestic cable scale', 'Domestic cables 6-7% today, 10-11% "once we achieve the scale"', 'B2B push in project, industrial and power cables'],
      ['Metal prices', 'Pass-through; inventory gains or losses when they move fast', 'Q2FY27 metal ~+30% YoY; some destocking at the end of Q1FY27'],
    ], source: 'Q4FY26 call (30-Apr-2026); Q1FY27 call (27-Jul-2026)' } },
    { callout: `**Our forecast:** revenue +{{as.segments.0.growth.0|pct}} / +{{as.segments.0.growth.1|pct}} / +{{as.segments.0.growth.2|pct}} (FY27-29E: volume ~15-17% plus metal prices in FY27) and EBIT margin ${segM('wc').map(n1).join(' / ')}%: in line with management's ~9.5% for FY27 but below its 10.5% for FY28, because the gain so far came from scale while the competitive threat sits in wires, R R Kabel's highest-margin product. W&C EBIT of ₹{{F.seg.wc.adjEbitda.1|num}} cr in FY28E; each 1 point of W&C margin in FY28E is ~₹${n0(SEG.wc.revenue[1] / 100)} cr of EBIT (~₹${n0(SEG.wc.revenue[1] / 100 * tax / F.shares)} of EPS).` },
  ],
};

const fmeg = {
  id: 'fmeg', nav: 'FMEG', kicker: 'Segment: FMEG', title: 'FMEG: first breakeven quarter after years of losses; it still has to prove it',
  blocks: [
    { p: `FMEG (fans, lighting, switches and switchgear, water heaters, coolers and small appliances) grew from ₹${n0(SA[0].fmRev)} cr (FY23) to ₹${n0(fy26.fmRev)} cr (FY26), mostly after the May-2022 purchase of Luminous Power's home-electricals business, whose fans and lights were rebranded RR Signature. It lost ₹${n0(-SA[0].fmRes)} cr (FY23), ₹${n0(-SA[1].fmRes)} cr (FY24), ₹${n0(-SA[2].fmRes)} cr (FY25) and ₹${n0(-fy26.fmRes)} cr (FY26). FY26 revenue grew only 3% (a wet summer hurt fans and coolers) and the breakeven target for Q4FY26 was missed as input costs rose. In Q1FY27 revenue rose ${n1(Q1.fmYoY)}% to ₹${n0(Q1.fmRev)} cr (lights, switches and appliances up; fan volumes flat but better prices) and the segment broke even (₹0.0 cr vs a ₹${n1(-Q1.fmResPrev)} cr loss). Premium products are ~25% of FMEG; appliances 10-11%; about one-third is made in-house (ceiling fans, switchgear). Management targets ~20% growth, breakeven for FY27 as a whole (Q2 may dip back), and steady profit within 2-3 years (Q1FY27 call).` },
    { pair: [
      { type: 'column', title: 'FMEG revenue: ₹641 cr (FY23) to ₹959 cr (FY26)', unit: 'FMEG segment revenue (₹ crore)', x: SA.map(r => r.fy), series: [{ name: 'FMEG', values: SA.map(r => Math.round(r.fmRev)), fmt: 'num' }], labels: 'all', source: 'Annual reports (segment notes)' },
      { type: 'line', title: 'FMEG EBIT margin: −10.9% (FY23) to −3.4% (FY26), 0% in Q1FY27', unit: 'FMEG EBIT margin (%), quarterly', x: QL, series: [{ name: 'FMEG', values: SQ.map(q => mg(q.fmRes, q.fmRev)), fmt: 'pct' }], labels: 'all', min: -10, max: 2, source: 'Company presentations (segment results)' },
    ] },
    { callout: `**Our forecast:** revenue +{{as.segments.1.growth.0|pct}} / +{{as.segments.1.growth.1|pct}} / +{{as.segments.1.growth.2|pct}} and EBIT margin ${segM('fm').map(n1).join(' / ')}% (FY27-29E): roughly breakeven this year, then a slow climb. Even at 3% FMEG is ~${Math.round(SEG.fm.adjEbitda[2] / (SEG.wc.adjEbitda[2] + SEG.fm.adjEbitda[2]) * 100)}% of FY29E segment profit: the value case does not depend on it, but every year of losses was a drag of ₹${n0(-fy26.fmRes)}-${n0(-SA[0].fmRes)} cr. It competes with much larger, profitable brands (Havells, Crompton, Polycab, Orient), so a "consumer multiple" for this business is a long way off.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real wire brand and export approvals; no edge in cables yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: [
      ['Brand and electrician pull in house wires', 'Domestic wires earn 11-12%; >1.5 lakh retail points; 20,000-25,000 added in FY26', 'Moderate'],
      ['Export approvals and relationships', '~26% of revenue across Europe, the Middle East and other markets; export cables earn 11-12%; "a few" US approvals', 'Strong for its size'],
      ['Scale and cost', 'W&C revenue ₹8,764 cr, behind Polycab and KEI; in-house PVC/XLPE compounds (backward integration)', 'Moderate'],
      ['Cables', 'Capability up to 66kV (220kV planned); domestic cables earn 6-7%; ~90% utilised', 'Weak today'],
      ['FMEG brand', 'RR Signature (ex-Luminous) is small against Havells, Crompton, Polycab, Orient; first breakeven quarter in Q1FY27', 'Weak'],
      ['Threat of entry', 'UltraTech (production from 1-Sep-2026), Adani, Diamond Power, Crompton and Bajaj target wires first', 'Rising risk'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls; Business Today (2-Sep-2026); Upstox (9-Sep-2026); GAM Research' } },
    { callout: '**Verdict:** a narrow moat in branded house wires and an unusual export franchise, and none to speak of in domestic cables or FMEG, where R R Kabel is a sub-scale challenger. ROCE of 28% in FY26 is good but comes after years of 15-22%. We assume the export edge holds and the wire margin comes under some pressure as Ultravolt ramps up, which is why we model the W&C margin below management\'s target.' },
  ],
};

module.exports = { wires, fmeg, moat };
