// Nuvama Wealth report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./NUVAMA.ctx');
const gaps = X.D.gaps.filter(g => !/primer/i.test(g));
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Client assets; AUM', 'Assets clients hold or invest through Nuvama (incl. custody); assets under management are those Nuvama manages in its own funds.'],
      ['MPIS', 'Managed products and investment solutions: mutual funds, PMS and AIFs that Nuvama Wealth distributes, earning a recurring trail.'],
      ['ARR assets; ARR', 'In Nuvama Private, assets on which clients pay an annual recurring fee (advisory and managed accounts); annual recurring revenue.'],
      ['Net new money (NNM); net flows', 'Money clients brought in less money they took out in the period.'],
      ['Asset services', 'Clearing (settling trades and holding margin for exchange members and investors), custody (holding securities) and fund accounting for foreign investors, AIFs and brokers.'],
      ['Professional clearing member', 'A firm that clears and settles trades on an exchange on behalf of trading members and their clients and collects their margins.'],
      ['Capital markets', 'Institutional equities broking and research, investment banking (IPOs, blocks, M&A) and fixed income.'],
      ['UHNI; HNI; EWM', 'Ultra-high-net-worth individual; high-net-worth individual; external wealth manager (an independent adviser using Nuvama\'s platform).'],
      ['AIF; PMS', 'Alternative investment fund (private equity, credit, real estate and others); portfolio management service (a managed account of listed securities).'],
      ['Company (net) basis; gross basis', 'The deck shows revenue after finance cost and variable costs; the accounts and Screener show revenue before them, with finance cost below EBITDA.'],
      ['Cost-to-income', 'Costs ÷ revenue on the company basis.'],
      ['ESAR', 'Employee stock appreciation right: pays the rise in the share price above a set price, in shares; dilutes less than an option for the same grant.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share. Forward = on next year\'s EPS. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians over the same window as Nuvama\'s (since 1-Apr-2024).'],
      ['P/B; DCF', 'Price ÷ book value per share; value today of future free cash flows, discounted at the return investors require.'],
    ], source: 'GAM Research; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const C = X.C, f = C.fy26, n0 = X.n0;
const statementNotes = {
  'sales@FY26': `Gross basis (Screener). The company's net revenue was ₹${n0(f.rev)} cr: wealth ₹${n0(f.wm)} cr, asset services ₹${f.as} cr, capital markets ₹${f.cm} cr, asset management ₹${f.am} cr.`,
  'ebitda@FY26': `Before finance cost of ₹${n0(f.finCost)} cr.`,
  'interest@FY26': `Interest on debt securities and borrowings that fund the loan book (gross ₹${n0(f.loansGross)} cr at Mar-2026) and trading inventory, plus leases.`,
  'dep@FY26': 'Includes depreciation of leased offices (right-of-use assets).',
  'eps@FY26': `Screener consolidated EPS; AR basic ₹${f.epsBasic}, diluted ₹${f.epsDiluted}. All years on the post-split basis (1:5, Dec-2025).`,
  'eps@FY24': 'First full year after the Sep-2023 demerger; earlier years on Screener belong to the pre-demerger company.',
  'dps@FY26': `Company: ₹${f.dps} a share for FY26 (₹14 interim, ₹14 final).`,
  'cfo@FY26': 'Negative because loan-book growth and changes in client balances are operating cash flows.',
  'sales@FY27E': 'Derived from the company-basis build: EBITDA + (company costs − depreciation) + variable expenses netted in the deck.',
  'interest@FY27E': 'Set directly: Q1FY27 run-rate (₹295 cr) as the loan book grows, then ~15% a year.',
  'dps@FY27E': '50% payout (FY26: ~49%).',
};

module.exports = { glossary, statementNotes };
