// CRISIL report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./CRISIL.ctx');
const { C, n1 } = X;
const c = C.cy25, oi = C.otherIncomeCy25;
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Credit rating; CRA', 'An opinion on the likelihood that a borrower repays a bond or loan on time; CRA = credit rating agency, registered with SEBI.'],
      ['Surveillance fee', 'The annual fee a rated borrower pays while its rating stays outstanding, after the initial rating fee.'],
      ['Bank-loan rating (BLR)', 'A rating of a company\'s bank loans; banks use it to set how much capital to hold against the loan.'],
      ['GAC', 'Global Analytical Centre: Crisil\'s teams doing analytical and research work for S&P Global Ratings, paid at cost plus a margin.'],
      ['RAS', 'Research, Analytics & Solutions: Crisil\'s second segment (Coalition Greenwich, Integral IQ, Intelligence).'],
      ['Benchmarking', 'Data that shows a bank how its revenue, market share or client service compares with peers (Coalition Greenwich\'s product).'],
      ['GCC', 'Global capability centre: a multinational\'s own back office and analytics centre, often in India; a competitor for outsourced work.'],
      ['KPO', 'Knowledge process outsourcing: outsourced research and analytics work.'],
      ['Transfer pricing', 'The price set for work between group companies; Crisil bills S&P at cost plus a fixed margin.'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share. Forward = on the next calendar year\'s EPS. Sep-28E = a quarter of CY27E plus three-quarters of CY28E: the twelve months the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians since 30-Sep-2021.'],
      ['PEG', 'P/E ÷ expected EPS growth rate.'],
      ['ROE', 'Net profit ÷ average shareholders\' equity.'],
      ['DCF', 'Value today of future free cash flows, discounted at the return investors require.'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What we could not verify (gaps)', head: ['Gap'], rows: X.D.gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree', head: ['Conflict and how we treated it'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@CY25': 'Ratings ₹1,078.7 cr (+18.4%), RAS ₹2,572.4 cr (+9.4%), less ₹2.1 cr inter-segment (AR 2025 note 39). PriceMetrix consolidated from 7-Nov-2025.',
  'otherIncome@CY25': `Mutual-fund gains ₹${n1(oi.gainOnMutualFunds)} cr, interest ₹${n1(oi.interestBankDeposits + oi.interestAmortisedCost)} cr, FX ₹${n1(oi.fxGain)} cr, dividends ₹${n1(oi.dividendFvoci)} cr (AR note 31). Screener shows the fund gains as "exceptional"; we treat them as recurring.`,
  'dep@CY25': `PPE ₹${n1(c.depSplit.ppe)} cr, right-of-use ₹${n1(c.depSplit.rou)} cr, intangibles ₹${n1(c.depSplit.intangibles)} cr (AR note 34). Up from ₹70 cr in CY24 as new leased offices started.`,
  'interest@CY25': 'Lease interest only; no bank debt.',
  'dps@CY25': `₹${c.dps} a share (${c.dpsSplit}); ${c.payout}% payout. Screener's payout row is shifted one year; CRISIL.patch.js realigns it.`,
  'capex@CY24': 'Office fit-outs.',
  'capex@CY25': 'Plus ₹285 cr net for PriceMetrix (an acquisition, not capex) and a ₹33 cr equity stake.',
  'sales@Q1CY26': 'Includes ~US$4.5 mn of Coalition Greenwich renewals closed early and a full quarter of PriceMetrix.',
  'sales@Q2CY26': 'Ratings +21.4%, RAS +30.1% (Jul-2026 deck).',
  'otherIncome@Q1CY26': 'Includes a ₹14.4 cr foreign-exchange gain.',
  'otherIncome@Q2CY26': 'After an ₹8.2 cr foreign-exchange loss.',
  'sales@CY26E': 'H1 CY26 actual ₹2,133 cr + H2 at +16% (Ratings +15%, RAS +16%).',
  'ebitda@CY26E': 'H1 29.4% margin, H2 ~30.5% (H2 CY25 30.3%).',
  'otherIncome@CY26E': '7.5% on treasury net of leases plus the H1 FX gain; FX not forecast after H1.',
  'dps@CY26E': '58% payout (CY25 58%, CY24 60%).',
};

module.exports = { glossary, statementNotes };
