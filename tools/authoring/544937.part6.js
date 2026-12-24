// NSE (544937) report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./544937.ctx');
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Cash market', 'Buying and selling shares for delivery; NSE charges a fee on the value traded.'],
      ['Futures and options (F&O)', 'Contracts on an index or share. Futures are charged on the value of the contract; options on the premium paid, not the much larger notional value.'],
      ['Weekly expiry', 'Index options that expire every week. Since Sep-2025 NSE\'s expire on Tuesdays and BSE\'s on Thursdays; SEBI allows each exchange one weekly index contract.'],
      ['ADTV', 'Average daily turnover: the value traded on an average trading day.'],
      ['Options premium share', 'NSE\'s share of the premium paid on all equity options traded in India.'],
      ['Transaction charges', 'Fees an exchange earns on each trade; ~79% of NSE\'s revenue.'],
      ['Colocation (racks)', 'Space in the exchange\'s data centre rented to brokers so their servers sit next to the trading system.'],
      ['Core Settlement Guarantee Fund (Core SGF)', 'A fund at the clearing corporation that guarantees trades if a member defaults; exchanges must contribute to it. The money is not NSE\'s to spend.'],
      ['Margin money', 'Collateral members deposit with the clearing corporation; it sits on NSE\'s consolidated balance sheet but belongs to them.'],
      ['Own net cash', 'Cash and investments less money that belongs to others (margins, the Core SGF, other liabilities to members) less debt; our arithmetic.'],
      ['Settlement (with SEBI)', 'Paying a fee to close regulatory proceedings without admitting or denying the findings.'],
      ['STT', 'Securities transaction tax, paid by traders to the government on each trade.'],
      ['Public Interest Director', 'A director of a market-infrastructure institution appointed with SEBI\'s approval to represent the public interest.'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share. Forward = on next year\'s EPS (FY28E at 30-Sep-2026). Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Thin own history', 'The stock has traded too briefly for its own multiple to be a guide; we use the peer set\'s multiple instead.'],
      ['PEG', 'P/E ÷ expected EPS growth rate.'],
      ['Offer for sale (OFS)', 'An IPO in which existing holders sell shares; the company raises no money.'],
      ['ROE', 'Profit to owners ÷ average shareholders\' equity.'],
      ['DCF', 'Value today of future free cash flows, discounted at the return investors require.'],
    ], source: 'GAM Research; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: X.D.gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const C = X.C;
const statementNotes = {
  'sales@FY25': '+16%: transaction charges +12%; options premium ADTV peaked in FY25.',
  'sales@FY26': `−3%: options ₹${Math.round(C.fy26.opt)} cr after SEBI's one-weekly-expiry rule; cash ₹${Math.round(C.fy26.cash)} cr, futures ₹${Math.round(C.fy26.fut)} cr.`,
  'ebitda@FY24': 'After a ₹1,500 cr extra Core SGF contribution.',
  'ebitda@FY26': `After ₹${Math.round(C.fy26.settlementFees)} cr of SEBI settlement fees (colocation and dark fibre mostly) and a ₹${Math.round(C.fy26.labourCode)} cr labour-code charge; NSE's normalised EBITDA margin ${(Math.round(C.fy26.normEbitdaMargin*10)/10)}%.`,
  'otherIncome@FY25': 'Includes a ₹1,209 cr gain on selling stakes in associates.',
  'otherIncome@FY26': `Includes the ₹${Math.round(C.fy26.nsdlGain)} cr gain on selling NSDL shares in its IPO and ₹${Math.round(C.fy26.taxRefundInterest)} cr of interest on tax refunds.`,
  'pat@FY26': `Includes ₹${Math.round(C.fy26.discontinued)} cr from discontinued operations; continuing ₹${Math.round(C.fy26.patCont)} cr.`,
  'cfo@FY26': `Includes the rise in members' margin money (₹${Math.round(C.fy26.marginMoney)} cr at Mar-2026); not a measure of the business.`,
  'dps@FY26': `Company: final dividend ₹${C.fy26.dps} a share (₹${Math.round(C.fy26.dividendCr)} cr). The row is Screener's figure.`,
  'sales@FY27E': 'Q1FY27 revenue ₹4,560 cr (+13%); options share 68.5%.',
  'ebitda@FY27E': 'No new settlements or extra Core SGF contributions assumed.',
  'otherIncome@FY27E': '7.5% on own net cash (~₹26,900 cr at Mar-2026) plus associates; money held for members is excluded.',
  'cfo@FY27E': 'Forecasts exclude movements in members\' money; the reported years include them, so the two do not compare directly.',
};

module.exports = { glossary, statementNotes };
