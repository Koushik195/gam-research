// Godfrey Phillips report, Part A continued: capital allocation, balance sheet, ownership base and annotated statements.
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GODFRYPHLP', 'research');
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const T6 = C.treasury.mar26, T5 = C.treasury.mar25, DV = C.dividends.rows;
const n = v => Math.round(v).toLocaleString('en-IN');
const SRC = 'Godfrey Phillips annual reports; Screener.in (consolidated); GAM Research';

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: little capex, a rising payout, and growth that tied up cash in stock and receivables',
  blocks: [
    { p: 'Godfrey needs little fixed capital: capex was ₹83-168 cr a year in FY22-25 and ₹312 cr in FY26 (₹168 cr of work in progress at Mar-26, purpose not disclosed). What its growth did consume was working capital. Inventory rose from ₹829 cr (Mar-22) to ₹2,264 cr (Mar-26): leaf tobacco is bought once a year and aged, the export business holds processed leaf, and finished cigarettes now carry the new excise. Trade receivables rose from ₹155 cr to ₹907 cr as sales to the Marlboro associate doubled and the new excise entered the invoice value; separately, a ₹284 cr insurance claim for the Oct-2025 Prakasam fire sits in other assets. So operating cash flow (₹2,130 cr over five years) lagged profit (₹4,610 cr). The associate\'s dividends (₹627 cr in FY24-26) filled part of the gap. Dividends rose from ₹9.33 a share (FY22) to ₹50 (FY26), a payout of 51% of EPS; the policy is not numeric.' },
    { pair: [
      { type: 'column', title: 'Dividend per share: ₹9.33 (FY22) → ₹50 (FY26)', unit: '₹ per share, post-bonus, by year earned', x: DV.map(d => d.fy), series: [{ name: 'DPS', values: DV.map(d => d.dps), fmt: 'n1' }], labels: 'all', source: 'AR FY26 ten-year table and Board\'s report' },
      { type: 'column', title: 'Operating cash flow lagged profit as stock and receivables grew', unit: '₹ crore (Screener)', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }, { name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'none', source: SRC },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations (after working capital and tax)', '1,215', '915', '2,130'],
      ['Capex', '−170', '−580', '−750'],
      ['Dividends received from Philip Morris India Trading', '0', '627', '627'],
      ['Dividends paid', '−269', '−1,272', '−1,541'],
      { hl: true, cells: ['**Left over (to treasury)**', '**776**', '**−310**', '**466**'] },
      ['Memo: increase in inventory and trade receivables', '212', '2,093', '2,305'],
      ['Memo: cash and investments at the end (Screener, incl. KKMIFS shares)', '{{A.cashAndInvestments.8|num}}', '{{A.cashAndInvestments.11|num}}', ''],
    ], source: 'Screener.in cash flow and balance sheet (consolidated); AR FY24-26 cash-flow statements (dividends received)' } },
    { callout: '**The capital question.** Godfrey earns a high return on the capital it runs (segment capital employed in cigarettes ₹2,985 cr at Mar-26; segment result ₹1,480 cr), but half of its book equity sits in a ₹2,400 cr treasury earning ~7% and ₹759 cr of shares in the promoter\'s holding company (KKMIFS) earning nothing. With profits down in FY27, our 55% payout means DPS falls to ~₹{{F.dps.0|num}}; the treasury still grows by ~₹370-570 cr a year. We would like to see either a higher payout or a buy-back; with a family dispute over the controlling trust, neither looks likely soon.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n(T6.earningTotal)} cr of earning treasury, ₹${n(T6.kkmifs)} cr of promoter-company shares and ₹${n(T6.borrowings + T6.leases)} cr of debt and leases`,
  blocks: [
    { p: `At Mar-26 Godfrey held ₹${n(T6.earningTotal)} cr of earning treasury: debt mutual funds ₹${n(T6.mutualFunds)} cr, bonds and deposits ₹${n(T6.otherDebtInvestments)} cr and cash ₹${n(T6.cashAndBank)} cr (CRISIL: ~₹2,383 cr of cash and liquid investments; "superior" liquidity). Screener's "investments" (₹3,299 cr) also hold ₹${n(T6.nonEarning)} cr that earns nothing: **₹${n(T6.kkmifs)} cr of shares in K K Modi Investment & Financial Services**, the promoter company that owns 29.85% of Godfrey (fair value through OCI; partly an indirect holding of Godfrey's own shares), the associates at book (₹${n(T6.associates)} cr, of which Philip Morris India Trading ₹114 cr) and quoted equity (₹${n(T6.quotedEquity)} cr). Borrowings were ₹${n(T6.borrowings)} cr (short-term) and leases ₹${n(T6.leases)} cr. Also in other assets: a ₹${n(T6.insuranceClaim)} cr insurance claim for the Oct-2025 fire (₹100 cr received in Q1FY27). Our model's opening net cash (₹3,098 cr) includes KKMIFS and the associates at book, as Screener's history does; we flag that KKMIFS cannot readily be turned into cash.` },
    { pair: [
      { type: 'column', title: 'Earning treasury vs non-earning investments, Mar-26', unit: '₹ crore (AR FY26 notes 9, 14)', x: ['Mutual funds', 'Bonds, deposits, cash', 'KKMIFS shares', 'Associates (book)', 'Quoted equity'], series: [{ name: '₹ crore', values: [T6.mutualFunds, T6.otherDebtInvestments + T6.cashAndBank, T6.kkmifs, T6.associates, T6.quotedEquity], fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated notes 9 and 14' },
      { type: 'line', title: 'Working capital: inventory ~230 days, receivables up to 52 days', unit: 'Days (Screener, consolidated)', x: 'A.labels', from: 'FY18', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments (Screener, incl. KKMIFS and associates)', '{{A.cashAndInvestments.8|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      { hl: true, cells: ['**Earning treasury (company basis)**', '–', '–', `**${n(T5.earningTotal)}**`, `**${n(T6.earningTotal)}**`] },
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
    ], source: 'Screener.in; AR FY25-26 notes. CRISIL AA+/Stable and A1+ (reaffirmed 31-Jul-2026).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Modi family\'s companies 47.5%, Philip Morris 25.1%, free float ~27%',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs down to 7.8%, DIIs up to 3.7% (Jun-26)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'column', title: 'Shareholders: ~39,000 (Jun-24) to ~1.57 lakh (Jun-26)', unit: 'Number of shareholders (thousand)', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num', scale: 1e-3 }], labels: 'ends', source: 'Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated accounts; revenue is net of excise duty and NCCD; net profit is the owners\' share and includes the 24.8% share of Philip Morris India Trading (inside other income here, as Screener shows it) and, until FY25, the 24Seven retail losses. FY22-FY23 revenue includes the retail business; FY24 onward excludes it. Per-share data are on the post-bonus basis. FY27-29E are GAM estimates.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (net of excise)', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 250 } }, { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 30 } },
      { key: 'otherIncome', name: 'Other income (incl. associates)', flag: { type: 'pct', th: 30 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 20 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'dps', name: 'DPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue (net of excise)', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income (incl. associates)' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit (owners)', hl: true, yoy: true, flag: { type: 'pct', th: 25 } },
    ] } },
  ],
};

module.exports = { capital, balance, ownershipBase, statements, _src: SRC };
