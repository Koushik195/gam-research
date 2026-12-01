// Tata Consumer report, part 6: glossary and statement notes.
const X = require('./TATACONSUM.ctx2');
const { n1, F, AS, SET_FACTOR, epsBase, IB } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['FMCG', 'Fast-moving consumer goods: everyday products bought often (salt, tea, packaged foods, soaps)'],
      ['India Business / International / Non-branded', 'Tata Consumer\'s three reported segments: branded products sold in India; branded products sold abroad (Tetley, Eight O\'Clock, Good Earth, Capital Foods/Organic India exports); plantations and instant-coffee (solubles) plants'],
      ['Growth businesses', 'Company term for Tata Sampann, ready-to-drink and water (NourishCo), Tata Soulfull, vending, Capital Foods and Organic India; 31% of India revenue in FY26, 36% in Q1FY27'],
      ['UVG', 'Underlying volume growth: volume growth excluding acquisitions'],
      ['Constant currency (CC)', 'Growth with foreign revenue translated at last year\'s exchange rates, i.e. excluding currency moves'],
      ['Segment result', 'Segment profit before finance costs, unallocated corporate costs, exceptional items and tax (after depreciation); segment EBITDA = segment result + segment depreciation and amortisation'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income (Screener basis); the company\'s EBITDA also includes ~₹23 cr a year of operating other income'],
      ['Brand amortisation / adjusted EPS', 'Acquired brands with a finite life are written off over time (₹252 cr in FY26). The company\'s "adjusted EPS" adds back the Capital Foods and Organic India part (FY26 ₹17.30 vs ₹15.59 reported)'],
      ['EPS before exceptional items', 'Reported EPS excluding one-off gains and costs (deal costs, write-downs, earn-out remeasurements); the basis of our valuation history and forecasts'],
      ['Rights issue / bonus element', 'New shares offered to existing shareholders at a discount (₹818, 1 for 26, Jul-2024). The discount is treated like a small bonus issue, so earlier prices and EPS are scaled by 0.98772 to compare like with like'],
      ['Purchase commitment / earn-out', 'A liability to buy the remaining 25% of Capital Foods (₹1,331 cr at Mar-26); an earn-out (contingent consideration) is extra price payable to sellers if targets are met'],
      ['Equity-accounted JV', 'A joint venture (Tata Starbucks) whose revenue is not consolidated; only Tata\'s share of its profit or loss is shown, below PBT'],
      ['Cash pooling', 'A bank arrangement that offsets cash balances and overdrafts across group companies; it inflates both gross cash and gross borrowings'],
      ['Quick commerce', 'App-based grocery delivery within 10-30 minutes from dark stores'],
      ['GTM', 'Go-to-market: how products reach shops (distributors, salesmen, routes); Tata split its distributors into salt, core and growth networks in 2025-26'],
      ['Trough year (house rule)', 'A year whose EPS is a loss or below half the highest EPS of the previous three years; dropped from the forward-P/E median (none for Tata Consumer)'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS; Sep-28E EPS = half FY28E + half FY29E, the forward EPS one year from now'],
      ['Sector factor', `How far the ten other FMCG-set companies' P/E at the 30-Sep-2026 close sits relative to their five-year medians (median ${X.pc2(SET_FACTOR)}), applied to Tata Consumer's own median`],
      ['EV / EBITDA', 'Enterprise value (market value less net cash) ÷ EBITDA'],
      ['DCF / cost of equity', 'Discounted cash flow value; the cost of equity (11.3%) is the return shareholders require (6.5% risk-free + 0.8 beta × 6% equity risk premium)'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': '+33%: the consumer-products business of Tata Chemicals (Tata Salt, Sampann) merged in Feb-2020.',
  'sales@FY24': '+10%: includes two months of Capital Foods (from 1-Feb-2024).',
  'otherIncome@FY24': 'Screener line includes −₹285 cr of exceptional items (Capital Foods/Organic India deal costs, Tata Coffee scheme).',
  'pat@FY24': '−5% on exceptional items; before them profit rose ~25%. Tata Coffee minorities absorbed from Jan-2024.',
  'sales@FY25': '+16%: Organic India from 16-Apr-2024, full year of Capital Foods; tea price increases.',
  'ebitdaMargin@FY25': 'Margin −0.9pp: tea costs spiked and were only partly passed on.',
  'dep@FY25': '+59%: amortisation of the brands acquired with Capital Foods and Organic India (~₹250 cr a year).',
  'sales@FY26': '+15%: India +14% (growth businesses +24%, salt +14%), International +15% (+9% CC), Non-branded +25%.',
  'ebitdaMargin@FY26': 'India margin recovered (tea costs fell) but US coffee costs squeezed International.',
  'pat@FY26': '+21%: finance cost halved after the rights issue repaid the bridge loans.',
  'eps@FY26': '₹15.59 reported; ₹15.64 before exceptional items; ₹17.30 adjusted for Capital Foods/Organic India brand amortisation. Dividend ₹10.',
  'otherIncome@Q4FY25': 'Includes +₹45 cr of exceptional items (earn-out remeasurement).',
  'pat@Q3FY26': 'Includes −₹23 cr of exceptional items.',
  'sales@Q4FY26': '+18%: India UVG 16%, non-branded +43% on coffee prices.',
  'sales@Q1FY27': '+12% (+9% constant currency); India UVG 13%; growth businesses +47%.',
  'opm@Q1FY27': '13.5% (company 13.6%), +70bp YoY: lower tea costs; India A&P 6.1% of sales.',
  'pat@Q1FY27': '+28%: EBITDA +19%; other income ₹72 cr vs ₹41 cr; finance cost flat.',
  'sales@FY27E': `GAM segment build: India +${AS.segments[0].growth[0]}% (tea & coffee +${IB[0].growth[0]}%, salt +${IB[1].growth[0]}%, growth businesses +${IB[2].growth[0]}%), International +${AS.segments[1].growth[0]}%, Non-branded ${AS.segments[2].growth[0]}%.`,
  'ebitdaMargin@FY27E': 'Inside the +50-70bp guidance: tea price increases, salt MRP, US coffee normalisation, flat headcount.',
  'otherIncome@FY27E': `Treasury yield ${AS.treasuryYield[0]}% on opening net cash of ₹2,278 cr (company definition less leases) + ₹${AS.otherIncome[0]} cr other; no exceptional items.`,
  'eps@FY27E': `₹${n1(F.eps[0])}: +${n1((F.eps[0] / epsBase[2026] - 1) * 100)}% on FY26 EPS before exceptional items.`,
  'eps@FY29E': `EPS ₹${n1(F.eps[2])}; ~${n1(X.epsCagrFwd)}% a year FY26-29E.`,
};

module.exports = { glossary, statementNotes };
