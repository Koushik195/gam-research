// Britannia report, Part A continued: capital allocation, balance sheet, ownership base and annotated statements.
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BRITANNIA', 'research');
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const T6 = C.treasury.mar26, T5 = C.treasury.mar25, DV = C.dividends.rows;
const n = v => Math.round(v).toLocaleString('en-IN');
const SRC = 'Britannia annual reports; Screener.in (consolidated); GAM Research';

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: high returns, low capex and a promoter that needs dividends; payouts were once funded with debt',
  blocks: [
    { p: 'Britannia needs little capital: own plants plus contract packers, negative working capital and capex of 1-4% of revenue. ROCE was 56% and ROE 54% in FY26 (Screener). The cash goes to shareholders, and the promoter group (50.55%, owned by the Wadia family\'s Bombay Burmah Trading Corporation) is the largest recipient: ₹913 cr of the dividends paid in FY26 went to it. Between FY20 and FY22 Britannia distributed more than it earned: bonus debentures (₹30 a share in 2019, ₹29 a share in 2021, ~₹1,420 cr in total) and large dividends (₹2,824 cr in FY21, ₹2,485 cr in FY22) were funded partly with bank debt, which peaked at ₹2,997 cr in FY23. Since FY24 dividends (₹73.50 → ₹75 → ₹90.50 a share, 83-86% payout) have been covered by free cash flow and debt has come down to ₹1,380 cr.' },
    { pair: [
      { type: 'column', title: 'Dividend per share: ₹73.50 → ₹90.50 (83-86% of EPS)', unit: '₹ per share, by year earned (final dividend)', x: DV.map(d => d.fy), series: [{ name: 'DPS', values: DV.map(d => d.dps), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 21; Board\'s report' },
      { type: 'column', title: 'Operating cash flow vs capex vs dividends paid', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }, { name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'none', source: SRC },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', '5,677', '7,676', '13,353'],
      ['Capex (FY22-24: new plants in UP, Bihar, Odisha, Tamil Nadu)', '1,503', '1,134', '2,637'],
      ['Dividends paid', '6,668', '5,304', '11,972'],
      ['Bonus debentures redeemed', '721', '691', '1,412'],
      { hl: true, cells: ['**Left over (before loans and investments)**', '**−3,215**', '**547**', '**−2,668**'] },
      ['Memo: borrowings at the end', '{{A.borrowings.8|num}}', '{{A.borrowings.11|num}}', ''],
      ['Memo: cash and investments at the end (incl. the Bel JV)', '{{A.cashAndInvestments.8|num}}', '{{A.cashAndInvestments.11|num}}', ''],
    ], source: 'Screener.in cash flow (consolidated; FY23 also had ₹262 cr from the Bel transaction); AR FY26' } },
    { callout: '**The capital question.** Britannia carries ~₹3,560 cr of treasury (bonds, CPs, debt funds) and ~₹1,380 cr of bank debt at ~8% at the same time; the debt is a legacy of paying out more than it earned in FY20-22. Treasury earns ~6-7% before tax, so the structure costs little, but it shows that payouts, not reinvestment, set the balance sheet. With capex at ~1.2% of revenue and an 85% payout, our model adds ~₹520-630 cr of net treasury a year. The new CEO has put acquisitions "on the table" for health and adjacencies; a large deal is the main use-of-cash risk.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n(T6.earningTotal)} cr of treasury against ₹1,380 cr of debt; suppliers fund the working capital`,
  blocks: [
    { p: `At Mar-26 Britannia held ₹${n(T6.earningTotal)} cr of earning treasury: mutual funds ₹${n(T6.mutualFunds)} cr, bonds, debentures and insurance funds ₹${n(T6.bondsCurrent + T6.nonCurrentDebtInvestments)} cr, commercial paper ₹${n(T6.commercialPaper)} cr, cash and deposits ₹${n(T6.cash + T6.bankDeposits)} cr and inter-corporate deposits ₹${n(T6.icds)} cr. Borrowings were ₹1,358 cr (term loans ₹713 cr, working-capital lines ₹634 cr) plus ₹22 cr of leases, so net treasury was ~₹2,180 cr. Screener's "investments" (₹3,610 cr) also include the Bel cheese JV and associates at ₹${n(T6.jvAndAssociates)} cr, which earn nothing; our model's opening net treasury (₹2,709 cr) includes the JV at book value and the deposits Screener files under other assets. Working capital is negative: ~44 days of inventory and ~9 days of receivables are more than covered by ~62 days of payables.` },
    { pair: [
      { type: 'column', title: 'Earning treasury vs debt, Mar-25 and Mar-26', unit: '₹ crore (company basis)', x: ['Mar-25', 'Mar-26'], series: [{ name: 'Earning treasury', values: [T5.earningTotal, T6.earningTotal], fmt: 'num' }, { name: 'Borrowings', values: [T5.borrowings, T6.borrowings], fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated notes 7-10, 13, 15-17, 22' },
      { type: 'line', title: 'Working capital: suppliers fund inventory and receivables', unit: 'Days (Screener)', x: 'A.labels', from: 'FY17', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments (Screener, incl. the JV)', '{{A.cashAndInvestments.8|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      { hl: true, cells: ['**Earning treasury (company basis)**', '–', '–', `**${n(T5.earningTotal)}**`, `**${n(T6.earningTotal)}**`] },
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade payables', '{{A.payables.8|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: 'Screener.in; AR FY26 notes. CRISIL: AAA/Stable on ₹3,000 cr of bank lines (bulletin 14-Aug-2026), A1+ on ₹500 cr of CP (8-Oct-2025).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Wadia group holds 50.55%; Indian funds have replaced foreign funds',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs down to 13.4%, DIIs up to 20.9% (Jun-26)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 50.55%, unchanged since 2021, no pledge', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated accounts; net profit is the owners\' share (Screener "Profit for EPS"). EBITDA is Screener\'s, which deducts the share of the Bel JV\'s loss. Forecast years (FY27-29E) are GAM estimates; see Forecasts for the drivers.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 12 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 30 } },
      { key: 'otherIncome', name: 'Other income (mostly treasury)', flag: { type: 'pct', th: 40 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 20 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit (owners)', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
    ] } },
  ],
};

module.exports = { capital, balance, ownershipBase, statements };
