// Authoring source for the Bombay Burmah (BBTC) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated, profit after minorities (BBTC.patch.js), so the Excel model ties to Screener's consolidated file.
// The holding company's own cash, debt and income come from the annual reports of Bombay Burmah and Britannia.
// Part A (this file): chapters on reported financials. Part B: BBTC.research.js, merging part2-6.
// Usage: node tools/authoring/BBTC.js
const X = require('./BBTC.ctx');
const { fs, path, RD, C, SA, SQ, QL, A26, A25, n0, n1, sh, MB, ROLL, H } = X;
const FYS = SA.map(a => a.fy), SRC = 'Bombay Burmah and Britannia annual reports and results filings, Screener.in (consolidated), GAM Research';
const mi = SA.map(a => Math.round(a.consPatPreMi - a.patAttr)), ST = C.standalone, DV = C.dividends, BS = H.britanniaShares;

const financials = {
  id: 'trajectory', nav: 'Consolidated financials', kicker: 'Financials', title: 'The accounts are Britannia\'s; half the profit belongs to other people',
  blocks: [
    { p: `Consolidated revenue was ₹${n0(A26.consRev)} cr in FY26, up 7%. Of this, ₹${n0(A26.foodRev)} cr (98%) was Britannia. Profit before minorities was ₹${n0(A26.consPatPreMi)} cr. Bombay Burmah's shareholders own about half of that: ₹${n0(A26.patAttr)} cr, or ₹178.10 a share. The other half belongs to Britannia's other shareholders. The accounts show a large food company. The stock is a claim on half of one, held at a distance.` },
    { pair: [
      { type: 'stacked', title: 'Britannia is 98% of revenue', unit: 'Revenue (₹ crore)', x: FYS, series: [{ name: 'Food (Britannia)', values: SA.map(a => a.foodRev), fmt: 'num' }, { name: 'Own businesses', values: SA.map(a => a.ownRev), fmt: 'num' }], labels: 'none', source: SRC },
      { type: 'column', title: 'FY23: the Go Airlines write-offs cost shareholders ₹1,676 cr', unit: '₹ crore', x: FYS, series: [{ name: 'Profit for Bombay Burmah holders', values: SA.map(a => Math.round(a.patAttr)), fmt: 'num' }, { name: 'Minorities\' share', values: mi, fmt: 'num' }], labels: 'none', source: SRC },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: a loss in FY23, then a record ₹178 in FY26', unit: 'EPS after minorities (₹)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'num' }], labels: 'all', source: 'Screener.in; FY26 as filed; GAM estimates FY27-29E' },
      { type: 'column', title: 'Outside Britannia, the group loses money before investment income', unit: 'EBITDA of own businesses and holding costs (₹ crore)', x: FYS, series: [{ name: 'Consolidated EBITDA less Britannia\'s', values: SA.map(a => a.ownEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (Bombay Burmah consolidated less Britannia consolidated). FY22-FY24 include Go Airlines related charges' },
    ] },
    { exhibit: { type: 'table', title: 'The two blocks by quarter (₹ crore)', head: ['', ...QL], rows: [
      ['Britannia revenue', ...SQ.map(q => n0(q.foodRev))], ['Britannia EBITDA', ...SQ.map(q => n0(q.foodEbitda))], ['Britannia EBITDA margin', ...SQ.map(q => q.foodMargin + '%')],
      ['Own businesses revenue', ...SQ.map(q => n0(q.ownRev))], ['Own businesses and holding costs, EBITDA', ...SQ.map(q => n0(q.ownEbitda))], { hl: true, cells: ['**Profit for Bombay Burmah holders**', ...SQ.map(q => `**${n0(q.patAttr)}**`)] },
    ], source: 'Screener.in quarterly results of Bombay Burmah and Britannia (consolidated); own = the difference' } },
    { p: `Q1FY27 revenue rose 8% and profit for shareholders rose 19.7% to ₹${n1(C.q1fy27.patAttr)} cr (₹41.31 a share). That includes a ₹14.87 cr gain on the sale of a tea estate. Britannia did the rest: its volumes grew about 9%, though its margin slipped to 16.8% as palm oil, sugar and fuel costs rose.` },
    { callout: `**So what:** these accounts are not the value of this stock. Britannia's profit stays in Britannia until it pays a dividend, and the dividend stops in Mauritius and the UK (next chapter). Of the ₹${n0(A26.patAttr)} cr of FY26 profit shown for shareholders, they were paid ₹${n0(DV.fy26Outflow)} cr. That is why we value the stock on its stakes less a discount, not on its P/E of ${n1(X.price / X.ttmEps)}x (price over the last four quarters' EPS).` },
  ],
};

const divIn = [73.5, 75, 90.5].map(d => Math.round(d * BS));
const capital = {
  id: 'capital', nav: 'Where the cash stops', kicker: 'Capital allocation', title: 'Britannia pays the group about ₹1,100 cr a year. Shareholders here get ₹119 cr',
  blocks: [
    { p: `This is the centre of the case. Britannia pays out most of its profit. The group's 12.17 crore shares earned ₹${n0(divIn[1])} cr of dividends in FY26 and ₹${n0(divIn[2])} cr in August 2026. The money goes to wholly owned companies in the UK, Singapore and Mauritius. From there, ₹${n0(ST.FY26.dividendFromSubsidiaries)} cr reached the parent in FY26, and the parent paid ₹${n0(DV.fy26Outflow)} cr (₹17 a share) to its own shareholders. The rest stays overseas as bonds, funds and deposits.` },
    { pair: [
      { type: 'column', title: 'About a tenth of Britannia\'s dividend reaches Bombay Burmah holders', unit: '₹ crore', x: ['FY25', 'FY26', 'FY27 (to Sep-26)'], series: [{ name: 'Britannia dividend to the group', values: divIn, fmt: 'num' }, { name: 'Passed up to the parent', values: [Math.round(ST.FY25.dividendFromSubsidiaries), Math.round(ST.FY26.dividendFromSubsidiaries), 0], fmt: 'num' }, { name: 'Paid to Bombay Burmah holders', values: [Math.round(17 * H.shares), Math.round(DV.fy26Outflow), 0], fmt: 'num' }], labels: 'all', source: 'Britannia annual report FY26 (dividends of ₹73.50, ₹75 and ₹90.50 a share × 12.17 cr shares); Bombay Burmah annual reports FY25-FY26. No dividend was declared between April and September 2026' },
      { type: 'column', title: 'Dividend per share: ₹1.20 for years, ₹17 since FY25', unit: 'Dividend declared (₹ per share)', x: Object.keys(DV.perShare), series: [{ name: 'Dividend', values: Object.values(DV.perShare), fmt: 'n1' }], labels: 'all', source: 'Bombay Burmah annual reports FY21-FY26' },
    ] },
    { exhibit: { type: 'table', title: 'The parent company on its own (₹ crore, standalone)', head: ['', 'FY25', 'FY26', 'Q1FY27'], wide: [0], rows: [
      ['Revenue: tea, auto electric parts, dental products', n0(ST.FY25.revenue), n0(ST.FY26.revenue), n0(ST.Q1FY27.revenue)], ['Dividends from subsidiaries', n0(ST.FY25.dividendFromSubsidiaries), n0(ST.FY26.dividendFromSubsidiaries), '–'], ['Interest paid', '−' + n0(ST.FY25.finance), '−' + n0(ST.FY26.finance), '−' + n1(ST.Q1FY27.finance)],
      ['Profit before tax and one-offs', n0(ST.FY25.pbtBeforeExceptional), n0(ST.FY26.pbtBeforeExceptional), n1(ST.Q1FY27.pbtBeforeExceptional).replace('-', '−')], ['One-off gains (estate and share sales)', n0(ST.FY25.exceptional), n0(ST.FY26.exceptional), n1(ST.Q1FY27.exceptional)], { hl: true, cells: ['**Profit after tax**', `**${n0(ST.FY25.pat)}**`, `**${n0(ST.FY26.pat)}**`, `**${n1(ST.Q1FY27.pat)}**`] },
      ['Borrowings at period end', n0(ST.FY25.borrowings), n0(ST.FY26.borrowings), 'n.d.'], ['Net worth at period end', n0(ST.FY25.netWorth), n0(ST.FY26.netWorth), n0(ST.Q1FY27.netWorth)],
    ], source: 'FY26 annual report (standalone accounts); Q1FY27 results (13-Aug-2026). FY26 one-off gains: ₹90.82 cr on estates and ₹45.48 cr on moving Bombay Dyeing shares to a subsidiary' } },
    { p: `Without the dividends from its subsidiaries, the parent lost about ₹48 cr in FY26 before one-offs. India Ratings counts operating losses in each of FY23, FY24 and FY25. So the listed company depends on money sent up from below, and the family decides how much is sent.` },
    { callout: '**Verdict on capital allocation: poor record, improving.** Between FY22 and FY24 the group put about ₹3,400 cr into Go Airlines, the family airline, and lost it all (see the Go Airlines chapter). Since then debt has been repaid, a loss-making tea estate has been closed, another sold, and the dividend raised fourteen times. But the payout is still a tenth of what comes in, and there is no stated policy.' },
  ],
};

const yrs = Object.keys(MB), lab = d => `Mar-${d.slice(2, 4)}`;
const balance = {
  id: 'balance', nav: 'Cash outside Britannia', kicker: 'Balance sheet', title: `Outside Britannia the group holds about ₹${n0(ROLL.nfa)} cr of net financial assets`,
  blocks: [
    { p: 'Consolidated borrowings were ₹1,556 cr at March 2026, but ₹1,358 cr of that is Britannia\'s own and is already in Britannia\'s share price. What matters for this stock is what the group owns and owes outside Britannia. No filing gives that number, so we take the group\'s consolidated financial assets and borrowings and subtract Britannia\'s.' },
    { exhibit: { type: 'table', title: 'Net financial assets outside Britannia (₹ crore)', head: ['', ...yrs.map(lab), 'Sep-26E'], wide: [0], rows: [
      ['Group financial assets (investments, deposits, cash, loans)', ...yrs.map(y => n0(MB[y].groupFinAssets)), ''], ['Less: Britannia\'s', ...yrs.map(y => '−' + n0(MB[y].britFinAssets)), ''], ['**= Outside Britannia**', ...yrs.map(y => `**${n0(MB[y].exFinAssets)}**`), ''],
      ['Group borrowings', ...yrs.map(y => n0(MB[y].groupBorrowings)), ''], ['Less: Britannia\'s', ...yrs.map(y => '−' + n0(MB[y].britBorrowings)), ''], ['**= Outside Britannia**', ...yrs.map(y => `**${n0(MB[y].exBorrowings)}**`), ''],
      { hl: true, cells: ['**Net financial assets outside Britannia**', ...yrs.map(y => `**${n0(MB[y].nfa)}**`), ''] }, ['Britannia final dividend received in August 2026, after 10.9% tax', ...yrs.map(() => ''), `+${n0(ROLL.britanniaDividendNet)}`],
      { hl: true, cells: ['**Used in our valuation**', ...yrs.map(() => ''), `**${n0(ROLL.nfa)}**`] }, ['Per Bombay Burmah share (₹)', ...yrs.map(y => n0(MB[y].nfa / sh)), n0(ROLL.nfa / sh)],
    ], source: 'Consolidated balance sheets in the annual reports of Bombay Burmah and Britannia, FY22, FY24 and FY26. Associates, leases and trade items left out. Sep-26E is our roll-forward: no September balance sheet was public on 30-Sep-2026' } },
    { p: 'The table tells the Go Airlines story in numbers. In March 2022 and 2023 the group outside Britannia had ₹3,400-3,500 cr of debt and ₹3,100-4,000 cr of bank deposits. India Ratings says part of the later write-off was for pledged deposits that were encashed. By March 2024 both the deposits and the debt were gone and little was left: ₹144 cr. Two years of Britannia dividends, kept overseas, have rebuilt it to ₹1,834 cr. India Ratings counted about ₹1,236 cr of liquid investments and ₹415 cr of bank deposits in Leila Lands and Naira Holdings at September 2025, which fits.' },
    { callout: '**Solvency is not the issue.** Crisil and India Ratings both rate the company AA- with a stable outlook, and every subsidiary except Britannia is debt-free. The parent\'s own borrowings fell from ₹312 cr to ₹198 cr in FY26. The issue for shareholders is the opposite: the money is safe, but it is not theirs to spend.' },
  ],
};

module.exports = { financials, capital, balance, RD };
Object.assign(module.exports, require('./BBTC.statements'));

if (require.main === module) {
  const B = require('./BBTC.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'BBTC', listing: 'NSE: BBTC · BSE: 501425', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Holding companies & Consumer', cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
