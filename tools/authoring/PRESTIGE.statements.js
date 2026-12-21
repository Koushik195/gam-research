// PRESTIGE report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Razack family holds 60.95%; Indian funds hold more than foreign funds',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding fell once, when new shares were issued in September 2024', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 100, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Indian funds have bought; foreign funds have sold', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. Four things to know before reading these tables. **(1) Revenue from homes is booked when the home is handed over**, so it follows the homes sold three to four years earlier, not this year\'s sales. **(2) Net profit here is the profit that belongs to Prestige\'s shareholders**, after the share of partners in subsidiaries (₹110 cr in FY26). Screener\'s own "net profit" row is before that share; we use its "profit for EPS" row instead, and the "tax" rate shown is tax plus the partners\' share. **(3) We show no cash-flow or net-debt forecast.** The model cannot forecast a developer\'s inventory and customer advances, so its cash lines are not meaningful; the Cash and balance sheet chapter uses the company\'s own cash and debt figures. **(4) Operating profit is helped by the way interest on projects is booked.** The whole interest bill is shown on the interest line (₹1,582 cr in FY26), but ₹1,044 cr of it was added to the cost of homes under construction in the same year, and that transfer is counted inside operating profit. It comes back as a cost when those homes are handed over (see Earnings quality).' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (homes booked on handover)', flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 1000 } },
      { key: 'otherIncome', name: 'Other income (incl. one-off gains in FY21 and FY24)' }, { key: 'interest', name: 'Interest charged to profit' }, { key: 'dep', name: 'Depreciation' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to Prestige shareholders', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' }, { key: 'roe', name: 'Return on equity %', fmt: 'pct' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income' }, { key: 'otherIncome', name: 'Other income' }, { key: 'interest', name: 'Interest' }, { key: 'pat', name: 'Net profit to Prestige shareholders', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
