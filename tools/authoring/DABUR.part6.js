// Dabur report, part 6: glossary and statement notes (keys = statement row @ year; quarterly keys use Screener labels).
const X = require('./DABUR.ctx');
const { SET_FACTOR } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Ayurveda / Ayurvedic', 'Traditional Indian system of medicine based on herbs and natural ingredients; "classical" Ayurvedic medicines follow ancient texts, "proprietary" ones are company formulations'],
      ['HPC / Healthcare / F&B', 'Dabur\'s India verticals: Home & Personal Care (hair, oral, skin, home care), Healthcare (health supplements, digestives, OTC and ethicals) and Foods & Beverages (juices, culinary, Badshah spices)'],
      ['Consumer Care / Food segment', 'Dabur\'s reported accounting segments: Consumer Care = HPC + Healthcare in India and abroad; Food = beverages, culinary and spices in India and abroad'],
      ['Volume growth', 'Growth in units or tonnes sold, excluding price changes'],
      ['LUP (low-unit pack)', 'Small packs at fixed price points (₹5, ₹10); companies change grams per pack instead of the price; ~27% of Dabur\'s sales'],
      ['LLP (light liquid paraffin)', 'A crude-oil derivative used as the base of perfumed hair oils; its price drives hair-oil costs'],
      ['GST 2.0', 'The Sep-2025 GST overhaul: hair oils, shampoo, toothpaste moved from 18% to 5%, juices, glucose and Ayurvedic medicines from 12% to 5% (22-Sep-2025)'],
      ['General trade (GT) / modern trade (MT)', 'Kirana shops and wholesalers / supermarket chains'],
      ['Quick commerce (QC)', 'Apps that deliver groceries in minutes from dark stores (e.g. Blinkit, Zepto, Instamart)'],
      ['Direct reach', 'Outlets served directly by Dabur\'s distributors (1.52 mn of ~8.5 mn total)'],
      ['Constant currency (CC)', 'Growth after removing exchange-rate changes'],
      ['Project Samriddhi', 'Dabur\'s cost-saving programme (₹87 cr of savings in FY26)'],
      ['MDL / bellwether', 'Multi-district litigation: US federal cases from many courts handled by one judge (MDL 3060 for hair relaxers); bellwethers are test cases tried first to guide settlements'],
      ['Promoter', 'The controlling shareholder: the Burman family (66.24%) through investment companies'],
      ['Minority interest (NCI)', 'The share of a subsidiary\'s profit or loss owned by outside shareholders; at Badshah (51% owned) the minority shares a loss, which raises Dabur\'s own profit'],
      ['Earning treasury', 'Cash, deposits, government securities, bonds, debt funds and T-bills that earn a return (₹9,433 cr at Mar-26)'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income (Screener basis)'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS; Sep-28E EPS = half FY28E + half FY29E, the forward EPS one year from now'],
      ['Sector factor', `How far the other ten FMCG-set companies' P/E at the 30-Sep-2026 close sits below their five-year medians (${SET_FACTOR}%)`],
      ['EV / EBITDA', 'Enterprise value (market value less net treasury) ÷ EBITDA'],
      ['DCF / cost of equity', 'Discounted cash flow value; the cost of equity (11.3%) is the return shareholders require, used as the discount rate'],
      ['ROE / ROCE', 'Return on equity (profit ÷ shareholders\' funds) / return on capital employed'],
      ['Gordon P/E', 'The P/E implied by return on equity, growth and the cost of equity: (1 − g/ROE) ÷ (Ke − g)'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY17': '−2% in the year of demonetisation (Nov-2016).',
  'sales@FY18': '+1% in the year GST was launched (Jul-2017).',
  'sales@FY19': '+10%.',
  'otherIncome@FY19': 'Screener nets a ₹72 cr exceptional charge.',
  'otherIncome@FY20': 'Screener nets a ₹100 cr exceptional charge.',
  'sales@FY21': '+10% in the Covid year; EBITDA margin ~21%.',
  'pat@FY21': '+17%: the best profit growth of the decade.',
  'sales@FY22': '+14%, the fastest growth of the decade.',
  'otherIncome@FY22': 'Net of the ₹85 cr goodwill impairment in Hobi (Turkey).',
  'pat@FY22': '+3% reported; ~+8% before the Hobi impairment.',
  'ebitdaMargin@FY23': '19%: input inflation only partly priced; beverages hit.',
  'dep@FY23': '₹311 cr vs ₹253 cr: Badshah consolidated from Jan-2023, with brand amortisation.',
  'interest@FY23': '₹78 cr vs ₹39 cr: higher borrowings (₹250 cr NCDs from FY22, working-capital loans).',
  'pat@FY23': '−2%: margin squeeze and the first Badshah amortisation.',
  'dep@FY24': '₹399 cr: first full year of Badshah brand amortisation (~₹88 cr).',
  'pat@FY24': '+8%: margins steadied.',
  'sales@FY25': '+1.3%: general-trade inventory correction; weak urban demand.',
  'pat@FY25': '−4%: lower margin (18.4%) on the inventory correction and inflation.',
  'sales@FY26': '+5.0%: India volumes recovered after the Sep-2025 GST cut; international +6.2% CC.',
  'pat@FY26': '+7.2%: after a ₹15 cr labour-code charge; includes a ₹16 cr property gain in other income.',
  'sales@FY27E': 'GAM: ~10%, price-led (inflation ~8%); international helped by a weaker rupee.',
  'ebitdaMargin@FY27E': 'GAM: Consumer Care margin flat at 24.7%; Food recovers to 16.3%.',
  'pat@FY27E': 'GAM: +11% on growth, margin and higher treasury income.',
};

module.exports = { glossary, statementNotes };
