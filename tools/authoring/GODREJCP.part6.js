// GCPL report, part 6: glossary and statement notes.
const X = require('./GODREJCP.ctx');
const { n1, F, AS, SET_FACTOR, epsCagrFwd } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['FMCG', 'Fast-moving consumer goods: everyday products bought often (soaps, insecticides, hair colour, detergents)'],
      ['HI', 'Household insecticides: mosquito coils, liquid vaporisers, incense sticks, aerosols and creams (Good Knight, HIT)'],
      ['RNF', 'The new liquid-vaporiser molecule GCPL launched in 2024 (Good Knight "6-min RNF")'],
      ['Speedboats', 'GCPL\'s fast-growing new formats in India: Fab liquid detergent, GK incense sticks, air fresheners, Spic toilet cleaner and other scaled innovations'],
      ['GAUM', 'GCPL\'s Africa, USA and Middle East business (the AR segment "Africa including Strength of Nature")'],
      ['Strength of Nature (SON)', 'GCPL\'s US ethnic hair-care subsidiary, defendant in a US class action over hair-relaxer products'],
      ['Hair fashion / dry hair', 'Braids, wigs and hair extensions sold in Africa; "wet hair" = shampoos, conditioners, relaxers'],
      ['UVG', 'Underlying volume growth: volume growth excluding acquisitions'],
      ['Constant currency (CC)', 'Growth with foreign results translated at last year\'s exchange rates, removing currency moves'],
      ['Operating EBITDA margin (company)', 'Regional EBITDA margin after adjusting intra-group royalty, technical fees and business-support charges; differs from the AR segment result'],
      ['Segment result', 'AR segment profit before other income, depreciation, interest income, finance cost and exceptional items (≈ EBITDA)'],
      ['Revenue restatement (EAC opinion)', 'From Q4FY26, payments to retailers for display and visibility are deducted from revenue instead of shown as expenses (ICAI Expert Advisory Committee, Feb-2026); EBITDA unchanged'],
      ['LPG / LABSA / kerosene', 'Crude-oil derivatives: LPG is the propellant in aerosols, kerosene the solvent in insecticides, LABSA the active in detergents'],
      ['Palm oil (MYR/t)', 'Main soap raw material, priced in Malaysian ringgit per tonne'],
      ['Destocking / trade-inventory correction', 'Reducing the stock held by distributors (₹125-150 cr over Q2-Q4FY27), which lowers GCPL\'s sales temporarily'],
      ['Exceptional items', 'One-off gains or costs shown separately (impairments, losses on selling businesses, restructuring, litigation)'],
      ['EPS before exceptional items', '(Reported profit + exceptional items) ÷ shares; the basis of our valuation history'],
      ['Impairment', 'A write-down of goodwill or brands when expected cash flows fall (₹1,391 cr for Africa in FY24)'],
      ['Commercial paper (CP)', 'Short-term unsecured borrowing by companies (GCPL: ₹2,620 cr at Mar-26, 5.9-7.45%)'],
      ['Hyperinflation accounting', 'Restating results of a subsidiary in a very-high-inflation economy (Argentina)'],
      ['Trough year (house rule)', 'A year whose EPS is a loss or below half the highest EPS of the previous three years; dropped from the forward-P/E median (FY24 on reported EPS; none before exceptional items)'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS; Sep-28E EPS = half FY28E + half FY29E'],
      ['Sector factor', `How far the ten other FMCG-set companies' P/E at the 30-Sep-2026 close sits relative to their five-year medians (median ${SET_FACTOR}%), applied to GCPL's own median`],
      ['EV / EBITDA', 'Enterprise value (market value plus net debt) ÷ EBITDA'],
      ['DCF / cost of equity', 'Discounted cash flow value; the cost of equity (11.9%) is the return shareholders require (6.5% risk-free + 0.9 beta × 6% equity risk premium)'],
      ['El Nino', 'A Pacific weather pattern linked to weaker Indian monsoons (fewer mosquitoes in India\'s H1) and hotter, wetter weather in Indonesia'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+11%: India +11% and Africa +23% (restated net sales); Indonesia flat.',
  'ebitdaMargin@FY23': 'Margin fell to ~18%: palm-oil spike after the Ukraine war; gross margin ~49%.',
  'sales@FY24': '+6%: includes 11 months of the Raymond brands (₹466 cr); East Africa sold on 26-Mar-2024.',
  'ebitdaMargin@FY24': 'Margin recovered to ~21% as palm oil fell (gross margin ~54%).',
  'otherIncome@FY24': 'Screener line includes −₹2,477 cr of exceptional items (Africa impairment ₹1,391 cr, East Africa and Kenya sale losses ₹927 cr, restructuring, Raymond stamp duty); company other income ₹269 cr.',
  'pat@FY24': 'Loss of ₹561 cr; ₹1,916 cr before exceptional items (no tax relief on the write-offs).',
  'eps@FY24': '−₹5.48 reported; ₹18.73 before exceptional items.',
  'sales@FY25': '−0.7% on Screener: FY25 is restated (promotions netted, −₹368 cr) while FY24 is not, and East Africa left the group; restated net sales +1.7%.',
  'pat@FY25': 'Tax 31%: ₹373 cr deferred-tax charge incl. ₹51 cr of MAT credit derecognised.',
  'sales@FY26': '+8.4%: India +7%, Africa +23% (currency-aided), Indonesia −2%; Muuchstac from Nov-2025.',
  'otherIncome@FY26': 'Screener ₹33 cr = company other income ₹266 cr less ₹233 cr of exceptional items (restructuring, litigation, labour codes, Muuchstac costs).',
  'pat@FY26': '₹1,861 cr reported; ₹2,095 cr before exceptional items (company "without one-offs" ₹2,069 cr). Dividends ₹20 a share.',
  'sales@Q4FY26': 'First quarter on the new revenue basis (promotions netted); earlier quarters are not restated in this table.',
  'otherIncome@Q3FY26': 'Includes −₹91 cr of exceptional items (labour codes, litigation, Muuchstac costs).',
  'otherIncome@Q4FY26': 'Includes −₹93 cr of exceptional items (restructuring, litigation).',
  'sales@Q1FY27': '+15% on Screener (base on the old basis); +19% restated, constant currency +14%, UVG 9%.',
  'opm@Q1FY27': '19.0%: India gross margin −280bp as LPG, kerosene and LABSA trebled; media cut 7-8%.',
  'pat@Q1FY27': '+12%; ₹518 cr without exceptional and one-off items (+10%); below consensus (~₹530 cr).',
  'sales@FY27E': `GAM build: India +${AS.segments[0].growth[0]}%, Indonesia +${AS.segments[1].growth[0]}%, Africa/USA/ME +${AS.segments[2].growth[0]}% (currency-aided), LatAm & others +${AS.segments[3].growth[0]}%.`,
  'ebitdaMargin@FY27E': 'H1 below normative (cost shock); H2 recovers but carries destocking and higher media.',
  'otherIncome@FY27E': `Treasury yield ${AS.treasuryYield[0]}% on ₹3,689 cr of earning treasury + ₹16 cr rental and other; no exceptional items.`,
  'eps@FY27E': `₹${n1(F.eps[0])}: +${n1((F.eps[0] / 20.47 - 1) * 100)}% on FY26 EPS before exceptional items (+${n1((F.eps[0] / 18.19 - 1) * 100)}% on reported).`,
  'eps@FY29E': `EPS ₹${n1(F.eps[2])}; ~${n1(epsCagrFwd)}% a year FY26-29E on EPS before exceptional items.`,
};

module.exports = { glossary, statementNotes };
