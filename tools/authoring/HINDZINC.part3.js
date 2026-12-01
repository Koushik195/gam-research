// Hindustan Zinc report, part 3: zinc and lead (volume, cost, price), silver, growth projects, moat.
const X = require('./HINDZINC.ctx');
const { C, D, SA, SQ, BL, AS, F, bld, CAL, n0, n1, pc, Q1 } = X;
const G = C.guidance;
const fy = [...SA.filter(a => a.zincRev).map(a => a.fy), ...F.years];

const zinc = {
  id: 'zinc', nav: 'Zinc & lead: volume and cost', kicker: 'Zinc and lead', title: 'Zinc and lead: flat volume, falling cost, a price we let fade',
  blocks: [
    { p: `${G.fy27} Q1FY27 refined metal was 260 kt (+4%) after maintenance at the lead smelter, so the year needs ~280 kt a quarter, which management says Q2-Q4 normally deliver. We model ${BL.zincKt[0]} kt of zinc and ${BL.leadKt[0]} kt of lead in FY27E (1,100 kt), ${BL.zincKt[1]} / ${BL.leadKt[1]} kt in FY28E (debottlenecking) and ${BL.zincKt[2]} / ${BL.leadKt[2]} kt in FY29E, when the 250 ktpa Debari smelter (2QFY29) and the tailings plant (4QFY28) start to add metal. Mined metal capacity rises from 1,180 to 1,510 ktpa to feed it.` },
    { p: `Cost is where Hindustan Zinc wins. The zinc cost of production excluding royalty fell to US$${n0(C.fy26.copUsd)}/t in FY26 and US$${n0(Q1.copUsd)}/t in Q1FY27 (lowest since the underground transition) on better grades, more renewable power and higher by-product (acid) prices, partly offset by costlier imported coal (linkage coal 36% of needs in Q1 vs 64% in Q4FY26). Management guides US$975-1,000/t for FY27, so Q1 was helped by acid prices. Our 'net cash cost' (every cost except royalty, less by-product revenue, per tonne of zinc and lead) was US$${n0(CAL.FY25.netCostUsd)} in FY25, US$${n0(CAL.FY26.netCostUsd)} in FY26 and US$${n0(CAL.Q1FY27.netCostUsd)} in Q1FY27; we use US$${BL.netCostUsd.join(' / ')} for FY27-29E.` },
    { exhibit: { type: 'table', title: 'Price, premium, royalty and cost: history and our assumptions', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['LME zinc (US$/t)', n0(SA[2].zincUsd), n0(SA[3].zincUsd), n0(SA[4].zincUsd), n0(Q1.zincLme), ...BL.zincUsd.map(n0)],
      ['Zinc realisation over LME', pc(CAL.FY24.premZ), pc(CAL.FY25.premZ), pc(CAL.FY26.premZ), pc(CAL.Q1FY27.premZ), ...BL.zincUsd.map(() => pc(BL.prem.zinc))],
      ['LME lead (US$/t)', n0(SA[2].leadUsd), n0(SA[3].leadUsd), n0(SA[4].leadUsd), n0(Q1.leadLme), ...BL.leadUsd.map(n0)],
      ['INR/USD', n1(SA[2].fx), n1(SA[3].fx), n1(SA[4].fx), n1(Q1.fx), ...BL.fx.map(n1)],
      ['Royalty ÷ metal revenue', '–', n1(CAL.FY25.royPct) + '%', n1(CAL.FY26.royPct) + '%', n1(CAL.Q1FY27.royPct) + '%', ...bld.map(r => n1(r.royalty / r.metal * 100) + '%')],
      ['Zinc COP ex-royalty, company (US$/t)', n0(SA[2].copUsd), n0(SA[3].copUsd), n0(SA[4].copUsd), n0(Q1.copUsd), 'guide 975-1,000', '–', '–'],
      { hl: true, cells: ['**Net cash cost, GAM basis (US$/t zinc + lead)**', '–', n0(CAL.FY25.netCostUsd), n0(CAL.FY26.netCostUsd), n0(CAL.Q1FY27.netCostUsd), ...BL.netCostUsd.map(v => `**${n0(v)}**`)] },
    ], source: 'Company decks; AR FY26 and Q1FY27 filing (royalty); Screener EBITDA; GAM estimates. Net cash cost = (metal revenue − royalty − EBITDA) ÷ zinc and lead tonnes ÷ INR/USD.' } },
    { p: `Our zinc price is the biggest call. Zinc averaged US$${n0(Q1.zincLme)} in Q1FY27 and squeezed to US$4,037 on 9-Sep-2026 on low LME stocks, negative treatment charges and supply disruptions; on 30-Sep it was US$3,954 cash and US$3,842 three-month. We use ~US$3,800-3,840 for Q2-Q4 (FY27E average US$${n0(BL.zincUsd[0])}), then US$${n0(BL.zincUsd[1])} in FY28E and US$${n0(BL.zincUsd[2])} in FY29E: between the September level and the path in Wood Mackenzie's outlook in the company deck (~US$3,180 for CY27, ~US$3,040 for CY28) and the street's US$3,000-3,050 decks. Lead stays at US$1,950, where it has been for two years; the rupee at 94.5.` },
    { callout: `**Our view:** nobody does zinc cheaper, but the price is not Hindustan Zinc's to set. At US$3,800 zinc our FY28E EBITDA would be ~₹${n0((3800 - BL.zincUsd[1]) / 100 * 740 + F.ebitda[1])} cr instead of ₹{{F.ebitda.1|num}} cr (company sensitivity ₹725-750 cr per US$100/t); the bull case is the zinc squeeze lasting.` },
  ],
};

const silver = {
  id: 'silver', nav: 'Silver', kicker: 'Silver', title: 'Silver: a quarter of revenue, nearly half of profit, and the biggest swing factor',
  blocks: [
    { p: `Silver comes free with the lead: it is recovered from the same ore and refined at Pantnagar, so its cost is almost all inside zinc and lead. Output was ${C.history5y.silverT.join(', ')} t in FY22-FY26 (lower lead grades and output in FY26) and 149 t in Q1FY27; guidance is 680 (±10) t for FY27, helped by better grades, mine sequencing and 10-15 t released from work in progress. Hot acid leaching at Dariba (2QFY27) adds up to 27 tpa. We model ${BL.silverT.join(' / ')} t.` },
    { p: `The price did the work. LBMA silver averaged US$30.4/oz in FY25, US$53.1 in FY26 (US$84.3 in Q4) and US$73.2 in Q1FY27, then fell to below US$61 by 30-Sep-2026 (−8% in September) as the Fed raised rates. Hindustan Zinc sells at Indian import parity (LBMA plus customs duty, less discounts), so its realisation ran ${pc(CAL.FY25.premS)} above LBMA in FY25, ${pc(CAL.FY26.premS)} in FY26 and ${pc(CAL.Q1FY27.premS)} in Q1FY27 (quarters swing with pricing lags); we use +${BL.prem.silver}%. We assume US$${BL.silverUsd.join(' / ')}/oz for FY27-29E: the Q1 actual, ~US$62 for Q2 and ~US$61 (the 30-Sep level) for H2, then US$60, IIFL's deck and close to spot.` },
    { pair: [
      { type: 'column', title: `Silver revenue: ₹${n0(C.fy26.silverRev)} cr in FY26, ₹${n0(bld[0].silver)} cr in FY27E`, unit: 'Silver revenue (₹ crore)', x: fy, series: [{ name: 'Silver', values: [...SA.filter(a => a.zincRev).map(a => a.silverRev), ...bld.map(r => Math.round(r.silver))], fmt: 'num' }], labels: 'all', source: 'Company decks; GAM estimates' },
      { type: 'column', title: 'Silver sold: 600-750 t a year', unit: 'Silver sold (tonnes)', x: fy, series: [{ name: 'Silver', values: [...SA.filter(a => a.zincRev).map(a => a.silverT), ...BL.silverT], fmt: 'num' }], labels: 'all', source: 'Company decks; GAM estimates' },
    ] },
    { callout: `**Why it matters:** each US$1/oz of silver is ~₹200-225 cr of annual EBITDA (company), so the fall from the Q4FY26 average (US$84) to ~US$61 is worth ~₹${n0(23 * 212)} cr a year, about a fifth of FY26 EBITDA. Silver at US$70 in FY28-29E (bull) adds ~₹2,100 cr a year to our EBITDA; US$50 (bear) takes ~₹2,100 cr away.` },
  ],
};

const P = C.projects;
const growth = {
  id: 'growth', nav: 'Growth projects', kicker: 'Growth', title: 'Growth: doubling to ~2 Mtpa is the plan; one 250 ktpa step is funded and dated',
  blocks: [
    { exhibit: { type: 'table', title: 'Projects on 30-Sep-2026', head: ['Project', 'Capex', 'Timing', 'Adds', 'Status'], wide: [0, 3], rows: P.map(p => [p.name, p.capex, p.timing, p.volume, p.status]), source: C.projectsSrc } },
    { p: `Our capex of ₹${AS.capex.map(n0).join(' / ₹')} cr for FY27-29E covers the Debari smelter and mine expansion, the tailings plant, fertiliser, sustaining capex (~₹3,000 cr a year) and a start on the ~650 ktpa smelter; management's own five-year growth estimate is ₹40,000-50,000 cr, against ₹55,000-65,000 cr of pre-growth free cash flow. We include no volume from the ~650 ktpa project (36 months to build after approval) and value no critical-mineral block (production 2031-32 at the earliest).` },
    { callout: '**Our view:** the Debari smelter is the right project: it uses existing land, roasters and acid outlets, and is matched by mine expansion. The ~650 ktpa plan doubles the bet on zinc prices at ~₹4 lakh a tonne of capacity; at our FY29E zinc price of US$3,150 the return is still well above the cost of capital, but the cash goes to concrete rather than dividends for three years.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a wide moat on assets and cost, none on price',
  blocks: [
    { verdicts: [
      ['Resource quality and life', 'Strong', D.moat.assets, 'Irreplaceable: no new Indian zinc mine of this scale is in sight.'],
      ['Cost position', 'Strong', D.moat.cost, 'Stays profitable at the bottom of the cycle.'],
      ['Market position in India', 'Strong', D.moat.market, 'Domestic premium over LME; no local competitor.'],
      ['Pricing power', 'None', D.moat.pricing, 'Earnings follow LME and LBMA.'],
      ['Threats', 'Watch', D.moat.threats, 'Royalty disputes and parent-related leakage are the real risks.'],
    ], head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'AR FY26; company decks; GAM Research' },
    { callout: `**Honest verdict:** ${D.moat.verdict}` },
  ],
};

module.exports = { zinc, silver, growth, moat };
