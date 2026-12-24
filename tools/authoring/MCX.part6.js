// MCX report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./MCX.ctx');
const gaps = X.D.gaps.filter(g => !/primer/i.test(g));
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Futures; options on futures', 'A future is a contract to buy or sell a commodity at a set price on a later date; MCX\'s options give the right, not the obligation, to take a futures position.'],
      ['ADT', 'Average daily turnover: the value traded per trading day (single side). For options, notional = value of the underlying; premium = price paid for the options.'],
      ['Transaction fees', 'What the exchange charges per rupee traded: on notional turnover for futures, on premium for options.'],
      ['Clearing corporation (MCXCCL)', 'MCX\'s subsidiary that stands between buyer and seller of every trade and collects margins.'],
      ['Margins; margin money', 'Collateral members deposit against open positions; MCXCCL earns interest on the cash part, which it books as revenue.'],
      ['Core SGF', 'Core Settlement Guarantee Fund: a SEBI-mandated fund to complete trades if a member defaults; funded by the exchange, the clearing corporation and members.'],
      ['Statutory remittances', 'Stamp duty and taxes collected from traders and owed to the government.'],
      ['Own net cash', 'Cash and investments that belong to MCX\'s shareholders, after members\' money, the Core SGF and amounts owed to the government.'],
      ['Proprietary trading', 'Members trading on their own account rather than for clients.'],
      ['FPI', 'Foreign portfolio investor.'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share. Forward = on next year\'s EPS. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians since 30-Sep-2021.'],
      ['Trough year; regime break', 'A year whose EPS was a loss or below half the highest EPS of the previous three years (its forward-P/E weeks are left out of the history); a lasting change in the business that makes older multiples a poor guide (shown as sensitivity rows).'],
      ['ROE; DCF; PEG', 'Profit ÷ average equity; value today of future free cash flows; P/E ÷ expected EPS growth.'],
    ], source: 'GAM Research; SEBI; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const f = X.C.fy26, n0 = X.n0, n1 = X.n1;
const statementNotes = {
  'sales@FY26': `Transaction fees ₹${n0(f.txnFees)} cr (futures and options) plus ₹${n0(f.otherOpRev)} cr of other operating revenue, mostly interest on members' margin money (₹${n1(f.marginMoneyIncome)} cr).`,
  'ebitda@FY24': 'Trough year: repeated extensions of the old software vendor\'s contract at higher fees while the new platform was delayed; losses in two quarters.',
  'ebitda@FY26': `After ₹${n0(f.sgf)} cr of contributions to statutory funds and regulatory fees and ₹${n0(f.licence)} cr of product licence fees, both linked to volumes.`,
  'otherIncome@FY26': `Interest and gains on investments (₹${n1(f.investmentIncome)} cr of investment income); interest on members' margins is in revenue, not here.`,
  'eps@FY26': 'Restated for the 1:5 stock split (record date 2-Jan-2026); all years are on the post-split share count.',
  'cfo@FY26': 'Includes the rise in members\' trading margins (₹1,055 cr to ₹2,301 cr) and statutory remittances, which are owed back; not shareholders\' cash.',
  'sales@FY27E': 'Futures ADT ₹58,000 cr and options premium ADT ₹8,700 cr on 250 days; see the turnover and fee build.',
  'otherIncome@FY27E': '6.5% on MCX\'s own net cash only (₹2,482 cr at Mar-2026, our estimate), plus ₹10 cr of other items.',
  'capex@FY27E': 'Technology and the new businesses (coal exchange, electricity).',
};

module.exports = { glossary, statementNotes };
