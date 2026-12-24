// Star Health report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./STARHEALTH.ctx');
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Standalone health insurer (SAHI)', 'An insurer licensed to sell only health, personal accident and travel cover (Star Health, Niva Bupa, Care Health), as opposed to multi-line general insurers.'],
      ['GWP; 1/n basis', 'Gross written premium: premium sold in the period. On the 1/n basis a multi-year policy counts one year\'s premium each year; on the \'n\' basis it all counts when sold.'],
      ['Insurance revenue', 'Under Ind AS 117, the premium earned for cover provided in the period (gross of reinsurance): roughly the old "earned premium".'],
      ['Claims (loss) ratio', 'Claims ÷ insurance revenue. Expense ratio: commissions, running costs, net reinsurance and the insurance finance charge ÷ insurance revenue.'],
      ['Combined ratio; CISR', 'Claims ratio + expense ratio; below 100% means a profit on insurance itself. CISR is the company\'s combined insurance service ratio, which leaves out the insurance finance charge.'],
      ['Underwriting result', 'Profit or loss on insurance before investment income.'],
      ['Float', 'Premiums received but not yet paid out as claims (unearned premium and claims reserves), invested until needed.'],
      ['Mark-to-market (MTM); normalised profit', 'Gains or losses from revaluing investments at market prices; under Ind AS they hit profit. Normalised profit is the company\'s profit restated at an 8% investment yield.'],
      ['Ind AS 117; IGAAP', 'The new insurance accounting standard (from FY27 for Indian insurers); the old Indian rules, still used for solvency.'],
      ['Deferred acquisition cost (DAC)', 'Commissions on new policies spread over the cover period instead of being expensed at once.'],
      ['Solvency ratio', 'Available capital ÷ the capital IRDAI requires; the minimum is 1.5x.'],
      ['Expenses of management (EoM)', 'Commissions plus operating costs as a share of premium, capped by IRDAI.'],
      ['Persistency', 'Share of premium renewed by existing customers.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share; forward = on next year\'s EPS; Sep-28E = half FY28E plus half FY29E.'],
      ['Residual income', 'Book value plus the present value of future profits above the cost of equity.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians over the same window as Star Health\'s (since 1-Jul-2022).'],
    ], source: 'GAM Research; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: X.D.gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY26': 'Ind AS (company restatement): ₹911 cr vs ₹557 cr on IGAAP. The gap is mostly deferred acquisition cost (+₹633 cr), less unrealised investment losses (−₹138 cr) and tax.',
  'pat@FY25': 'Ind AS (company restatement): ₹787 cr vs ₹646 cr on IGAAP.',
  'pat@FY24': 'IGAAP (₹845 cr); the company gives ₹1,103 cr on Ind AS without the full statement.',
  'pat@FY22': 'COVID claims: IGAAP loss.',
  'pat@FY21': 'COVID claims: IGAAP loss.',
  'pat@Q1FY26': 'Ind AS comparative published with Q1FY27 (Screener back-filled it); the IGAAP figure first reported was lower.',
  'pat@Q4FY26': 'IGAAP as first reported (₹111 cr). On Ind AS the quarter was a ₹55 cr loss after a ₹558 cr mark-to-market loss on equities.',
  'pat@Q1FY27': `Ind AS. Includes a ₹296 cr mark-to-market gain; normalised profit ₹386 cr (₹267 cr in Q1FY26).`,
  'pat@FY27E': 'Ind AS, including Q1FY27\'s mark-to-market gain; normalised at 8% about ₹1,550 cr.',
  'eps@FY26': 'Ind AS basic EPS ₹15.49 (AR FY26); IGAAP ₹9.47.',
  'pbt@FY26': 'Ind AS: underwriting ₹198 cr + investment income ₹1,091 cr − insurance finance and other finance costs.',
  'sales@FY26': 'Screener\'s IGAAP revenue (premium earned + investment income); not the Ind AS insurance revenue (₹17,999 cr).',
  'combinedRatio@FY25': 'Underwriting loss of ₹151 cr: claims ratio 69.8%.',
  'gwp@FY27E': 'GST exemption from 22-Sep-2025 lifts H1; the base effect fades from Q3FY27.',
  'investmentIncome@FY26': 'Includes a ₹127 cr mark-to-market loss (yield 5.8%).',
};

module.exports = { glossary, statementNotes };
