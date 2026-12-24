// HDFC AMC report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./HDFCAMC.ctx');
const gaps = X.D.gaps.filter(g => !/primer/i.test(g));
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['AMC', 'Asset management company: the company that runs a mutual fund\'s schemes and earns a management fee on their assets.'],
      ['AUM; AAUM; QAAUM', 'Assets under management; average AUM over a year; average AUM over a quarter (the industry\'s standard measure of market share).'],
      ['Fee yield (bps)', 'Revenue from operations ÷ average AUM, in basis points (1 bp = 0.01%).'],
      ['Total expense ratio (TER); base expense ratio (BER)', 'The most a scheme may charge investors each year, set by SEBI by scheme size; the AMC\'s fee and distributors\' commissions come out of it. From April 2026 SEBI caps a base expense ratio that excludes statutory levies.'],
      ['SIP', 'Systematic investment plan: a fixed monthly investment into a scheme.'],
      ['Active equity; passive', 'Funds where a manager picks stocks; index funds and ETFs that track an index at a lower fee.'],
      ['Direct plan', 'A scheme plan bought without a distributor, with a lower expense ratio.'],
      ['Core profit; core EPS', 'Profit before treasury (other) income, taxed at the group rate; some brokers value AMCs on it and add the investment book.'],
      ['Treasury income', 'Interest, dividends and fair-value gains on the AMC\'s own investments (mostly its own schemes); in other income.'],
      ['ESOP charge', 'The accounting cost of employee stock options, spread over their vesting period.'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share. Forward = on next year\'s EPS. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians since 30-Sep-2021.'],
      ['PEG', 'P/E ÷ expected EPS growth rate.'],
      ['ROE', 'Profit to owners ÷ average shareholders\' equity.'],
      ['DCF', 'Value today of future free cash flows, discounted at the return investors require.'],
    ], source: 'GAM Research; SEBI; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const C = X.C, f = C.fy26, n0 = X.n0;
const statementNotes = {
  'sales@FY26': `Revenue from operations (AR FY26); Screener's ₹4,616 cr includes treasury income. AAUM +${Math.round(f.aaumGrowth)}% at a 46.3 bps yield.`,
  'otherIncome@FY26': `Mostly fair-value gains on the AMC's own investments (₹${n0(f.mtmGains)} cr, standalone note 20); swings with markets.`,
  'ebitda@FY26': `After an ESOP charge of ₹${n0(f.esop)} cr and CSR of ₹${n0(f.csr)} cr.`,
  'eps@FY26': 'Restated for the 1:1 bonus of November 2025; all years are on the post-bonus share count.',
  'dps@FY26': `Company: ₹${f.dps} a share for FY26 (${f.payout}% payout); earlier years restated for the bonus.`,
  'capex@FY26': 'Screener cash flow; MOSL shows ₹149 cr including lease (right-of-use) additions.',
  'ebitda@FY27E': `ESOP charge ~₹${n0(C.esopGuide.FY27)} cr in FY27, falling to ~₹${n0(C.esopGuide.FY29)} cr by FY29 (company guidance, via MOSL).`,
  'otherIncome@FY27E': '7% on the investment book, helped by ₹263 cr in Q1FY27; 6.5% a year after. Fair-value gains make the actual figure volatile.',
  'capex@FY27E': 'Technology and offices; excludes lease additions.',
  'dps@FY27E': '80% payout (FY24-26: 77-81%).',
};

module.exports = { glossary, statementNotes };
