// Gillette India report, Part A continued: capital allocation, balance sheet, ownership base and annotated statements.
const X = require('./GILLETTE.ctx');
const { C, A, F, FY26, TR, n0, n1, ix, SHARES, price } = X;
const DV = C.dividends.rows.filter(d => ['Jun22', 'Jun23', 'Jun24', 'FY25 (9m)', 'FY26'].includes(d.fy)), NM = C.fy25NineMonths, TX = C.tax, PR = C.parent.rows.at(-1);
const j24 = ix('Jun24'), SRC = 'Gillette India annual reports; Screener.in (standalone); GAM Research';
const cash = [['Jun-22', A.cash[ix('Jun22')]], ['Jun-23', A.cash[ix('Jun23')]], ['Jun-24', TR.jun24.cashEq], ['Mar-25', TR.mar25.cashEq], ['Mar-26', TR.mar26.cashEq]];
const CL = [['Jun-20', TX.history.Jun20], ['Jun-21', TX.history.Jun21], ['Jun-22', TX.history.Jun22], ['Jun-23', TX.contingent.jun23.total], ['Jun-24', TX.contingent.jun24.total], ['Mar-25', TX.contingent.mar25.total], ['Mar-26', TX.contingent.mar26.total]];
const left = (c, x, d) => n0(c - x - d);

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: everything is paid out, and more in special-dividend years; three-quarters of it goes to P&G',
  blocks: [
    { p: `Gillette India needs little capital. Capex was ₹${n0(A.capex[ix('Jun22')])} cr in the year to June 2022 and has fallen every year since, to ₹${n0(FY26.capex)} cr in FY26 (${n1(FY26.capex / FY26.revenue * 100)}% of revenue), against cash from operations of ₹${n0(FY26.cfo)} cr; all of it is in Grooming, because oral care products are bought in. There are no acquisitions, buybacks, bonus issues or splits on record, and the share count has been ${SHARES.toFixed(2)} cr for more than ten years. What is left goes out as dividends: ₹69 a share for the June-2022 year, ₹85, ₹130 (including a ₹40 special for 40 years in India), ₹112 for the nine-month FY2024-25, and ₹${DV.at(-1).dps} for FY26 (interim ₹180 including a ₹60 special, final ₹60). FY26's payout was ${n0(DV.at(-1).dps / DV.at(-1).eps * 100)}% of EPS, so cash fell from ₹${n0(TR.mar25.cashEq)} cr to ₹${n0(TR.mar26.cashEq)} cr. The two P&G promoter companies own 75% and received ₹${n0(PR.dividendsToPromoters)} cr of dividends in FY26, on top of ₹${n0(PR.royalty + PR.bpo + PR.computer)} cr of royalty and service fees.` },
    { pair: [
      { type: 'stacked', title: `Dividend per share: ₹69 (June-2022 year) to ₹${DV.at(-1).dps} (FY26, incl. ₹60 special)`, unit: '₹ per share, by year earned; FY25 = nine months', x: DV.map(d => d.fy === 'FY25 (9m)' ? 'FY25 (9m)' : d.fy.replace('Jun', 'Jun-')), series: [{ name: 'Regular', values: DV.map(d => d.dps - (d.special || 0)), fmt: 'num' }, { name: 'Special', values: DV.map(d => d.special || 0), fmt: 'num' }], minLabel: 1, source: 'AR FY2023-24 ten-year highlights; AR FY2024-25 and FY26 notes 13.4 and 40' },
      { type: 'column', title: `FY26: ₹${n0(FY26.dividendsPaid)} cr of dividends paid against ₹${n0(FY26.cfo - FY26.capex)} cr of free cash flow`, unit: '₹ crore; FY25 = the reported nine months (Jul-2024 to Mar-2025)', x: ['Jun-23', 'Jun-24', 'FY25 (9m)', 'FY26'], series: [{ name: 'Cash from operations', values: [A.cfo[ix('Jun23')], A.cfo[j24], NM.cfo, FY26.cfo].map(Math.round), fmt: 'num' }, { name: 'Capex', values: [A.capex[ix('Jun23')], A.capex[j24], NM.capex, FY26.capex].map(Math.round), fmt: 'num' }, { name: 'Dividends paid', values: [A.dividendsPaid[ix('Jun23')], A.dividendsPaid[j24], NM.dividendsPaid, FY26.dividendsPaid].map(Math.round), fmt: 'num' }], labels: 'all', source: SRC },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore; periods as reported)', head: ['', 'Year to Jun-2024', 'Nine months to Mar-2025', 'FY26', 'Note'], wide: [4], rows: [
      ['Cash from operations', n0(A.cfo[j24]), n0(NM.cfo), n0(FY26.cfo), 'FY26: inventories +₹66 cr, amounts due from P&G companies +₹34 cr'],
      ['Capex', n0(A.capex[j24]), n0(NM.capex), n0(FY26.capex), 'No cash-flow statement exists for the comparable 12-month FY25'],
      ['Dividends paid', n0(A.dividendsPaid[j24]), n0(NM.dividendsPaid), n0(FY26.dividendsPaid), 'FY26: ₹47 final for FY2024-25 + ₹180 interim'],
      { hl: true, cells: ['**Left over**', `**${left(A.cfo[j24], A.capex[j24], A.dividendsPaid[j24])}**`, `**${left(NM.cfo, NM.capex, NM.dividendsPaid)}**`, `**${left(FY26.cfo, FY26.capex, FY26.dividendsPaid)}**`, 'Interest received adds ₹18-25 cr a year'] },
      ['Memo: cash at period end', n0(TR.jun24.cashEq), n0(TR.mar25.cashEq), n0(TR.mar26.cashEq), `The ₹${n0(C.dividends.finalFy26Cash)} cr final dividend for FY26 was approved on 31-Aug-2026`],
    ], source: 'Screener.in cash flow; AR FY2024-25 and FY26 cash-flow statements and note 10' } },
    { callout: `**The capital question.** There is none to answer: a 66% return on equity here is the arithmetic of a small equity base (₹${n0(TX.netWorthMar26)} cr) that is emptied every year, not evidence of reinvestment at high returns. We assume a 90% payout (the regular rate) and capex of ₹55-65 cr; on that basis cash builds by ~₹60-70 cr a year, which is what has paid for a special dividend every two to three years. We do not forecast specials. Minority shareholders get a ~{{F.dps.0|num}}-rupee dividend (${n1(F.dps[0] / price * 100)}% yield) and no say in how much the parent takes through other channels.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(TR.mar26.cashEq)} cr of cash at the March low, no debt, ₹${n0(TX.contingent.mar26.total)} cr of disputed claims in the notes`,
  blocks: [
    { p: `At Mar-26 Gillette held ₹${n1(TR.mar26.deposits)} cr in bank deposits of under three months and ₹${n1(TR.mar26.currentAccounts)} cr in current accounts: cash of ₹${n0(TR.mar26.cashEq)} cr (₹${n0(TR.mar26.cashEq / SHARES)} a share, ~${n1(TR.mar26.cashEq / (price * SHARES) * 100)}% of the market value), with no borrowings and no investments. March is the low point of the year, because the interim dividend is paid in late February; cash was about ₹590 cr at Sep-25 and ~₹700 cr at Dec-25. Net fixed assets are only ₹${n0(A.fixedAssets[A.labels.length - 1])} cr. Working capital is modest: inventories ₹520 cr, receivables ₹398 cr, trade payables ₹669 cr. Amounts due from and to P&G companies are large relative to the business: receivables of ₹${n0(PR.receivable)} cr and payables of ₹${n0(PR.payable)} cr at Mar-26. Equity is ₹${n0(TX.netWorthMar26)} cr, of which ₹${n0(TX.contingencyReserve)} cr is a contingency reserve for the Baddi excise case. Contingent liabilities are ₹${n0(TX.contingent.mar26.total)} cr (${n1(TX.contingent.mar26.total / TX.netWorthMar26)}x net worth), down from ₹${n0(TX.contingent.mar25.total)} cr a year earlier as GST input-credit mismatch notices fell from ₹${n0(TX.contingent.mar25.gstItcMismatch)} cr to ₹${n0(TX.contingent.mar26.gstItcMismatch)} cr (see Earnings quality).` },
    { pair: [
      { type: 'column', title: `Cash at period end: ₹${n0(cash[2][1])} cr (Jun-24) to ₹${n0(cash[4][1])} cr (Mar-26) after the special dividend`, unit: '₹ crore (bank balances and deposits; no debt)', x: cash.map(c => c[0]), series: [{ name: 'Cash', values: cash.map(c => Math.round(c[1])), fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY2024-25 and FY26 note 10' },
      { type: 'column', title: `Contingent liabilities: ₹${n0(CL[0][1])} cr (Jun-20) to ₹${n0(CL[5][1])} cr (Mar-25), then ₹${n0(CL[6][1])} cr`, unit: '₹ crore, claims not acknowledged as debts', x: CL.map(c => c[0]), series: [{ name: 'Contingent liabilities', values: CL.map(c => Math.round(c[1])), fmt: 'num' }], labels: 'all', highlight: 'Mar-26', source: 'Annual reports, note 36; Nirmal Bang (29-Nov-2024) for Jun-20 to Jun-22' },
    ] },
    { callout: `**Modelling note.** We take the ₹${n1(TR.mar26.earmarked)} cr of unclaimed-dividend bank accounts out of Screener's cash, so the engine starts from net cash of ₹${n0(X.netCash26)} cr, equal to the company's cash and cash equivalents. The engine holds working capital at FY26's ${n1(F.owcPct)}% of sales (Screener basis, which includes ₹${n0(TX.nonCurrentTaxAssets)} cr of tax assets), and treats March cash as the opening balance; the interest earned on the cash that builds up between dividends is added separately (see Forecasts). Contingent claims are not in the model or the DCF.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: P&G holds the maximum 75%; only ~81 lakh shares are in public hands',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs up from 0.6% (Dec-23) to 4.3%; DIIs down from 12.8% (Mar-24) to 8.8% (Jun-26)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 75.0%, unchanged, no pledge', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: `Standalone accounts (Gillette India has no subsidiary, associate or joint venture). **Period labels:** Jun15 to Jun24 are the company's years to 30 June. **FY25 is the comparable 12 months April 2024 to March 2025** (profit and loss rebuilt as the sum of four reported quarters, so the April-June 2024 quarter is in both Jun24 and FY25); the company's own FY2024-25 was the nine months July 2024 to March 2025 (revenue ₹${n0(NM.revenue)} cr, PAT ₹${n0(NM.pat)} cr, EPS ₹${NM.eps}), and the FY25 cash-flow lines below are those nine months. FY26 is the first reported April-March year. Screener's other income is net of small losses on asset sales. FY27-29E are GAM estimates.` },
    { statement: { title: 'Profit & loss, Jun-2015 to FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 10 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } }, { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 20 } },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 60 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 15 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations (FY25: nine months)' }, { key: 'capex', name: 'Capex (FY25: nine months)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (quarters named on the April-March basis)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
    ] } },
  ],
};

module.exports = { capital, balance, ownershipBase, statements };
