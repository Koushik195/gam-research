// P&G Hygiene and Health Care report, Part A continued: capital allocation, balance sheet, ownership base and annotated statements.
const X = require('./PGHH.ctx');
const { C, A, F, FY26, TR, n0, n1, ix, SHARES, price } = X;
const DV = C.dividends.rows.filter(d => ['Jun21', 'Jun22', 'Jun23', 'Jun24', 'FY25 (9m)', 'FY26'].includes(d.fy)), DX = DV.at(-1), NM = C.fy25NineMonths, TX = C.tax, PR = C.parent.rows.at(-1);
const j23 = ix('Jun23'), j24 = ix('Jun24'), SRC = 'P&G Hygiene and Health Care annual reports; Screener.in (standalone); GAM Research';
const cash = [['Jun-22', A.cash[ix('Jun22')]], ['Jun-23', A.cash[j23]], ['Jun-24', TR.jun24.cashEq], ['Mar-25', TR.mar25.cashEq], ['Sep-25', TR.sep25.cashEq], ['Mar-26', TR.mar26.cashEq]];
const CL = [['Jun-22', TX.contingent.jun22], ['Jun-23', TX.contingent.jun23], ['Jun-24', TX.contingent.jun24], ['Mar-25', TX.contingent.mar25], ['Mar-26', TX.contingent.mar26]].map(([l, v]) => [l, v.total]);
const left = (c, x, d) => n0(c - x - d), lab = d => d.fy === 'FY25 (9m)' ? d.fy : d.fy.replace('Jun', 'Jun-');

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: nearly all profit is paid out, and 71% of it goes to P&G',
  blocks: [
    { p: `The business needs little capital. Capex was ₹${n0(FY26.capex)} cr in FY26 (${n1(FY26.capex / FY26.revenue * 100)}% of revenue) against cash from operations of ₹${n0(FY26.cfo)} cr. There is one company plant, in Goa; P&G group companies and outside makers produce much of the rest. The share count has not changed in at least ten years. What is left goes out as dividends: ₹${DX.dps} a share for FY26, made up of ₹195 interim (with a ₹25 special) and ₹60 final. That is ${n0(DX.dps / DX.eps * 100)}% of EPS, or ${n0((DX.dps - DX.special) / DX.eps * 100)}% without the special. P&G companies received ₹${n0(PR.dividendsToPromoters)} cr of the ₹${n0(FY26.dividendsPaid)} cr paid in the year.` },
    { pair: [
      { type: 'column', title: `Dividend per share: ₹160 to ₹${DX.dps}, with specials in some years`, unit: '₹ per share, by year earned; Jun-21, Jun-24 and FY26 include one-time specials; FY25 = nine months', x: DV.map(lab), series: [{ name: 'Dividend per share', values: DV.map(d => d.dps), fmt: 'num' }], labels: 'all', source: "Ten-year highlights, AR FY26 p.6; Directors' report" },
      { type: 'column', title: `FY26: ₹${n0(FY26.dividendsPaid)} cr of dividends paid from ₹${n0(FY26.cfo - FY26.capex)} cr of free cash flow`, unit: '₹ crore; FY25 = the reported nine months (Jul-2024 to Mar-2025)', x: ['Jun-23', 'Jun-24', 'FY25 (9m)', 'FY26'], series: [{ name: 'Cash from operations', values: [A.cfo[j23], A.cfo[j24], NM.cfo, FY26.cfo].map(Math.round), fmt: 'num' }, { name: 'Capex', values: [A.capex[j23], A.capex[j24], NM.capex, FY26.capex].map(Math.round), fmt: 'num' }, { name: 'Dividends paid', values: [A.dividendsPaid[j23], A.dividendsPaid[j24], NM.dividendsPaid, FY26.dividendsPaid].map(Math.round), fmt: 'num' }], labels: 'all', source: SRC },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore; periods as reported)', head: ['', 'Year to Jun-2024', 'Nine months to Mar-2025', 'FY26', 'Note'], wide: [4], rows: [
      ['Cash from operations', n0(A.cfo[j24]), n0(NM.cfo), n0(FY26.cfo), 'No cash-flow statement exists for the comparable 12-month FY25'],
      ['Capex', n0(A.capex[j24]), n0(NM.capex), n0(FY26.capex), 'Capital commitments were ₹6 cr at Mar-26'],
      ['Dividends paid', n0(A.dividendsPaid[j24]), n0(NM.dividendsPaid), n0(FY26.dividendsPaid), 'FY26: ₹65 final for FY2024-25 + ₹195 interim'],
      { hl: true, cells: ['**Left over**', `**${left(A.cfo[j24], A.capex[j24], A.dividendsPaid[j24])}**`, `**${left(NM.cfo, NM.capex, NM.dividendsPaid)}**`, `**${left(FY26.cfo, FY26.capex, FY26.dividendsPaid)}**`, 'Before interest received'] },
      ['Memo: cash at period end', n0(TR.jun24.cashEq), n0(TR.mar25.cashEq), n0(TR.mar26.cashEq), `The ₹${n0(C.dividends.finalFy26Cash)} cr final dividend for FY26 was approved on 8-Sep-2026`],
    ], source: 'Screener.in cash flow; AR FY2024-25 and FY26 cash-flow statements' } },
    { callout: `**So what.** The return on equity of over 100% is the arithmetic of a very small equity base (₹${n0(TX.netWorthMar26)} cr) that is emptied every year. It does not mean new money can be invested at that rate. We assume an 88% payout and no special dividends: about ₹{{F.dps.0|num}} a share in FY27E, a ${n1(F.dps[0] / price * 100)}% yield at the current price. That yield is real cash and is the plainest support for the share price.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(TR.mar26.cashEq)} cr of cash and no debt, but ₹${n0(TX.contingent.mar26.total)} cr of disputed claims`,
  blocks: [
    { p: `At March 2026 the company held ₹${n0(TR.mar26.cashEq)} cr of cash and deposits (₹${n0(TR.mar26.cashEq / SHARES)} a share, ${n1(TR.mar26.cashEq / (price * SHARES) * 100)}% of market value) and had no borrowings. March is a low point, because the interim dividend is paid in February; cash was ₹${n0(TR.sep25.cashEq)} cr in September 2025. Inventories were ₹218 cr, receivables ₹243 cr and payables ₹845 cr, so suppliers fund the business. Claims the company disputes and has not provided for were ₹${n0(TX.contingent.mar26.total)} cr, ${n1(TX.contingent.mar26.total / TX.netWorthMar26)} times net worth and about ${n0(TX.contingent.mar26.total / FY26.pat * 12)} months of FY26 profit.` },
    { pair: [
      { type: 'column', title: 'Cash builds between dividends and is then paid out', unit: '₹ crore (bank balances and deposits; no debt)', x: cash.map(c => c[0]), series: [{ name: 'Cash', values: cash.map(c => Math.round(c[1])), fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY26; Q2FY26 results (Sep-25)' },
      { type: 'column', title: `Disputed claims: ₹${n0(CL[0][1])} cr (Jun-22) to ₹${n0(CL[4][1])} cr (Mar-26)`, unit: '₹ crore, claims not acknowledged as debts', x: CL.map(c => c[0]), series: [{ name: 'Contingent liabilities', values: CL.map(c => Math.round(c[1])), fmt: 'num' }], labels: 'all', highlight: 'Mar-26', source: 'Annual reports, contingent-liability notes' },
    ] },
    { callout: `**Modelling note.** We take the ₹${n1(TR.mar26.earmarked)} cr of unclaimed-dividend bank accounts out of Screener's cash, so the model starts from net cash of ₹${n0(X.netCash26)} cr, equal to the company's own figure. Working capital is held at FY26's ${n1(F.owcPct)}% of sales. March cash is the opening balance, and interest on the cash that builds up between dividends is added separately. Disputed claims are not in the model or the DCF: if every claim were lost, the cost would be about ₹${n0(TX.contingent.mar26.total / SHARES)} a share.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: P&G holds 70.64%; domestic funds stayed while the price halved',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions hold about 16%, foreign investors 1%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 70.64%, unchanged, no pledge', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: `Standalone accounts (there is no subsidiary, associate or joint venture). **Period labels:** Jun15 to Jun24 are the company's years to 30 June. **FY25 is the comparable 12 months April 2024 to March 2025** (profit and loss rebuilt as the sum of four reported quarters, so the April-June 2024 quarter is in both Jun24 and FY25). The company's own FY2024-25 was the nine months July 2024 to March 2025 (revenue ₹${n0(NM.revenue)} cr, PAT ₹${n0(NM.pat)} cr, EPS ₹${NM.eps}), and the FY25 cash-flow lines below are those nine months. FY26 is the first reported April-March year. FY27-29E are GAM estimates.` },
    { statement: { title: 'Profit & loss, Jun-2015 to FY29E', source: 'Company; Screener.in (standalone); GAM Research', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 10 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 20 } },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 60 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 15 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations (FY25: nine months)' }, { key: 'capex', name: 'Capex (FY25: nine months)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (quarters named on the April-March basis)', source: 'Company; Screener.in (standalone); GAM Research', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 8 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
    ] } },
  ],
};

module.exports = { capital, balance, ownershipBase, statements };
