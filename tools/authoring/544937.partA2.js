// NSE (544937) report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'An ₹87,900 cr balance sheet, of which ~₹26,900 cr is shareholders\' own net cash; the rest is mostly members\' money',
  blocks: [
    { p: 'At Mar-2026 NSE\'s consolidated balance sheet was **₹87,937 cr**, but most of it is not the shareholders\'. NSE Clearing holds **₹30,147 cr of settlement obligations and margin money** from trading members (in cash and cash equivalents, with an equal liability), the **Core Settlement Guarantee Fund of ₹13,079 cr** (money set aside to cover a member default, shown outside equity), **₹4,051 cr of deposits from members** and ₹4,869 cr of other current liabilities (statutory dues collected and similar). Owners\' equity was **₹32,114 cr**. Take out fixed and intangible assets, goodwill and right-of-use assets (₹2,087 cr), associates (₹528 cr), tax assets (₹891 cr) and other non-current assets (₹1,719 cr, including a ₹776 cr deposit with SEBI towards the settlement), and **~₹26,900 cr** is left as the shareholders\' own cash and investments. There is no debt.' },
    { pair: [
      { type: 'column', title: 'Gross cash and investments: ₹76,600 cr at Mar-2026', unit: 'Cash, bank balances and investments (₹ crore), Screener', x: 'A.labels', from: 'FY22', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }, { name: 'Cash and bank', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'hbar', title: 'What we take out of that pile, Mar-2026', unit: '₹ crore', x: ['Members\' margins and settlement obligations', 'Core Settlement Guarantee Fund', 'Other current liabilities', 'Deposits from members', 'Associates (in investments)', 'Bank deposits added back', 'Net deducted'], series: [{ name: '₹ cr', values: [30147, 13079, 4869, 4051, 528, -3397, 49277], fmt: 'num' }], labels: 'all', highlight: 'Net deducted', source: 'RHP restated balance sheet (pp.315-316); GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26', 'Jun-26'], rows: [
      ['Owners\' equity', '30,353', '32,114', '35,244'],
      ['Core Settlement Guarantee Fund', '12,075', '13,079', '13,392'],
      ['Settlement obligations and members\' margins', '15,880', '30,147', '26,012'],
      ['Deposits from members', '3,703', '4,051', '4,280'],
      ['Lease liabilities (no borrowings)', '506', '412', '497'],
      ['Treasury investments (company definition)', '48,631', '64,771', '68,198'],
      ['Shareholders\' own net cash (our arithmetic)', '–', '~26,900', '–'],
    ], source: 'RHP restated consolidated balance sheet and KPIs (Rs million / 10). Jun-2026 equity includes Q1FY27 profit; the FY26 dividend (₹8,663 cr) was paid after June. GAM Research' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no promoter; LIC is the largest holder, then global funds, state banks and insurers',
  blocks: [
    { pair: [
      { type: 'hbar', title: 'Largest holders before the IPO (8-Sep-2026)', unit: '% of shares', x: ['LIC', 'Aranda (Temasek)', 'StockHolding', 'SBI Capital Markets', 'Mahagony', 'SBI', 'PI Opportunities', 'Crown Capital', 'DVI Fund', 'TIMF'], series: [{ name: 'Share', values: [10.72, 4.54, 4.44, 4.33, 3.73, 3.23, 2.35, 2.07, 1.83, 1.75], fmt: 'pct' }], labels: 'all', highlight: 'LIC', source: 'RHP p.121 (holders of 1% or more, beneficiary position 8-Sep-2026)' },
      { type: 'hbar', title: 'Who sold in the IPO (top ten sellers)', unit: 'Shares offered (crore)', x: ['SBI', 'CPPIB', 'Aranda (Temasek)', 'MS Strategic', 'New India Assurance', 'SBI Capital Markets', 'Bank of Baroda', 'StockHolding', 'GIC Re', 'United India'], series: [{ name: 'Crore shares', values: [1.60, 1.19, 1.12, 1.10, 1.05, 0.88, 0.77, 0.62, 0.62, 0.60], fmt: 'n2' }], labels: 'all', source: 'Abridged prospectus p.1' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY22–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (treasury, associates, one-off gains)' }, { key: 'interest', name: 'Finance cost (leases)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener basis; Q3FY26 derived)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
