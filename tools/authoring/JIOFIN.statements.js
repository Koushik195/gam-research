// Jio Financial Services report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Ambani promoter group holds 49.1% and is buying more through warrants; foreign funds have halved',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding rose when the warrants converted', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 55, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Foreign funds out, retail in', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. Revenue = interest, dividends, fees and commission, and net gains on fair value changes. "Operating costs" include staff, other costs and credit costs (impairment); finance cost is shown separately. Until FY26 RSHL (which holds 34.38 crore RIL shares) was an associate, so its RIL dividend came through "other income" as a share of associates; from Q1FY27 it is consolidated and the dividend is revenue. Changes in RIL\'s price go through other comprehensive income, so they move net worth but not profit. FY18-FY23 (before the demerger) are left out. FY26 EPS is pro forma on 660.33 crore shares (reported ₹2.46 on 635.33 crore). Forecast net worth adds profit less dividends only (no RIL price change, no warrant money).' },
    { statement: { title: 'Profit & loss, FY24–FY29E', rows: [
      { key: 'sales', name: 'Revenue (interest, dividends, fees, treasury gains)', flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Revenue less operating and credit costs', hl: true }, { key: 'ebitdaMargin', name: 'As % of revenue', fmt: 'pct', flag: { type: 'bps', th: 800 } },
      { key: 'otherIncome', name: 'Share of associates and JVs, other income' }, { key: 'interest', name: 'Finance cost', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' }, { key: 'netWorth', name: 'Net worth (book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Revenue less operating costs' }, { key: 'otherIncome', name: 'Associates and other income' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
