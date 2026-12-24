// Nippon Life India AMC report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./NAM-INDIA.ctx');
const gaps = X.D.gaps.filter(g => !/primer/i.test(g));
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['AMC', 'Asset management company: the company that runs a mutual fund\'s schemes and earns a management fee on their assets.'],
      ['AUM; AAAUM; QAAUM; MAAUM', 'Assets under management; average AUM over a year; average AUM over a quarter (the industry\'s standard measure of market share); average AUM over a month.'],
      ['Fee yield (bps)', 'Revenue from operations ÷ average AUM, in basis points (1 bp = 0.01%).'],
      ['Total expense ratio (TER); base expense ratio (BER)', 'The most a scheme may charge investors each year, set by SEBI by scheme size; the AMC\'s fee and distributors\' commissions come out of it. From April 2026 SEBI caps a base expense ratio that excludes statutory levies.'],
      ['ETF; bullion ETF', 'Exchange-traded fund: a passive fund listed on the stock exchange. Bullion ETFs hold gold or silver.'],
      ['SIP; SIF', 'Systematic investment plan: a fixed monthly investment into a scheme. Specialised investment fund: a new SEBI category between mutual funds and PMS.'],
      ['B-30', 'Cities beyond the top 30 by AUM; SEBI lets schemes pay extra to bring in money from them.'],
      ['AIF; PMS', 'Alternative investment fund; portfolio management service: products for wealthier investors outside mutual funds.'],
      ['Show cause notice (SCN); settlement', 'A SEBI notice setting out alleged violations and asking why action should not be taken; a settlement ends the proceedings for a payment without admission or denial.'],
      ['Emphasis of matter', 'A paragraph in which the auditor draws attention to a matter disclosed in the accounts, without qualifying its opinion.'],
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
  'sales@FY26': `Revenue from operations (AR FY26): management fees ₹${n0(f.mgmtFees)} cr plus PMS and advisory ₹${n0(f.pmsAdvisory)} cr; Screener's ₹2,924 cr includes treasury income. AAAUM +${Math.round(f.aaumGrowth)}% at a 40.2 bps yield.`,
  'otherIncome@FY26': `Fair-value gains on the AMC's own investments ₹${n0(f.mtmGains)} cr, interest ₹${n0(f.interestIncome)} cr (AR FY26 note 19); −₹33.5 cr in Q4FY26 alone.`,
  'ebitda@FY26': `After an ESOP charge of ₹${n0(f.esop)} cr and CSR of ₹${n0(f.csr)} cr.`,
  'eps@FY26': `Screener's EPS on ~63.8 cr shares; the accounts show basic ₹${f.epsBasic}, diluted ₹${f.epsDiluted}. No bonus or split since listing.`,
  'dps@FY26': `Company: ₹${f.dpsInterim} interim + ₹${f.dpsFinal} final = ₹${f.dps} a share for FY26 (${f.payout}% payout).`,
  'capex@FY25': 'Includes the new corporate office (₹517 cr building, AR FY26 fixed-asset note).',
  'ebitda@FY27E': 'Opex ex-ESOP +19% (guided 18-20% for six to eight quarters); ESOP ~₹60 cr (company guidance).',
  'otherIncome@FY27E': '9.2% on the investment book, helped by ₹170 cr in Q1FY27; 7% a year after. Fair-value gains make the actual figure volatile.',
  'capex@FY27E': 'Technology and offices; excludes lease additions.',
  'dps@FY27E': '90% payout (FY24-26: 89-94%).',
};

module.exports = { glossary, statementNotes };
