// United Spirits report, Part A (2): capital allocation, balance sheet & cash, ownership base, annotated statements.
const X = require('./UNITDSPR.ctx');
const { C, D, F, A, n0, n1, pc, FY26, RCB_PS, RCB_NET, rcbTax, netCash26, PATCH, AS0, price } = X;
const ix = fy => A.labels.indexOf(fy), NC = C.netCashHistory;
const SRC = 'United Spirits annual reports; Screener.in (consolidated); GAM Research';

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: `Capital allocation: from repaying Mallya-era debt to a 68% payout in five years; the next decision is what to do with ₹${n0(RCB_NET)} cr of RCB money`,
  blocks: [
    { p: `In FY21 United Spirits still had ₹1,037 cr of borrowings, left over from the UB-group era. It repaid them by FY23, restarted dividends in FY24 (₹9 a share: ₹4 interim + ₹5 final) and has raised the payout since: ₹12 for FY25 and ₹17 for FY26 (₹6 interim + ₹11 final, 68% of EPS under the updated dividend policy). Capex is small (₹181 cr in FY26, 1.5% of net sales) because the company makes much of its volume through franchise and tie-up bottlers and has been closing and selling plants under its supply-agility programme (₹253 cr of asset sales in FY26). Acquisitions are minority "venture" stakes in new categories (NAO Spirits, now 97%; Sober 25%; Pistola 13%; Nuvola 10%), each a few crore. The big event is RCB: the sale for ₹${n0(AS0.rcb.consideration)} cr (₹${n0(RCB_NET)} cr after ~₹${n0(rcbTax)} cr of capital-gains tax, ₹${n0(RCB_PS)} a share) would more than quintuple net cash once it completes. Management has not said whether it will pay a special dividend (Nuvama expects one) or keep the cash for brands and acquisitions; Diageo, with 56.7%, would receive ~₹${n0(RCB_NET * 0.5667)} cr of any full payout.` },
    { pair: [
      { type: 'column', title: 'Dividend per share: restarted in FY24, ₹17 for FY26', unit: '₹ per share, by year earned', x: ['FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Dividend', values: [0, 9, 12, 17], fmt: 'num' }], labels: 'all', source: 'AR FY24 (₹4 interim + ₹5 final), AR FY26 (₹6 + ₹11; FY25 ₹12)' },
      { type: 'column', title: 'Operating cash flow vs capex', unit: '₹ crore (FY24 and earlier include RCB)', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, consolidated)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Cash from operations', '{{A.cfo.9|num}}', '{{A.cfo.10|num}}', '{{A.cfo.11|num}}', 'FY26 hit by ₹579 cr of working capital (receivables and inventory)'],
      ['Capex', '{{A.capex.9|num}}', '{{A.capex.10|num}}', '{{A.capex.11|num}}', 'Asset sales: ₹19 / 1 / 253 cr'],
      ['Dividends paid', '284', '355', '1,263', 'FY26 includes the FY25 final and FY26 interim'],
      { hl: true, cells: ['**Net cash at year-end (incl. leases)**', `**${n0(NC['2024'])}**`, `**${n0(NC['2025'])}**`, `**${n0(NC['2026'])}**`, 'Screener basis to Mar-25; company basis Mar-26 (excl. earmarked balances)'] },
    ], source: 'Screener.in cash flow and balance sheet; AR FY26 notes 12, 13, 16, 32' } },
    { callout: `**The capital question.** Return the RCB money or reinvest it? A special dividend of ~₹${n0(RCB_PS)} a share is the clean answer and would be ~${Math.round(RCB_PS / price * 100)}% of the share price. Acquisitions in India's spirits market are scarce and expensive (Tilaknagar's purchase of Imperial Blue from Pernod Ricard is the latest large deal), and USL already has Diageo's global brand library. We value RCB at its net cash value and assume our forecast payout (68%) on core earnings only; we put no value on interest on the proceeds, so the valuation is neutral to the choice.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: debt-free with ₹${n0(netCash26)} cr of net cash before RCB; ₹4,245 cr of net trade working capital because state buyers pay slowly; ₹1,191 cr of tax assets (refunds and deposits) held by the tax authorities`,
  blocks: [
    { p: `At Mar-26 United Spirits had no debt beyond ₹407 cr of leases and ₹6 cr of short-term borrowings, and held ₹${n0(PATCH.COMPANY_TREASURY)} cr of cash, bank deposits and debt funds (₹${n0(netCash26)} cr net, excluding earmarked balances). Working capital is heavy for a consumer company: receivables ₹3,960 cr (~106 days: in several states a government corporation is the only buyer and pays slowly), inventory ₹2,668 cr (~216 days on Screener's basis, including maturing malt and imported Scotch) against trade payables of ₹2,383 cr: net trade working capital ₹4,245 cr, 34% of net sales. Current tax assets of ₹1,191 cr are tax paid in excess or under dispute; FY26 recognised ₹241 cr of interest on refunds received. Equity was ₹8,957 cr; ROE ~21-22%. RCB's net assets (₹374 cr) sit in "held for sale" until completion.` },
    { pair: [
      { type: 'column', title: `Net cash: from −₹953 cr (Mar-21) to ₹${n0(NC['2026'])} cr (Mar-26), before RCB`, unit: '₹ crore; cash + investments − borrowings incl. leases', x: ['Mar-21', 'Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Net cash', values: ['2021', '2022', '2023', '2024', '2025', '2026'].map(y => NC[y]), fmt: 'num' }], labels: 'all', source: 'Screener.in (to Mar-25); AR FY26 (Mar-26)' },
      { type: 'line', title: 'Working capital: receivables ~106 days, inventory ~216 days, payables ~193 days', unit: 'Days (Screener; inventory and payables on cost of goods)', x: 'A.labels', from: 'FY17', series: [{ name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { callout: `**Modelling note.** Screener's "other assets" include ₹${n0(PATCH.Y)} cr that is not working capital (tax assets net of tax liabilities, deferred tax, RCB's held-for-sale net assets). We take it out of working capital (UNITDSPR.patch.js), so the model's working capital is 28.5% of sales instead of 38.6% and each rupee of growth ties up 28.5 paise, not 39; net cash is unchanged. The RCB sale proceeds are not in the model's cash: they are added as ₹${n0(RCB_PS)} a share in the valuation.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Diageo 56.7%, Indian institutions 17.1% and rising, foreign funds 12.9% and falling',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds selling, Indian institutions buying', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Diageo group: 56.68%, unchanged', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated accounts (UNITDSPR.patch.js applied). FY24 and earlier include Royal Challengers Sports (RCB) as first reported; FY25 is restated to continuing operations as published in the FY26 annual report; FY26 is continuing operations with RCB\'s profit (₹129 cr) inside Screener\'s "other income" line, which also nets exceptional items. Quarters are as first reported: Jun quarters before Jun-2026 include RCB\'s IPL season (Q1FY26 net sales ₹3,021 cr reported vs ₹2,549 cr continuing). The Mar-26 investments and CWIP lines carry the modelling transfer described in the balance-sheet chapter. Net profit is attributable to owners. FY27-29E are GAM estimates on the continuing basis (no RCB, no exceptional items).' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Net revenue', flag: { type: 'pct', th: 12 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 40 } },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items and RCB profit, Screener)', flag: { type: 'pct', th: 60 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true, flag: { type: 'pct', th: 20 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as first reported)', rows: [
      { key: 'sales', name: 'Net revenue', yoy: true, flag: { type: 'pct', th: 8 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
    ] } },
  ],
};

module.exports = { capital, balance, ownershipBase, statements };
