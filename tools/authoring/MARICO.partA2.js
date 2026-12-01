// Marico report, Part A continued: capital allocation, balance sheet, ownership base and annotated statements.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MARICO', 'research');
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MARICO.json'), 'utf8'));
const A = M.annual, T6 = C.treasury.mar26, T5 = C.treasury.mar25;
const n = v => Math.round(v).toLocaleString('en-IN');
const SRC = 'Marico annual reports; Screener.in (consolidated); GAM Research';
const sumYrs = (k, fys) => fys.reduce((s, fy) => s + Math.abs(A[k][A.labels.indexOf(fy)] || 0), 0);
const W1 = ['FY21', 'FY22', 'FY23'], W2 = ['FY24', 'FY25', 'FY26'];
const cf = k => [sumYrs(k, W1), sumYrs(k, W2)];
const [cfo1, cfo2] = cf('cfo'), [cap1, cap2] = cf('capex'), [div1, div2] = cf('dividendsPaid'), [acq1, acq2] = cf('acquisitions');
const left1 = cfo1 - cap1 - div1 - acq1, left2 = cfo2 - cap2 - div2 - acq2;
const netCashScr = T6.total - T6.borrowings - T6.leases, netAfterObl = netCashScr - T6.obligationTotal;

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: ~45-50% returns and little capex; the cash used to go to shareholders, now it goes to buying brands',
  blocks: [
    { p: `Marico needs little capital: 14 factories, capex of 1.5-2.4% of revenue, and returns that stay very high (ROCE 49.1%, return on net worth 43.0% in FY26, AR). For years the cash went back to shareholders: the payout was 83% of recurring profit in FY24 and 85% in FY25 (₹10.50 a share), and the promoter family, with ~59%, received most of it (₹482 cr of dividends to the promoter group and KMPs in FY26). FY26 broke the pattern. Marico paid only a ₹4 final dividend (~29% payout) "owing to deployment of cash towards acquisitions": it raised Plix to 60% (₹86 cr), bought out True Elements, paid ₹257 cr for 94% of 4700BC and ₹226 cr for 60% of Cosmix, then ₹262 cr for 75% of Skinetiq in Vietnam (Apr-2026). On top, it has promised to buy the remaining minorities of Plix, Cosmix and 4700BC: an obligation carried at ₹${n(T6.obligationTotal)} cr at Mar-26, up from ₹${n(T5.obligationTotal)} cr a year earlier.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs dividends paid and capex (FY26 cash dividends include the FY25 final of ₹7)', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC },
      { type: 'column', title: 'Obligation to buy out minorities: ₹1,395 cr → ₹2,055 cr', unit: '₹ crore at March (present value; AR note 13(b))', x: ['Mar-25', 'Mar-26'], series: [{ name: 'Non-current', values: [T5.obligationNonCurrent, T6.obligationNonCurrent], fmt: 'num' }, { name: 'Current (due within a year)', values: [T5.obligationCurrent, T6.obligationCurrent], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 13(b)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, Screener cash-flow statement)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n(cfo1), n(cfo2), n(cfo1 + cfo2)],
      ['Capex', n(cap1), n(cap2), n(cap1 + cap2)],
      ['Dividends paid', n(div1), n(div2), n(div1 + div2)],
      ['Acquisitions of companies (cash)', n(acq1), n(acq2), n(acq1 + acq2)],
      { hl: true, cells: ['**Left over (before investments and loans)**', `**${n(left1)}**`, `**${n(left2)}**`, `**${n(left1 + left2)}**`] },
      ['Memo: cash and investments at the end', '{{A.cashAndInvestments.8|num}}', '{{A.cashAndInvestments.11|num}}', ''],
      ['Memo: buy-out obligations at the end', '–', n(T6.obligationTotal), 'Not in the cash-flow statement until paid'],
    ], source: 'Screener.in cash flow (consolidated); AR FY26. FY26 cash from operations includes ₹348 cr more acceptances (supplier finance) than FY25' } },
    { callout: `**The capital question.** Marico is turning itself from a coconut-oil and hair-oil company into a portfolio of foods, personal-care and digital-first brands, and it is buying much of that portfolio. The deals are small one by one, but the obligations attached to them are not: ₹${n(T6.obligationTotal)} cr, ~${Math.round(T6.obligationTotal / T6.total * 100)}% of the group's cash and investments, of which ₹${n(T6.obligationCurrent)} cr is due within a year. Their upward revaluation (₹990 cr in FY25, ₹660 cr in FY26) went straight to equity, never through the P&L. We treat the obligations as debt; in our model the dividend payout recovers to 70-80% only from FY28.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n(T6.total)} cr of cash and debt funds, but after the buy-out obligations there is no net cash`,
  blocks: [
    { p: `At Mar-26 Marico held ₹${n(T6.total)} cr of cash and investments: debt mutual funds and ETFs ₹2,067 cr, tax-free bonds ₹16 cr, cash ₹${n(T6.cash)} cr and bank deposits ₹${n(T6.otherBank)} cr. Against that sit ₹${n(T6.borrowings)} cr of short-term borrowings (working-capital lines in the subsidiaries), ₹${n(T6.leases)} cr of leases, ₹${n(T6.acceptances)} cr of supplier-finance acceptances (which CRISIL counts as debt, hence its "adjusted gearing" of 0.39x) and the ₹${n(T6.obligationTotal)} cr obligation to buy minorities. On Screener's basis net cash is ₹${n(netCashScr)} cr; after the obligations it is ₹${n(netAfterObl)} cr, and after the ₹262 cr Skinetiq payment in April it is negative. The balance sheet is still strong (Crisil AAA, interest cover 41-45x), but the "cash-rich Marico" of FY24-25 is gone. Goodwill and brand intangibles are now ₹${n(T6.goodwill + T6.intangibles)} cr, 60% of owners' equity.` },
    { pair: [
      { type: 'column', title: 'Cash and investments vs debt and buy-out obligations', unit: '₹ crore at March', x: ['Mar-25', 'Mar-26'], series: [{ name: 'Cash and investments', values: [T5.total, T6.total], fmt: 'num' }, { name: 'Borrowings + leases', values: [T5.borrowings + T5.leases, T6.borrowings + T6.leases], fmt: 'num' }, { name: 'Buy-out obligations', values: [T5.obligationTotal, T6.obligationTotal], fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated balance sheet; notes 6, 13' },
      { type: 'line', title: 'Working capital: receivables up as modern trade and quick commerce grow', unit: 'Days (Screener)', x: 'A.labels', from: 'FY17', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments', '{{A.cashAndInvestments.8|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      { hl: true, cells: ['**Obligation to buy minorities**', '–', '–', `**${n(T5.obligationTotal)}**`, `**${n(T6.obligationTotal)}**`] },
      ['Non-controlling interests', '–', '–', n(T5.nci), n(T6.nci)],
      ['Net fixed assets incl. brands', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
    ], source: 'Screener.in; AR FY25-26 notes 12-13. Crisil AAA/Stable and A1+, reaffirmed 2-Sep-2026' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Mariwala family holds ~59%; foreign funds are selling and Indian funds buying',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 25.7% → 23.4%, DIIs 9.6% → 12.9% (Dec-23 to Jun-26)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 58.9%, drifting down only through stock options', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 62, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated accounts; net profit is the owners\' share (Screener "Profit for EPS"). FY26 revenue and the Dec-25 quarter are restated for the A&P netting introduced in Q1FY27 (earlier years are not). Forecast years (FY27-29E) are GAM estimates; see Forecasts for the drivers.' },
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
