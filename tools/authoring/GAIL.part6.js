// GAIL report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./GAIL.ctx');
const { F, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, sh, listedMv, ruleText, sectorMv } = X;
const perK = v => n1(v * MULT.base / sh); // ₹ a share per ₹v cr of Sep-28E EBITDA

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good pipeline business with volatile add-ons, priced for street earnings in a de-rated sector; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** ~65% of India's gas pipelines (a regulated ~₹8,500-9,000 cr EBITDA annuity), the largest LNG book, a loss-prone petrochemical plant, LPG units that follow the oil price, and stakes worth ₹${n0(listedMv)} cr at market, controlled by a 51.5% state owner. EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers.` },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E core EBITDA (after taking out the stakes at market less 20% and unlisted at book). GAIL's own median is ${n1(OWN.med)}x, and gas stocks trade ${Math.abs(sectorMv).toFixed(1)}% below their five-year EV/EBITDA medians. Our ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr) gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The street (median ₹${n0(medTp)}) pays 6.7-7.6x on EBITDA ~10% above ours.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(sellAbove)} (HOLD on our rule) or ~₹${n0(buyBelow)} (BUY)`, 'Medium', `The stock would have to fall ~${Math.round((1 - sellAbove / price) * 100)}% for HOLD`],
      ['PNGRB grants the +₹15/mmBtu review', 'Medium', `Up to ~₹2,500 cr of EBITDA a year (₹${perK(2500)} a share at ${MULT.base}x)`],
      ['Transmission volumes reach 130 mmscmd+ by FY28', 'Medium', 'MNJPL/Jharsuguda offtake, CGD and fertiliser demand, LNG prices'],
      ['Marketing holds ~₹6,000 cr EBITDA after crude normalises', 'Low-Medium', 'Q2-Q3FY27 segment EBIT; Henry Hub-Brent spread'],
      ['Gas sector re-rates to its five-year medians', 'Medium', `Bull multiple ${MULT.bull}x gives {{scen.bull.tp|inr}}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Brent falls fast: the 9-month JCC lag turns into a loss and cross-index margins shrink', 'Medium', `Each ₹500 cr of marketing EBITDA ≈ ₹${perK(500)} a share`],
      ['LNG stays costly: volumes stall near 120 mmscmd', 'Medium', 'Transmission flat; MNJPL under-used'],
      ['Pata and PDH-PP lose money (Chinese polymer capacity)', 'Medium-High', '₹11,256 cr PDH-PP at thin margins; FY26 petchem EBITDA −₹1,008 cr'],
      ['Higher system-use-gas cost (3-year sourcing rule)', 'Medium', 'Each 1 point of transmission margin ≈ ₹130 cr of EBITDA'],
      ['State-directed investments (urea plants ~₹21,000 cr, coal gasification)', 'Medium', 'Low-return capital; more debt'],
      ['Listed stakes fall (IGL, MGL hit by APM gas cuts; ONGC by crude)', 'Medium', `Each 10% ≈ ₹${n1(listedMv * 0.1 * 0.8 / sh)} a share`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would move to HOLD if the price fell below ~₹${n0(sellAbove)}**, and to BUY below ~₹${n0(buyBelow)}, on today's numbers.`,
      `**This is a multiple call as much as an earnings call.** Each 0.5x on the EV/EBITDA multiple is ~₹${n0(0.5 * ebSep / sh)} a share; at the bull multiple (${MULT.bull}x, no sector move) with bull earnings we get {{scen.bull.tp|inr}}, still close to the price.`,
      '**What would change our mind:** a tariff review award, two quarters of transmission volume above 128 mmscmd, or marketing profit that holds up after crude falls.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Share of India\'s gas pipelines', v: '~65%', d: 'regulated tariff ₹65.69/mmBtu' },
      { k: 'Transmission volume', v: '122 mmscmd', d: '127 in FY25; ~123 guided for FY27' },
      { k: 'Q1FY27 marketing EBIT', v: '₹3,481 cr', d: '77% of the full-year guidance' },
      { k: 'Price ÷ FY28E core EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['mmscmd', 'Million standard cubic metres of gas a day.'],
      ['mmBtu', 'Million British thermal units: the unit gas and LNG are priced in.'],
      ['mmtpa', 'Million tonnes a year (LNG contracts, plant capacity).'],
      ['PNGRB', 'Petroleum and Natural Gas Regulatory Board: sets pipeline tariffs and authorises pipelines and city-gas areas.'],
      ['Unified tariff', 'One zonal tariff for GAIL\'s connected pipeline network, set to earn a regulated return on capital.'],
      ['RLNG', 'Re-gasified LNG: imported LNG turned back into gas at a terminal.'],
      ['Henry Hub (HH)', 'The US gas price benchmark; GAIL\'s US LNG is priced on it.'],
      ['JCC / Brent-linked', 'LNG priced as a percentage of an oil price (Japan crude cocktail or Brent), often averaged over months with a lag.'],
      ['Cross-index sale', 'Buying on one index (Henry Hub) and selling on another (Brent): the margin is the gap.'],
      ['APM gas', 'Gas from old domestic fields at a government-set, capped price.'],
      ['System-use gas', 'Gas burned to run compressors and lost in pipelines; a cost of the transmission business.'],
      ['CGD', 'City gas distribution: CNG for vehicles and piped gas (PNG) for homes and industry.'],
      ['LHC', 'Liquid hydrocarbons: propane, pentane and naphtha extracted from gas.'],
      ['PDH-PP', 'Propane dehydrogenation to polypropylene: GAIL\'s 500 KTA plant at Usar.'],
      ['Core EV/EBITDA', 'Market value plus debt, less cash, less the listed stakes (at market less 20%) and unlisted investments (at book), divided by EBITDA before other income.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['SOTP', 'Sum of the parts: each business and stake valued separately, less net debt.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity (~10.8% here).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitda@FY21': 'Covid year; marketing lost money (EBITDA −₹599 cr).',
  'sales@FY22': '+62%: gas prices recovered.',
  'ebitda@FY22': 'Record: marketing ₹5,121 cr, petchem ₹1,730 cr, LHC ₹2,984 cr.',
  'ebitda@FY23': 'LNG shock: a supplier stopped cargoes, spot LNG and system-use gas spiked; transmission EBITDA ₹3,119 cr; petchem loss.',
  'sales@FY23': '+57%: LNG prices, not volumes.',
  'ebitda@FY24': 'Tariff revision (Apr-2023) and cheaper LNG: transmission ₹6,162 cr, marketing ₹6,756 cr.',
  'otherIncome@FY25': 'Includes the ₹2,440 cr LNG-supplier settlement (exceptional).',
  'pat@FY25': '₹11,312 cr; ₹9,486 cr before the settlement.',
  'ebitda@FY26': 'Marketing ₹4,075 cr (incl. a ₹675 cr provision), petchem −₹1,008 cr; interim tariff from Jan-2026.',
  'dep@FY26': 'Pipeline life 30 → 40 years from Q4FY26 (−₹664 cr).',
  'pat@Q4FY26': '₹1,262 cr: Qatar force majeure; marketing EBIT −₹151 cr.',
  'ebitda@Q1FY27': '₹6,376 cr: marketing EBIT ₹3,481 cr on the JCC lag and Henry Hub spread; LHC ₹802 cr.',
  'ebitda@FY27E': 'GAM: Q1 gains partly reverse; marketing ₹6,000 cr for the year.',
  'ebitda@FY28E': 'GAM: crude ~US$70; marketing ₹5,200 cr; transmission 127 mmscmd.',
  'interest@FY28E': 'GAM: PDH-PP loan interest expensed from commissioning.',
};

module.exports = { risks, glossary, statementNotes };
