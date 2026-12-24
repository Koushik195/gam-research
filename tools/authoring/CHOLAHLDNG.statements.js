// Cholamandalam Financial Holdings report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Murugappa family holds 46.4%; domestic funds have replaced foreign ones',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding has edged down, not moved', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 50, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Foreign funds out since Mar-2025, domestic funds in', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Standalone: the holding company on its own. Revenue is dividends (almost all from CIFCL), interest on bank deposits and ₹10 cr a year of service income. The stakes sit at cost (₹1,276 cr), so book value says nothing about their worth. FY15-FY20 are left out (FY15-FY17 were the pre-demerger Tube Investments; FY18-FY20 show zero depreciation, which breaks the Excel ratios). Forecast net worth adds profit less dividends only. Consolidated figures, which include CIFCL and Chola MS line by line, are in the Income and profit and Our forecasts chapters.' },
    { statement: { title: 'Profit & loss, FY21–FY29E (standalone)', rows: [
      { key: 'sales', name: 'Revenue (dividends, interest, service income)', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'Operating profit', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 800 } },
      { key: 'pbt', name: 'Profit before tax' }, { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' }, { key: 'netWorth', name: 'Net worth (book value, stakes at cost)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (standalone)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, hl: true }, { key: 'ebitda', name: 'Operating profit' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
