// VBL report, part A2: balance sheet & cash, ownership base, annotated statements (reported financials). Called by VBL.js.
const { RL, RR, SRC } = require('./VBL');

module.exports = pa => {
  const X = require('./VBL.ctx');
  const { A, F, n0, n1, b, Q2, Y25, cy } = X, { ai } = pa;
  const yrs = ['CY21', 'CY22', 'CY23', 'CY24', 'CY25'], at = (k, y) => A[k][ai(y)];
  const nd = y => at('borrowings', y) - (at('cash', y) || 0) - (at('investments', y) || 0);
  const balance = {
    id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net debt near zero after the QIP; Twizza added ₹1,100 cr of it back',
    blocks: [
      { p: `At Dec-2025 VBL had borrowings of ₹${n0(at('borrowings', 'CY25'))} cr (incl. ₹484 cr of leases) against cash and investments of ₹${n0(at('cash', 'CY25') + at('investments', 'CY25'))} cr: net debt of ₹${n0(nd('CY25'))} cr on Screener's definition (₹26 cr on the company's, which leaves out leases). The Indian business holds the cash (₹1,225 cr surplus at Dec-25, ₹1,494 cr at Jun-26) and South Africa holds the debt. Buying Twizza for ₹1,131 cr in March 2026 lifted gross borrowings (ex-leases) to ₹${n0(Q2.balance.grossBorrowingsExLeases)} cr and consolidated net debt to ₹${n0(Q2.balance.netDebt)} cr at Jun-26. CRISIL rates VBL AAA/Stable (upgraded in 2025) with debt/EBITDA of 0.38x. Working capital has crept up: receivable days rose from 8 (CY23) to 21 (CY25) as Africa (credit sales to trade) grew, and inventory is high by design (VBL holds ~6 months of raw materials abroad).` },
      { pair: [
        { type: 'line', title: 'Receivable days up from 8 to 21 as Africa grew', unit: 'Days (of revenue)', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
        { type: 'column', title: 'Net debt: ₹4,950 cr (CY23) to ~zero after the QIP', unit: 'Borrowings incl. leases less cash and investments (₹ crore)', x: yrs, series: [{ name: 'Net debt', values: yrs.map(nd), fmt: 'num' }], labels: 'all', source: SRC.co },
      ] },
      { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore; Dec year-ends)', head: ['', 'Dec-22', 'Dec-23', 'Dec-24', 'Dec-25', 'Jun-26'], rows: [
        ['Net worth (owners)', ...['CY22', 'CY23', 'CY24', 'CY25'].map(y => n0(at('netWorth', y))), n0(6764.59 / 10 + 210941.95 / 10)],
        ['Borrowings (incl. leases)', ...['CY22', 'CY23', 'CY24', 'CY25'].map(y => n0(at('borrowings', y))), n0(Q2.balance.grossBorrowingsExLeases + Q2.balance.leases)],
        ['Cash and investments', ...['CY22', 'CY23', 'CY24', 'CY25'].map(y => n0(at('cash', y) + (at('investments', y) || 0))), n0(Q2.balance.cash)],
        { hl: true, cells: ['**Net debt (incl. leases)**', ...['CY22', 'CY23', 'CY24', 'CY25'].map(y => `**${n0(nd(y))}**`), `**${n0(Q2.balance.grossBorrowingsExLeases + Q2.balance.leases - Q2.balance.cash)}**`] },
        ['Net fixed assets', ...['CY22', 'CY23', 'CY24', 'CY25'].map(y => n0(at('fixedAssets', y))), '–'],
        ['Inventories', ...['CY22', 'CY23', 'CY24', 'CY25'].map(y => n0(at('inventories', y))), n0(3989.7)],
        ['Trade receivables', ...['CY22', 'CY23', 'CY24', 'CY25'].map(y => n0(at('receivables', y))), n0(1647.7)],
        ['Trade payables', ...['CY22', 'CY23', 'CY24', 'CY25'].map(y => n0(at('payables', y))), n0(2019.1)],
      ], source: 'Screener.in (Dec years); Q2CY26 presentation balance sheet (Jun-26). Engine note: in our forecast tables "net cash" is cash less all borrowings.' } },
    ],
  };
  const ownershipBase = {
    id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Jaipuria family at 59%; foreign funds selling, Indian funds buying',
    blocks: [
      { pair: [
        { type: 'line', title: 'FIIs down from ~22% to 19%; DIIs up from ~12% to 15%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
        { type: 'column', title: 'Promoters steady near 59.4%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 65, source: 'BSE shareholding pattern, Screener.in' },
      ] },
    ],
  };
  const statements = {
    id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
    blocks: [
      { p: 'Column labels come from our engine, which was built for March year-ends: **Dec21 ... Dec25 are calendar years CY21 ... CY25**, and quarterly columns use Indian-fiscal names (**Q1FY27 = Apr-Jun 2026 = VBL\'s Q2CY26**; Q4FY26 = Jan-Mar 2026 = Q1CY26). Net profit is after minorities; the Sep-2025 and Jun-2026 quarters are as first reported.' },
      { statement: { title: 'Profit & loss, CY14–CY28E (calendar years)', rows: [
        { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
        { key: 'ebitda', name: 'EBITDA', hl: true },
        { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
        { key: 'dep', name: 'Depreciation' },
        { key: 'otherIncome', name: 'Other income' },
        { key: 'pbt', name: 'Profit before tax' },
        { key: 'pat', name: 'Net profit (after minorities)', hl: true, flag: { type: 'pct', th: 30 } },
        { key: 'eps', name: 'EPS (₹, on today\'s ₹2 face value)', fmt: 'n2' },
        { key: 'cfo', name: 'Cash from operations' },
        { key: 'capex', name: 'Capex (CY26E incl. Twizza ₹1,131 cr)' },
      ] } },
      { statement: { quarterly: true, title: 'Quarterly P&L (Q1FY27 = Apr-Jun 2026 = Q2CY26)', rows: [
        { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
        { key: 'ebitda', name: 'EBITDA' },
        { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
        { key: 'otherIncome', name: 'Other income' },
        { key: 'dep', name: 'Depreciation' },
        { key: 'pat', name: 'Net profit (after minorities)', hl: true },
      ] } },
    ],
  };
  return { balance, ownershipBase, statements };
};
