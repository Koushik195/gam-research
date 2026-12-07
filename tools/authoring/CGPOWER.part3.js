// CG Power report, part 3: one chapter per segment (Power Systems, Industrial Systems, Semiconductors) and the moat scorecard.
const X = require('./CGPOWER.ctx');
const { C, F, AS, n0, n1, SA, SQ, QL, segRev, segE, fy26 } = X;
const YR = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], H = SA.filter(a => ['FY24', 'FY25', 'FY26'].includes(a.fy));
const segRow = (k, f) => [...H.map(a => Math.round(a[f])), ...[0, 1, 2].map(i => Math.round(segRev(k, i)))];
const segMar = (k, f) => [...H.map(a => a[f]), ...[0, 1, 2].map(i => Math.round(segE(k, i) / segRev(k, i) * 1000) / 10)];
const seg = key => AS.segments.find(s => s.key === key);

const power = {
  id: 'power', nav: 'Power Systems', kicker: 'Segment 1', title: 'Power Systems: revenue up 2.0x in two years at double the margin; we assume the margin has peaked',
  blocks: [
    { p: `Power Systems revenue was ₹${n0(SA[2].pwRev)} cr in FY23 and ₹${n0(fy26.pwRev)} cr in FY26; segment EBIT went from ${n1(SA[2].pwEbitMargin)}% to ${n1(fy26.pwEbitMargin)}% and reached ${n1(SQ.at(-1).pwEbitMargin)}% in Q1FY27, its best quarter. Three things did it: an Indian transmission and renewables ordering boom, a global shortage of large transformers that let suppliers choose orders and pass on commodity costs (price-variation clauses on large contracts, Q4FY26 call), and CG's own speed in adding capacity: transformer capacity ~18 GVA in FY25, 65 GVA at Mar-2026, 75 GVA by Jul-2026 and 120 GVA with Sehore (MOSL plant visit, 3-Sep-2026). EHV circuit-breaker capacity rose 80% when Nashik S3 unit II opened (Jun-2026), and a ₹748 cr switchgear greenfield is under way.` },
    { pair: [
      { type: 'column', title: 'Power Systems revenue: +30% a year to FY29E on our numbers', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'Revenue', values: segRow('pw', 'pwRev'), fmt: 'num' }], labels: 'all', source: 'AR segment notes; GAM estimates' },
      { type: 'line', title: 'Segment EBIT by quarter: 21-24% for five quarters', unit: 'Segment result / revenue (%)', x: QL, series: [{ name: 'Power Systems', values: SQ.map(q => q.pwEbitMargin), fmt: 'pct' }], labels: 'all', min: 10, max: 26, source: 'Quarterly results (consolidated segments)' },
    ] },
    { p: `**Our forecast.** The standalone Power backlog was ₹14,434 cr at Jun-2026 (+59%, 2.8x FY26 segment revenue) and Q1 orders were ₹3,106 cr even without a repeat of the ₹641 cr Power Grid order booked in FY26.We model revenue +30% / +30% / +22% in FY27-29E (₹${n0(segRev('pw', 0))} / ₹${n0(segRev('pw', 1))} / ₹${n0(segRev('pw', 2))} cr) and segment EBITDA margin ${AS.segments[0].marginPct.join('% / ')}% (EBIT ~22.5% / 21.5% / 20.5%). The swing factor is price: the Q1 call ("competition is good always in the market ... more and more players coming in") is the first acknowledgement that rivals' capacity is catching up.` },
    { callout: `**So what:** at our numbers Power Systems earns ₹${n0(segE('pw', 1))} cr of EBITDA in FY28E, ~${Math.round(segE('pw', 1) / F.ebitda[1] * 100)}% of the group before the reconciling item. Every point of Power margin is ~₹${n0(segRev('pw', 1) / 100 * 0.745 / F.shares)} of FY28E EPS (~${n1(segRev('pw', 1) / 100 * 0.745 / F.shares / F.eps[1] * 100)}%).` },
  ],
};

const industrial = {
  id: 'industrial', nav: 'Industrial Systems', kicker: 'Segment 2', title: 'Industrial Systems: motors recovering, railways and G.G. Tronics still waiting; EBIT halved since FY23',
  blocks: [
    { p: `Industrial Systems grew 17% in FY25 but only ${Math.round((fy26.inRev / SA[4].inRev - 1) * 100)}% in FY26 and 6% in Q1FY27. Segment EBIT fell from ${n1(SA[2].inEbitMargin)}% (FY23) to ${n1(fy26.inEbitMargin)}% (FY26) and ${n1(SQ.at(-1).inEbitMargin)}% in Q1FY27. Management's explanation: motors are back to double-digit growth ("high teens") and double-digit margins after ~17.5% of price increases in FY26 and ~5% more in FY27; railways are "always single digits", flat in revenue and took a ₹20 cr provision for obsolete development material in Q1; G.G. Tronics (bought Aug-2024, ~₹100 cr revenue) has a ~₹1,000 cr Kavach book but cannot ship until RDSO approves; consumer products are at breakeven. Competition from Nidec, WEG and new suppliers is intense (Q4FY26 call).` },
    { pair: [
      { type: 'column', title: 'Industrial revenue: single-digit growth since FY26', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'Revenue', values: segRow('in', 'inRev'), fmt: 'num' }], labels: 'all', source: 'AR segment notes; GAM estimates' },
      { type: 'line', title: 'Segment EBITDA margin: from 17% to 10%, partial recovery modelled', unit: 'Segment EBITDA / revenue (%)', x: ['FY23', ...YR], series: [{ name: 'Industrial Systems', values: [SA[2].inMargin, ...segMar('in', 'inMargin')], fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'AR segment notes; GAM estimates' },
    ] },
    { callout: `**Our forecast:** revenue +9% / +11% / +11% and segment EBITDA ${AS.segments[1].marginPct.join('% / ')}% (EBIT ~8.6% / 9.5% / 10.1%, close to MOSL's 8/9/10.5%). We do not assume a return to FY23's 16% EBIT: that year benefited from post-COVID pricing and a low cost base under a new owner.` },
  ],
};

const semis = {
  id: 'semis', nav: 'Semiconductors', kicker: 'Segment 3', title: 'Semiconductors: a ₹7,600 cr bet that is all cost today',
  blocks: [
    { p: `**CG Semi** (CG 92.34%, Renesas 6.76%, Stars Microelectronics 0.9%) is building an OSAT at Sanand: G1 (0.5 mn units a day) unveiled in Aug-2025 and in commercial production from 4-Jul-2026; G2 (14.5 mn units a day) due by end-CY26. Project cost ₹${n0(C.osat.projectCost)} cr, with ₹${n0(C.osat.central)} cr of central and ~₹${n0(C.osat.state)} cr of state assistance; ₹${n0(C.osat.grantsRecognised)} cr of grants had been recognised and ₹${n0(C.osat.grantsReceived)} cr received by Dec-2025. Renesas will take ${C.osat.renesasOfftake}. **Axiro** is the RF-chip design business bought from Renesas for US$36 mn in Apr-2025 (~US$56-65 mn of revenue, ~₹500 cr in FY26); management expects it to break even and keeps reinvesting (a ₹50 cr stake in EdgeCortix).` },
    { pair: [
      { type: 'column', title: 'Semiconductor segment: revenue and result by quarter', unit: '₹ crore', x: QL.slice(2), series: [{ name: 'Revenue', values: SQ.slice(2).map(q => q.smRev), fmt: 'num' }, { name: 'Segment result', values: SQ.slice(2).map(q => q.smResult), fmt: 'num' }], labels: 'all', source: 'Quarterly results (consolidated segments)' },
      { type: 'column', title: 'Our forecast: revenue scales, EBITDA turns positive in FY29E', unit: 'Semiconductors (₹ crore); GAM estimates', x: ['FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Revenue', values: [Math.round(fy26.smRev), ...[0, 1, 2].map(i => Math.round(segRev('sm', i)))], fmt: 'num' }, { name: 'Segment EBITDA', values: [Math.round(fy26.smEbitda), ...[0, 1, 2].map(i => Math.round(segE('sm', i)))], fmt: 'num' }], labels: 'all', source: 'AR FY26; GAM estimates' },
    ] },
    { callout: `**How we value it:** inside the consolidated P/E, as the street's P/E does. On our numbers the segment's EBITDA is ₹${n0(segE('sm', 0))} cr in FY27E and ₹${n0(segE('sm', 1))} cr in FY28E before turning positive in FY29E, so Sep-28E EPS carries only a small semiconductor contribution. A start-up-loss check (house rule: present value of losses to breakeven, not a multiple) is in the valuation chapter; it moves the value by about ₹${n0(Math.abs(X.SEMI.value - X.V.tp))} a share. The street values OSAT separately at ₹55-67 a share (Emkay, MOSL); the honest answer is that nobody knows the OSAT's unit economics yet.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat scorecard', title: 'A strong position in a hot market, not a moat',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Score'], wide: [1], rows: [
      ['Scale and range in T&D', 'Transformers 66-1,200 kV, 120 GVA; EHV breakers to 800 kV; Power Grid approvals for 765 kV', 'Strong'],
      ['Speed of execution', '17-18 GVA to 120 GVA in ~18 months; Sehore built in 13 months (MOSL)', 'Strong today, copyable'],
      ['Technology', 'Licensed/own designs; no HVDC, early in GIS 400 kV (Q4FY26 call); Hitachi, Siemens Energy, GE lead', 'Weak'],
      ['Motors franchise', 'Largest Indian motor maker; pricing power shown in FY26-27 hikes; but Nidec, WEG, new entrants', 'Moderate'],
      ['Cost and capital', 'Debt-free, Murugappa capital allocation, ~₹4,300 cr net treasury', 'Moderate'],
      ['Semiconductors', 'Subsidised capex and a Renesas offtake; no track record', 'Unproven'],
    ], source: 'GAM Research based on company calls and filings' } },
    { callout: '**Verdict:** no durable moat. CG Power is a well-run, fast-moving supplier in a market where demand exceeds supply. When supply catches up, its returns should drift toward those of other good capital-goods makers (ROE in the high teens), not stay at FY23-25 levels.' },
  ],
};

module.exports = { power, industrial, semis, moat };
