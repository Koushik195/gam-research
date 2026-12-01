// Dabur report, Part A continued: capital allocation, balance sheet, ownership base and annotated statements.
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'DABUR', 'research');
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const T6 = C.treasury.mar26, T5 = C.treasury.mar25, DV = C.dividends.rows, AQ = C.acquisitions;
const n = v => Math.round(v).toLocaleString('en-IN');
const SRC = 'Dabur annual reports; Screener.in (consolidated); GAM Research';

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: ~80% of profit paid out, a ₹9,400 cr treasury that keeps growing, and an acquisition record that has cost money',
  blocks: [
    { p: `Dabur needs little capital: capex was 3-5% of revenue in FY23-26 (₹420 cr in FY26 on Screener's cash flow; ₹389 cr in the segment note) against operating cash flow of ₹2,579 cr. Since FY25 the payout has been raised from ~53% to ~80% of EPS (DPS ₹5.50 → ₹8.00 → ₹8.25) and management now pays out 100% of India (standalone) profit, keeping overseas cash abroad. Even so, earning treasury rose from ₹${n(T5.earningTotal)} cr (Mar-25) to ₹${n(T6.earningTotal)} cr (Mar-26), ~₹53 a share or ~14% of the market value. The acquisition record is mixed: Hobi (Turkey, 2010) needed an ₹85 cr goodwill write-down in FY22; Namaste (US, 2011) brings the hair-relaxer suits; Badshah (2023, 51% at a ₹1,152 cr enterprise value) has nearly doubled its sales but still reports a loss after brand amortisation. The next calls on cash are the Tindivanam plant (₹400-500 cr), the ₹500 cr Dabur Ventures fund (₹60 cr into RAS Beauty so far), the Sesa Care merger (enterprise value ₹315-350 cr, mostly debt) and the remaining 49% of Badshah, due around early 2028.` },
    { pair: [
      { type: 'stacked', title: 'Dividend per share: ₹5.20 (FY22-23) to ₹8.25 (FY26)', unit: '₹ per share, by year earned', x: DV.map(d => d.fy), series: [{ name: 'Interim', values: DV.map(d => d.interim), fmt: 'n2' }, { name: 'Final', values: DV.map(d => d.final), fmt: 'n2' }], minLabel: 1, source: 'AR FY26 Board\'s report (dividend history), note 21' },
      { type: 'column', title: 'Operating cash flow vs capex vs dividends paid', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }, { name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'none', source: SRC },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Three years'], rows: [
      ['Cash from operations', '{{A.cfo.9|num}}', '{{A.cfo.10|num}}', '{{A.cfo.11|num}}', n(2013 + 1987 + 2579)],
      ['Capex (Screener)', '{{A.capex.9|num}}', '{{A.capex.10|num}}', '{{A.capex.11|num}}', n(564 + 570 + 420)],
      ['Dividends paid', '{{A.dividendsPaid.9|num}}', '{{A.dividendsPaid.10|num}}', '{{A.dividendsPaid.11|num}}', n(966 + 975 + 1419)],
      { hl: true, cells: ['**Left over (before investments and debt)**', `**${n(2013 - 564 - 966)}**`, `**${n(1987 - 570 - 975)}**`, `**${n(2579 - 420 - 1419)}**`, `**${n(6579 - 1554 - 3360)}**`] },
      ['Memo: earning treasury at year-end (company basis)', '–', n(T5.earningTotal), n(T6.earningTotal), 'Cash, deposits, G-secs, bonds, funds'],
      ['Memo: borrowings excl. leases', '–', n(T5.borrowings), n(T6.borrowings), 'NCDs due FY27, working-capital loans, CBLO'],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 notes 8B-16, 22, 27' } },
    { callout: `**The capital question.** Dabur holds ₹${n(T6.earningTotal)} cr of treasury earning ~6.5% before tax and ₹${n(T6.borrowings)} cr of debt at the same time; the cash keeps building because overseas profits are retained. Returning more (a buyback or special dividend) would lift ROE; spending it on D2C brands at "not obscenely expensive" prices is management's stated plan. We assume a 78% payout and no acquisitions, so net treasury rises to ~₹{{F.treasury.2|num}} cr by FY29E (engine basis, after debt and leases). The Badshah buy-out (49% of a business we value at roughly the original ₹1,152 cr enterprise value or more) is a likely ₹550 cr+ outflow around FY28 that we do not model.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n(T6.net)} cr of net treasury, ₹1,008 cr of goodwill and acquired brands, and suppliers who fund the stock`,
  blocks: [
    { p: `At Mar-26 Dabur held ₹${n(T6.earningTotal)} cr of earning treasury: mutual funds ₹${n(T6.mutualFunds)} cr, government securities and state loans ₹${n(T6.ncGsecs)} cr, bonds and NCDs ₹${n(T6.ncBonds + T6.ncNcds + 63.86 + 301.85 + 80.20)} cr, target-maturity funds, T-bills and InvITs ₹${n(T6.ncTmf + 294.75 + 299.60 + 54.57)} cr, and cash and deposits ₹${n(T6.cash + T6.bankDeposits + T6.ncDeposits)} cr. Borrowings were ₹${n(T6.borrowings)} cr (₹250 cr of 7.35% NCDs due in FY27, ₹552 cr of secured working-capital loans, ₹151 cr CBLO) plus ₹${n(T6.leases)} cr of leases, so net treasury was ₹${n(T6.net)} cr (company AGM deck: ₹8,400 cr). Goodwill is ₹405 cr (Namaste ₹173 cr, Badshah ₹154 cr, Hobi ₹56 cr) and acquired brands ₹603 cr (Badshah, amortised ~₹88 cr a year). Working capital is lean: 64 days of inventory and 20 days of receivables against 82 days of payables (2.3 days net in FY26, 10.6 in FY25). Minorities of ₹383 cr are Badshah's 49% partners.` },
    { pair: [
      { type: 'column', title: 'Earning treasury vs borrowings, Mar-25 and Mar-26', unit: '₹ crore (company basis)', x: ['Mar-25', 'Mar-26'], series: [{ name: 'Earning treasury', values: [T5.earningTotal, T6.earningTotal], fmt: 'num' }, { name: 'Borrowings + leases', values: [T5.borrowings + T5.leases, T6.borrowings + T6.leases], fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated notes 8B, 9, 13, 15, 16, 22, 23, 27, 28' },
      { type: 'line', title: 'Working capital: payables now exceed inventory', unit: 'Days (Screener)', x: 'A.labels', from: 'FY17', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in (days of cost of goods for inventory and payables)' },
    ] },
    { callout: '**Modelling note.** Screener\'s cash and investments (₹9,509 cr) include the Forum I Aviation JV, unquoted equity and preference stakes (Sesa Care) and unpaid-dividend balances, which earn nothing; we take them out and add deposits held in other assets (otherTreasury −₹76.6 cr), so the engine starts from net treasury of ₹8,145 cr. Screener\'s other liabilities also include the ₹383 cr minority interest and tax provisions, which makes the engine\'s working capital −6.1% of sales rather than the ~+0.6% trade cycle; it adds ~₹80-90 cr a year to forecast free cash flow (and a little to the DCF), but moves EPS by less than 1%. Contingent liabilities and the unprovided hair-relaxer suits are discussed under Earnings quality and the US litigation.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Burman family holds 66.24% through nine investment companies; Indian funds have replaced foreign funds',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs down from 16.5% to 9.7%, DIIs up from 11.7% to 18.6% (Jun-26)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: ~66.2%, steady, no pledge', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 75, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated accounts; net profit is the owners\' share (Screener "Profit for EPS"; DABUR.patch.js), which is higher than Screener\'s "net profit" because Badshah\'s minorities share its loss. Screener\'s other income is net of exceptional items. FY23 onwards include Badshah Masala (control from 2-Jan-2023). Forecast years (FY27-29E) are GAM estimates; see Forecasts for the drivers.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 10 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 20 } },
      { key: 'otherIncome', name: 'Other income (net of exceptional items)', flag: { type: 'pct', th: 30 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 10 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 8 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit (owners)', hl: true, yoy: true, flag: { type: 'pct', th: 15 } },
    ] } },
  ],
  _aq: AQ,
};

module.exports = { capital, balance, ownershipBase, statements };
