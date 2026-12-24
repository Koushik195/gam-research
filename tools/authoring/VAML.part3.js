// VAML report, part 3: the business chapters (Vedanta Aluminium smelting and costs; BALCO; raw-material integration)
// and the competitive-advantage scorecard.
const X = require('./VAML.ctx');
const { C, D, SA, SQ, QL, F, AS, n0, n1, seg, BLD, usdT, Q1, sep } = X;
const yrs = SA.map(a => a.fy), B = AS.alBuild;

const smelting = {
  id: 'smelting', nav: 'Jharsuguda & costs', kicker: 'Vedanta Aluminium', title: 'Jharsuguda and Lanjigarh: two-thirds of EBITDA, and the cost story is all here',
  blocks: [
    { p: `Vedanta Aluminium (the standalone company: the Jharsuguda smelter, the Lanjigarh refinery and the mines) earned ₹${n0(SA.at(-1).vaEbitda)} cr of EBITDA in FY26 (US$${n0(SA.at(-1).vaUsdT)} per tonne of Jharsuguda metal, which also carries the refinery's margin) and ₹${n0(Q1.ebitdaVa)} cr in Q1FY27 (US$${n0(SQ.at(-1).vaUsdT)}/t). Jharsuguda volume is flat at ~1.83-1.86 Mt a year: the gains came from cost and price. Hot-metal cost fell from US$2,324/t in FY23 to US$1,698 in Q1FY27 as Lanjigarh grew (alumina 1.8 Mt to 2.9 Mt in FY26, 826 kt in Q1FY27) and imported alumina and bauxite were replaced.` },
    { exhibit: { type: 'table', title: 'Q1FY27 profitability per tonne of metal (US$)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['LME', '2,448', '3,571', '+1,123'], ['Strategic hedging', '+26', '−352', '−378'], ['Premium', '+268', '+416', '+148'],
      { hl: true, cells: ['**Realisation**', '**2,742**', '**3,635**', '**+893**'] },
      ['Alumina', '(877)', '(781)', '+96'], ['Power', '(491)', '(465)', '+26'], ['Other hot-metal cost', '(396)', '(452)', '−56'], ['Conversion and other', '(91)', '(133)', '−42'],
      { hl: true, cells: ['**EBITDA margin per tonne**', '**887**', '**1,804**', '**+917**'] },
    ], source: 'VAML Q1FY27 presentation (30-Jul-2026), aluminium profitability bridge' } },
    { p: `Cost guidance: US$1,650-1,700/t for FY27 (the war adds US$50-100 in H1), then a further US$175-200/t cut within 3-4 quarters: ~70% from alumina and bauxite (Lanjigarh at 5 Mt lifts captive alumina from 70-72% to ~90%; Sijimali bauxite) and ~30% from coal (Kuraloi, Ghogharpalli). Motilal Oswal models a 9-12% cut to US$1,550-1,600; ICICI Direct sees EBITDA of US$1,620/t in FY28E at US$3,100 LME. We bank about half the programme: Vedanta Aluminium EBITDA/t of US$${B.vaUsdT.join(' / ')} in FY27-29E, giving ₹${seg('va').adjEbitda.map(n0).join(' / ')} cr.` },
    { pair: [
      { type: 'line', title: 'Vedanta Aluminium EBITDA per tonne (US$)', unit: 'US$ per tonne of Jharsuguda metal', x: QL, series: [{ name: 'Vedanta Aluminium', values: SQ.map(q => q.vaUsdT), fmt: 'num' }], labels: 'all', source: 'Vedanta and VAML presentations; GAM' },
      { type: 'column', title: 'Alumina output: 1.8 Mt (FY23) to 2.9 Mt (FY26), ~4 Mt in FY27', unit: 'Alumina production (kt)', x: yrs, series: [{ name: 'Lanjigarh', values: SA.map(a => a.aluminaKt), fmt: 'num' }], labels: 'all', source: 'Vedanta presentations (FY27 guidance 4.0-4.1 Mt)' },
    ] },
    { callout: '**Our view:** this is where VAML can beat us. If the full US$175-200/t arrives in FY28 and LME holds US$3,000, EBITDA/t would be ~US$1,600-1,650 rather than our US$1,525, worth ~₹2,500-3,000 cr of EBITDA a year. The record says be careful: Sijimali and the coal blocks have slipped repeatedly, and Q1FY27 alumina output fell 6% q/q on power-plant, red-mud and bauxite-handling problems.' },
  ],
};

const balco = {
  id: 'balco', nav: 'BALCO', kicker: 'BALCO (51%)', title: 'BALCO: the growth engine, and the one part shared with the government',
  blocks: [
    { p: `BALCO made 599 kt in FY26 and ₹${n0(SA.at(-1).balcoEbitda)} cr of EBITDA (US$${n0(SA.at(-1).balcoUsdT)}/t). Its new 525 kA potline (435 ktpa, ~₹10,800 cr invested) produced 24 kt in Q1FY27 against a 22 kt plan; management expects ~260-270 kt in FY27 and the remaining ~190 kt in FY28, with the whole line running by the end of FY27. Q1FY27 BALCO EBITDA was ₹${n0(Q1.ebitdaBalco)} cr (US$${n0(SQ.at(-1).balcoUsdT)}/t) and BALCO had turned net cash (₹1,167 cr) despite the expansion.` },
    { exhibit: { type: 'table', title: 'BALCO in our model', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Metal (kt)', '599', ...B.balcoKt.map(n0)], ['EBITDA per tonne (US$)', n0(SA.at(-1).balcoUsdT), ...B.balcoUsdT.map(n0)],
      ['EBITDA, 100% (₹ cr)', n0(SA.at(-1).balcoEbitda), ...seg('balco').adjEbitda.map(n0)],
      ['of which VAML\'s 51% (₹ cr)', n0(SA.at(-1).balcoEbitda * 0.51), ...seg('balco').adjEbitda.map(v => n0(v * 0.51))],
    ], source: 'Vedanta Q4FY26 presentation; VAML Q1FY27 presentation and call; GAM estimates (INR/USD 94.5)' } },
    { p: 'Why the 49% matters: the Government of India owns 49% of BALCO, so half of every rupee BALCO earns is not VAML shareholders\'. Minorities took ₹2,334 cr of FY26 profit (16.5% of the group\'s) and ₹968 cr in Q1FY27; as BALCO\'s share of volume rises from 24% to ~35% with the new potline, so does the leakage. The street handles it differently: Motilal Oswal and ICICI Direct value BALCO at 51% (ICICI Direct also takes 20% off), the others value consolidated EBITDA and do not say. We value BALCO\'s EBITDA at 51% and deduct consolidated net debt (adding back the minorities\' share of BALCO\'s).' },
    { callout: `**Our view:** BALCO is the best-run growth project in the group (on plan, debt-free), but it is half a government business. On our numbers it is ₹${n0(sep(seg('balco').adjEbitda))} cr of Sep-28E EBITDA at 100%, ₹${n0(0.51 * sep(seg('balco').adjEbitda))} cr for VAML.` },
  ],
};

const integration = {
  id: 'integration', nav: 'Mines & integration', kicker: 'Integration', title: 'Three mines in a year: the cost promise rests on approvals that have slipped before',
  blocks: [
    { exhibit: { type: 'table', title: 'Mines and refinery: status at 30-Jul-2026', head: ['Project', 'Status', 'Target', 'What it does'], wide: [3], rows: [
      ['Kuraloi (A) North coal', 'Mining lease executed; mine-opening permission received', 'Start Q2FY27; ~2 Mt in FY27, then ~8 Mt', 'Replaces linkage and e-auction coal'],
      ['Sijimali bauxite', 'Environmental and Stage-II forest clearance granted', 'H2FY27; 1-2 Mt this year, then 6-7 Mt', 'Cuts imported bauxite (domestic mix fell from 66% to 46%)'],
      ['Ghogharpalli coal', 'Environmental clearance recommended; forest clearance targeted in Q2FY27', 'H2FY27', 'More captive coal'],
      ['Lanjigarh 3.5 to 5 Mtpa (Train 2)', 'Ramping; exited FY26 at ~4 Mt run-rate', '900+ kt in Q2FY27; 4.0-4.1 Mt in FY27', 'Captive alumina 70-72% to ~90%'],
    ], source: 'VAML Q1FY27 presentation and call (30-Jul-2026); Vedanta Q4FY26 call (29-Apr-2026)' } },
    { p: `Capex left on these projects: ₹5,434 cr on mines and ₹557 cr at Lanjigarh (Jun-2026). Management attributes ~70% of the coming US$175-200/t saving to alumina and bauxite and ~30% to coal, realised "in 3 to 4 quarters". The Apr-2026 call shows analysts asking why the mine deadlines keep moving; Nuvama asked it directly. Our FY28E hot-metal cost of ~US$1,600 assumes about half the saving; the bull case assumes all of it.` },
    { callout: '**So what:** integration is the only part of VAML\'s margin that is in its own hands. Watch Kuraloi first coal (Q2FY27) and Sijimali first bauxite (H2FY27); every quarter of delay keeps the old cost base for a quarter longer.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale and soon-captive raw materials, but no pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Strength', 'Evidence', 'Durability'], wide: [2, 3], rows: D.moat, source: 'GAM Research from company disclosures to 30-Sep-2026' } },
    { callout: '**Verdict:** a cost-position advantage in the making, not a moat. VAML is a price taker in a global commodity; its edge is scale and, once the mines run, raw-material security. If the cost programme delivers, CLSA expects VAML to move into the first decile of the global cost curve, which would protect it in bad years. It does not let it earn more than the cycle allows.' },
  ],
};

module.exports = { smelting, balco, integration, moat };
