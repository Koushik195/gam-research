// MOFSL report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./MOTILALOFS.ctx');
const gaps = X.D.gaps.filter(g => !/primer/i.test(g)).map(g => g.replace(/Rs(?=\d)/g, '₹'));
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Operating PAT', 'The company\'s profit after tax from its businesses (asset and private wealth, wealth management, capital markets, housing finance), excluding gains and losses on its own investments. Also called core PAT.'],
      ['Treasury book; treasury PAT', 'The group\'s own investments (mostly in its own funds), at market value; the profit or loss on them, including marks taken through other comprehensive income (OCI).'],
      ['Net revenue (deck basis)', 'Revenue of the operating businesses after finance cost and before costs, excluding treasury; the base for the company\'s cost-to-income ratio.'],
      ['AMC; PMS; AIF', 'Asset management company (mutual funds); portfolio management service (managed accounts); alternative investment fund (private equity, credit, real estate).'],
      ['PWM; RM', 'Private wealth management for rich families; relationship manager.'],
      ['ARR; TBR', 'Annual recurring revenue (fees on assets, trail, interest on margin loans); transaction-based revenue (one-off fees and brokerage).'],
      ['SIP', 'Systematic investment plan: a fixed monthly investment into a mutual fund.'],
      ['ADTO; MTF; F&O', 'Average daily turnover (market share in trading volumes); margin trade funding (loans to buy shares); futures and options.'],
      ['QIP; IPO', 'Qualified institutional placement (a share sale to institutions by a listed company); initial public offer.'],
      ['GNPA; NNPA; CRAR', 'Gross and net non-performing assets as a share of loans; capital adequacy ratio.'],
      ['SOTP', 'Sum of the parts: each business valued on its own and the values added up.'],
      ['Ex-treasury P/E', '(Market value − treasury book − housing finance at 1.2x book) ÷ operating PAT ex-housing finance: what the market pays for the fee businesses.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings. Forward = on next year\'s earnings. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians since 30-Sep-2021.'],
      ['P/B; DCF', 'Price ÷ book value; value today of future free cash flows, discounted at the return investors require.'],
    ], source: 'GAM Research; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g.replace(/Rs(?=\d)/g, '₹')]), source: 'GAM Research' } },
  ],
};

const f = X.C.fy26, n0 = X.n0;
const statementNotes = {
  'sales@FY26': `Screener basis: includes treasury fair-value changes, so it moves with markets. Operating net revenue (deck) was ₹${n0(f.netRevenue)} cr.`,
  'pat@FY26': `Includes treasury losses in the P&L. Operating PAT (company) was ₹${n0(f.opPat)} cr; treasury incl. OCI −₹317 cr.`,
  'interest@FY26': 'Mostly interest on borrowings that fund margin lending (MTF and loans against shares) and housing loans.',
  'eps@FY26': 'Screener consolidated EPS (Profit for EPS ÷ weighted shares). It includes treasury marks, so it is not a measure of operating earnings.',
  'eps@FY25': 'Includes ₹465 cr of treasury profit (incl. OCI, company deck).',
  'cfo@FY26': 'Operating cash flow includes changes in margin-funding and housing loans and in client balances; it is not a measure of earnings quality for a broker.',
  'sales@FY27E': 'Derived from the segment build: EBITDA + 0.947 × net revenue. FY27E includes Q1FY27\'s ₹1,105 cr of fair-value gains.',
  'pat@FY27E': 'Operating PAT + treasury profit (Q1FY27 actual, then 8% a year on the book). Treasury profit cannot be forecast; this is a normal return, not a view on markets.',
  'interest@FY27E': 'Set directly with the growth of the margin-funding and housing-finance books.',
  'dps@FY27E': '~20% of operating PAT, the company\'s stated average payout.',
};

module.exports = { glossary, statementNotes };
