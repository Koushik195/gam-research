// SBI Funds Management report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./SBIFUNDS.ctx');
const gaps = X.D.gaps.filter(g => !/primer/i.test(g));
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['AMC', 'Asset management company: the company that runs a mutual fund\'s schemes and earns a management fee on their assets.'],
      ['AUM; AAAUM; QAAUM', 'Assets under management; average AUM over a year; average AUM over a quarter (the industry\'s standard measure of market share).'],
      ['Active funds; passive funds', 'Active funds pick securities and charge higher fees; passive funds (ETFs, index funds) track an index at a far lower fee. SBI runs the EPFO\'s ETF investments, a large low-fee passive book.'],
      ['Arbitrage fund', 'A fund that buys shares and sells futures on them to earn the gap; taxed like equity, it earns ~30 bps for SBI against ~11 bps on liquid funds.'],
      ['Fee yield (bps)', 'Revenue from operations ÷ average AUM, in basis points (1 bp = 0.01%).'],
      ['Total expense ratio (TER); base expense ratio (BER)', 'The most a scheme may charge investors each year, set by SEBI by scheme size; the AMC\'s fee and distributors\' commissions come out of it. From April 2026 SEBI caps a base expense ratio that excludes statutory levies.'],
      ['SIP; SIF', 'Systematic investment plan: a fixed monthly investment. Specialised investment fund: a SEBI category between mutual funds and PMS, for larger tickets.'],
      ['AIF; PMS', 'Alternative investment fund; portfolio management service: products for wealthier and institutional investors outside mutual funds.'],
      ['B-30 cities', 'Places beyond the top 30 cities; AMFI reports AUM from them separately as a measure of reach.'],
      ['Offer for sale (OFS)', 'A sale of existing shares by shareholders; the company receives no money. SBI Funds\' IPO was entirely an OFS by SBI and Amundi.'],
      ['Minimum public shareholding', 'The SEBI rule that the public must hold at least 25% of a listed company; newly listed large companies get several years to reach it.'],
      ['Royalty (brand licence)', 'The fee SBI Funds pays SBI to use the "SBI" name: the higher of 0.20% of total income or 2% of profit after tax.'],
      ['Core profit; core EPS', 'Profit before treasury (other) income, taxed at the group rate; some brokers value AMCs on it and add the investment book.'],
      ['Treasury income', 'Interest, dividends and fair-value gains on the AMC\'s own investments (mostly its own schemes); in other income.'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share. Forward = on the next full year\'s EPS (FY28E on 30-Sep-2026). Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Thin own history', 'A stock listed less than ~3 months before the as-of date has too little price history for its own P/E median; the house rule then uses the median forward P/E of its peer set on the as-of date.'],
      ['Peer set; percentile', 'The five listed AMCs we cover. The 25th and 75th percentiles are the values a quarter of the way up and three quarters of the way up the sorted list; we use them for the bear and bull multiples.'],
      ['PEG', 'P/E ÷ expected EPS growth rate.'],
      ['ROE', 'Profit to owners ÷ average shareholders\' equity.'],
      ['DCF', 'Value today of future free cash flows, discounted at the return investors require.'],
    ], source: 'GAM Research; SEBI; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const C = X.C, f = C.fy26, n0 = X.n0, n1 = X.n1, Q1 = X.Q1;
const statementNotes = {
  'sales@FY26': `Revenue from operations (RHP restated consolidated P&L, PDF p.333): ₹${n1(f.revenue)} cr, mostly mutual-fund management fees, with PMS, advisory and AIF fees (~8% of revenue, call). Screener's ₹4,974 cr includes other income, which we move to other income. AAAUM ₹${n0(f.aaumBn)} bn at a ~36.3 bps yield (our arithmetic).`,
  'otherIncome@FY26': `RHP: other income ₹${n1(f.otherIncome)} cr (interest, dividends and fair-value gains on investments) plus ₹${n1(f.associate)} cr share of the associate's profit; Screener-derived ₹${n1(X.A.otherIncome[X.b])} cr shown here. −₹37.6 cr in Q4FY26 alone (standalone, fair-value losses).`,
  'ebitda@FY26': `After employee cost of ₹${n0(f.employee)} cr, other expenses of ₹${n0(f.otherExp)} cr (incl. the SBI royalty of ₹${n1(f.royaltyCr)} cr) and scheme expenses of ₹${n0(f.schemeExp)} cr.`,
  'eps@FY26': `Consolidated EPS on ${f.shares} cr shares (RHP: ₹${f.eps}). Earlier years from Screener on the current share count.`,
  'dps@FY26': `Dividends paid in FY26 of ₹${n0(f.dividendCr)} cr incl. a one-time special dividend before the IPO (RHP dividend table, PDF p.326): ~₹${n1(f.dividendCr / f.shares)} a share, ~180% of profit. Screener's 529% payout is on a different basis.`,
  'ebitda@FY27E': `Employee cost ~+10% a year (training costs in Q2-Q3, call); other costs with AUM. Q1FY27 standalone margin ${Q1.ebitdaMargin}%.`,
  'otherIncome@FY27E': `${X.AS.treasuryYield[0]}% on opening cash and investments, helped by ₹${n0(Q1.consOtherIncome)} cr in Q1FY27; ${X.AS.treasuryYield[1]}% a year after. Associate income shown separately. Fair-value gains make the actual figure volatile.`,
  'capex@FY27E': 'Technology, offices and branch fit-outs; excludes lease additions.',
  'dps@FY27E': `${X.AS.payout[0]}% payout of profit (the ordinary FY26 interim was ~64% of FY26 profit).`,
};

module.exports = { glossary, statementNotes };
