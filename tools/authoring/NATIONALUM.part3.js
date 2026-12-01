// NALCO report, part 3: the alumina business, the aluminium business, costs and the expansion plan, moat.
const X = require('./NATIONALUM.ctx');
const { C, D, F, SA, SQ, BL, bld, B0, n0, n1 } = X;
const G = C.guidance, Q1 = C.q1fy27;
const fyAll = [...SA.map(a => a.fy), ...F.years];

const alumina = {
  id: 'alumina', nav: 'Alumina', kicker: 'Segment: chemicals', title: 'Alumina: the lowest-cost refinery in the world, selling into a surplus market',
  blocks: [
    { p: `The refinery made 2.3 Mt of alumina in FY26 (110% of its 2.1 Mtpa rating). About 0.9 Mt fed the smelter; ${n0(SA[5].aluminaKt)} kt was sold, ${n0(C.fy26.aluminaExportT / 1000)} kt of it exported in spot tenders (four or so shipments a month) and a record 138 kt in India. Realisation swings far more than metal: $358/t FOB in FY24, $595 in FY25 (Guinea bauxite disruption), $376 in FY26 and ~$323-330 in Q1FY27. NALCO stopped signing LME-linked term contracts after bids came in at ~10% of LME; management expects alumina to settle at 11-12% of LME (it used to be 14-15%). Cost is NALCO's edge: ₹20,000 a tonne in FY26 and ₹22,766 in Q1FY27 (caustic soda ₹42,000 → ~₹49,000/t, fuel oil ₹46,000 → ₹75,000/t), about $230-240 a tonne, so alumina stays profitable even near $300.` },
    { pair: [
      { type: 'column', title: 'Alumina realisation per tonne: the FY25 spike has gone', unit: 'Alumina revenue ÷ tonnes sold (₹/t)', x: fyAll, series: [{ name: 'Realisation', values: [...SA.map(a => a.aluminaRsT), ...bld.map(r => Math.round(r.alRs))], fmt: 'num' }], labels: 'all', source: 'AR FY22-FY26; GAM estimates ($355 / 350 / 350 at ₹95.5-95.8)' },
      { type: 'column', title: 'Chemical segment EBITDA: ₹3,488 cr in FY25, ₹2,336 cr in FY26', unit: 'Segment result + D&A (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Chemical EBITDA', values: SA.map(a => a.chemEbitda), fmt: 'num' }], labels: 'all', source: 'AR FY22-FY26 segment notes (includes alumina sold to the smelter at market prices)' },
    ] },
    { exhibit: { type: 'table', title: 'The 5th stream and what it does to volumes (GAM)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Alumina production (Mt)', '2.30', '~2.5 (guided)', '~2.9', '~3.15'],
      ['Used by the smelter (Mt)', '~0.9', '~0.92', '~0.93', '~0.95'],
      { hl: true, cells: ['**Alumina sold (kt)**', `**${n0(SA[5].aluminaKt)}**`, ...BL.aluminaKt.map(v => `**${n0(v)}**`)] },
      ['Realisation ($/t)', '376', ...BL.aluminaUsd.map(String)],
      ['Cash cost (₹/t, ex D&A)', n0(BL.base.aluminaCashCost), ...BL.aluminaCashCost.map(n0)],
      ['EBITDA from alumina sold outside (₹ cr)', n0(B0.alE), ...bld.map(r => n0(r.alE))],
    ], source: 'Q1FY27 call (2.5 Mt production and 1.6 Mt sales in FY27; 3.1-3.2 Mt production from FY28); GAM estimates' } },
    { callout: '**So what:** the 5th stream adds ~0.75 Mt of saleable alumina by FY29E at a similar cash cost (lower caustic use offsets the new plant\'s fixed costs). At $350 that is ~₹870 cr of extra EBITDA, but it is sold into a market CRU expects to stay in surplus, and full output needs bauxite from Pottangi, where protests have blocked the access road.' },
  ],
};

const aluminium = {
  id: 'aluminium', nav: 'Aluminium', kicker: 'Segment: aluminium', title: 'Aluminium: a full smelter riding the LME; ~72% of revenue and of segment profit',
  blocks: [
    { p: `The Angul smelter (0.46 Mtpa rated, 0.472 Mt in FY26, 476-477 kt guided for FY27) sells almost all its metal in India (461 kt of 474 kt in FY26) as ingots, billets, wire rods and rolled products. Domestic prices follow the LME every few days, plus import duty, freight, handling and a premium discovered in NALCO's own export tenders (~$60 until early 2026, ~$110 after the war). Realisation rose from ₹2,01,894 a tonne (FY24) to ₹2,71,571 (FY26) and ~₹3,71,000 in Q1FY27 ($3,918/t, ~10% over LME). Cost of production was ~₹1,57,000 a tonne in FY26 and ~₹1,70,000 in Q1FY27 (caustic, calcined petroleum coke, fuel oil, aluminium fluoride); power comes from a 1,200 MW captive plant burning ~8.7 Mt of coal, 4.0 Mt of it from its own Utkal mines at ~₹1,600/t landed.` },
    { pair: [
      { type: 'column', title: 'Metal realisation: ₹2.0 lakh/t (FY24) to ₹3.4 lakh/t (FY27E)', unit: 'Aluminium revenue ÷ tonnes sold (₹/t)', x: fyAll, series: [{ name: 'Realisation', values: [...SA.map(a => a.metalRsT), ...bld.map(r => Math.round(r.mRs))], fmt: 'num' }], labels: 'all', source: 'AR FY22-FY26; GAM estimates (LME $3,250 / 3,100 / 3,100 × 1.095-1.09 × ₹95.5-95.8)' },
      { type: 'column', title: 'Aluminium segment EBITDA per tonne: ₹1.25 lakh in FY26', unit: 'Segment EBITDA ÷ metal sold (₹/t)', x: SA.map(a => a.fy), series: [{ name: 'EBITDA/t', values: SA.map(a => a.aluEbitdaPerT), fmt: 'num' }], labels: 'all', source: 'AR FY22-FY26 segment notes (alumina bought from the chemical segment at market prices)' },
    ] },
    { exhibit: { type: 'table', title: 'Metal economics (GAM)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['LME (US$/t)', '2,767', ...BL.lmeUsd.map(n0)],
      ['Realisation over LME', '~10-11%', ...BL.metalPremiumPct.map(v => `${v}%`)],
      ['USD/INR', '–', ...BL.usdInr.map(v => v.toFixed(1))],
      ['Metal sold (kt)', n0(SA[5].metalKt), ...BL.metalKt.map(n0)],
      ['Cash cost (₹/t, ex D&A, incl. own alumina at cost)', n0(BL.base.metalCashCost), ...BL.metalCashCost.map(n0)],
      { hl: true, cells: ['**EBITDA from metal (₹ cr)**', `**${n0(B0.mE)}**`, ...bld.map(r => `**${n0(r.mE)}**`)] },
    ], source: 'AR FY26; Q1FY27 call (cost of production ₹1,70,000-1,72,000/t in Q1-Q2; pay revision from Jan-2027); GAM estimates' } },
    { callout: `**So what:** with volume fixed, metal profit is LME × premium × rupee minus a cost that rose ~₹15,000 a tonne in 2026. Q1FY27's ₹${n0(Q1.segment.aluminiumEbitBn * 100)} cr of segment EBIT (55.5% margin) came at an LME of ~$3,577; at our $3,100 for FY28E metal EBITDA falls ~10% from FY27E. Every $100 on the LME is ~₹500 cr of EBITDA a year (~₹9-10 a share at our 3.5x).` },
  ],
};

const expansion = {
  id: 'expansion', nav: 'Costs & expansion', kicker: 'Capex', title: 'The expansion: a refinery now, a mine in dispute, a ₹24,000 cr smelter by 2030',
  blocks: [
    { exhibit: { type: 'table', title: 'Projects and status on 30-Sep-2026', head: ['Project', 'Capacity', 'Cost', 'Status and timing'], wide: [3], rows: [
      ['5th alumina stream, Damanjodi', '1.0 Mtpa', '₹5,600 cr (internal cash)', 'Pre-commissioning since Jun-2026; mechanical completion targeted end-Sep 2026; 3-4 months to reach 60-70%; ~0.2 Mt in FY27; 2-3 months late'],
      ['Pottangi bauxite mine', '3.5 Mtpa (111 Mt reserve)', '~₹2,200 cr (PL)', 'MDO appointed (Dec-2025); 8 km access road blocked by local protests; output targeted from Oct-2026'],
      ['Angul smelter expansion', '0.5 Mtpa', '₹17,000-18,000 cr', 'EGA technology (agreement signed); DPR and Board approval Oct-Nov 2026; ordering by Aug-Sep 2027; completion by Dec-2030'],
      ['Captive power plant (JV with NLC India, 50:50)', '1,080 MW (4 × 270)', '₹10,000-12,000 cr total; NALCO equity ~₹1,750 cr', 'DPR under preparation; debt:equity 70:30, NALCO to guarantee; coal from NLC\'s Talcher mine'],
      ['Captive coal (Utkal D and E)', '4.0 → 4.8 Mtpa', '–', 'EC for +20% expected in 2-3 months (Aug-2026)'],
      ['Wire-rod mill; rolled products', '60 ktpa; 2,000 → 2,500 t a month', '–', 'About two years'],
    ], source: 'Q1FY27 deck p12 and call (3-Aug-2026); Q4FY26 call (30-Apr-2026); Sep-2026 investor deck p14-15; PL Capital (3-Aug-2026) for Pottangi cost' } },
    { p: `${G.capex} We model ₹${F.capex.map(n0).join(' / ₹')} cr for FY27-29E. NALCO's own estimates of the expansion have moved between calls (₹30,000 cr in April; ₹24,000-25,000 cr in August), and the history of large Indian state projects suggests the risk is on the upside. The power plant sits in a JV, so its debt will not appear in NALCO's accounts, but NALCO guarantees it.` },
    { callout: '**So what:** management says the cash pile plus ~₹3,500 cr a year of retained cash pays for everything without borrowing. In our model net cash still rises to ~₹17,000 cr by FY29E, but the smelter\'s peak spend (₹4,000-7,000 cr a year in FY29-31) comes after our forecast years, and the smelter earns nothing before 2031. Investors buying today get the cash, but pay for it with a decade-long project at a cyclical high.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real cost edge, no pricing power',
  blocks: [
    { verdicts: D.moat.map(([dim, v, ev]) => [dim, v, ev, { 'Cost position (bauxite and alumina)': 'Keeps NALCO profitable at the bottom of the cycle.', 'Cost position (metal)': 'Middle of the pack; inflation hits it fully.', 'Pricing power': 'Profit is set in London and in alumina tenders.', 'Growth assets': 'Volume growth is alumina now, metal only after 2030.', 'Balance sheet': 'Funds the expansion without debt.' }[dim] || '']),
      head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'Company decks and calls; AR FY26; Sep-2026 investor deck (Wood Mackenzie cost claim); GAM Research' },
    { callout: `**Honest verdict:** ${D.moatVerdict}` },
  ],
};

module.exports = { alumina, aluminium, expansion, moat };
