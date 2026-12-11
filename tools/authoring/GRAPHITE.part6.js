// Graphite India report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./GRAPHITE.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, b, n0, n1, price, OWN, REP, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, shares, nc27, A26 } = X;
const perCr = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a survivor at the start of an upturn, fairly priced for it; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** one of the few non-Chinese makers of large UHP electrodes, coming out of a seven-year trough (underlying EBITDA ~₹${n0(A26.ebitdaAdj)} cr in FY26), with EBITDA of ₹${F.ebitda.map(n0).join(' / ')} cr and EPS of ₹${F.eps.map(n1).join(' / ')} in FY27-29E on our numbers; ~₹${n0(nc27)} cr of net cash at Sep-27E (~₹${n0(nc27 / shares)} a share); and an anode plan that could change the balance sheet.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers, against the stock's own forward EV/EBITDA median of ${n1(OWN.med)}x outside trough years. Our ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr) plus net cash gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The street median is ₹${n0(medTp)}. **Flag:** on reported EBITDA, without stripping the write-down releases, the house rule gives a ${n1(REP.med)}x median and ~₹${n0(X.atMult(X.half(REP.med * X.k)))}; we think that applies a trough-year multiple to recovered earnings, and show it as a sensitivity.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', `A ~${Math.round((1 - buyBelow / price) * 100)}% fall; between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)} it stays a HOLD`],
      ['Realised prices follow GrafTech\'s 30%+ increase in CY2027 contracts', 'Medium', `+1 pt of FY28E margin ≈ ₹${n0(F.sales[1] / 100)} cr of EBITDA (₹${perCr(F.sales[1] / 100)} a share)`],
      ['Cost programme delivers in FY28 (power, furnaces)', 'Medium', 'EBITDA per tonne above USD900 without price help'],
      ['Anode plan sized cautiously, funded mostly by partners or debt against contracts', 'Medium', 'Board approvals after the pilot plant'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Price increases fade as Chinese supply fills GrafTech\'s gap', 'Medium', 'Our bear case gives {{scen.bear.tp|inr}}'],
      ['US anti-dumping / countervailing duties on Indian electrodes; Brazil case', 'Medium', 'Exports are about a third of volume; management expects 0-5% duty'],
      ['Needle-coke and freight costs rise (Middle East disruption)', 'Medium', 'Squeezes the spread from the cost side'],
      ['Anode capex of ₹34.5 bn at low returns', 'Medium', '~₹177 a share of net cash committed to an unproven business'],
      ['Treasury losses (GrafTech, equities, VC funds)', 'Low-Medium', 'FY26 showed a ₹242 cr quarterly hit'],
      ['Inventory write-downs return if prices fall', 'Medium', 'FY24 took ₹292 cr'],
    ], source: 'GAM Research; AR FY26; Emkay notes' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is a call on prices GIL does not set.** Each 0.5x on the multiple is ~₹${n0(0.5 * ebSep / shares)} a share; each 10% on our EBITDA ~₹${n0(0.1 * ebSep * MULT.base / shares)}.`,
      '**What would change our mind:** realised prices (not announcements) up in the Q3-Q4 FY27 numbers, and an anode plan whose size and funding protect the net cash.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Underlying EBITDA FY26', v: `₹${n0(A26.ebitdaAdj)} cr`, d: `reported ₹${n0(A.ebitda[b])} cr` },
      { k: 'Sep-28E EBITDA', v: `₹${n0(ebSep)} cr`, d: 'Emkay ~₹1,232 cr' },
      { k: 'Net cash, Jun-2026', v: '₹3,939 cr', d: '~₹200 a share' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Graphite electrode', 'A carbon rod that carries electric current into an electric-arc furnace to melt scrap; it is consumed as it works.'],
      ['EAF / BF-BOF', 'Electric-arc furnace (melts scrap or DRI with electricity) / blast furnace and basic oxygen furnace (makes steel from iron ore and coal).'],
      ['UHP', 'Ultra-high power: the large, premium electrodes used in modern high-power furnaces.'],
      ['Needle coke / CPC', 'The main raw material of electrodes, made from oil or coal tar / calcined petroleum coke, a lower-grade carbon input GIL makes itself.'],
      ['Spread', 'Electrode price less needle coke, power and conversion cost: what drives profit.'],
      ['Net realisable value (NRV) write-down', 'Cutting the book value of inventory to the price it can be sold for; released into profit when that stock is sold.'],
      ['Fair value through profit (FVTPL)', 'Investments re-priced to market every quarter, with gains and losses in the P&L.'],
      ['SGAM / anode', 'Synthetic graphite anode material: the negative electrode material of lithium-ion batteries.'],
      ['AD / CVD', 'Anti-dumping / countervailing duty: import taxes on goods sold below fair value or subsidised.'],
      ['Operating EBITDA', 'Revenue less operating costs, before other income, depreciation, interest and tax (= Screener\'s operating profit). The company\'s headline EBITDA adds other income.'],
      ['EV/EBITDA', 'Market value plus debt, less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Trough year', 'A year whose EBITDA (or EPS) is a loss or below half the best of the previous three; left out of the multiple history.'],
      ['DCF', 'Discounted cash flow valuation; discount rate 13.1% here (the cost of equity).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitda@FY18': 'Electrode shortage: prices several times normal.',
  'ebitda@FY19': 'Peak: 64% margin; EPS ₹174.',
  'ebitda@FY20': 'Prices collapsed; operating loss.',
  'ebitda@FY21': 'Second loss year; Covid.',
  'pat@FY21': 'Loss of ₹32 cr despite ₹316 cr of other income.',
  'ebitda@FY22': 'Recovery: 15% margin.',
  'ebitda@FY24': 'Loss after a ₹292 cr inventory write-down.',
  'pat@FY24': 'Includes ₹771 cr after-tax gain on the Bengaluru land sale.',
  'otherIncome@FY24': 'Includes the ₹954 cr land gain (Screener).',
  'ebitda@FY25': 'Includes a ₹215 cr release of the write-down; ~₹38 cr before it.',
  'otherIncome@FY25': 'Fair-value gains ₹336 cr.',
  'ebitda@FY26': 'Includes a ₹66 cr release; ~₹136 cr before it.',
  'otherIncome@FY26': 'After a ₹242 cr loss on GrafTech shares.',
  'ebitda@Q4FY26': 'Includes the ₹242 cr GrafTech fair-value loss (₹103 cr before it).',
  'ebitda@Q1FY27': '17.1% margin at 97% utilisation; ₹23 cr write-down release.',
  'ebitda@FY27E': 'GAM: 15% margin; no write-down entries.',
  'capex@FY27E': 'First 13,000 t phase, renewables, anode pilot.',
};

module.exports = { risks, glossary, statementNotes };
