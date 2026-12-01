// Colgate-Palmolive (India) report, Part A continued: capital allocation, balance sheet, ownership base and annotated statements.
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'COLPAL', 'research');
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const T6 = C.treasury.mar26, T5 = C.treasury.mar25, DV = C.dividends.rows.filter(d => d.first != null), TX = C.tax;
const n = v => Math.round(v).toLocaleString('en-IN');
const SRC = 'Colgate-Palmolive (India) annual reports; Screener.in (standalone); GAM Research';

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: almost everything is paid out; capex is ~1% of sales, and the parent collects half the dividend',
  blocks: [
    { p: `Colgate needs very little capital. Capex has been ₹70-76 cr a year in FY23-26 (~1.3% of revenue) against operating cash flow of ₹1,176-1,806 cr, because four plants (Goa, Baddi, Sri City, Sanand) were built in earlier years and working capital is negative: suppliers fund more than the stock and receivables. The result is a ~100% payout: DPS was ₹39 (FY23), ₹58 (FY24, including a ₹10 special), ₹51 (FY25) and ₹48 (FY26), paid as two interims (October-November and May-June). Over ten years Colgate has returned more than ₹10,000 cr (company). The parent group owns 51% and so receives about half: ₹707 cr in FY26 (₹832 cr in FY25), on top of the royalty and fees. There is no acquisition record to judge: Colgate India has grown only organically, and management says more global Colgate brands could come to India, with no time frame.` },
    { pair: [
      { type: 'stacked', title: 'Dividend per share: ₹39 (FY23) to ₹48 (FY26), ~100% of EPS', unit: '₹ per share, by year earned', x: DV.map(d => d.fy), series: [{ name: 'First interim', values: DV.map(d => d.first), fmt: 'num' }, { name: 'Second interim', values: DV.map(d => d.second), fmt: 'num' }, { name: 'Special', values: DV.map(d => d.special), fmt: 'num' }], minLabel: 1, source: 'AR FY24 and FY26 Board\'s reports and note 15' },
      { type: 'column', title: 'Operating cash flow vs capex vs dividends paid', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }, { name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'none', source: SRC },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Three years'], rows: [
      ['Cash from operations', '{{A.cfo.9|num}}', '{{A.cfo.10|num}}', '{{A.cfo.11|num}}', n(1199 + 1394 + 1806)],
      ['Capex (Screener)', '{{A.capex.9|num}}', '{{A.capex.10|num}}', '{{A.capex.11|num}}', n(76 + 71 + 76)],
      ['Dividends paid', '{{A.dividendsPaid.9|num}}', '{{A.dividendsPaid.10|num}}', '{{A.dividendsPaid.11|num}}', n(1167 + 1626 + 1387)],
      { hl: true, cells: ['**Left over**', `**${n(1199 - 76 - 1167)}**`, `**${n(1394 - 71 - 1626)}**`, `**${n(1806 - 76 - 1387)}**`, `**${n(4399 - 223 - 4180)}**`] },
      ['Memo: net cash at year-end (deposits + ICDs − leases)', '1,272', n(T5.engineNet), n(T6.net), 'Lifted in FY26 by ₹465 cr more trade payables'],
    ], source: 'Screener.in cash flow (standalone); AR FY26 notes 9-11, 16, 21' } },
    { callout: '**The capital question.** There is not one. Colgate earns 80%+ on equity because it reinvests almost nothing and pays almost everything out; that is a sign of a mature, cash-rich franchise with few places to put money, not of a growth engine. We assume a 98% payout and capex of ₹90-110 cr a year; net cash still drifts up to ~₹{{F.treasury.2|num}} cr by FY29E (engine basis) because free cash flow runs slightly ahead of profit. The risk to minorities is not over-investment but the opposite: a parent that has every reason to keep the payout and royalty high and the Indian business focused on what it already does.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n(T6.net)} cr of net cash, no debt, suppliers who fund the business, and ₹1,664 cr of tax claims in the notes`,
  blocks: [
    { p: `At Mar-26 Colgate held ₹${n(T6.cashEq)} cr in bank deposits of under three months and current accounts, ₹${n(T6.icd)} cr of inter-corporate deposits and ₹${n(T6.earmarked)} cr of earmarked balances (unpaid dividends), against ₹${n(T6.leases)} cr of lease liabilities and no borrowings: net cash ₹${n(T6.net)} cr (~₹51 a share, ~3% of the market value). The balance was high because trade payables jumped from ₹${n(T6.payablesPrev)} cr to ₹${n(T6.payables)} cr in FY26 (275 days of materials cost on Screener's measure); the ₹653 cr second interim dividend for FY26 was paid on 17-Jun-2026. Working capital is deeply negative (inventory 75 days, receivables 13 days, payables 275 days in FY26). Net fixed assets are only ₹718 cr. Income-tax assets (refunds due, net of provisions) are ₹${n(TX.incomeTaxAssetsNet)} cr, while ₹${n(TX.contingentIncomeTax.mar26)} cr of income-tax demands are disclosed as contingent liabilities, not provided (see Earnings quality).` },
    { pair: [
      { type: 'column', title: 'Net cash at March: ₹907 cr (FY23) to ₹1,385 cr (FY26)', unit: '₹ crore (deposits + ICDs − leases)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Net cash', values: [C.treasury.mar23.engineNet, C.treasury.mar24.engineNet, T5.engineNet, T6.net], fmt: 'num' }], labels: 'all', source: 'AR FY24 and FY26 notes 9-11 and 16' },
      { type: 'line', title: 'Working capital: payables far exceed inventory', unit: 'Days (Screener)', x: 'A.labels', from: 'FY17', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in (days of cost of goods for inventory and payables)' },
    ] },
    { callout: '**Modelling note.** We take the earmarked unpaid-dividend balances (₹42.8 cr) out of Screener\'s cash and add the ₹6.3 cr of ICDs held in loans (otherTreasury −₹36.5 cr), so the engine starts from net cash of ₹1,385 cr, equal to the company figure. The engine holds working capital at FY26\'s −9.1% of sales (Screener basis, including tax and other liabilities), so it keeps the FY26 payables surge; if payables fell back to FY25\'s level (~₹465 cr less), net cash and other income would be ~₹465 cr and ~₹26 cr lower (~₹0.7 of EPS, ~1%). Contingent tax claims are not in the model or the DCF.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Colgate-Palmolive Company (USA) controls 51%; Indian funds have replaced foreign funds',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs down from 24.9% (Sep-24) to 13.6%, DIIs up from 5.6% to 15.5% (Jun-26)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 51.0%, unchanged, no pledge', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Standalone accounts (Colgate-Palmolive (India) has no material subsidiaries, so standalone is the whole company; Screener\'s consolidated history stops in 2010). Screener\'s other income is net of exceptional items. Forecast years (FY27-29E) are GAM estimates; see Forecasts for the drivers.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 8 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 15 } },
      { key: 'otherIncome', name: 'Other income (net of exceptional items)', flag: { type: 'pct', th: 40 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 10 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 8 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 12 } },
    ] } },
  ],
};

module.exports = { capital, balance, ownershipBase, statements };
