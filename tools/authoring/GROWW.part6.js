// Groww report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./GROWW.ctx');
const gaps = X.D.gaps.filter(g => !/primer/i.test(g));
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['F&O; equity derivatives', 'Futures and options on indices and shares. Retail clients trade mostly index options; Groww reports "equity derivatives" as a share of income.'],
      ['Orders', 'Executed client orders. Groww earns a flat fee per order, so orders drive broking revenue.'],
      ['NSE active clients', 'Clients who traded on NSE in the last 12 months, as published monthly by NSE; the usual measure of broker market share.'],
      ['MTF', 'Margin trading facility: loans to clients to buy approved shares, secured on those shares. Groww charges a fixed 14.95%.'],
      ['Float', 'Interest Groww earns on client money placed with exchanges and clearing corporations.'],
      ['PL; LAS', 'Personal loans (unsecured) and loans against securities, lent by Groww Creditserv.'],
      ['AMC; AUM; SIP', 'Asset management company (Groww Mutual Fund); assets under management; systematic investment plan (a monthly mutual-fund purchase).'],
      ['Fisdom', 'Finwizard Technology, a wealth and broking business bought by Groww in Oct-2025.'],
      ['Lock-in', 'The period after an IPO during which existing shareholders cannot sell: six months for the venture funds (to 12-May-2026), longer for promoters and some pre-IPO shares.'],
      ['EBITDA (our basis)', 'Revenue from operations less employee and other expenses, before finance cost, depreciation and tax (Screener basis). Interest on the MTF and credit books is in revenue.'],
      ['P/E; P/B; forward; Sep-28E', 'Price ÷ earnings, price ÷ book value per share. Forward = on next year\'s figure. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians over the same window as Groww\'s own history (12-May-2026 to 30-Sep-2026).'],
      ['Recently-listed rule', 'For a stock listed less than a year, the house measures its own multiple from six months after listing, and the sector move over the same window. With so few weekly points we use every daily close.'],
      ['ROE; DCF; PEG', 'Profit ÷ average equity; value today of future free cash flows; P/E ÷ expected EPS growth.'],
    ], source: 'GAM Research; SEBI; NSE; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const f = X.FY26, n0 = X.n0, n1 = X.n1, RB = X.RB, CB = X.CB;
const statementNotes = {
  'sales@FY24': 'Revenue more than doubled; the year\'s loss comes from the exceptional charge on moving the parent from the US to India (below).',
  'pat@FY24': 'Reported loss after a ₹1,340 cr exceptional charge (Screener) on the US-to-India move; ~₹767 cr before it.',
  'sales@FY25': 'Revenue from operations per the AR FY26 comparatives (₹3,901.7 cr); Screener shows total income incl. ₹159.9 cr other income.',
  'pat@FY25': `Includes a ₹${n0(f.ltiReversalFy25)} cr reversal of long-term incentive cost.`,
  'sales@FY26': `Fees ₹${n0(f.fees)} cr (broking ~₹${n0(RB.fy26.broking)} cr) + loans ₹${n1(f.loanInterest)} cr + MTF ₹${n1(f.mtfInterest)} cr + float ₹${n1(f.floatInterest)} cr.`,
  'ebitda@FY26': `After employee ₹${n0(f.employee)} cr (ESOP ₹${n0(f.esop)} cr), marketing ₹${n0(f.marketing)} cr, technology ₹${n0(f.techSoftware)} cr, transaction charges ₹${n0(f.txnCharges)} cr and impairment ₹${n0(f.impairment)} cr.`,
  'eps@FY26': `Screener basis: all ~627 cr shares incl. the employee trust's 8.2 cr. The AR's basic EPS is ₹${f.epsBasic}.`,
  'sales@FY27E': `Broking ₹${n0(RB.broking[0])} cr, MTF ₹${n0(RB.mtf[0])} cr, float ₹${n0(RB.float[0])} cr, credit ₹${n0(RB.credit[0])} cr, other ₹${n0(RB.other[0])} cr.`,
  'ebitda@FY27E': `Employee ₹${n0(CB.employee[0])} cr, marketing ₹${n0(CB.marketing[0])} cr, technology and transaction ₹${n0(CB.techTxn[0])} cr, other ₹${n0(CB.other[0])} cr.`,
  'capex@FY27E': 'Technology and offices; no acquisitions assumed.',
};

module.exports = { glossary, statementNotes };
