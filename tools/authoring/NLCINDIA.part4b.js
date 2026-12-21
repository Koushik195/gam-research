// NLC India report, part 4b: honest summary and risks, how we would act, glossary, statement notes.
const X = require('./NLCINDIA.ctx');
const { F, n0, n1, n2, price, eps, rating, buyBelow, sellAbove, SENSV, NIRLSENS, PESENS, medTp, S0, SH, AS, EPS26ADJ, HPB, HPB_RR, CAP, TRF, GEN, L26, REP, coreImplied, coreForHold } = X;
const { ruleText } = require('../../src/ratings');
const pt = F.sales[1] * 0.01 * (1 - AS.taxRate[1] / 100) / SH; // 1 pt of FY28E EBITDA margin, Rs per share after tax and minorities
const ur = TRF.underRecovery.FY26 * (1 - AS.taxRate[0] / 100) / SH, step = S0.core * 0.05;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a resource business with a regulated return, priced on earnings that were mostly one-offs; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's largest lignite miner with pit-head plants, ${n0(CAP.thermalMw.groupJun26)} MW of thermal capacity now that Ghatampur is complete, ${CAP.miningMtpa.total} MTPA of mines including low-cost Odisha coal with a merchant surplus, and a renewables subsidiary heading for a listing. Against that: old Neyveli units that lose ~₹${n0(TRF.underRecovery.FY26)} cr of fixed charges a year, states that surrendered ${n0(GEN.surrenderMu.group.FY26)} MU in FY26, a Ghatampur tariff still on an interim order, and a ₹1 lakh cr capex plan that the DCF says will not earn more than its cost.` },
    { callout: `**What you are paying:** ₹${n2(price)} is ${n1(price / eps[1])}x our FY28E EPS and ${n2(price / X.bvSep28)}x our Sep-28E book; the core is priced at ${n2(coreImplied)}x against our ${n2(S0.mult)}x. The FY26 reported EPS of ₹${n2(REP[2026])} that makes NLC look cheap (${n1(price / REP[2026])}x) was ~60% one-offs: before them it was ~₹${n2(EPS26ADJ)} (${n1(price / EPS26ADJ)}x). The street's ₹385-400 targets came before the Q1FY27 tariff cut and lean on reported earnings.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Under-recovery near zero, as guided (TPS-II Expansion unit 2 modified)', 'Medium', `Quarterly under-recovery; worth ~₹${n2(ur)} of EPS a year if it goes to zero`],
      ['CERC final tariff for Ghatampur at the 90% billed or more', 'Medium', 'The interim-order shortfall (₹135 cr in Q1FY27) reversed'],
      ['2024-29 tariff orders for Neyveli and the mines', 'Medium-high', 'Regulatory income becomes billed revenue; possible one-off arrears'],
      ['NIRL listing at a high multiple', 'Medium', `A listed price would replace our ${S0.em}x; each 1x is ~₹${n1(X.NR.ebitda / SH)} a share`],
      ['Faster delivery of solar and Talabira TPP', 'Low-medium', 'Gujarat 600 MW, CPSU 200 MW; Talabira physical progress'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['DISCOMs keep surrendering lignite power; old units stay unavailable', 'High', `Each ₹100 cr of lost fixed charges is ~₹${n2(100 * (1 - AS.taxRate[0] / 100) / SH)} of EPS`],
      ['CERC trims Ghatampur\'s cost (₹23,267 cr claimed) or the Neyveli tariffs', 'Medium', 'Lower regulated equity and fixed charges; possible write-downs'],
      ['E-auction coal prices fall further', 'Medium', 'Merchant coal (~16 MT available in FY27) is the most cyclical profit line'],
      ['Capex overruns and delays (Talabira TPP, TPS-II expansion)', 'Medium-high', 'Debt rises before earnings; interest capitalised only until commissioning'],
      ['More government stake sales', 'Medium', `${X.PROF.goiStakePct.Jun26}% held; sales down to 51% would put ~18% of the company on the market`],
      ['Margin below our path', 'Medium', `Each 1 pt of FY28E EBITDA margin is ~₹${n2(pt)} of EPS`],
      ['Upside risk: the market keeps paying the post-2023 multiple', 'Medium', `The core at ${n2(coreForHold)}x would make it a HOLD; at the last six months' multiple (${SENSV[2].m}) the value is ₹${n0(SENSV[2].v)}`],
    ], source: 'GAM Research. Per-share effects after tax and minorities at our FY27E-FY28E rates.' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a SELL above ~₹${n0(sellAbove)}; it closed at ₹${n2(price)} on 30-Sep-2026.`,
      `**Close to the line?** No: each 0.05x on the core is ~₹${n1(step)} a share, and it would take ${n2(coreForHold)}x to reach a HOLD at this price. Every sensitivity in the table stays a SELL except the last-six-months multiple (${SENSV[2].m}, ₹${n0(SENSV[2].v)}) gives a HOLD.`,
      '**What would change our mind:** evidence that the Neyveli under-recovery has gone, a final Ghatampur tariff at or above what it bills, and a NIRL listing at a strong multiple would together lift our value towards our bull case ({{scen.bull.tp|inr}}); a fall to below ~₹190 would make it a BUY on our numbers.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'FY26 EPS before one-offs', v: `₹${n2(EPS26ADJ)}`, d: `reported ₹${n2(REP[2026])}` },
      { k: 'Fixed charges lost, FY26', v: `₹${n0(TRF.underRecovery.FY26)} cr`, d: 'old Neyveli units below their norms' },
      { k: 'Capex plan to FY30', v: `₹${(X.CX.planToFY30 / 1e5).toFixed(2)} lakh cr`, d: `₹${n0(X.CX.companyCr.FY26)} cr spent in FY26` },
      { k: 'Our core multiple', v: `${n2(S0.mult)}x`, d: `own median ${n2(HPB.med)}x; post-2023 ${n2(HPB_RR.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['CERC', 'Central Electricity Regulatory Commission: sets tariffs for central generators and their integrated mines in five-year periods (now 2024-29).'],
      ['Annual fixed charge', 'The yearly amount CERC allows a plant to recover: return on equity, interest, depreciation, operating costs and working capital.'],
      ['Regulated equity', 'The equity part (up to 30%) of a plant\'s or mine\'s approved cost, on which the tariff pays a fixed post-tax return (15.5%).'],
      ['PAF / PLF', 'Plant availability factor: share of the time a plant was ready to run (what NLC is paid on). Plant load factor: share of its capacity it actually produced (what the states took).'],
      ['Under-recovery', 'Fixed charges lost because a plant\'s availability was below the CERC norm.'],
      ['Surrender', 'Power a state declines to schedule from a plant; the fixed charge is still paid if the plant is available.'],
      ['Lignite', 'Brown coal: low energy, high moisture, uneconomic to transport, so burned at the mine mouth.'],
      ['Integrated mine', 'A mine CERC treats as part of the power station it feeds, with its own regulated lignite price.'],
      ['E-auction', 'Coal sold to the highest bidder on an exchange-like platform rather than under long-term linkage.'],
      ['Regulatory deferral account', 'Income or costs CERC rules let NLC recover from, or return to, customers later; shown below profit before tax.'],
      ['NTPL / NUPPL / NIRL', 'NLC Tamil Nadu Power (Tuticorin, 89%), Neyveli Uttar Pradesh Power (Ghatampur, 51%), NLC India Renewables (100%).'],
      ['Minorities', 'The partners\' share of profit in subsidiaries NLC does not fully own (UPRVUNL in NUPPL, TNPGCL in NTPL).'],
      ['Offer for sale (OFS)', 'The government selling part of its stake through the stock exchange.'],
      ['Sep-28E book', 'Half of Mar-28E plus half of Mar-29E book value per share: the book the market will look at in September 2027.'],
      ['Sector factor', 'How far the listed power peers trade above or below their own five-year median multiple; applied to NLC\'s own median.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY26': '+14%: Ghatampur units 1-2 (NUPPL revenue ₹3,350 cr vs ₹701 cr) and more coal, against power surrender at Neyveli.',
  'sales@FY27E': 'Ghatampur units 2-3 all year; Pachwara\'s first coal; NUPPL interim-tariff cut.',
  'sales@FY28E': 'No new thermal unit; growth from solar (NIRL) and mining.',
  'ebitdaMargin@FY27E': 'About half of the guided cut in fixed-cost under-recovery (₹865 cr in FY26).',
  'dep@FY26': '+26%: Ghatampur units 1-2 capitalised.',
  'dep@FY27E': 'Engine workaround: one rate on gross block books ~₹260 cr less than our plant build in FY27E and ~₹400 cr more in FY29E (forecasts chapter).',
  'interest@FY27E': 'Ghatampur\'s interest no longer capitalised (Q1FY27 ₹382 cr vs ₹299 cr).',
  'otherIncome@FY26': `Includes ₹${n0(L26.rda)} cr of net regulatory-deferral income and ~₹632 cr of one-off other income (Screener basis ₹1,917 cr).`,
  'otherIncome@FY27E': 'Recurring parts only; no regulatory-deferral income forecast.',
  'pat@FY26': `+34% reported; ~₹1,436 cr before regulatory income, one-off other income and the ₹956 cr deferred-tax credit.`,
  'pat@FY27E': 'Below FY26 reported because FY26 had one-offs; ~+34% on FY26 before one-offs.',
  'pat@FY29E': 'Falls with the engine\'s depreciation timing and rising minorities; ~flat on our plant-by-plant depreciation.',
  'eps@FY26': `₹${n2(REP[2026])} reported; ₹${n2(EPS26ADJ)} before one-offs (our P/E basis).`,
  'sales@Q1FY27': '+23% YoY: Ghatampur units 1-2 (unit 3 from 13-Jun); ₹135 cr interim-tariff cut.',
  'pat@Q4FY26': 'Includes ₹648 cr of regulatory-deferral income (Q4FY26 segment table).',
  'pat@Q1FY27': 'Ghatampur interim-tariff cut (minority loss ₹48 cr); higher depreciation and interest.',
};

module.exports = { risks, glossary, statementNotes };
