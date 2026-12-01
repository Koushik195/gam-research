// Nestlé India report, part 6: glossary and statement notes.
const X = require('./NESTLEIND.ctx2');
const { SET_FACTOR, n1, F } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['FMCG', 'Fast-moving consumer goods: packaged food, drinks and personal products bought often and cheaply'],
      ['MPN / PDCA', 'Milk Products & Nutrition / Prepared Dishes & Cooking Aids: two of Nestlé India\'s four reported product groups (the others are Confectionery and Powdered & Liquid Beverages)'],
      ['Volume / real internal growth (RIG)', 'Growth in tonnes sold / growth from volume and mix, i.e. excluding price increases'],
      ['Penetration', 'Share of households that bought a category or brand at least once in the period (month, quarter or year)'],
      ['General trade / modern trade / quick commerce', 'Neighbourhood kirana shops / supermarket chains / apps delivering groceries in 10-30 minutes from dark stores (Blinkit, Instamart, Zepto)'],
      ['Visicooler', 'A glass-door chiller placed in a shop so chocolate does not melt'],
      ['Out-of-home (Nestlé Professional)', 'Sales to cafés, offices and restaurants (coffee machines, cooking aids, dairy)'],
      ['GST', 'Goods and Services Tax; the Sep-2025 cut moved noodles, chocolates, coffee and cornflakes from 12-18% to 5%'],
      ['Royalty / general licence fee', 'What Nestlé India pays Nestlé S.A. for brands and know-how: 4.5% of net sales plus the withholding tax it bears (~4.9% of sales)'],
      ['Promoter / free float', 'The controlling shareholder (Nestlé S.A., 62.76%) / shares held by everyone else (37.24%)'],
      ['Related-party transaction', 'A deal with a company in the same group (royalty, imports from Nestlé Lanka and Nestlé Enterprises, the 2024 sale of shared services)'],
      ['Associate', 'A company in which Nestlé India holds 20-50% (Dr. Reddy\'s and Nestlé Health Science, 49%); its profit or loss is shown as one line'],
      ['Exceptional items', 'One-off gains or costs shown separately (business sales, tax-provision write-backs, restructuring)'],
      ['EPS before one-offs', 'Earnings per share before exceptional items and the related tax write-back, on today\'s 192.83 cr shares; the basis of our valuation history'],
      ['15-month FY24', 'Nestlé India moved its year-end from December to March; FY2023-24 ran from Jan-2023 to Mar-2024'],
      ['Split / bonus', 'Jan-2024: each ₹10 share became ten ₹1 shares; Aug-2025: one free share for each share held. Per-share history is restated for both'],
      ['Trough year (house rule)', 'A year whose EPS is a loss or below half the highest EPS of the previous three years; dropped from the forward-P/E median (none for Nestlé)'],
      ['EBITDA (Screener basis)', 'Operating profit before depreciation, interest, tax and other income, after the share of the associate\'s loss (~0.2pp below the company\'s definition)'],
      ['Treasury yield', 'Interest on cash and deposits ÷ the balance'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS; Sep-28E EPS = half FY28E + half FY29E, the forward EPS one year from now'],
      ['Sector factor', `How far the eleven FMCG-set companies' P/E at the 30-Sep-2026 close sits below their five-year medians (median ${SET_FACTOR}%), applied to Nestlé India, which is outside the set`],
      ['EV / EBITDA', 'Enterprise value (market value less net cash) ÷ EBITDA'],
      ['DCF / cost of equity', 'Discounted cash flow value; the cost of equity (11.3%) is the return shareholders require, used as the discount rate (Nestlé has no debt)'],
      ['ROE / Gordon P/E', 'Return on equity (profit ÷ shareholders\' funds) / the P/E implied by ROE, growth and the cost of equity: (1 − g/ROE) ÷ (Ke − g)'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@Dec15': '−17%: the MAGGI crisis; noodles were off shelves for part of the year.',
  'otherIncome@Dec15': 'Includes a ₹501 cr exceptional charge for the MAGGI withdrawal (Screener).',
  'pat@Dec15': '−52%: MAGGI crisis costs and lost sales.',
  'otherIncome@Dec21': 'Net of a ₹233 cr exceptional charge (Screener).',
  'ebitdaMargin@Dec22': '22%: commodity inflation; gross margin 54.1% vs 57.0% in CY21 (HDFC Securities).',
  'sales@FY24': '15 months (Jan-2023 to Mar-2024) after the change of year-end: not comparable. The comparable April-March FY24 was ₹19,564 cr (+10.3%).',
  'pat@FY24': '15 months. Comparable April-March profit before exceptional items ₹3,188 cr.',
  'eps@FY24': '15 months; restated for the split and bonus.',
  'sales@FY25': '−17% vs the 15-month FY24; +3.3% on a comparable 12-month basis, with volumes down 0.5%.',
  'otherIncome@FY25': 'Includes ₹183 cr of gains on selling the nutraceutical business and the shared-services division (exceptional).',
  'pat@FY25': 'Includes ₹150 cr of exceptional gains after tax; ₹3,058 cr before them.',
  'dep@FY26': '+29%: new noodles, coffee and chocolate capacity (capex ₹4,700 cr over FY24-26).',
  'otherIncome@FY26': 'Includes ₹121 cr of net exceptional credit (tax-provision write-back ₹202 cr less restructuring and labour-code costs ₹82 cr).',
  'pat@FY26': 'Includes ₹251 cr of one-offs after tax (incl. a ₹110 cr prior-year tax write-back); ₹3,248 cr before them (+6%).',
  'eps@FY26': '₹16.84 before one-offs, the base of our valuation.',
  'cfo@FY26': '+72%: inventories fell ₹281 cr and payables rose ₹593 cr after FY25\'s stock build.',
  'capex@FY25': 'Peak of the capacity cycle; partly funded by ₹731 cr of short-term borrowings, repaid in FY26.',
  'sales@Q3FY26': '+19%: first full quarter after the Sep-2025 GST cut; real internal growth 16.5%.',
  'pat@Q3FY26': 'Includes a ₹202 cr tax-provision write-back (exceptional) and a ₹110 cr prior-year tax credit; ₹720 cr before them.',
  'otherIncome@Q3FY26': 'Includes ₹157 cr of exceptional items (net).',
  'sales@Q4FY26': '+23%: real internal growth 22%; advertising +40-50%.',
  'sales@Q1FY27': '+25%: domestic +25%, exports +36%; volume ~18-19% (brokers).',
  'pat@Q1FY27': '+48%: gross margin +2.1pp on lower coffee prices.',
  [`eps@${F.years[0]}`]: `+${n1(F.epsGrowth[0])}% on reported FY26 EPS; +23% on EPS before one-offs.`,
};

module.exports = { glossary, statementNotes };
