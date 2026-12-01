// Marico report, part 6: glossary and statement notes (keys = statement row @ year).
const X = require('./MARICO.ctx');
const { SET_FACTOR } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Copra', 'Dried coconut kernel, crushed to make coconut oil; the main raw material for Parachute. Its price moves in multi-year cycles'],
      ['Parachute rigids', 'Parachute coconut oil in rigid (bottle) packs, the core franchise; market share is measured by volume'],
      ['VAHO', 'Value-added hair oils: perfumed or fortified hair oils (jasmine, amla, almond, cooling) sold under Parachute Advansed, Nihar Naturals and Hair & Care'],
      ['Price-point and loyalty packs', 'Price-point packs sell at fixed prices such as ₹10 and ₹20 (companies change the ml instead); loyalty packs are larger bottles bought by regular users'],
      ['Volume vs value growth', 'Volume = growth in quantity sold; value = growth in revenue, i.e. volume plus price and mix'],
      ['CCG', 'Constant-currency growth: International revenue growth at last year\'s exchange rates'],
      ['ARR', 'Annualised revenue run-rate: a quarter\'s revenue × 4, used for young brands'],
      ['Digital-first / D2C brands', 'Brands born online and sold mainly through their own websites (direct to consumer) and marketplaces: Beardo, Plix, Just Herbs'],
      ['Quick commerce', 'Apps that deliver groceries within minutes from dark stores'],
      ['General trade (GT) / modern trade (MT)', 'Kirana shops and wholesalers / supermarket chains'],
      ['Project SETU', 'Marico\'s three-year (FY24-27) plan to expand direct distribution to retailers by 1.5x'],
      ['A&P', 'Advertising and sales promotion. From Q1FY27 promotions paid to customers are deducted from revenue instead (FY26 restated)'],
      ['Segment operating margin', 'The company\'s EBITDA margin for India or International before unallocated corporate costs; we multiply it by segment revenue'],
      ['Unallocated costs', 'Corporate costs not charged to either segment (~2.1% of revenue in FY26)'],
      ['Non-controlling interest (NCI) / minorities', 'The share of a subsidiary owned by others: 10% of Marico Bangladesh, 40% of Plix, 40% of Cosmix, 5.98% of 4700BC, 25% of Skinetiq'],
      ['Obligation to buy NCI', 'Marico\'s commitment to buy the remaining minority stakes at future dates; carried as a liability (₹2,055 cr at Mar-26) and revalued through equity'],
      ['Acceptances', 'Supplier invoices paid early by a bank under a supplier-finance scheme, which Marico repays later'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income (Screener basis)'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS; Sep-28E EPS = half FY28E + half FY29E, the forward EPS one year from now'],
      ['Sector factor', `How far the other ten FMCG-set companies' P/E at the 30-Sep-2026 close sits below their five-year medians (${SET_FACTOR}%)`],
      ['EV / EBITDA', 'Enterprise value (market value less net cash, after debt-like obligations) ÷ EBITDA'],
      ['DCF / cost of equity', 'Discounted cash flow value; the cost of equity (11.3%) is the return shareholders require, used as the discount rate'],
      ['ROCE / RONW', 'Return on capital employed / return on net worth (equity)'],
      ['Gordon P/E', 'The P/E implied by return on equity, growth and the cost of equity: (1 − g/ROE) ÷ (Ke − g)'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '+10%; EBITDA margin 19.7%.',
  'sales@FY22': '+18%, the fastest growth before FY26.',
  'ebitdaMargin@FY22': '17.7%: material cost rose from 47% to 51% of revenue (Screener basis).',
  'sales@FY23': '+3%.',
  'sales@FY24': '−1%: revenue fell as input costs eased; company gross margin 50.8%.',
  'ebitdaMargin@FY24': '21.0%, the highest of FY15-26 (cheap copra; India segment margin 22.4%).',
  'pat@FY24': '+14%: margin peak.',
  'sales@FY25': '+12%: copra-led price rises; India volume +5%, International CCG +14%.',
  'ebitdaMargin@FY25': '19.7%: copra inflation began (India segment margin 20.2%).',
  'otherIncome@FY25': '₹208 cr incl. ₹20 cr of asset-sale gains and a litigation settlement (~₹42 cr of one-offs pre-tax).',
  'pat@FY25': '+10% reported; recurring PAT ₹1,593 cr (+8%).',
  'sales@FY26': '+24% on the restated base (+26% reported): copra +57% and ~60% Parachute price rises; India volume +8%.',
  'ebitdaMargin@FY26': '17.3% restated (17.1% reported): materials 56% of revenue.',
  'pat@FY26': '+8%; minorities ₹51 cr (₹29 cr in FY25); tax rate 20.4%.',
  'dep@FY26': '+13% to ₹202 cr; Q1FY27 run-rate ₹224 cr a year.',
  'sales@FY27E': 'GAM: India +13% (Parachute prices fall in H2; ~2pp from 4700BC and Cosmix), International +21% in rupees.',
  'ebitdaMargin@FY27E': 'GAM: copra relief net of crude-linked inputs and higher advertising; management guides +140-150bp.',
  'otherIncome@FY27E': 'GAM: yield on cash after Skinetiq (₹262 cr); the ₹1,108 cr current buy-out obligation is paid during the year.',
  'pat@FY27E': 'GAM: tax ~18% plus ~3% minorities.',
};

module.exports = { glossary, statementNotes };
