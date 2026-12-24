// Authoring source for the Jio Financial Services initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated; FY26 EPS pro forma on 660.33 cr shares and FY18-FY23 (pre-demerger) dropped by JIOFIN.patch.js.
// Part A (this file): chapters on reported financials. Part B: JIOFIN.research.js. Usage: node tools/authoring/JIOFIN.js
const X = require('./JIOFIN.ctx');
const { fs, path, RD, C, A, SA, SQ, n0, n1, sh, price, ps, pRil, pBook, ltv, K } = X;
const F6 = C.fy26, Q1 = C.q1fy27, JC = C.jioCredit, FYS = SA.map(a => a.fy);
const SRC = 'Annual reports FY25-FY26 (consolidated P&L); Q1FY27 presentation; GAM Research';

const financials = {
  id: 'trajectory', nav: 'Income and profit', kicker: 'Financials', title: 'Revenue up 72%, profit down 3%: the businesses are growing, but most of the profit is still treasury income',
  blocks: [
    { p: `Consolidated revenue was ₹${n0(F6.revenue)} cr in FY26 (+72%) and profit ₹${n0(F6.pat)} cr (−3%). Interest income more than doubled as Jio Credit\'s loans grew, and fees rose from ₹155 cr to ₹597 cr. But finance cost rose from ₹8 cr to ₹745 cr and operating costs from ₹495 cr to ₹1,208 cr. **Return on equity was about 1.2%**: the ₹1.34 lakh crore of book mostly sits in RIL shares (which pay a dividend of about 0.5%) and in liquid funds.` },
    { pair: [
      { type: 'stacked', title: 'Revenue by type: interest and fees now lead', unit: '₹ crore', x: FYS, series: [{ name: 'Interest', values: SA.map(a => Math.round(a.interest)), fmt: 'num' }, { name: 'Fees and commission', values: SA.map(a => Math.round(a.fees)), fmt: 'num' }, { name: 'Treasury gains', values: SA.map(a => Math.round(a.fvGain)), fmt: 'num' }, { name: 'Dividends', values: SA.map(a => Math.round(a.dividend)), fmt: 'num', color: '#7a5c99' }], labels: 'none', source: SRC },
      { type: 'stacked', title: 'Where revenue went: finance cost and opex took the growth', unit: '₹ crore', x: FYS, series: [{ name: 'Finance cost', values: SA.map(a => Math.round(a.financeCost)), fmt: 'num' }, { name: 'Operating and credit costs', values: SA.map(a => Math.round(a.opex)), fmt: 'num' }, { name: 'Profit before tax', values: SA.map(a => Math.round(a.pbt)), fmt: 'num' }], labels: 'none', source: SRC + '. PBT includes the share of associates (RSHL\'s RIL dividend until FY26)' },
    ] },
    { exhibit: { type: 'table', title: 'Quarterly results (₹ crore, consolidated, as filed)', head: ['', ...SQ.map(q => q.q)], rows: [
      ['Revenue', ...SQ.map(q => n0(q.revenue))], ['Operating and credit costs', ...SQ.map(q => n0(q.expenses))], ['Finance cost', ...SQ.map(q => n0(q.interest))], ['Associates and other income', ...SQ.map(q => n0(q.otherIncome))], ['Profit before tax', ...SQ.map(q => n0(q.pbt))], { hl: true, cells: ['**Net profit**', ...SQ.map(q => `**${n0(q.pat)}**`)] },
    ], source: 'Screener.in consolidated quarters. Q2 profits include RSHL\'s share of the RIL dividend (via associates); Q1FY27 includes ₹509 cr of dividend income after RSHL was consolidated' } },
    { p: `**Q1FY27 (June 2026).** Profit ₹${n0(Q1.pat)} cr (+156%), but ₹${n0(Q1.dividend)} cr of the ₹${n0(Q1.pbt)} cr profit before tax was the RIL dividend, which used to arrive in Q2 through the associates line. **Without dividends, profit before tax was ₹${n0(Q1.pbtExDiv)} cr, +18%.** Income excluding dividends rose 141% to ₹${n0(Q1.totalIncomeExDiv)} cr; Jio Credit earned ₹${JC.q1fy27.pat} cr (+113%).` },
    { callout: '**So what:** the profit line says little about the value. A 10% move in RIL\'s share price changes the RIL stake by about ₹9,800 cr, six years of FY26 profit. That is why we value JFS on its holdings and its own history of premium to them, and use book value only as a cross-check.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Where the capital goes', kicker: 'Capital allocation', title: 'Where the capital goes: promoters are putting in ₹15,825 cr, and it is going into lending',
  blocks: [
    { p: `JFS started with the RIL stake and other assets from the demerger: book ex-RIL was ₹${n0(K['2024-03-31'])} cr at March 2024. In September 2025 the promoter group (Sikka Ports & Terminals and Jamnagar Utilities & Power) subscribed to 50 crore warrants at ₹${C.warrants.price}, ₹${n0(C.warrants.total)} cr in all. ₹${n0(C.warrants.upfront)} cr came in at allotment and ₹${n0(C.warrants.secondTranche)} cr in Q1FY27, when 25 crore warrants became shares. The last ₹${n0(C.warrants.dueOnOutstanding)} cr is due by ${C.warrants.expiry.split('-').reverse().join('-')} or the warrants lapse. The money is going into Jio Credit, the BlackRock and Allianz ventures, and the treasury until it is needed.` },
    { exhibit: { type: 'table', title: 'The big capital moves since listing', head: ['When', 'Move', 'Amount (₹ cr)', 'Effect'], wide: [1, 3], rows: [
      ['Jul-2023', 'Demerger from RIL: RIL shares, cash and investments transferred', '—', 'Net worth ₹1.39 lakh cr at Mar-2024'],
      ['18-Jun-2025', 'Buys SBI\'s 14.96% of Jio Payments Bank', '105', 'Payments bank becomes 100% owned'],
      ['3-Sep-2025', '50 crore warrants to the promoter group at ₹316.50', '15,825', '₹3,956 cr paid at allotment'],
      ['Q1FY27', 'Second warrant tranche; 25 crore shares issued', '5,934', 'Shares 635.33 → 660.33 crore; promoters 47.1% → 49.1%'],
      ['30-Apr-2026', 'RSHL becomes a 100% subsidiary (Petroleum Trust dissolved)', '—', 'RIL shares held through RSHL now consolidated; no effect on profit'],
      ['12-Aug-2026', 'Bank of America to invest up to ₹18,268 cr for up to 49.9% of Jio Credit (subject to approvals)', '18,268', 'Our arithmetic: about ₹18,345 cr for Jio Credit before the money, 2.6x its March book'],
    ], source: 'FY26 annual report; Q1FY27 call; RIL shareholding pattern (Jun-2026); Business Today and Inc42 (12-Aug-2026)' } },
    { callout: '**Verdict on capital allocation: sensible so far, but slow.** Promoters are paying ₹316.50 a share, 46% above the 30-Sep-2026 price, which is good for minorities. Little of the capital earns much yet: Jio Credit\'s ₹7,163 cr of equity (Mar-2026) is about a quarter of the non-RIL book, and the RIL stake (77% of look-through value) yields about 0.5% in dividends.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: `The balance sheet: ₹${n0(pRil.value)} cr of RIL shares and ₹${n0(pBook.value)} cr of everything else`,
  blocks: [
    { exhibit: { type: 'table', title: 'Book value and what is in it (₹ crore)', head: ['', 'Mar-24', 'Mar-25', 'Mar-26', `${X.ASOF_TXT} (ours)`], rows: [
      ['Consolidated net worth', ...['2024-03-31', '2025-03-31', '2026-03-31'].map(d => n0(X.H.bookAnchors[d].netWorth)), n0(ltv)],
      ['RIL shares (82.56 crore) at market', ...['2024-03-31', '2025-03-31', '2026-03-31'].map(d => n0(X.RN * X.H.bookAnchors[d].ril)), n0(pRil.value)],
      ['RIL price used (₹, bonus-adjusted)', ...['2024-03-31', '2025-03-31', '2026-03-31'].map(d => n1(X.H.bookAnchors[d].ril)), n0(X.X0.RELIANCE)],
      { hl: true, cells: ['**Book ex-RIL**', ...['2024-03-31', '2025-03-31', '2026-03-31'].map(d => `**${n0(K[d])}**`), `**${n0(pBook.value)}**`] },
      ['Borrowings (mostly Jio Credit)', n0(0), n0(3970), n0(21768), '28,120 (Jio Credit, Jun-26)'],
    ], source: 'Annual reports FY25-FY26; RIL shareholding pattern; Q1FY27 presentation. The 30-Sep-2026 column is our roll-forward (Valuation), not a published balance sheet' } },
    { p: `At ₹${n1(price)} the stock is ${n1(X.now.prem)}% above our look-through value of ₹${n1(ps(ltv))} a share. **Three quarters of that value is RIL shares**, so JFS\'s book moves with RIL: it fell ₹15,651 cr in FY25 when RIL fell, and rose ₹6,720 cr (comprehensive income) in FY26. RIL fell another 12% from March to the 30-Sep-2026 close of ₹${n0(X.X0.RELIANCE)}.` },
    { callout: '**Solvency is not the issue.** JFS itself has no debt; Jio Credit borrows (₹28,120 cr in June 2026, debt to equity 3.9x, capital adequacy 22.35%). The question for a shareholder is what premium to pay over RIL shares and book for the chance that the operating businesses earn a proper return.' },
  ],
};

module.exports = { financials, capital, balance, RD };
Object.assign(module.exports, require('./JIOFIN.statements'));

if (require.main === module) {
  const B = require('./JIOFIN.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'JIOFIN', listing: 'NSE: JIOFIN · BSE: 543940', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Financials & Holding companies', cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
