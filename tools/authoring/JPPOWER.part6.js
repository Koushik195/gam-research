// Jaiprakash Power Ventures report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./JPPOWER.ctx');
const { F, n0, n1, n2, price, OWN, MULT, rating, fwdEvNow, fwdPe, bld, REC, SAND, APL_PX, SENS2 } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: cheap on the plants, expensive on the claims; ${rating} on the rule, and a thin one`,
  blocks: [
    { callout: `**What you are buying:** 2,220 MW of paid-for plants (a supercritical pit-head unit running at ~89%, a 500 MW unit, a cost-plus hydro plant), net debt close to zero, EBITDA of ₹1,400-2,200 cr a year on prices, and Adani Power as a 24% owner that paid ₹${n2(APL_PX)} a share in May-2026.` },
    { callout: `**What you are paying:** ₹${n2(price)} is ${n1(fwdEvNow)}x our FY28E EBITDA (with the CCCPs in EV) and ${n1(fwdPe)}x FY28E EPS. Our ${MULT.base}x gives {{dcf.tp|inr}}. On top come claims the accounts do not provide for: recompense ₹${n0(REC)} cr (₹${n1(REC / X.shares)} a share) and sand-mining notices of up to ₹${n0(SAND)} cr.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Recompense claim settled small or waived', 'Medium', 'Any agreement with the ICICI-led lenders; auditors dropping the qualification'],
      ['Adani Power takes charge', 'Medium', 'Coal sourcing for Nigrie after the mine surrender; plans for the Nigrie and Bina sites'],
      ['Merchant prices hold', 'Low-medium', 'Q2FY27 results (due by mid-November 2026); exchange prices outside the summer'],
      ['Sand notices quashed', 'Low-medium', 'AP High Court rulings on the stayed demands'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Recompense paid in full', 'Medium', `Value ~₹${n1(SENS2[0][2])} a share on our multiple`],
      ['Sand-mining demands upheld', 'Low-medium', `₹3,479 cr issued (₹${n1(3478.87 / X.shares)} a share); up to ₹${n0(SAND)} cr with show-cause estimates`],
      ['Merchant prices fall to FY26 levels', 'Medium', 'EBITDA ~₹280 cr a year lower at ₹0.97/kWh'],
      ['Coal cost rises after the Amelia surrender', 'Medium', '₹0.10/kWh on Nigrie is ~₹97 cr of EBITDA'],
      ['NARCL settlement conditions not met', 'Low', 'IBC application revived; the insolvency route against JPVL'],
      ['Governance', 'Medium', 'Chairman in custody; qualified audit; minority holders dependent on a 24% owner\'s intentions'],
    ], source: 'GAM Research; AR FY26; Q1FY27 results' } },
    { callout: `**Bottom line:** the rule gives ${rating} at {{dcf.tp|inr}} ({{dcf.upside|chg}}), just over the BUY line, and it assumes the disputed claims cost nothing. We would not buy on that alone: half the recompense claim takes the value below the price. The case for owning JPVL is the new owner settling the past (as it did with NARCL) and running the plants better; the case against is that the past is bigger than the company.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PPA', 'Power purchase agreement: a long-term contract to sell power to a distribution company at a regulated tariff'],
      ['Merchant sales', 'Power sold on the exchanges (IEX, PXIL, HPX) or under short bilateral deals at market prices'],
      ['PLF', 'Plant load factor: actual output as a share of the maximum possible'],
      ['MU', 'Million units (kWh)'],
      ['MPPMCL / UPPCL', 'Madhya Pradesh Power Management Co. / Uttar Pradesh Power Corporation: JPVL\'s PPA buyers'],
      ['Supercritical', 'A more efficient boiler design (Nigrie) than subcritical (Bina)'],
      ['FGD', 'Flue-gas desulphurisation: equipment to cut SO2; JPVL\'s plants were exempted in Jul-2025'],
      ['CCCPs', 'Cumulative compulsorily convertible preference shares: issued to lenders in 2019; convert into equity at the then market price'],
      ['Recompense', 'Lenders\' right, under a restructuring, to recover concessions they gave once the borrower can pay'],
      ['CIRP / IBC / NCLT', 'Corporate insolvency resolution process under the Insolvency and Bankruptcy Code, run by the National Company Law Tribunal'],
      ['NARCL', 'National Asset Reconstruction Company: bought SBI\'s JAL loans, including the claim on JPVL\'s guarantee'],
      ['DMG', 'Director of Mines & Geology, Andhra Pradesh: issued the sand-mining notices'],
      ['Qualified opinion', 'An audit opinion that says the accounts are fair except for named matters'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt and similar claims, here incl. CCCPs) over EBITDA'],
      ['Sep-28E', '½ FY28E + ½ FY29E: the year ending two years after our target date'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY20': 'Loss ₹2,147 cr: write-downs in the 2019 debt restructuring.',
  'interest@FY21': 'Interest down after the restructuring (borrowings ₹23,194 cr → ₹6,023 cr).',
  'ebitda@FY24': 'Peak: high exchange prices; ₹1.65 EBITDA per unit.',
  'otherIncome@FY24': 'Includes a ₹461 cr exceptional loss (Screener folds it into other income).',
  'ebitda@FY26': 'Lower exchange prices; ~₹100 cr one-off costs (provisions, FGD foreclosure).',
  'otherIncome@Q1FY27': 'Other income ₹30.7 cr less ₹193.6 cr coal-mine provision (exceptional).',
  'pat@Q1FY27': 'Tax credit on moving to the new regime (net ₹108 cr).',
  'sales@FY27E': `GAM: ${n0(bld[0].mu)} MU at ₹${n2(bld[0].rpk)}/kWh.`,
  'ebitda@FY28E': `GAM: ₹${n2(bld[1].epk)}/kWh as merchant prices normalise.`,
};

module.exports = { risks, glossary, statementNotes };
