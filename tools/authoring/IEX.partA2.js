// IEX report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt; ₹2,098 cr of cash and investments, of which ~₹820 cr is clients\' money',
  blocks: [
    { p: 'IEX has no borrowings (Screener\'s ₹11 cr is lease liabilities). At Mar-2026 Screener shows **₹1,993 cr of investments and ₹105 cr of cash and bank balances**, ₹2,098 cr in all. Not all of it is the company\'s. As the clearing house for its own trades, IEX holds sellers\' money until settlement and members\' margins: settlement obligations payable ₹753 cr, trading margin deposits ₹171 cr, settlement-guarantee deposits ₹23 cr and ₹18 cr from clearing bankers, less ₹146 cr receivable from buyers, a net **₹819 cr of clients\' money** (₹740 cr a year earlier; AR FY26 consolidated notes 14 and 23). Screener\'s investments also include IGX at its equity-accounted value (₹90 cr). The company\'s own treasury is therefore about **₹1,190 cr**, close to net worth (₹1,365 cr) less fixed assets (₹102 cr incl. work in progress) and IGX. We count only that in the valuation.' },
    { pair: [
      { type: 'column', title: 'Cash and investments on Screener (incl. clients\' money)', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'hbar', title: 'What the ₹2,098 cr is, Mar-2026', unit: '₹ crore', x: ['Own treasury', 'Clients\' money (net)', 'IGX (equity value)'], series: [{ name: '₹ cr', values: [1189, 819, 90], fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated notes 14, 23, 54; GAM arithmetic (own treasury before ₹11 cr of lease liabilities; the model nets them)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (lease liabilities)', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash, bank and investments (Screener)', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      ['Less: clients\' money, net', '740', '819'],
      ['Less: IGX at equity value', '76', '90'],
      ['Fixed assets incl. work in progress', '91', '102'],
    ], source: 'Screener.in; AR FY26 consolidated balance sheet and notes 14, 23, 54; GAM Research' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no promoter; Indian institutions 31%, foreign investors 13%, the public 56%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors out since mid-2025, retail in', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Holders above 5%, Mar-2026', unit: '% of shares', x: ['Parag Parikh MF', 'DPVL Ventures LLP'], series: [{ name: 'Mar-26', values: [9.06, 7.02], fmt: 'pct' }, { name: 'Mar-25', values: [5.06, 7.02], fmt: 'pct' }], labels: 'all', source: 'AR FY26 consolidated note 16(c); SBI MF held 9.58% at Mar-2025 and was below the 5% disclosure line at Mar-2026' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (treasury + IGX share)', flag: { type: 'pct', th: 40 } }, { key: 'interest', name: 'Finance cost (leases)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹, bonus-adjusted)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener basis)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
