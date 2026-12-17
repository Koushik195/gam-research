// Prime Focus report, Part A (2): balance sheet, ownership base, annotated statements.
const fs = require('fs');
const path = require('path');
const SCR = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'PFOCUS', 'screener.json'), 'utf8')).tables.ratios;
const AS = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'PFOCUS', 'research', 'assumptions.json'), 'utf8'));
// The published model keeps finance cost outside `fin`, so the annual row joins history and forecast here.
const interestFn = `g('A.interest')[i] ?? ${JSON.stringify(AS.interest)}[i - 12]`;
const keep = SCR.periods.map((p, i) => [p, i]).filter(([p]) => /^Mar/.test(p));

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net debt of ₹4,793 cr is 3.4 times a record year\'s EBITDA; ₹2,675 cr of revenue has been booked but not yet billed',
  blocks: [
    { p: 'Borrowings and lease liabilities were ₹5,717 cr at March 2026 against cash and investments of ₹924 cr: **net debt of ₹4,793 cr, 3.4 times FY26 EBITDA** and 5.8 times the average EBITDA of the last three years. The company quotes ₹4,017 cr because it leaves out ₹776 cr of leases; on its measure net debt rose to ₹4,376 cr by June 2026. At March 2026, ₹4,831 cr of the ₹4,941 cr of loans was due within a year, which is why current liabilities exceeded current assets (current ratio 0.70). The company says it "raised a new 3-year term loan and 3-year revolving credit facility (RCF) in Q1FY27 to refinance existing debt"; we could not find the rate or the covenants. The asset side needs as much care: **unbilled revenue was ₹2,675 cr, 57% of a year\'s revenue**, against receivables of only ₹462 cr, and goodwill was ₹2,390 cr against shareholders\' equity of ₹2,089 cr.' },
    { pair: [
      { type: 'column', title: 'Borrowings have risen in most years', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Finance costs take a third or more of EBITDA', unit: 'Finance costs (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Finance costs', ref: 'A.interest', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Shareholders\' equity (owners)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments', '{{A.cashAndInvestments.8|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      { hl: true, cells: ['**Net debt (Screener basis, used in our model)**', '**{{A.netDebt.8|num}}**', '**{{A.netDebt.9|num}}**', '**{{A.netDebt.10|num}}**', '**{{A.netDebt.11|num}}**'] },
      ['Memo: net debt as the company reports it (no leases)', 'n.a.', 'n.a.', '3,722', '4,017'],
      ['Unbilled revenue', 'n.a.', 'n.a.', '1,853', '2,675'], ['Advances to film productions', 'n.a.', 'n.a.', '482', '670'], ['Goodwill', 'n.a.', 'n.a.', '2,129', '2,390'],
      ['Outside holders\' share of equity', 'n.a.', 'n.a.', '1,284', '457'],
      ['Fixed assets incl. software and leased assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
    ], source: 'Screener.in; AR FY26 (PDF p304-305, p334-337, p356); investor presentation 29-Sep-2026. n.a. = not taken from the filings for this report' } },
    { callout: '**What the refinancing did and did not do.** It moved the repayment date three years out. It did not reduce the debt: on our forecast net debt is still about ₹4,800 cr in September 2028, because working capital grows with revenue and capital spending and lease payments use what is left. On 4-Sep-2026 the board asked shareholders for permission to raise up to ₹3,000 cr of new equity; nothing had been issued by 30-Sep-2026.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Malhotra family 61%, former DNEG shareholders most of the rest; mutual funds own 0.09%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoters: diluted from 70% to 61% by the 2025 share swap', unit: 'Promoter group holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 80, source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
      { type: 'line', title: 'Institutions are almost absent', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in (to Jun-2026). The fall in Sep-2025 reflects 46 cr new shares and reclassification; we found no disclosure of a sale' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'Operating EBITDA (ex other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } }, { key: 'dep', name: 'Depreciation' }, { key: 'interest', name: 'Finance cost', fn: interestFn },
      { key: 'otherIncome', name: 'Other income (actuals incl. FX and exceptional items)' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Profit to owners (after minorities)', hl: true, flag: { type: 'pct', th: 25 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex (forecasts incl. lease renewals)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'Operating EBITDA' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. FX and exceptional)' }, { key: 'interest', name: 'Finance cost' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Profit to owners', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
