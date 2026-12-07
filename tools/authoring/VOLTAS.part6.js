// Voltas report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./VOLTAS.ctx');
const { F, A, b, n0, n1, n2, price, MULT, ALT, HB, rating, buyBelow, sellAbove, medTp, epsSep, Q1, sectorDr, pc1 } = X;
const tpRep = n0(Math.round(ALT.reported * epsSep.base / 5) * 5);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the leader at a low, ${rating} on the house rule, with one big caveat`,
  blocks: [
    { callout: `**What you are buying:** India's largest room-AC brand, gaining share again (17.3% in Apr-Jun 2026), with its own plants, a Tata parent, net cash and investments of ~₹2,550 cr, a projects business that is clean for now and a small, high-margin engineering arm. You also buy Voltbek, which loses ~₹130 cr a year for Voltas, and a history of thin AC margins: 3.2% in FY26, 5.3% at the Q1FY27 peak.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(X.fwdNow)}x FY28E EPS, after a ~31% fall from the 52-week high. Since Apr-2021, outside trough years and before exceptional items, the market has paid a median ${n1(HB.med)}x forward; listed appliance and electrical peers now trade ${pc1(sectorDr)} below their own five-year medians. That gives ${MULT.base}x and {{dcf.tp|inr}}. If one treats FY23 as reported, the same rule gives ${ALT.reported}x and ₹${tpRep}: roughly today's price. **How we would act:** the rule says ${rating} below ~₹${n0(buyBelow)}; we would want the Q2FY27 room-AC margin to confirm the recovery before leaning on the top of that range.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['UCP margin above 6% in a normal summer', 'Medium', 'Q4FY27 and Q1FY28 against 5.0% and 5.3%; each point of FY28E UCP margin is ~₹3 of EPS'],
      ['Voltbek EBITDA breakeven', 'Medium-low', 'Quarterly JV share below −₹25 cr; Voltbek market share above 10%'],
      ['International orders resume without losses', 'Medium', 'EMPS order book growth; margin at 6%+'],
      ['Compressor JV on time', 'Medium', 'Definitive agreement, investment size, production by early 2028'],
      ['Price', '–', `Above ~₹${n0(buyBelow)} the rule gives HOLD; above ~₹${n0(sellAbove)}, SELL`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A cool or early-monsoon summer (as in FY26)', 'Medium', 'Bear case {{scen.bear.tp|inr}}: UCP growth 6 points lower and margin 1.3 points lower each year'],
      ['Price war in room ACs (LG, Daikin, new contract-made brands)', 'High', 'Share without margin; management has said share comes first'],
      ['Middle East projects: delays, terminations, encashed guarantees', 'Medium', 'FY23-FY24 cost ₹572 cr; EMPS revenue already −27% in Q1FY27'],
      ['Commodity, rupee and compressor costs', 'Medium', 'Q1FY27 costs +10-12%; most passed on, but not all'],
      ['Voltbek needs more capital', 'Medium', 'Losses of ~₹270 cr a year at 100%; Voltas funds 49%'],
      ['The base multiple rests on 2021-22', 'Certain (method)', `On reported EPS the value is ₹${tpRep}; see the valuation chapter`],
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['UCP', 'Unitary Cooling Products: room and commercial air conditioners, air coolers, commercial refrigeration'],
      ['EMPS', 'Electro-Mechanical Projects & Services: building services (MEP, HVAC), water and electrical projects'],
      ['MEP', 'Mechanical, electrical and plumbing works in buildings and factories'],
      ['RAC', 'Room air conditioner (split or window)'],
      ['Primary / secondary sales', 'Sales from the maker to dealers / from dealers to buyers'],
      ['Voltbek', 'Voltas Beko: Voltas\'s 49:51 home-appliance joint venture with Arçelik of Turkey'],
      ['Equity-accounted', 'Only Voltas\'s share of the JV\'s profit or loss is booked, in one line'],
      ['BEE table change', 'A tightening of the energy-label star ratings that raises the cost of each star level'],
      ['Segment EBIT', 'Segment profit after its own depreciation, as the company reports it'],
      ['Exceptional items', 'Gains or losses the company labels as unusual; we add them back when building multiples'],
      ['Trough year', 'A year whose EPS is a loss or below half the best of the previous three; left out of the multiple history'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s EPS'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own five-year medians on 30-Sep-2026'],
      ['SOTP', 'Sum of the parts: each business valued separately and added up'],
      ['DCF', 'Discounted cash flow: the value today of forecast future cash flows'],
      ['ROE / ROCE', 'Return on equity / return on capital employed'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '+20%: room-AC volumes recovered after Covid; UCP +33%.',
  'otherIncome@FY23': 'Negative: Screener books the ₹243.8 cr exceptional provision on two terminated overseas contracts here.',
  'pat@FY23': '−73%: the overseas provision (no tax credit) and EMPS losses; ₹379 cr before the provision.',
  'sales@FY24': '+31%: UCP +26%, EMPS +53% (large domestic and international jobs).',
  'ebitdaMargin@FY24': '2.7%: EMPS lost ₹328 cr on international projects; UCP held at 8.5%.',
  'capex@FY24': 'Chennai room-AC plant under construction.',
  'sales@FY25': '+23%: heatwave summer; UCP +30%.',
  'pat@FY25': 'Record ₹841 cr: UCP EBIT ₹892 cr, EMPS back in profit.',
  'sales@FY26': '−8%: cool, early-monsoon summer and buyers waiting for the GST cut; UCP −10.5%.',
  'ebitdaMargin@FY26': '3.6%: UCP margin 3.2% (Q2 a loss); share of Voltbek losses ₹134 cr.',
  'pat@FY26': '−55%; includes the ₹26.5 cr Labour Codes charge (₹18 cr after tax).',
  'sales@FY27E': 'UCP +23% on Q1\'s +32%; EMPS −3%.',
  'ebitdaMargin@FY28E': 'UCP margin 6.5%; Voltbek loss share falls to ₹95 cr.',
  'pat@Q2FY26': 'Smallest quarter: UCP EBIT −₹46 cr in the lean season after a weak summer.',
  'sales@Q2FY26': '−10%: UCP −23%.',
  'otherIncome@Q3FY26': 'Net of the ₹26.5 cr Labour Codes charge (Screener books exceptional items here).',
  'sales@Q1FY27': '+19%: RAC volume +45%; EMPS −27% on Middle East delays.',
  'pat@Q1FY27': '+52% to ₹214 cr; other income ₹91 cr and a 22.5% tax rate helped.',
};

module.exports = { risks, glossary, statementNotes };
