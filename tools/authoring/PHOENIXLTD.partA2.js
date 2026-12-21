// Phoenix Mills report, Part A (2): balance sheet, ownership base, annotated statements.
const fs = require('fs');
const path = require('path');
const SCR = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'PHOENIXLTD', 'screener.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'PHOENIXLTD', 'research', 'assumptions.json'), 'utf8'));
// The published model keeps finance cost outside `fin`, so the annual row joins history and forecast here.
const interestFn = `g('A.interest')[i] ?? ${JSON.stringify(AS.interest)}[i - 12]`;
const NCI = SCR.schedules['balance-sheet']['Other Liabilities']['Non controlling int'], nci = y => NCI[`Mar ${y}`], n0 = v => Math.round(v).toLocaleString('en-IN');
const YS = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Reported net debt of ₹3,010 cr is only 1.1 times EBITDA; add the ₹4,193 cr owed to CPP and it is 2.7 times, still manageable but no longer light',
  blocks: [
    { p: 'On Screener\'s figures Phoenix had ₹5,323 cr of borrowings and ₹2,313 cr of cash and investments at March 2026: net debt of **₹3,010 cr, 1.1 times FY26 EBITDA**. The company quotes ₹3,160 cr (it counts gross debt of ₹5,164 cr less ₹2,004 cr of liquid funds) and ₹3,658 cr at June 2026, after the Chandigarh land payment. Debt costs 7.69%. Interest was covered 6 times by operating profit in FY26. This is a sound balance sheet for a landlord whose tenants are 88-99% in place.' },
    { p: 'Two items sit outside that number. **Partners\' equity (minorities) of ₹3,316 cr** is the book value of what CPP, GIC and others own in the mall companies. Anyone who values Phoenix on 100% of EBITDA must take it off, and we do, at book. And **₹4,193 cr is still owed to CPP** for the Island Star stake over FY27-FY29; it is disclosed in a note but not recorded as a liability. When it is paid, ₹1,303 cr of the minorities goes away with it. Counting the unpaid price as debt, net debt would be ₹7,203 cr, 2.7 times FY26 EBITDA.' },
    { pair: [
      { type: 'column', title: 'Net debt is no higher than before Covid, on 2.7 times the EBITDA', unit: 'Borrowings less cash and investments (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Partners\' equity trebled in FY22-FY25', unit: 'Non-controlling interests at book (₹ crore)', x: YS.map(y => 'FY' + String(y).slice(2)), series: [{ name: 'Minorities', values: YS.map(nci), fmt: 'num' }], labels: 'all', source: 'Screener.in (balance-sheet schedule); AR FY26' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (shareholders)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Partners\' equity (minorities)', n0(nci(2023)), n0(nci(2024)), n0(nci(2025)), n0(nci(2026))],
      ['Borrowings', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments', '{{A.cashAndInvestments.8|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      { hl: true, cells: ['**Net debt (Screener basis, used in our model)**', '**{{A.netDebt.8|num}}**', '**{{A.netDebt.9|num}}**', '**{{A.netDebt.10|num}}**', '**{{A.netDebt.11|num}}**'] },
      ['Memo: net debt as the company reports it', 'n.a.', '2,157', '2,707', '3,160'],
      ['Memo: still owed to CPP, not on the balance sheet', '–', '–', '–', '4,193'],
      ['Malls, offices and hotels at cost less depreciation', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Projects under construction', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
    ], source: 'Screener.in; company presentations (Q4FY24, Q4FY25, Q4FY26); AR FY26 note 58; n.a. = not taken from the filings for this report' } },
    { callout: '**What to watch:** the company\'s own net debt to EBITDA (1.3 times at June 2026) will rise as each tranche is paid unless cash flow covers it. On our numbers operating cash of ₹1,800-2,500 cr a year pays for capex, and the three tranches are borrowed: about ₹7,000 cr of debt-like claims against ₹3,500 cr of EBITDA by September 2028, or 2 times. That is comfortable for a landlord. It leaves little room for another large land purchase.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Ruia family 47%, foreign funds 32%, Indian funds 17%; almost no retail float',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian funds have bought what foreign funds sold since mid-2025', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
      { type: 'column', title: 'Promoters: steady at 47.3%', unit: 'Promoter group holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 60, source: 'BSE shareholding pattern, Screener.in' },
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
      { key: 'pat', name: 'Net profit to shareholders (after partners\' share)', hl: true, flag: { type: 'pct', th: 25 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'Operating EBITDA' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional)' }, { key: 'interest', name: 'Finance cost' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit to shareholders', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
