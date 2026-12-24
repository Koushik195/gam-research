// Pfizer Ltd report, part 6: glossary and statement notes.
const X = require('./PFIZER.ctx');
const { n1, F, SET_FACTOR, BL, AS } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['IPM', 'Indian pharmaceutical market: sales of medicines through chemists (IQVIA)'],
      ['IQVIA / MAT', 'IQVIA tracks chemist-level (secondary) sales by brand; MAT = moving annual total, the latest twelve months. IQVIA values are not the company\'s revenue'],
      ['Upjohn business', 'Pfizer Inc\'s off-patent brands (Lyrica, Viagra, Celebrex and others) combined with Mylan into Viatris globally; in India transferred to Mylan in Aug-2022'],
      ['NOAC', 'Novel oral anticoagulant (blood thinner), e.g. Eliquis (apixaban)'],
      ['Pneumococcal conjugate vaccine', 'Vaccine against pneumonia-causing bacteria; Prevenar 13 (children), Prevenar 20 (adults)'],
      ['NLEM / DPCO / NPPA', 'National List of Essential Medicines; Drug (Prices Control) Order; National Pharmaceutical Pricing Authority, which caps prices of listed medicines'],
      ['MNC subsidiary', 'An Indian listed company controlled by a foreign drug maker'],
      ['Promoter / free float', 'The controlling shareholder (Pfizer Inc group, 63.92%) / shares held by everyone else'],
      ['Related-party transaction', 'A deal with a company in the same group (imports from Pfizer Service Company BVBA, service income from Pfizer Worldwide Services)'],
      ['Exceptional items', 'One-off gains or costs shown separately (asset sales, separation costs)'],
      ['EPS before one-offs', 'Earnings per share before exceptional items, as disclosed by the company; the basis of our valuation history'],
      ['Trough year (house rule)', 'A year whose EPS is a loss or below half the highest EPS of the previous three years; dropped from the forward-P/E median'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS; Sep-28E EPS = half FY28E + half FY29E'],
      ['Sector factor', `How far the nine pharma-set companies' P/E at the 30-Sep-2026 close sits above their five-year medians (median +${SET_FACTOR}%), applied to Pfizer, which is outside the set`],
      ['EV / EBITDA', 'Enterprise value (market value less net cash) ÷ EBITDA'],
      ['DCF / cost of equity', 'Discounted cash flow value; the cost of equity (11.3%) is the return shareholders require, used as the discount rate (no debt)'],
      ['Gordon P/E', 'The P/E implied by return on equity, growth and the cost of equity: (1 − g/ROE) ÷ (Ke − g)'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY16': '+9%: first full comparison after the Wyeth amalgamation.',
  'dep@FY16': '₹58 cr vs ₹250 cr in FY15, when Wyeth-related intangibles were amortised.',
  'otherIncome@FY17': 'Includes ₹131 cr of exceptional gains (Screener).',
  'ebitdaMargin@FY18': '25.4% vs 17.8%: lower materials and other costs.',
  'dep@FY20': '₹103 cr: leases on the balance sheet (Ind AS 116).',
  'sales@FY22': '+17%: Covid-era demand.',
  'sales@FY23': '−7%: Upjohn brands transferred to Mylan from 1-Aug-2022.',
  'otherIncome@FY23': 'Includes ₹33 cr of net exceptional items (₹188.9 cr Upjohn gain less provisions).',
  'sales@FY24': '−10%: full-year effect of the Upjohn exit.',
  'ebitdaMargin@FY24': '29.0%: lower revenue on a fixed cost base.',
  'otherIncome@FY25': '₹344 cr: Screener includes the ₹172.8 cr Thane gain; company other income ₹172 cr.',
  'pat@FY25': '+39% reported; before exceptional items +14% (EPS ₹136.5).',
  'eps@FY25': '₹167.8 reported, ₹136.5 before exceptional items; dividend ₹165 incl. ₹130 of specials.',
  'sales@FY26': '+10.4%: sale of products +11.7%, group service income −7%.',
  'ebitdaMargin@FY26': '35.9%: fewer employees (1,244 at Mar-26).',
  'otherIncome@FY26': '₹139 cr: company other income ₹188 cr less ₹49.2 cr of exceptional charges.',
  'eps@FY26': '₹157.9 reported, ₹165.9 before exceptional items; dividend ₹75.',
  'otherIncome@Q4FY25': 'Includes the ₹172.8 cr Thane gain.',
  'pat@Q4FY25': '₹331 cr incl. ₹133 cr of after-tax exceptional gain.',
  'otherIncome@Q3FY26': '−₹20 cr: ₹38 cr of other income less ₹58 cr of exceptional charges (Cipla separation ₹39.6 cr, labour codes ₹18.6 cr).',
  'pat@Q3FY26': '₹142 cr reported, ₹182 cr before exceptional items.',
  'pat@Q4FY26': '−40% against the Thane-gain quarter; before exceptional items −3%.',
  'opm@Q1FY27': '37.9%: employee cost −14.3% YoY.',
  'sales@Q1FY27': '+8.3%: Eliquis, hospital antibiotics, Prevenar 20.',
  'sales@FY27E': `GAM build: products excl. Minipress +${BL.growth.products[0]}%, Minipress XL to 6-Sep-2026 only.`,
  'sales@FY28E': 'No Minipress XL; products +9%.',
  'ebitdaMargin@FY28E': 'Full-year loss of Minipress XL; launch spending.',
  'otherIncome@FY27E': `Treasury yield ${AS.treasuryYield[0]}% on opening net cash + ₹${AS.otherIncome[0]} cr other; Minipress lump sum not included.`,
  'eps@FY29E': `EPS ₹${n1(F.eps[2])}; ~7% a year FY26-29E on EPS before one-offs.`,
};

module.exports = { glossary, statementNotes };
