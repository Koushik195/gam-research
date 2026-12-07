// Balrampur report, part 6: glossary and statement notes.
const X = require('./BALRAMCHIN.ctx2');
const { pc1, SET_EV, SET_PE } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Sugar season (SS) vs financial year', 'Season = October-September (crushing November-April); financial year = April-March. FY27 sells half of the 2025-26 crop and half of the 2026-27 crop'],
      ['Lakh quintal (lac qtl)', '100,000 quintals = 10,000 tonnes. Balrampur crushes ~1,030 lakh qtl (10.3 million tonnes) of cane and sells ~100 lakh qtl (1 million tonnes) of sugar'],
      ['TCD / KLPD / BL', 'Tonnes of cane crushed a day; kilolitres of alcohol a day; bulk litres'],
      ['SAP / FRP', 'State advised price (UP\'s cane price, ₹400/qtl for 2025-26) / the Centre\'s fair and remunerative price (₹365/qtl for 2026-27 at 10.25% recovery); UP mills pay the higher SAP'],
      ['Recovery (gross / net)', 'Kilos of sugar per 100 kilos of cane; gross = before cane or molasses is diverted to ethanol (11.23% FY26), net = after (9.28%)'],
      ['Sacrifice / diversion', 'Sugar given up when cane juice (syrup) or B-heavy molasses goes to ethanol instead of the sugar pan'],
      ['B-heavy / C-heavy molasses', 'Molasses left after the second (B) or final (C) sugar extraction; B-heavy still carries sugar and yields more ethanol; C-heavy is the normal by-product'],
      ['MSP (sugar)', 'Minimum selling price of white sugar set by the Centre: ₹31/kg since February 2019'],
      ['Release quota', 'The monthly quantity each mill may sell in the domestic market, set by the Centre'],
      ['TRQ', 'Tariff-rate quota: imports allowed at a lower (here nil) duty up to a set quantity (10 LMT of raw sugar, Aug-2026)'],
      ['EBP / ESY', 'Ethanol Blended Petrol programme; ethanol supply year (November-October)'],
      ['ENA / DDGS', 'Extra neutral alcohol (potable spirits); distillers\' dried grains with solubles (animal feed from grain distilling)'],
      ['Co-generation', 'Burning bagasse (cane fibre) to make steam and power for the mill, with surplus power sold to the grid'],
      ['PLA (polylactic acid)', 'A compostable plastic made by fermenting sugar into lactic acid and polymerising it; used in packaging, films, straws, cutlery, bottles'],
      ['Lacto-gypsum', 'Gypsum by-product of lactic acid production; Balrampur plans to make gypsum boards from it'],
      ['GCM (gross capacity utilisation multiple)', 'Condition for the UP capital subsidy: at least 40% utilisation in year one and 75% after'],
      ['Transfer price', 'The internal price at which the sugar division sells molasses, syrup, bagasse and power to the distillery (and sugar to PLA)'],
      ['Deemed disposal gain', 'A gain booked when an associate (Auxilo) issues shares to others at a higher price, diluting the holding'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt) divided by EBITDA; the forward version uses the next full year\'s EBITDA'],
      ['Sector factor', `How far the sugar set's trailing multiples at the as-of date sit from their own five-year medians (${pc1(SET_EV)} on EV/EBITDA, ${pc1(SET_PE)} on P/E for the widened set)`],
      ['Sep-28E', 'Half of FY28E and half of FY29E: the forward earnings a buyer looks at in September 2027, the end of our 12-month horizon'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY17': '+26% (₹3,460 cr); EBITDA ₹903 cr, a 26% margin.',
  'pat@FY16': 'Includes exceptional charges of ₹137 cr after tax (Screener).',
  'pat@FY17': '₹593 cr, the highest in the history shown.',
  'pat@FY18': '−61%: EBITDA margin fell from 26% to 10%.',
  'sales@FY20': '+11%: sugar sold 120.5 lakh qtl (115.3), alcohol 11.9 cr litres (11.1).',
  'sales@FY21': '+1%: distillery +49% (16.5 cr litres), sugar volume −6%.',
  'ebitda@FY23': '−26%: net recovery fell to 9.43% (10.27%) as more cane went to ethanol; sugar sold 90.4 lakh qtl (102.6); distillery PBIT −32%.',
  'pat@FY23': '−39%: lower EBITDA and higher depreciation after the distillery expansion.',
  'sales@FY24': '+20%: distillery 27.1 cr litres (Maizapur), sugar realisation ₹38/kg.',
  'otherIncome@FY24': 'Includes ~₹140 cr of exceptional gains linked to the Auxilo Finserve stake (Screener).',
  'pat@FY24': '₹534 cr incl. ~₹101 cr of after-tax exceptional gains; ₹433 cr before them.',
  'sales@FY25': '−3%: distillery litres down to 23.4 cr (27.1), sugar volume flat at 94.2 lakh qtl.',
  'otherIncome@FY25': 'Incl. ₹56.7 cr gain on deemed disposal of Auxilo shares.',
  'sales@FY26': '+16%: sugar +12% (volume +7%, realisation +4%), distillery +20%.',
  'ebitdaMargin@FY26': 'Cane price raised ₹370 → ₹400/qtl; ethanol prices for sugar routes unchanged for a third year.',
  'eps@FY26': 'Pro forma on 21.13 cr shares after the June-2026 preferential issue; reported ₹18.74.',
  'capex@FY26': '₹949 cr: PLA additions of ₹1,647 cr incl. capital creditors and capitalised interest.',
  'sales@FY27E': 'Sugar at ₹45.5/kg (FY26 ₹40.73); PLA from Jan-2027 (8,000 t).',
  'ebitda@FY27E': 'Sugar EBITDA ~₹8.5/kg vs ₹6.2 in FY26; distillery ₹10.8/litre; PLA start-up loss.',
  'dep@FY27E': 'Includes ~₹50 cr of engine timing (capex depreciated from the start of the year); PLA from Dec-2026.',
  'eps@FY28E': 'Peak year: full PLA year (55% utilisation) and sugar ~₹7.4/kg.',
  'ebitda@FY29E': 'Sugar margin back to ~₹5.3/kg as the cane price catches up; PLA 27% margin at 77.5% utilisation.',
  'sales@Q1FY27': 'Revenue +6%: sugar ₹41.55/kg (₹40.63), alcohol 8.38 cr litres (7.14).', 'pat@Q1FY27': '−14%: off-season; MTM losses ₹11.6 cr; PLA start-up loss ₹9.8 cr; lower tax.', 'ebitda@Q2FY25': 'Off-season quarter: 3.8% margin.',
};

module.exports = { glossary, statementNotes };
