// ICICI Lombard report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./ICICIGI.ctx');
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['General (non-life) insurer', 'An insurer of property, motor, health, liability and other one-year risks, as opposed to a life insurer.'],
      ['GWP; GDPI; 1/n basis', 'Gross written premium (incl. reinsurance accepted); gross direct premium income (direct business only). On the 1/n basis a multi-year policy counts one year\'s premium each year (IRDAI rule from 1-Oct-2024).'],
      ['NWP; NEP', 'Net written premium: GWP less premium ceded to reinsurers. Net earned premium: the part of NWP that relates to cover already provided.'],
      ['Claims (loss) ratio', 'Net incurred claims ÷ NEP.'],
      ['Expense ratio; combined ratio', 'Commission and operating expenses ÷ NWP; combined ratio = claims ratio + expense ratio (the company\'s definition). Below 100% is an underwriting profit.'],
      ['Underwriting result', 'Profit or loss on insurance before investment income.'],
      ['Float', 'Premium received but not yet paid out as claims (unearned premium and claims reserves), invested until needed.'],
      ['Motor OD / TP', 'Own damage (the insured\'s vehicle; priced freely) and third party (injury or damage to others; compulsory, tariff set by the regulator, claims set by courts).'],
      ['Realised gains; fair value change account', 'Gains booked by selling investments (in profit under Indian GAAP); unrealised gains and losses held in a reserve outside profit.'],
      ['Solvency ratio', 'Available capital ÷ the capital IRDAI requires; the minimum is 1.5x.'],
      ['Expenses of management (EoM)', 'Commissions plus operating costs as a share of premium, capped by IRDAI.'],
      ['Ind AS 117; IGAAP', 'The new insurance accounting standard (Star Health adopted it in FY27; ICICI Lombard has deferred it to FY28); the Indian GAAP rules ICICI Lombard reports on.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share; forward = on next full year\'s EPS; Sep-28E = half FY28E plus half FY29E.'],
      ['Residual income', 'Book value plus the present value of future profits above the cost of equity.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians over the same window as ICICI Lombard\'s (since 1-Apr-2021).'],
    ], source: 'GAM Research; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: X.D.gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY22': 'COVID Delta-wave health claims: combined ratio 108.8%. Bharti AXA General merged in from 8-Sep-2021.',
  'pat@FY25': '+31%: claims ratio 70.6% and higher investment income; 1/n accounting from 1-Oct-2024.',
  'pat@FY26': '₹2,772 cr after a ₹55 cr wage-code charge and ₹37 cr of investment impairments in Q4.',
  'pat@Q1FY27': '₹403 cr (−46%): two fire losses ₹63 cr and a ₹165 cr motor TP reserve after the Supreme Court ruling; ₹575 cr before them. Realised gains ₹183 cr vs ₹380 cr.',
  'pat@FY27E': 'Carries Q1FY27 as reported, including the one-offs (~₹172 cr after tax).',
  'combinedRatio@FY22': 'COVID claims.',
  'combinedRatio@FY27E': 'Includes ~0.9 point from the Q1 one-offs.',
  'gwp@FY22': '+32.6%: includes the merged Bharti AXA General business.',
  'sales@FY26': 'Screener\'s revenue for an insurer: net earned premium plus policyholders\' investment income; not gross premium.',
  'eps@FY26': 'Company basic EPS ₹55.74; Screener shows ₹55.61.',
  'investmentIncome@FY26': 'Policyholders\' ₹3,631 cr + shareholders\' ₹1,193 cr, including realised gains.',
};

module.exports = { glossary, statementNotes };
