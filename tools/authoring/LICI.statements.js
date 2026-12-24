// LIC report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government held 96.5% until August 2026 and about 90% after the OFS; it must reach 75% by May 2032',
  blocks: [{ pair: [
    { type: 'column', title: 'The government held 96.5% at every quarter-end to June 2026', unit: 'Promoter (Government of India) holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 85, max: 100, source: 'BSE shareholding pattern, Screener.in (quarter-ends to Jun-2026; the Aug-2026 OFS shows from the Sep-2026 pattern)' },
    { type: 'line', title: 'Institutions own almost nothing: under 1.5% between them', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated, as filed on Screener.in (Tax % and dividend payout re-aligned one column left, LICI.patch.js; EPS restated for the 1:1 bonus of May-2026). FY17-FY18 are standalone (Screener "(S)"). Revenue is net premium plus investment income on policyholders\' funds; expenses include benefits and the change in policy reserves, so operating profit is a residual. In forecasts the engine\'s treasury line is net assets after policy liabilities. These statements do not drive the target, which is built on embedded value (standalone, as LIC reports it).' },
    { statement: { title: 'Profit & loss, FY17–FY29E', rows: [
      { key: 'sales', name: 'Revenue (premiums and investment income)', flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit (after benefits and reserve changes)', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'otherIncome', name: 'Other income' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹, bonus-adjusted)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (book value, Screener)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit' }, { key: 'opm', name: 'Operating margin %', fmt: 'pct' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
