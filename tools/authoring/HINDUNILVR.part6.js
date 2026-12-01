// HUL report, part 6: glossary and statement notes.
const X = require('./HINDUNILVR.ctx');
const { n1, F, AS, SET_FACTOR } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['FMCG', 'Fast-moving consumer goods: everyday products bought often (detergents, soaps, shampoo, tea, packaged foods)'],
      ['Turnover / revenue from operations', 'Turnover = sales of products and services (FY26 ₹63,763 cr, the basis of HUL\'s margins); revenue from operations adds other operating income such as export incentives and scrap (₹64,468 cr, the basis of our model)'],
      ['USG', 'Underlying sales growth: turnover growth excluding acquisitions and disposals (so Minimalist is not in it)'],
      ['UVG', 'Underlying volume growth: volume growth including the effect of mix'],
      ['Segment result / EBIT', 'Segment profit before other income, finance costs, exceptional items and tax'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income'],
      ['A&P', 'Advertising and promotion spending'],
      ['Royalty / central services', 'Fees HUL pays Unilever for brands and technology (royalty) and for shared services such as procurement and IT; together ~3.45% of turnover under the agreement from Feb-2023'],
      ['MAP', 'Mutual agreement procedure: tax authorities of two countries settle a cross-border dispute; HUL received ₹273 cr of royalty back in FY26'],
      ['GST 2.0', 'The Sep-2025 reform that cut GST on most FMCG products (soaps, shampoo, toothpaste, packaged foods) from 12-18% to 5%'],
      ['Quick commerce (Q-com)', 'App-based delivery of groceries and personal care within 10-30 minutes from dark stores'],
      ['D2C / digital-first brand', 'A brand launched online and sold directly to consumers (e.g. Minimalist)'],
      ['Masstige', 'Mass-prestige: products priced between mass and luxury'],
      ['Market making', 'Growing a category with low household penetration (liquid detergent, bodywash, sunscreen) through sampling and education'],
      ['Demerger / record date', 'Separating a business into a new listed company whose shares go to existing shareholders (1 KWIL share per HUL share); the record date (5-Dec-2025) decides who receives them'],
      ['Exceptional items / discontinued operations', 'One-off gains or costs shown separately; discontinued operations = the results of a business that has been separated (ice cream)'],
      ['EPS before one-offs', 'Earnings per share before exceptional items (continuing operations where restated); the basis of our valuation history'],
      ['Trough year (house rule)', 'A year whose EPS is a loss or below half the highest EPS of the previous three years; dropped from the forward-P/E median (none for HUL)'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS; Sep-28E EPS = half FY28E + half FY29E, the forward EPS one year from now'],
      ['Sector factor', `How far the ten other FMCG-set companies' P/E at the 30-Sep-2026 close sits relative to their five-year medians (median ${SET_FACTOR}%), applied to HUL's own median`],
      ['EV / EBITDA', 'Enterprise value (market value less net cash) ÷ EBITDA'],
      ['DCF / cost of equity', 'Discounted cash flow value; the cost of equity (11.3%) is the return shareholders require (6.5% risk-free + 0.8 beta × 6% equity risk premium)'],
      ['Supplier finance', 'Arrangements where a bank pays HUL\'s suppliers early and HUL pays the bank on the normal due date'],
      ['El Nino', 'A Pacific weather pattern linked to weaker Indian monsoons, lower farm output and higher food and palm-oil prices'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '+18%: GSK Consumer Healthcare (Horlicks, Boost) merged from Apr-2020.',
  'pat@FY21': '+18%: GSK CH merger; shares rose from 216 cr to 235 cr, so EPS grew less (+9%).',
  'sales@FY23': '+16%: price-led as palm oil and crude spiked after the Ukraine war.',
  'ebitdaMargin@FY23': 'Margin fell ~1.2pp: input inflation ran ahead of price increases.',
  'sales@FY24': '+2%: price cuts as commodities fell; USG ~2%.',
  'sales@FY25': '−0.9% on Screener because FY25 is restated without ice cream (₹1,793 cr) while FY24 is not; continuing turnover was roughly flat.',
  'otherIncome@FY25': 'Includes the ₹595 cr Pureit sale gain (exceptional); company other income ₹1,017 cr.',
  'sales@FY26': '+5.1%: USG 5%, UVG 4%, plus ₹652 cr from Minimalist (bought Apr-2025).',
  'ebitdaMargin@FY26': '23.3% on revenue (23.6% on turnover, top of the 22.5-23.5% band); A&P up ₹270 cr.',
  'otherIncome@FY26': 'Screener ₹4,923 cr = company other income ₹751 cr + exceptional items (continuing −₹235 cr) + discontinued operations (+₹4,407 cr incl. the ₹4,611 cr demerger gain).',
  'pat@FY26': '₹15,040 cr incl. ₹4,407 cr from discontinued operations; PAT before exceptional items ₹10,324 cr (−1%).',
  'eps@FY26': '₹64.0 reported; ₹45.25 continuing; ₹43.9 before exceptional items. Dividend ₹41 (interim ₹19 + final ₹22).',
  'sales@Q1FY26': 'Restated without ice cream; Q1FY25 is not, so the YoY shown is understated.',
  'otherIncome@Q3FY26': 'Includes the ₹4,611 cr ice-cream demerger gain (discontinued operations) and −₹576 cr of exceptional items.',
  'pat@Q3FY26': '₹6,607 cr incl. the demerger gain; PAT before exceptional items ₹2,562 cr (+1%).',
  'otherIncome@Q4FY26': 'Includes the ₹256 cr Nutritionalab stake-sale gain.',
  'sales@Q1FY27': '+10%: USG 10% (best in 13 quarters), UVG 5%.',
  'opm@Q1FY27': '22.8% on revenue (23.0% on turnover): ~10% input inflation vs ~5% price.',
  'pat@Q1FY27': '−3% reported (Q1FY26 had a ~₹330 cr tax credit); PAT before exceptional items +9%.',
  'sales@FY27E': `GAM segment build: Home Care +${AS.segments[0].growth[0]}%, Beauty & Wellbeing +${AS.segments[1].growth[0]}%, Personal Care +${AS.segments[2].growth[0]}%, Foods +${AS.segments[3].growth[0]}%.`,
  'ebitdaMargin@FY27E': 'Low end of the band in H1 (oil shock), recovering in H2 as price increases land.',
  'otherIncome@FY27E': `Treasury yield ${AS.treasuryYield[0]}% on opening net cash of ₹5,525 cr + ₹${AS.otherIncome[0]} cr other; no exceptional items.`,
  'eps@FY27E': `₹${n1(F.eps[0])}: +${n1((F.eps[0] / 43.86 - 1) * 100)}% on FY26 EPS before one-offs (−27% on reported, which included the demerger gain).`,
  'eps@FY29E': `EPS ₹${n1(F.eps[2])}; ~${n1(X.epsCagrFwd)}% a year FY26-29E on EPS before one-offs.`,
};

module.exports = { glossary, statementNotes };
