// Authoring source for the TVS Holdings initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated, profit after minorities (TVSHLTD.patch.js), so the Excel model ties to Screener's consolidated
// file. The holding company's own debt, cash and income are standalone figures from the annual report.
// Part A (this file): chapters on reported financials. Part B: TVSHLTD.research.js, merging part2-6.
// Usage: node tools/authoring/TVSHLTD.js
const X = require('./TVSHLTD.ctx');
const { fs, path, RD, C, SA, SQ, QL, A26, A25, n0, n1, sh } = X;
const H = C.holdco, FYS = SA.map(a => a.fy), SRC = 'TVS Holdings annual reports and results filings, Screener.in (consolidated), GAM Research';
const mi = SA.map(a => a.consPatPreMi - Math.round(a.patAttr));

const financials = {
  id: 'trajectory', nav: 'Consolidated financials', kicker: 'Financials', title: 'Revenue has almost tripled in six years, but half the profit belongs to others',
  blocks: [
    { p: `Consolidated revenue was ₹${n0(A26.consRev)} cr in FY26, up 29%. Profit before minorities was ₹${n0(A26.consPatPreMi)} cr. TVS Holdings' shareholders own only half of that: ₹${n0(A26.patAttr)} cr, or ₹838 a share. The other half belongs to TVS Motor's other shareholders and to outside holders of the two lenders. These accounts are TVS Motor plus two lenders, seen from above.` },
    { pair: [
      { type: 'stacked', title: 'Automotive is 84% of revenue; lending grows faster', unit: 'Revenue (₹ crore)', x: FYS, series: [{ name: 'Automotive and other', values: SA.map(a => a.autoRev), fmt: 'num' }, { name: 'Financial services', values: SA.map(a => a.fsRev), fmt: 'num' }], labels: 'none', source: SRC },
      { type: 'column', title: 'Minorities took as much as TVS Holdings in FY26', unit: '₹ crore', x: FYS, series: [{ name: 'Profit for TVS Holdings', values: SA.map(a => Math.round(a.patAttr)), fmt: 'num' }, { name: 'Minorities\' share', values: mi, fmt: 'num' }], labels: 'none', source: SRC },
    ] },
    { pair: [
      { type: 'column', title: 'EPS rose five times between FY21 and FY26', unit: 'EPS after minorities (₹)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'num' }], labels: 'all', source: 'Screener.in; FY26 as filed; GAM estimates FY27-29E' },
      { type: 'line', title: 'Consolidated margin is up from 12% to 16%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 18, source: 'Screener.in; GAM estimates. EBITDA is before the lenders\' cost of funds' },
    ] },
    { exhibit: { type: 'table', title: 'The two blocks by quarter (₹ crore, as filed)', head: ['', ...QL], rows: [
      ['Automotive revenue', ...SQ.map(q => n0(q.autoRev))], ['Automotive EBIT', ...SQ.map(q => n0(q.autoEbit))], ['Automotive EBIT margin', ...SQ.map(q => q.autoMargin + '%')],
      ['Financial services revenue', ...SQ.map(q => n0(q.fsRev))], ['Financial services profit, after cost of funds', ...SQ.map(q => n0(q.fsEbit))], { hl: true, cells: ['**Profit for TVS Holdings**', ...SQ.map(q => `**${n0(q.patAttr)}**`)] },
    ], source: 'Segment statements in the quarterly results (Q3FY26 and Q1FY27 filings); Q4FY25 = full year less nine months' } },
    { p: 'Q1FY27 was the best quarter so far. Revenue rose 34%, profit for shareholders rose 82% to ₹610 cr (₹301.62 a share) and the automotive margin reached 8.7%. Almost all of it came from TVS Motor, which sold 28% more vehicles.' },
    { callout: '**So what:** the accounts are growing fast, but they are not the value of this stock. Only dividends and fees reach TVS Holdings (₹509 cr in FY26, against ₹1,696 cr of attributable profit). That is why we value it on its stakes, not on its P/E.' },
  ],
};

const P_ = H.pl;
const capital = {
  id: 'capital', nav: 'Holding-company cash', kicker: 'Capital allocation', title: 'Cash in: ₹509 cr a year. Cash out to Home Credit India: ₹738 cr in FY26, helped by new bonds',
  blocks: [
    { p: `On its own, TVS Holdings is small and simple. In FY26 it received ₹${n0(P_.FY26.dividend)} cr of dividends from TVS Motor and ₹${n0(P_.FY26.services)} cr of brand royalty and management fees, most of it also from TVS Motor. After interest, staff and other costs it earned ₹${n0(P_.FY26.pat)} cr. It paid ₹174 cr (₹86 a share) to its own shareholders. It also put ₹738 cr into Home Credit India and raised ₹650 cr of new bonds in March 2026 to do it.` },
    { pair: [
      { type: 'column', title: 'Income from the group: dividends and fees both rise', unit: 'TVS Holdings standalone (₹ crore)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Dividends received', values: [P_.FY24.dividend, P_.FY25.dividend, P_.FY26.dividend].map(Math.round), fmt: 'num' }, { name: 'Royalty and management fees', values: [P_.FY24.services, P_.FY25.services, P_.FY26.services].map(Math.round), fmt: 'num' }, { name: 'Interest paid', values: [P_.FY24.finance, P_.FY25.finance, P_.FY26.finance].map(Math.round), fmt: 'num' }], labels: 'all', source: 'TVS Holdings annual reports FY25 and FY26 (standalone)' },
      { type: 'column', title: 'Net debt more than tripled in two years, before preference shares', unit: 'Holding-company net debt (₹ crore)', x: ['Mar-24', 'Mar-25', 'Mar-26', 'Jun-26E', 'Sep-26E'], series: [{ name: 'Net debt', values: [H.mar24.netDebt, H.mar25.netDebt, H.mar26.netDebt, H.jun26.netDebtRoll, H.sep26.netDebtExNcrps].map(Math.round), fmt: 'num' }, { name: 'Own preference shares', values: [0, 0, 0, 0, H.sep26.ownNcrps], fmt: 'num' }], labels: 'all', source: 'TVS Holdings annual reports; Jun-26 and Sep-26 are GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Where the holding company\'s cash went (₹ crore, standalone)', head: ['', 'FY25', 'FY26', 'Q1FY27'], wide: [0], rows: [
      ['Dividends from TVS Motor', n0(P_.FY25.dividend), n0(P_.FY26.dividend), '–'], ['Royalty and management fees', n0(P_.FY25.services), n0(P_.FY26.services), n0(H.q1fy27.services)],
      ['Interest, staff and other costs', '−' + n0(P_.FY25.finance + P_.FY25.employees + P_.FY25.other), '−' + n0(P_.FY26.finance + P_.FY26.employees + P_.FY26.other), '−' + n0(H.q1fy27.revenue - H.q1fy27.pbt)],
      ['Profit after tax', n0(P_.FY25.pat), n0(P_.FY26.pat), n0(H.q1fy27.pat)], ['Invested in Home Credit India', '−599', '−738', '−176'], ['Sale of TVS Emerald (housing)', '486', '–', '–'], ['Dividends paid', '−188', '−174', '–'],
    ], source: 'FY26 annual report (standalone accounts, note 34); Q1FY27 results. FY25 profit includes a ₹103 cr gain on TVS Emerald and spare-parts trading' } },
    { callout: '**Verdict on capital allocation: mixed.** Home Credit India cost ₹6.29 a share in February 2025 and the latest shares were bought at ₹26.78, so the purchase looks good on paper. But much of the money was borrowed: the March 2026 purchase came from ₹650 cr of new bonds. CRISIL expects more to go in until March 2027. Shareholders also got ₹460 a share in bonus preference shares in September 2026. That is a deferred payout, and it is a debt of the company until it is redeemed.' },
  ],
};

const m25 = H.mar25, m26 = H.mar26;
const balance = {
  id: 'balance', nav: 'Net-debt bridge', kicker: 'Balance sheet', title: 'The debt that matters: ~₹1,377 cr at the holding company, about 1% of its assets',
  blocks: [
    { p: 'Consolidated borrowings were ₹36,156 cr at March 2026. Nearly all of it is what TVS Credit and Home Credit India borrow to lend. We do not deduct it again: it is already reflected in the value of those companies. What TVS Holdings owes directly is below.' },
    { exhibit: { type: 'table', title: 'From March to September 2026: how we get to net debt (₹ crore, standalone)', head: ['', 'Mar-25', 'Mar-26', 'Sep-26E'], wide: [0], rows: [
      ['Bonds (8.10% to 8.75%, due 2029-30)', n0(m25.ncd), n0(m26.ncd), '–'], ['Leases', n1(m25.leases), n1(m26.leases), '–'], ['Cash and mutual funds', '−' + n0(m25.cash + m25.mutualFunds), '−' + n0(m26.cash + m26.mutualFunds), '–'],
      ['Dividend receivable from TVS Motor', '–', '−' + n0(m26.dividendReceivable), '–'], ['Dividend payable, net of cash set aside', n0(m25.dividendPayable - m25.earmarkedBank), n0(m26.dividendPayable + m26.unclaimed - m26.earmarkedBank), '–'],
      { hl: true, cells: ['**Net debt**', `**${n0(m25.netDebt)}**`, `**${n0(m26.netDebt)}**`, ''] },
      ['Home Credit India shares, allotted on 2-Jul-2026', '', '', '+176'], ['Q1FY27 profit', '', '', '−9'], ['TVS Motor preference shares redeemed in September 2026 (with 6% coupon)', '', '', '−1,012'],
      { hl: true, cells: ['**Net debt before own preference shares**', '', '', `**${n0(H.sep26.netDebtExNcrps)}**`] }, ['Own 6% preference shares issued on 9-Sep-2026', '', '', '+931'],
      { hl: true, cells: ['**Total claims ahead of equity**', `**${n0(m25.netDebt)}**`, `**${n0(m26.netDebt)}**`, `**${n0(X.claims)}**`] }, ['Per TVS Holdings share (₹)', n0(m25.netDebt / sh), n0(m26.netDebt / sh), n0(X.claims / sh)],
    ], source: 'FY26 annual report standalone balance sheet and notes; CARE (8-Sep-2026); company letter of 9-Sep-2026. Sep-26E is our roll-forward: no September balance sheet was public on 30-Sep-2026. It leaves out July-September fees and interest, which we expect to be small' } },
    { p: 'The company reported net debt to equity of 1.18x at June 2026, up from 0.90x in March. That measure takes off only cash and near-cash. Gross debt rose to ₹2,093 cr, but our roll-forward says about ₹635 cr of it was still held in liquid assets. We could not check this, so it is a gap in our data. If we are wrong by ₹500 cr, the target moves by about ₹80 a share.' },
    { callout: '**Solvency is not the issue.** CARE puts the market value of the TVS Motor stake at about 49 times gross debt, and both agencies rate the company AA+ with a stable outlook. CARE would reconsider if cover fell below 10 times. The issue for shareholders is the opposite: how much of that value they will ever receive.' },
  ],
};

module.exports = { financials, capital, balance, RD };
Object.assign(module.exports, require('./TVSHLTD.statements'));

if (require.main === module) {
  const B = require('./TVSHLTD.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'TVSHLTD', listing: 'NSE: TVSHLTD · BSE: 520056', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Automobiles & Holding companies', cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
