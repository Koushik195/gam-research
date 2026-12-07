// Clean Science report, part 3: the two parts of the business (legacy standalone molecules; Clean Fino-Chem: HALS and new
// products) and the competitive-advantage scorecard.
const X = require('./CLEAN.ctx');
const { C, D, SA, SQ, QL, F, SEG, segM, n0, n1, Q1, G } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const yrs = [...SA.map(a => a.fy), ...F.years];
const lM = segM('leg'), cM = segM('cfcl'), r1 = v => Math.round(v * 10) / 10;
const B = C.business, s26 = B.segmentsFy26Standalone;

const segments = {
  id: 'segments', nav: 'The two businesses', kicker: 'Segments', title: 'An old business that is shrinking slowly at a 42% margin, and a new one growing fast at 15%',
  blocks: [
    { p: 'Clean Science reports a single segment, but management talks about the business in two parts and the accounts allow us to split it: the **standalone company** (the original three plants at Kurkumbh making MEHQ, BHA, guaiacol, anisole, 4-MAP and their cousins) and **Clean Fino-Chem** (CFCL, the 100%-owned subsidiary on a 34-acre site next door that makes HALS and, since December 2025, hydroquinone and catechol). Consolidated revenue less standalone revenue is CFCL\'s sales to outside customers; the same subtraction gives its EBITDA. All new products will be made in CFCL (Q1FY27 call).' },
    { h: 'The legacy business: ₹815 cr of FY26 revenue, 43% EBITDA margin, no growth since FY23' },
    { p: `Standalone revenue was ₹${n0(SA[0].legRev)} cr in FY22, ₹${n0(SA[1].legRev)} cr in FY23 (a price spike), ₹${n0(SA[2].legRev)} cr in FY24, ₹${n0(SA[3].legRev)} cr in FY25 and ₹${n0(SA[4].legRev)} cr in FY26 (−12%). In FY26 performance chemicals were ${s26.performance.pct}% (₹${n0(s26.performance.rs)} cr), pharma and agro intermediates ${s26.pharmaAgro.pct}% and FMCG chemicals ${s26.fmcg.pct}% (FY23: 69% / 19% / 11%); two-thirds was exported. The decline had three causes: a large 4-MAP (sunscreen) customer was lost, customers bought less, and Chinese producers with spare hydroquinone capacity made MEHQ and cut prices, which Clean Science matched to keep share ("whatever is needed to maintain the market share, we are doing"). The EBITDA margin barely moved (42.7-43.8% a year), which is the strongest evidence that the process advantage is real. Q1FY27 revenue was ₹${n0(Q1.standaloneRevenue)} cr (${Q1.standaloneYoY}% YoY, +${Q1.standaloneQoQ}% QoQ) at a ${n1(Q1.standaloneMargin)}% margin on product sales, after about two weeks of lost production when India's main supplier of a propylene-based input shut down.` },
    { pair: [
      { type: 'column', title: `Legacy revenue: ₹936 cr in FY23, ₹815 cr in FY26, ₹${n0(SEG.leg.revenue[2])} cr in FY29E`, unit: 'Standalone revenue (₹ crore)', x: yrs, series: [{ name: 'Legacy', values: [...SA.map(a => a.legRev), ...SEG.leg.revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck (standalone FY22-FY26); GAM estimates' },
      { type: 'line', title: `Legacy EBITDA margin: 43-44% for five years; we assume ${n1(lM[0])}% falling to ${n1(lM[2])}%`, unit: 'EBITDA, % of revenue', x: yrs, series: [{ name: 'Legacy', values: [...SA.map(a => a.legMargin), ...lM.map(r1)], fmt: 'pct' }], labels: 'all', min: 35, max: 48, source: 'Q1FY27 deck; GAM estimates' },
    ] },
    { p: `**Our forecast.** Revenue +{{as.segments.0.growth.0|pct0}} / +{{as.segments.0.growth.1|pct0}} / +{{as.segments.0.growth.2|pct0}}: a weak first half, then help from the low Q3FY26 base, the price rises of Q1 and the Kemin contract. ${rup(G.kemin)}. EBITDA margin ${n1(lM[0])}% / ${n1(lM[1])}% / ${n1(lM[2])}%: a slow erosion, because analysts report new vapour-phase capacity at Vinati Organics and Gem Aromatics and China keeps the hydroquinone route open. We do not assume the 4-MAP account returns.` },
    { h: 'Clean Fino-Chem: from ₹2 cr to ₹142 cr in two years; breakeven only in FY26' },
    { p: `CFCL's outside sales were ₹${n0(SA[2].cfclRev)} cr in FY24 (HALS commissioned in March 2024), ₹${n0(SA[3].cfclRev)} cr in FY25 and ₹${n0(SA[4].cfclRev)} cr in FY26; ₹${n0(Q1.cfclRevenue)} cr in Q1FY27 alone. HALS (hindered amine light stabilisers, additives that stop plastics from breaking down in sunlight) were about 22% of group sales in Q1FY27: ~${n0(Q1.halsVolumeT)} t at ~₹${Q1.halsRealisationRsKg}/kg, up from ₹${Q1.halsRealisationPrevRsKg}/kg as the mix moved to higher grades, and half exported after a year of customer trials. CFCL's EBITDA was −₹${-SA[3].cfclEbitda} cr in FY25, about ₹${n0(SA[4].cfclEbitda)} cr in FY26 and ₹${n0(Q1.cfclEbitda)} cr in Q1FY27 (15%). The rest of the site is still starting up: the hydroquinone/catechol plant (10,000 t; ₹260-300 cr of revenue at full use) ran at 10-15% in May 2026 and began outside sales in Aug-Sep 2026; Performance Chemicals-2 slipped to November 2026; and the NOR-HALS line with Geneus Chem starts in Q3FY27.` },
    { pair: [
      { type: 'column', title: `CFCL outside revenue: ₹${n0(Q1.cfclRevenue)} cr in Q1FY27, up from ₹23 cr a year earlier`, unit: 'Consolidated less standalone revenue (₹ crore)', x: QL, series: [{ name: 'CFCL', values: SQ.map(q => q.cfclRev), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 decks; Screener.in' },
      { type: 'column', title: `CFCL EBITDA turned positive in Q4FY26`, unit: 'Consolidated less standalone EBITDA (₹ crore)', x: QL, series: [{ name: 'CFCL EBITDA', values: SQ.map(q => q.cfclEbitda), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 decks; Screener.in; GAM Research' },
    ] },
    { p: `**Our forecast.** Revenue ₹${n0(SEG.cfcl.revenue[0])} / ₹${n0(SEG.cfcl.revenue[1])} / ₹${n0(SEG.cfcl.revenue[2])} cr; EBITDA margin ${n1(cM[0])}% / ${n1(cM[1])}% / ${n1(cM[2])}%. ${rup(G.hals)}. ${rup(G.geneus)}. We assume HALS reaches ~57% of capacity in FY28E and that HQ/catechol is mostly used in-house at first.` },
    { exhibit: { type: 'table', title: 'The two businesses (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Legacy revenue', ...SA.slice(2).map(a => n0(a.legRev)), ...SEG.leg.revenue.map(n0)],
      ['Legacy EBITDA', ...SA.slice(2).map(a => n0(a.legEbitda)), ...SEG.leg.adjEbitda.map(n0)],
      ['  margin', ...SA.slice(2).map(a => n1(a.legMargin) + '%'), ...lM.map(v => n1(v) + '%')],
      ['CFCL revenue', ...SA.slice(2).map(a => n0(a.cfclRev)), ...SEG.cfcl.revenue.map(n0)],
      ['CFCL EBITDA', ...SA.slice(2).map(a => n0(a.cfclEbitda)), ...SEG.cfcl.adjEbitda.map(n0)],
      ['  margin', ...SA.slice(2).map(a => (a.cfclRev ? n1(a.cfclEbitda / a.cfclRev * 100) + '%' : '–')), ...cM.map(v => n1(v) + '%')],
      { hl: true, cells: ['**EBITDA (consolidated)**', ...SA.slice(2).map(a => `**${n0(a.ebitda)}**`), ...F.ebitda.map(v => `**${n0(v)}**`)] },
      ['EBITDA margin', ...SA.slice(2).map(a => n1(a.ebitda / a.rev * 100) + '%'), ...F.ebitdaMargin.map(v => n1(v) + '%')],
    ], source: 'Q1FY27 deck (standalone); Screener.in (consolidated); CFCL = consolidated less standalone; GAM estimates' } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A real but eroding process moat in old molecules; none yet in HALS',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(m => [m.source, rup(m.evidence), m.verdict]), source: 'AR FY26; Q4FY26 and Q1FY27 calls; broker notes (Aug-2026); GAM Research' } },
    { callout: '**Honest verdict:** Clean Science\'s moat is process know-how, not patents, scale or brands. It explains why a ₹815 cr business earns a 43% margin through a price war. But know-how can be copied, and the FY26 numbers show the first signs: the company had to cut MEHQ prices to keep share and analysts report two Indian companies building similar routes. HALS is a sound diversification but a commodity-like additive sold against BASF and Chinese makers; there it has no moat yet, only integration and lower costs. We would call the moat moderate and narrowing.' },
  ],
};

module.exports = { segments, moat };
