// Castrol India report, part 6: glossary and statement notes (keys = statement row @ year; quarterly keys Q#CY##, §7d).
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Lubricant', 'Oil or grease that reduces friction and wear: engine oil, gear and transmission oil, hydraulic oil, grease, coolant'],
      ['Base oil (Group I / II / III)', 'The refined oil that makes up 80-90% of a lubricant; Group III is the most refined and is used for synthetic and semi-synthetic oils'],
      ['Additives', 'Chemical packages (detergents, anti-wear agents, viscosity modifiers) blended into base oil; bought from Infineum, Chevron Oronite, Lubrizol and Afton'],
      ['Synthetic / 0W-5W grades', 'Higher-performance, lower-viscosity oils for modern engines; more value per litre and longer drain intervals'],
      ['Vehicle parc', 'The number of vehicles in use (not new sales); engine-oil demand follows the parc and kilometres driven'],
      ['Drain interval', 'Distance or time between oil changes; longer intervals mean fewer litres per vehicle'],
      ['B2C / B2B', 'Branded retail and workshop sales to vehicle owners and mechanics / sales to vehicle makers (factory fill), fleets and industry'],
      ['Realisation / revenue per litre', 'Revenue divided by litres sold; moves with price increases and mix'],
      ['Royalty', 'Fee Castrol India pays Castrol Limited (UK) for the brands and formulations (2.3% of revenue in CY25)'],
      ['Open offer (SEBI SAST)', 'Offer an acquirer of control must make to public shareholders; here an indirect offer because control changes at the parent level'],
      ['PA / DPS', 'Public announcement (24-Dec-2025) / detailed public statement, published after the global deal completes'],
      ['Regulation 8(12)', 'For indirect acquisitions not "predominant", the offer price rises by 10% a year from the contract date to the DPS date'],
      ['Forward P/E', 'Share price ÷ EPS of the next full calendar year'],
      ['Sector factor', 'The median move of a peer group\'s trailing P/E at the as-of date vs its five-year median; applied to the stock\'s own forward median'],
      ['Sep-28E EPS', '¼ CY27E + ¾ CY28E: the 12 months a buyer looks at in Sep-2027, our target date'],
      ['CY / Q#CY', 'Calendar year (Castrol\'s financial year) / calendar quarter: Q2CY26 = Apr-Jun 2026'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@CY20': '−23%: COVID lockdowns; volume −19% (166 million litres).',
  'ebitdaMargin@CY20': '27.2%: lower volume; base oil was cheap.',
  'sales@CY21': '+40%: volume recovery (+24%) and price rises as base oil doubled.',
  'ebitdaMargin@CY21': '25.5%: base-oil inflation outran pricing.',
  'sales@CY22': '+14%: realisation +12% (price) after the Russia-Ukraine shock; volume +2%.',
  'ebitdaMargin@CY22': '23.3%: the low point before 2026; gross margin 47.6%.',
  'otherIncome@CY22': 'Includes interest on deposits as rates rose; Ki Mobility stake bought for ₹325 cr.',
  'sales@CY24': '+6%: volume +6%, flat realisation.',
  'eps@CY24': '₹9.37; DPS ₹13.00 incl. ₹4.50 special for Castrol\'s 125th year (payout 139%).',
  'otherIncome@CY25': '₹45 cr on Screener (₹67.43 cr less the ₹22.53 cr Labour Codes charge); treasury income ₹58.63 cr.',
  'pat@CY25': '₹949.93 cr; ₹966.79 cr before the after-tax Labour Codes charge.',
  'cfo@CY25': '₹1,090 cr; dividends paid ₹1,286 cr (CY24 final with the special plus CY25 interim).',
  'sales@CY26E': '+15.5%: H1 actual ₹3,417 cr (+17%) + H2 +14% (volume +4%, realisation +10%).',
  'ebitdaMargin@CY26E': 'H1 24.1% (Q2 26.4% on low-cost inventory) and H2 ~20.8% as replacement costs come through.',
  'sales@CY27E': '+6%: volume +5%, realisation +1%.',
  'ebitdaMargin@CY28E': '23.0%: operating leverage and synthetics mix.',
  'sales@Q4CY25': '+6%: volume +8% (~64 million litres).',
  'otherIncome@Q4CY25': 'Negative: Screener nets the ₹22.53 cr Labour Codes charge into other income.',
  'ebitda@Q1CY26': 'Margin 21.3%: rupee −7% YoY, one-time employee costs; one price rise at quarter-end.',
  'sales@Q2CY26': '+25%: second, low-double-digit price rise; volume >5%; realisation ~+17%.',
  'pat@Q2CY26': '+43%: margin 26.4% on inventory bought before base oil spiked; management flagged higher costs in Q3.',
};

module.exports = { glossary, statementNotes };
