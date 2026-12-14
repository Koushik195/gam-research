// Chalet report, Part A (2): balance sheet, ownership base, annotated statements.
const fs = require('fs');
const path = require('path');
const SCR = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'CHALET', 'screener.json'), 'utf8')).tables.ratios;
const AS = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'CHALET', 'research', 'assumptions.json'), 'utf8'));
// The published model keeps finance cost outside `fin`, so the annual row joins history and forecast here.
const interestFn = `g('A.interest')[i] ?? ${JSON.stringify(AS.interest)}[i - 12]`;
const keep = SCR.periods.map((p, i) => [p, i]).filter(([p]) => /^Mar/.test(p));

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net debt of ~₹2,000 cr is comfortable at 2.2x core EBITDA; ratings are improving, but there is no room for cost overruns and a big purchase',
  blocks: [
    { p: 'Net debt peaked at ₹2,863 cr in March 2024 (Screener basis), fell after the ₹1,000 cr share placement of April 2024 and stood at ₹2,031 cr in March 2026, or **2.2 times core EBITDA** (hotels and offices, ₹915 cr). The company quotes ₹1,921 cr because it leaves out leases and nets all bank deposits; it rose to ₹2,041 cr at June 2026 after the Udaipur purchase. Debt costs 7.4%. ICRA raised the outlook on its AA- rating to Positive on 29-Sep-2026; CRISIL and India Ratings are at AA-/Stable. One item flatters the March 2026 balance sheet: **₹463 cr of advances from flat buyers** whose flats are still to be handed over. Against that, Chalet repaid ₹197 cr of the promoters\' zero-coupon preference shares and loans during the year.' },
    { pair: [
      { type: 'column', title: 'Borrowings peaked in FY24', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'line', title: 'Guests and tenants pay quickly', unit: 'Receivable days (consolidated)', x: keep.map(([p]) => 'FY' + p.slice(-2)), series: [{ name: 'Receivable days', values: keep.map(([, i]) => SCR.rows['Debtor Days'][i]), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments', '{{A.cashAndInvestments.8|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      { hl: true, cells: ['**Net debt (Screener basis, used in our model)**', '**{{A.netDebt.8|num}}**', '**{{A.netDebt.9|num}}**', '**{{A.netDebt.10|num}}**', '**{{A.netDebt.11|num}}**'] },
      ['Memo: net debt as the company reports it', '2,437', '2,509', '1,991', '1,921'],
      ['Advances from flat buyers', 'n.a.', 'n.a.', '827', '463'],
      ['Net fixed assets incl. investment property', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
    ], source: 'Screener.in; AR FY26 (PDF p119-120, p323); n.a. = not taken from the filings for this report' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Raheja family 67%, mutual funds 24%, few shares with the public; nearly a third of the family\'s shares are pledged',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic funds have replaced foreign investors', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
      { type: 'column', title: 'Promoters: 71.7% before the 2024 placement, 67.3% since', unit: 'Promoter group holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'Operating EBITDA (ex other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } }, { key: 'dep', name: 'Depreciation' }, { key: 'interest', name: 'Finance cost', fn: interestFn },
      { key: 'otherIncome', name: 'Other income (actuals incl. exceptional items)' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'Operating EBITDA' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional)' }, { key: 'interest', name: 'Finance cost' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
