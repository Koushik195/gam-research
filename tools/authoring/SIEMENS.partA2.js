// Siemens report, Part A continued: balance sheet & cash, ownership (base), annotated statements.
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SIEMENS', 'research');
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'SIEMENS.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l), b = A.labels.length - 1;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const BS = CO.balanceMar26;
const L3 = ['Sep24', 'Sep25', 'FY26'];

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: debt-free, ₹6,100 cr of net treasury, and a growing pile of receivables',
  blocks: [
    { p: `At 31-Mar-2026 Siemens (consolidated, AR 2024-26) had no borrowings, ₹${n0(BS.leases)} cr of lease liabilities, ₹${n0(BS.cash)} cr of cash, ₹${n0(BS.bankDeposits)} cr of bank deposits and ₹${n0(BS.icd)} cr of inter-corporate deposits placed with group company Siemens Financial Services (secured by the parent's letter of support): net treasury ~₹${n0(BS.netTreasury)} cr, or ~₹${Math.round(BS.netTreasury / 35.61)} a share. A year and a half earlier (Sep-2024) the group held ₹9,568 cr of cash and deposits, but ₹${n0(-CO.p18m.cashToEnrin)} cr went to Siemens Energy India with the demerger and operating cash was negative. The operating side: trade receivables ₹${n0(BS.receivables)} cr, contract assets ₹${n0(BS.contractAssets)} cr and inventories ₹${n0(BS.inventories)} cr against trade payables ₹${n0(BS.payables)} cr and customer advances (contract liabilities) of only ₹${n0(BS.contractLiab)} cr. Goodwill of ₹${n0(BS.goodwill)} cr is mostly (₹1,207 cr) from the purchase of C&S Electric.` },
    { pair: [
      { type: 'column', title: 'Cash and deposits: ₹9,568 cr to ₹5,612 cr after the demerger', unit: '₹ crore (Screener "cash equivalents": cash + bank deposits)', x: L3, series: [{ name: 'Cash and bank', values: L3.map(l => A.cash[ix(l)]), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); excludes ICDs (₹837 cr at Mar-2026)' },
      { type: 'column', title: 'Receivables and inventory rose again in Oct-25 to Mar-26', unit: '₹ crore (period end)', x: L3, series: [{ name: 'Trade receivables', values: L3.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventories', values: L3.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L3.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated); Sep24 includes Energy' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Sep-24 (with Energy)', 'Sep-25', 'Mar-26', 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L3.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Lease liabilities (no other borrowings)', ...L3.map(l => n0(A.borrowings[ix(l)])), '', ''],
      { hl: true, cells: ['**Cash and investments (forecasts: net treasury incl. ICDs, less leases)**', ...L3.map(l => `**${n0(A.cashAndInvestments[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Trade receivables', ...L3.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Inventories', ...L3.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade payables', ...L3.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated balance sheets at 30-Sep-2024, 30-Sep-2025, 31-Mar-2026); GAM estimates for Mar-27E/28E' } },
    { callout: '**What to watch:** whether the H1FY27 balance sheet (with the Q2FY27 results, due by mid-November 2026) shows receivables and inventory falling back as locomotive milestones are billed. The cash is safe and earns ~6%; the risk is not solvency but returns: ROE in the low teens with ~40% of net worth in cash and working capital that keeps growing.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Siemens group holds 75%; the free float is a quarter of the company',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up, foreign investors down', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 75.0% throughout (the SEBI maximum)', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Sep15-Sep25 are September years as reported (Sep15-Sep23 include Energy; Sep24-Sep25 are continuing operations as Screener shows them). FY26 is April-2025 to March-2026, built from four reported quarters; it overlaps Sep25 by six months, so the FY26 growth rates are not like-for-like. FY26 cash flow is the 18 months to Mar-2026 (no 12-month statement exists). FY27E onward are March years.' },
    { statement: { title: 'Profit & loss, Sep15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 18 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (continuing operations)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
