// Bombay Burmah report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Wadia group holds 74.04%, one point below the legal limit',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding has not moved in three years', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Foreign funds own 9.5%; domestic funds barely 1%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated: Britannia is included in full. Net profit and EPS are after minorities (Britannia\'s other shareholders own 49.46% of it). In FY27-29E the tax line also carries minorities, because our model has no separate line for them. Other income includes exceptional items and the share of associates, as Screener shows it. The model\'s dividend per share is payout times EPS; the declared dividend was ₹1.20 a share for FY21 to FY24 (including FY23, a loss year) and ₹17 for FY25 and FY26.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 12 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true }, { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' }, { key: 'otherIncome', name: 'Other income (incl. exceptional items and associates)' }, { key: 'interest', name: 'Interest', fn: "[...(g('A.interest') || []), ...(g('F.interest') || [])][i]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (after minorities)', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 12 }, hl: true }, { key: 'ebitda', name: 'EBITDA' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'dep', name: 'Depreciation' }, { key: 'interest', name: 'Interest' }, { key: 'pat', name: 'Net profit (after minorities)', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
