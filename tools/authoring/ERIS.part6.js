// Eris Lifesciences report, part 6: glossary and forecast statement notes.
const X = require('./ERIS.ctx');
const { n1, n0, ownersEps, epsU, BL, LM, AS, SECTOR, MIN, intBuild, KD } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['DBF', 'Domestic branded formulations: Eris\'s Indian prescription-brand business'],
      ['Branded generic', 'An off-patent medicine sold under the company\'s own brand name and promoted to doctors'],
      ['Chronic / sub-chronic / acute', 'Long-term treatment (diabetes, heart) / courses of weeks to months (vitamins, skin) / short courses (antibiotics, pain)'],
      ['Covered market / IPM / IQVIA / MAT', 'The part of the Indian pharmaceutical market where Eris sells; the whole market; the data firm that tracks chemist sales; moving annual total (last twelve months)'],
      ['OAD', 'Oral anti-diabetics: diabetes tablets (metformin, gliptins, SGLT-2 inhibitors)'],
      ['Human insulin / glargine / analogs', 'Older insulin made by recombinant DNA / a long-acting insulin / modified insulins (aspart, degludec) that act faster or longer'],
      ['Semaglutide / GLP-1', 'A diabetes and weight-loss medicine (Ozempic/Wegovy); off patent in India from Mar-2026'],
      ['Biologics', 'Medicines made in living cells (insulin, semaglutide by recombinant route); harder and costlier to make than chemical drugs'],
      ['NLEM / DPCO / NPPA', 'National List of Essential Medicines; the Drug Price Control Order that caps their prices; the regulator that enforces it'],
      ['EU-GMP / HALMED', 'Good manufacturing practice standards for selling medicines in the EU; the Croatian agency that inspected Swiss Parenterals for the EU'],
      ['CDMO', 'Contract development and manufacturing: making medicines for other companies'],
      ['Brand amortisation', 'Writing off the cost of acquired brands over their useful life; a non-cash charge in D&A'],
      ['DTL remeasurement', 'Restating deferred tax liabilities at a new tax rate; Eris\'s move to the lower concessional rate produced a one-off ₹150 cr credit in FY26'],
      ['Minority interest', 'The share of a subsidiary\'s profit that belongs to its other owners (here 30% of Eris M.J. Biopharm)'],
      ['Share swap', 'Paying for an acquisition with new shares instead of cash'],
      ['NCD', 'Non-convertible debenture: a bond'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS'],
      ['Sep-28E EPS', 'Half FY28E plus half FY29E EPS: the earnings a buyer will look at one year from the target date'],
      ['Sector factor', `How far the nine pharma peers' P/E at the 30-Sep-2026 close sits above their own five-year medians (+${SECTOR}% for names outside the set)`],
      ['EV / EBITDA', 'Enterprise value (market value plus net debt) ÷ EBITDA'],
      ['DCF', 'Discounted cash flow value'],
      ['ROE / ROCE', 'Return on equity: profit ÷ shareholders\' funds. Return on capital employed: operating profit ÷ (equity + debt)'],
      ['Pledge', 'Shares given as security for a loan; if the loan is not repaid the lender can sell them'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY27E': `GAM build: DBF +${BL.growth.dbf[0]}%, International +${BL.growth.intl[0]}% (flat guided), trade generics nil.`,
  'ebitdaMargin@FY27E': `DBF ${LM.dbf[0]}% (guided ~37%), International ${LM.intl[0]}%; Q1FY27 33.9%.`,
  'interest@FY27E': `${KD}% on average gross debt: ₹${n0(intBuild[0])} cr; ₹625 cr of NCDs repaid in Dec-2026.`,
  'otherIncome@FY27E': 'FY26 ₹7.75 cr plus a full year of interest on the ₹47 cr Levim loan.',
  'capex@FY27E': '₹750-800 cr over FY26-28 guided; Q1FY27 ₹88 cr.',
  'pat@FY27E': `Before minorities (₹${MIN[0]} cr); the engine has no minority line.`,
  'eps@FY27E': `₹${n1(epsU[0])} before minorities; ₹${n1(ownersEps[0])} to shareholders. Tax ${AS.taxRate[0]}%.`,
  'sales@FY28E': `International +${BL.growth.intl[1]}% if the EU re-inspection clears.`,
  'eps@FY29E': `₹${n1(epsU[2])} before minorities; ₹${n1(ownersEps[2])} to shareholders.`,
};

module.exports = { glossary, statementNotes };
