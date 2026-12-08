// EID Parry report, part B-3: sugar industry and policy, the tailwind test, and the sugar/distillery/cogen chapter.
const X = require('./EIDPARRY.ctx');
const { SA, SG, Bd, F, n0, n1, ps, sh, DISC, MULT, A26, A25, e28 } = X;
const S = Bd.SUGAR, Q = SG.quarterly;
const perRs = 3.8 * 10 * MULT.base * (1 - DISC.base / 100) / sh; // Rs per EID share for Rs1/kg on sugar (all years)

const industry = {
  id: 'industry', nav: 'Sugar industry & policy', kicker: 'Industry', title: 'Indian sugar: the government sets the cane price, the minimum sugar price, exports and the ethanol price',
  blocks: [
    { p: 'Every important price in Indian sugar is set or capped by the government. The **FRP** (fair and remunerative price) is the minimum mills must pay farmers for cane; it rises almost every year. The **MSP** (minimum selling price) for sugar has been ₹31/kg since 2019, well below market prices, so it no longer binds. **Exports** need a government quota (11 million t in SY2021-22, nil in SY2023-24, ~1 million t since). **Ethanol** from cane juice, B-heavy and C-heavy molasses and grain is bought by the oil companies at administered prices; India reached 20% blending (E20) in 2025, and in SY2025-26 tenders only 28% of ethanol was allocated to sugar-based feedstock (72% to grain), with ~30 lakh t of sugar diverted (35 lakh t in SY2024-25).' },
    { exhibit: { type: 'table', title: 'The policy levers (sugar years, October-September)', head: ['', 'SY22', 'SY23', 'SY24', 'SY25', 'SY26', 'SY27'], rows: [
      ['FRP (₹/t cane, 10.25% recovery)', '2,900', '3,050', '3,150', '3,400', '3,550', '3,650'],
      ['MSP for sugar (₹/kg)', '31', '31', '31', '31', '31', '31 (unchanged so far)'],
      ['Export quota (million t)', '11', '6', 'nil', '1', '~0.8-1.5', '–'],
      ['Sugar diverted to ethanol (lakh t)', '–', '–', '–', '35', '~30', '–'],
    ], source: 'Q4FY26 investor presentation (policy table), Q1FY27 call' } },
    { p: `Two things follow. First, a mill's margin is the gap between a market sugar price that floats and a cane price that only goes up: EID's realisation rose from ₹37.67/kg (FY24) to ₹40.15/kg (FY26) while the FRP rose 13%. Second, ethanol is no longer the growth engine for sugar mills it was in 2019-24: grain distilleries won most of the new allocations and sugar-based ethanol prices have not been raised for two seasons. EID's own alcohol realisation fell to ₹63.49 a litre in Q1FY27 from ₹67.59.` },
    { callout: '**Where we are in the cycle (30-Sep-2026):** ex-mill sugar prices were above ₹45-46/kg in August 2026 (Q1FY27 call), the best in years, as the SY2025-26 crop came in short; management expects some correction once the new crush starts in November. Listed sugar peers traded 33-69% above their five-year EV/EBITDA medians on 30-Sep-2026, so the market is already pricing a good year.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sugar upcycle reach EID? Partly: Karnataka yes, Tamil Nadu no',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Sector tailwind', 'Does it reach EID?', 'Evidence'], wide: [2], rows: [
      ['Higher sugar prices', 'Yes', `~3.8 lakh t sold a year: each ₹1/kg is ~₹38 cr of EBITDA (FY26 sugar EBITDA ₹${n0(A26.sugarEbitda)} cr)`],
      ['Ethanol blending (E20)', 'Partly', '582 KLPD incl. 120 KLPD grain, but prices flat and allocations shifting to grain; alcohol realisation down 6% YoY in Q1FY27'],
      ['Higher FRP (farmer income)', 'No: a cost', '+₹100/t on ~39 lakh t = ~₹39 cr a year; Tamil Nadu adds a state incentive (paid by the state via DBT, no cost to EID)'],
      ['Cogeneration tariffs', 'Small', 'Q1FY27 exports at ₹4.89/unit vs ₹4.43 FY26 average; 140 MW'],
      ['Cane availability', 'Karnataka only', 'Karnataka crush +19% in FY26 at 12.1% recovery; Tamil Nadu -15%, Andhra Pradesh -36%, both below 9% recovery; TN/AP flat to -5% in SY26-27'],
    ], source: 'Q4FY26 deck, Q1FY27 deck and call, GAM Research' } },
    { callout: `**Verdict:** the price tailwind is real and is the main reason our sugar EBITDA rises from ₹${n0(A26.sugarEbitda)} cr (FY26) to ₹${n0(F.seg.sugar.adjEbitda[0])} cr in FY27E and ₹${n0(e28)} cr on Sep-28E. But it lands on a business where a third of capacity sits in cane-short Tamil Nadu and Andhra Pradesh, so EID captures less of the upcycle than Uttar Pradesh or Maharashtra peers.` },
  ],
};

const sugar = {
  id: 'sugar', nav: 'Sugar, distillery & cogen', kicker: 'Segment', title: 'Sugar, distillery and cogeneration: from ₹289 cr of EBITDA to ₹54 cr, recovering to ~₹200 cr',
  blocks: [
    { p: `The three segments share cane, so we value them together. External revenue was ₹${n0(A26.sugarRev)} cr in FY26 (sugar ₹1,252 cr, alcohol ₹1,151 cr, power ₹77 cr) and EBITDA ₹${n0(A26.sugarEbitda)} cr (segment result -₹72 cr plus ₹167 cr of depreciation): sugar lost ₹11 cr at the PBIT level, cogeneration ₹47 cr and distillery ₹14 cr. In FY25 the three lost ₹107 cr (EBITDA ₹${n0(A25.sugarEbitda)} cr). In FY22-23 they earned ₹232-289 cr of EBITDA.` },
    { pair: [
      { type: 'column', title: 'Segment results (PBIT) by business', unit: '₹ crore', x: SA.map(a => a.fy), series: [{ name: 'Sugar', values: SA.map(a => a.sugarOnlyPbit), fmt: 'num' }, { name: 'Cogeneration', values: SA.map(a => a.cogenPbit), fmt: 'num' }, { name: 'Distillery', values: SA.map(a => a.distPbit), fmt: 'num' }], labels: 'none', source: 'FY25 investor presentation, AR FY26 note 46 (FY21-23 sugar includes consumer products)' },
      { type: 'column', title: 'Q1 is the off-season: losses in both years', unit: '₹ crore, segment result', x: ['Sugar', 'Cogeneration', 'Distillery', 'Consumer products'], series: [{ name: 'Q1FY26', values: [Q[0].sugarOnlyPbit, Q[0].cogenPbit, Q[0].distPbit, Q[0].cpdPbit], fmt: 'num' }, { name: 'Q1FY27', values: [Q[1].sugarOnlyPbit, Q[1].cogenPbit, Q[1].distPbit, Q[1].cpdPbit], fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation' },
    ] },
    { exhibit: { type: 'table', title: 'Our EBITDA bridge (₹ crore)', head: ['', 'FY27E', 'FY28E', 'FY29E', 'Driver'], wide: [4], rows: [
      ['Starting EBITDA', n0(A26.sugarEbitda), n0(S[0].e), n0(S[1].e), 'FY26 actual, then previous year'],
      ['Sugar price', n0(S[0].dPrice), n0(S[1].dPrice), n0(S[2].dPrice), `₹${Bd.D.price.join(' / ')}/kg vs ₹40.15 (FY26) on ~3.8 lakh t sold`],
      ['FRP (cane cost)', n0(S[0].frp), n0(S[1].frp), n0(S[2].frp), '+₹100/t each season; SY26-27 ₹3,650/t'],
      ['Alcohol price and volume', n0(S[0].dAlcP + S[0].dAlcV), n0(S[1].dAlcP + S[1].dAlcV), n0(S[2].dAlcP + S[2].dAlcV), `₹${Bd.D.alcP.join(' / ')} a litre on ${Bd.D.alc.join(' / ')} lakh litres`],
      ['Cane crushed', n0(S[0].dCrush), n0(S[1].dCrush), n0(S[2].dCrush), `${Bd.D.crush.join(' / ')} lakh t (FY26 38.84) at ~₹300/t contribution`],
      ['Power tariff, fixed costs, Q1 shortfall', n0(S[0].dTariff + S[0].fixed + S[0].q1Miss), n0(S[1].fixed), n0(S[2].fixed), 'Cash fixed costs ₹70 cr vs ₹79 cr in Q1; VSS; jaggery plant (Q3FY27); Q1FY27 ~₹19 cr below Q1FY26'],
      { hl: true, cells: ['**EBITDA**', `**${n0(S[0].e)}**`, `**${n0(S[1].e)}**`, `**${n0(S[2].e)}**`, `margin ${S.map(s => n1(s.margin) + '%').join(' / ')} on revenue ₹${S.map(s => n0(s.rev)).join(' / ')} cr`] },
    ], source: 'GAM Research (tools/authoring/EIDPARRY.build.js); FY26 base from AR FY26 and Q4FY26 deck' } },
    { p: `What could go wrong: Tamil Nadu cane. TN crush fell to 10.5 lakh t in FY26 (12.4 lakh t a year earlier) at 8.5% recovery against 12.1% in Karnataka; the TN/AP mills (Nellikuppam, Pugalur, Sankili) are half-empty, which is why ₹138 cr of plant at Nellikuppam, Sankili and the Sivaganga distillery was impaired in FY26 and a voluntary separation scheme is running. Each ₹1/kg on the sugar price for all three years is ~₹${n0(perRs)} a share on our target.` },
    { callout: `**Verdict:** a mid-cycle ~₹200 cr EBITDA business on ~₹2,600 cr of revenue (7-8% margin), below its FY22-23 level because of Tamil Nadu. Our Sep-28E EBITDA of ₹${n0(e28)} cr is roughly the FY22 level, not the FY23 peak.` },
  ],
};
module.exports = { industry, tailwind, sugar };
