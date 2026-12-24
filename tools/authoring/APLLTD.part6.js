// Alembic Pharmaceuticals report, part 6: glossary and forecast statement notes.
const X = require('./APLLTD.ctx');
const { n1, epsU, BL, AS, SECTOR, OI_CORE } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Branded generic', 'An off-patent medicine sold under the company\'s own brand name and promoted to doctors (most medicines in India are sold this way)'],
      ['US generic', 'An unbranded copy of an off-patent US medicine, sold on price to wholesalers and pharmacy chains'],
      ['Ex-US generics', 'Generics sold in Europe, Canada, Australia, Brazil, South Africa and other regulated and emerging markets, mostly through partners'],
      ['API', 'Active pharmaceutical ingredient: the chemical that makes a medicine work, sold to other drug makers'],
      ['Specialty / acute (India)', 'Long-term and doctor-specialist therapies (heart, diabetes, eye, skin, women\'s health) vs short courses (antibiotics, cough and cold)'],
      ['Animal health', 'Medicines for cattle, poultry and pets, sold to vets and farmers'],
      ['IPM / IQVIA', 'Indian pharmaceutical market; the data firm that tracks chemist sales'],
      ['NLEM', 'National List of Essential Medicines: listed drugs have capped prices in India'],
      ['MR', 'Medical representative: the salesperson who visits doctors'],
      ['ANDA / US FDA', 'Abbreviated New Drug Application, the filing to sell a generic in the US / the US Food and Drug Administration'],
      ['Tentative approval', 'FDA approval that cannot be used until a patent or exclusivity expires'],
      ['Limited-competition launch / exclusivity', 'A US generic with only one or a few sellers, priced far above a normal generic until others enter (Bosutinib, the FY27 driver, until Nov-2026)'],
      ['505(b)(2) / in-licensed brand', 'A US filing route for a modified version of an existing drug, sold as a brand; Pivya is a brand Alembic licensed in'],
      ['Price erosion', 'The yearly fall in US generic prices as more makers enter'],
      ['Form 483 / OAI / VAI', 'A list of problems an FDA inspector found / "Official Action Indicated" (serious) / "Voluntary Action Indicated" (fix, no action)'],
      ['Exceptional items', 'One-off gains or charges shown separately (labour-code provision, Sikkim tax incentive write-back and claims)'],
      ['Profit for EPS', 'Profit attributable to shareholders of the parent, after minority interest'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS'],
      ['Sep-28E EPS', 'Half FY28E plus half FY29E EPS: the earnings a buyer will look at one year from the target date'],
      ['Trough year', 'A year whose EPS was below half the prior three-year peak (FY23 here); left out of the forward P/E history'],
      ['Sector factor', `How far the nine pharma peers' P/E at the 30-Sep-2026 close sits above their own five-year medians (+${SECTOR}% for names outside the set)`],
      ['EV / EBITDA', 'Enterprise value (market value plus net debt) ÷ EBITDA'],
      ['DCF / WACC', 'Discounted cash flow value; the cost of capital used to discount (12.5% here)'],
      ['ROE / ROCE', 'Return on equity: profit ÷ shareholders\' funds. Return on capital employed: operating profit ÷ capital'],
      ['Working capital', 'Inventory plus receivables less payables: cash tied up in running the business'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY27E': `GAM build: India +${BL.growth.india[0]}%, US +${BL.growth.us[0]}% (Bosutinib to Nov-2026, rupee), ex-US +${BL.growth.exUs[0]}%, API +${BL.growth.api[0]}%.`,
  'ebitdaMargin@FY27E': 'Q1FY27 15.4%; Bosutinib helps H1, Pivya and US branded costs drag (~150bp).',
  'otherIncome@FY27E': `₹${OI_CORE} cr: FY26 other income excluding FX gains (net FX assumed nil).`,
  'capex@FY27E': '₹350 cr a year (GAM): maintenance and debottlenecking at existing plants.',
  'eps@FY27E': `₹${n1(epsU[0])}: tax ${AS.taxRate[0]}% (FY26 3% after a one-time ₹101 cr credit).`,
  'sales@FY28E': `US +${BL.growth.us[1]}% after Bosutinib competition; India +${BL.growth.india[1]}%, ex-US +${BL.growth.exUs[1]}%.`,
  'eps@FY29E': `₹${n1(epsU[2])}: margin ${n1(X.F.ebitdaMargin[2])}%, tax ${AS.taxRate[2]}%.`,
};

module.exports = { glossary, statementNotes };
