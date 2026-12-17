// Authoring source for the JSW Holdings initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated (two associates by the equity method; no subsidiaries), FY26 profit and EPS pinned by JSWHL.patch.js.
// Part A (this file): chapters on reported financials. Part B: JSWHL.research.js, merging part2-6.
// Usage: node tools/authoring/JSWHL.js
const X = require('./JSWHL.ctx');
const { fs, path, RD, C, SA, SQ, A26, n0, n1, sh, price } = X;
const R = C.revenue, L = C.loans, PL = C.pledges, MB = C.marchBooks, H = C.holdings, FYS = SA.map(a => a.fy);
const SRC = 'JSW Holdings annual reports FY22, FY24 and FY26; Screener.in (consolidated); GAM Research';
const oci = [5377.36, 7026.02, -978.00, 5362.14, 5679.50, 1554.79], pat = [65.71, 134.60, 299.61, 118.65, 195.83, 146.65];

const financials = {
  id: 'trajectory', nav: 'Income and profit', kicker: 'Financials', title: 'Profit is small and lumpy: the real return is the paper gain on JSW Steel',
  blocks: [
    { p: `JSW Holdings had revenue of ₹${n0(A26.revenue)} cr in FY26. Two-thirds was interest on loans to JSW group companies (₹${n0(R.FY26.interest)} cr). The rest was the dividend on its JSW Steel shares (₹${n0(R.FY26.dividend)} cr) and small fees. Costs were ₹${n1(C.fy26.expenses)} cr. Consolidated profit was ₹${n1(C.fy26.patCons)} cr, or ₹${n1(C.fy26.epsCons)} a share. That is a return of 0.4% on its ₹${n0(MB['2026-03-31'].equity)} cr of book value.` },
    { pair: [
      { type: 'stacked', title: 'Interest grows every year; the JSW Steel dividend swings', unit: 'Revenue (₹ crore)', x: FYS, series: [{ name: 'Interest and fees', values: SA.map(a => Math.round(a.lendRev)), fmt: 'num' }, { name: 'Dividends received', values: SA.map(a => Math.round(a.divRev)), fmt: 'num' }], labels: 'none', source: SRC },
      { type: 'column', title: 'Paper gains on the holdings dwarf the profit', unit: '₹ crore', x: FYS, series: [{ name: 'Profit', values: pat.map(Math.round), fmt: 'num' }, { name: 'Fair-value gain after tax (OCI)', values: oci.map(Math.round), fmt: 'num' }], labels: 'none', source: 'Annual reports. FY21-FY24 standalone, FY25-FY26 consolidated (adds the associates\' share). Fair-value gains go to reserves, not profit' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹132 in FY26, ₹{{F.eps.0|num}} in FY27E as the JSW Steel dividend returns', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'num' }], labels: 'all', source: 'Screener.in; FY26 as filed; GAM estimates FY27-29E' },
      { type: 'column', title: 'Dividends depend on one decision at JSW Steel', unit: 'Dividend income per JSW Steel share held (₹)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E'], series: [{ name: '₹ a share', values: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => Math.round(R[y].dividend / 18.140223 * 100) / 100), 7.10], fmt: 'n1' }], labels: 'all', source: 'JSW Holdings dividend income ÷ 18.14 crore JSW Steel shares (FY22-FY26; includes small dividends from other holdings); FY27E = ₹7.10 declared for FY26, record date 7-Jul-2026' },
    ] },
    { exhibit: { type: 'table', title: 'Quarterly results (₹ crore, consolidated, as filed)', head: ['', ...SQ.map(q => q.q)], rows: [
      ['Revenue', ...SQ.map(q => n0(q.revenue))], ['Costs', ...SQ.map(q => n0(q.expenses))], ['Share of associates and other', ...SQ.map(q => n0(q.otherIncome))], { hl: true, cells: ['**Profit**', ...SQ.map(q => `**${n0(q.pat)}**`)] },
    ], source: 'Screener.in consolidated quarterly results. September quarters include the JSW Steel dividend' } },
    { p: `**Q1FY27 (June 2026).** Revenue ₹${n1(C.q1fy27.revenue)} cr (+15%), almost all interest (₹${n1(C.q1fy27.interest)} cr). Consolidated profit fell 27% to ₹${n1(C.q1fy27.patCons)} cr because the associates contributed less (₹3 cr against ₹14 cr, Screener); standalone profit rose 9% to ₹${n1(C.q1fy27.patStandalone)} cr. The JSW Steel dividend of ₹7.10 a share (₹129 cr) was paid in July, so it falls in the September quarter.` },
    { callout: '**So what:** the profit and loss account says little about this stock. A 10% move in JSW Steel changes the value of the holding by about ₹2,270 cr, more than ten years of profit. That is why we value it on its holdings, not on its P/E.' },
  ],
};

const lb = (k, x) => (L.borrowersMar26.find(b => b[0] === k) || [0, x])[1];
const capital = {
  id: 'capital', nav: 'Where the cash goes', kicker: 'Capital allocation', title: 'Where the cash goes: lent back to the promoter group, never paid out',
  blocks: [
    { p: `JSW Holdings has never paid a dividend in the years we can see (FY15-FY26). Its cash is lent to companies of the JSW promoter group. Loans rose from ₹${n0(L.history.mar21)} cr in March 2021 to ₹${n0(L.mar26)} cr in March 2026. They are unsecured and for "general corporate purposes". The 2026 AGM notice gives the rate as the government bond yield plus 2% to 4%. FY26 interest was about 9.5% of the average balance.` },
    { pair: [
      { type: 'column', title: 'Loans to group companies have almost tripled in five years', unit: 'Loans incl. interest due (₹ crore, March)', x: ['Mar-21', 'Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Loans', values: [L.history.mar21, L.history.mar22, L.history.mar23, L.history.mar24, 1212.33, 1344.82].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Annual reports (balance sheet, loans)' },
      { type: 'column', title: 'JSW Steel shares pledged for group loans: falling, but the new limit is 10 crore', unit: 'JSW Steel shares pledged (crore), March', x: ['Mar-21', 'Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', '2026 AGM limit'], series: [{ name: 'Pledged', values: ['2021-03-31', '2022-03-31', '2023-03-31', '2024-03-31', '2025-03-31', '2026-03-31'].map(d => Math.round(PL[d].shares / 1e5) / 100).concat([10]), fmt: 'n1' }], labels: 'all', source: 'Annual reports (note 8); 2026 AGM notice (28-May-2026). The company holds 18.14 crore JSW Steel shares' },
    ] },
    { exhibit: { type: 'table', title: 'Who borrows from JSW Holdings (₹ crore, principal)', head: ['Borrower (promoter group)', 'Mar-25', 'Mar-26'], rows: [
      ...[...new Set([...L.borrowersMar26.map(b => b[0]), ...L.borrowersMar25.map(b => b[0])])].map(k => [k, n0((L.borrowersMar25.find(b => b[0] === k) || [0, 0])[1]), n0(lb(k, 0))]),
      { hl: true, cells: ['**Total**', `**${n0(L.mar25)}**`, `**${n0(L.mar26)}**`] },
    ], source: 'FY26 annual report, note 31 (closing balances with related parties)' } },
    { callout: '**Verdict on capital allocation: poor for outside shareholders.** Profit is kept, not paid out, and lent to the controlling family\'s own companies at about 9.5%. The shareholders\' JSW Steel shares are pledged for those companies\' borrowings for a fee of 0.5% a year. Each step is disclosed and approved, and the loans have always been serviced. But minority holders carry the risk and get no cash. This is the main reason, in our view, why the discount is so wide.' },
  ],
};

const m25 = MB['2025-03-31'], m26 = MB['2026-03-31'];
const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: `The balance sheet: no debt, ₹${n0(m26.inv)} cr of investments, and ₹${n0(m26.dtl)} cr of tax on paper gains`,
  blocks: [
    { exhibit: { type: 'table', title: 'What the accounts show (₹ crore, consolidated)', head: ['', 'Mar-25', 'Mar-26', '₹ / share, Mar-26'], wide: [0], rows: [
      ['JSW Steel shares (at market)', n0(H.quoted[0].mar25), n0(H.quoted[0].mar26), n0(H.quoted[0].mar26 / sh)], ['Other listed shares', n0(m25.quoted - H.quoted[0].mar25), n0(m26.quoted - H.quoted[0].mar26), n0((m26.quoted - H.quoted[0].mar26) / sh)],
      ['Unquoted shares in promoter-group companies (fair value)', n0(H.unquotedEquityTotal.mar25), n0(H.unquotedEquityTotal.mar26), n0(H.unquotedEquityTotal.mar26 / sh)], ['OPJ Trading preference shares (fair value)', n0(H.preference.mar25), n0(H.preference.mar26), n0(H.preference.mar26 / sh)],
      ['Associates (equity method) and funds', n0(H.associates.equityMethodMar25 + H.mutualFunds.mar25), n0(H.associates.equityMethodMar26 + H.mutualFunds.mar26), n0((H.associates.equityMethodMar26 + H.mutualFunds.mar26) / sh)],
      ['Loans and other net assets', n0(m25.equity + m25.dtl - m25.inv), n0(m26.equity + m26.dtl - m26.inv), n0((m26.equity + m26.dtl - m26.inv) / sh)],
      { hl: true, cells: ['**Assets before deferred tax**', `**${n0(m25.equity + m25.dtl)}**`, `**${n0(m26.equity + m26.dtl)}**`, `**${n0((m26.equity + m26.dtl) / sh)}**`] },
      ['Deferred tax on fair-value gains', '−' + n0(m25.dtl), '−' + n0(m26.dtl), '−' + n0(m26.dtl / sh)],
      { hl: true, cells: ['**Book value (equity)**', `**${n0(m25.equity)}**`, `**${n0(m26.equity)}**`, `**${n0(m26.equity / sh)}**`] },
    ], source: 'FY26 annual report (consolidated balance sheet; note 8). No borrowings in any year' } },
    { p: `The stock trades at ₹${n0(price)}, ${n2x(X.pbNow)} times the March 2026 book value of ₹${n0(m26.equity / sh)} a share. **More than a third of the assets (₹${n0(H.unquotedEquityTotal.mar26 + H.preference.mar26)} cr) are shares in private promoter-group companies.** They are valued at their "adjusted net value": the auditor traced them to those companies' draft accounts and lists this as a key audit matter. Four of these companies also own 33.6% of JSW Holdings, so part of the value is circular.` },
    { callout: '**Solvency is not the issue.** There is no debt. The questions for an outside shareholder are what the private holdings are really worth, and whether any of the value will ever be paid out.' },
  ],
};
function n2x(v) { return (Math.round(v * 100) / 100).toFixed(2); }

module.exports = { financials, capital, balance, RD };
Object.assign(module.exports, require('./JSWHL.statements'));

if (require.main === module) {
  const B = require('./JSWHL.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'JSWHL', listing: 'NSE: JSWHL · BSE: 532642', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Metals & Holding companies', cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
