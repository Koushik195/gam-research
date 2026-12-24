// ICICI Prudential AMC report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./ICICIAMC.ctx');
const gaps = X.D.gaps.filter(g => !/primer/i.test(g));
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['AMC', 'Asset management company: the company that runs a mutual fund\'s schemes and earns a management fee on their assets.'],
      ['AUM; AAAUM; QAAUM', 'Assets under management; average AUM over a year; average AUM over a quarter (the industry\'s standard measure of market share).'],
      ['Active funds; passive funds', 'Active funds pick securities and charge higher fees; passive funds (ETFs, index funds) track an index at a far lower fee.'],
      ['Equity hybrid', 'Funds that hold equity alongside debt or arbitrage (balanced advantage, multi-asset, equity savings); most carry equity-fund fees.'],
      ['Fee yield (bps)', 'Revenue from operations ÷ average AUM, in basis points (1 bp = 0.01%).'],
      ['Total expense ratio (TER); base expense ratio (BER)', 'The most a scheme may charge investors each year, set by SEBI by scheme size; the AMC\'s fee and distributors\' commissions come out of it. From April 2026 SEBI caps a base expense ratio that excludes statutory levies.'],
      ['SIP; STP; SIF', 'Systematic investment plan: a fixed monthly investment. Systematic transfer plan: a fixed monthly switch between schemes. Specialised investment fund: a new SEBI category between mutual funds and PMS.'],
      ['AIF; PMS; alternates', 'Alternative investment fund; portfolio management service: products for wealthier investors outside mutual funds. ICICI Prudential reports them with offshore advisory as "alternates".'],
      ['Common control', 'A purchase between companies with the same parent; the accounts combine the businesses from the earliest period shown, so past figures are restated.'],
      ['Offer for sale (OFS)', 'A sale of existing shares by shareholders; the company receives no money. ICICI Prudential AMC\'s IPO was entirely an OFS by Prudential.'],
      ['Bonus issue; split', 'Free new shares to existing holders (here 1.8 for each 1) and a cut in face value (here ₹10 to ₹1). Neither changes the company\'s value; per-share figures before them are divided by the same factor.'],
      ['Minimum public shareholding', 'The SEBI rule on how much of a listed company the public must hold; newly listed large companies get several years to reach it.'],
      ['Core profit; core EPS', 'Profit before treasury (other) income, taxed at the group rate; some brokers value AMCs on it and add the investment book.'],
      ['Treasury income', 'Interest, dividends and fair-value gains on the AMC\'s own investments (mostly its own schemes and AIFs); in other income.'],
      ['ESOS / ESOP charge', 'The accounting cost of employee stock options, spread over their vesting period.'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share. Forward = on next year\'s EPS. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Recently-listed window', 'For a stock with less than five years of listed history, the own P/E median starts six months after listing (skipping the IPO months), and the sector move is measured over the same window.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians since 19-Jun-2026 (six months after ICICI Prudential AMC listed).'],
      ['PEG', 'P/E ÷ expected EPS growth rate.'],
      ['ROE', 'Profit to owners ÷ average shareholders\' equity.'],
      ['DCF', 'Value today of future free cash flows, discounted at the return investors require.'],
    ], source: 'GAM Research; SEBI; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const C = X.C, f = C.fy26, n0 = X.n0, n1 = X.n1;
const statementNotes = {
  'sales@FY26': `Revenue from operations (AR FY26 note 21): mutual fund management fees ₹${n0(f.mfFees)} cr, PMS and AIF fees ₹${n0(f.altFees)} cr, advisory ₹${n0(f.advisoryFees)} cr; Screener's ₹5,999 cr includes treasury income, which we move to other income. AAAUM ₹${n0(f.aaumBn)} bn at a 55.7 bps yield. The Q1FY27 deck restates FY26 for ICICI Venture (₹${n0(f.revenueRestated)} cr); we keep the audited figure.`,
  'otherIncome@FY26': `AR FY26 note 22: realised gains ₹${n0(f.gainsRealised)} cr, unrealised gains ₹${n0(f.gainsUnrealised)} cr, interest ₹${n0(f.interestIncome)} cr; total ₹${n1(f.otherIncome)} cr (Screener-derived ₹236.4 cr shown here; the gap is rounding). −₹89.9 cr in Q4FY26 alone (fair-value losses).`,
  'ebitda@FY26': `After share-based pay of ₹${n1(f.esop)} cr, CSR of ₹${n0(f.csr)} cr, the ICICI trademark licence of ₹${n1(f.trademark)} cr and fees and commission of ₹${n0(f.fees)} cr (mostly PMS/AIF distribution).`,
  'eps@FY26': `EPS on the post-bonus ${f.shares} cr shares (accounts: ₹${f.eps}). FY21-25 EPS from Screener (already on the post-split ₹1 share count, ~17.65 cr) divided by 2.8 for the 1.8-for-1 bonus of Nov-2025.`,
  'dps@FY26': `Company: ₹${f.dps} a share for FY26 incl. the ₹${f.dpsFinal} final, an ${f.payout}% payout.`,
  'ebitda@FY27E': 'Employee cost at ~₹200 cr a quarter including ₹64-68 cr of ESOP cost for the year (company guidance); other costs with inflation; fees and commission with alternates.',
  'otherIncome@FY27E': `${X.AS.treasuryYield[0]}% on the investment book, helped by ₹180.8 cr in Q1FY27; 7.5% a year after. Fair-value gains make the actual figure volatile.`,
  'capex@FY27E': 'Technology and offices; excludes lease additions.',
  'dps@FY27E': '80% payout (FY26: 81%).',
};

module.exports = { glossary, statementNotes };
