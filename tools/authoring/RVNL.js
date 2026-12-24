// Authoring source for the Rail Vikas Nigam (RVNL) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). CONSOLIDATED data.
// Part A (this file): chapters built on reported financials (Screener consolidated, after RVNL.patch.js; Annual Report FY26).
// Part B (RVNL.research.js + part2-6, shared RVNL.ctx.js / ctx1.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/RVNL.js  (runs RVNL.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'RVNL', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'RVNL.json');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('RVNL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./RVNL.val').syncMultiples().changed) { console.log('Inputs changed: run node src/model.js RVNL, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, AS = MOD.forecast.assumptions, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research', ar: 'RVNL Annual Report 2025-26 (consolidated notes)' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], L7 = A.labels.slice(-7), SA7 = L7.map(l => SG.annual.find(a => a.fy === l));
const B = CO.fy26.balance, FY = CO.fy26, Q1 = CO.q1fy27, OI = FY.otherIncomeBreakup;
const netOther = i => A.otherIncome[i] - A.interest[i], share = i => netOther(i) / A.pbt[i] * 100;
const cagr = (a, z, n) => (Math.pow(z / a, 1 / n) - 1) * 100;
const TRE0 = A.cash[b] + A.investments[b] + AS.otherTreasury.base - A.borrowings[b];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue has been ₹20,000 cr for five years; profit peaked in FY24 and has fallen 44%',
  blocks: [
    { p: `RVNL's revenue grew from ₹${n0(A.sales[ix('FY18')])} cr in FY18 to ₹${n0(A.sales[ix('FY22')])} cr in FY22 (${n1(cagr(A.sales[ix('FY18')], A.sales[ix('FY22')], 4))}% a year) as the Ministry of Railways handed it more lines to build. Since then it has moved between ₹${n0(A.sales[ix('FY22')])} cr and ₹${n0(A.sales[ix('FY24')])} cr: ₹${n0(A.sales[b])} cr in FY26, ${Math.round((1 - A.sales[b] / A.sales[ix('FY24')]) * 100)}% below FY24. EBITDA (before other income) was ${n1(A.ebitdaMargin[ix('FY22')])}-${n1(A.ebitdaMargin[ix('FY24')])}% of revenue in FY22-24, when nearly all the work came on a fixed management fee, and ${n1(A.ebitdaMargin[b])}% in FY26, when 31% of revenue came from contracts won in open bids. Net profit fell from ₹${n0(A.pat[ix('FY24')])} cr (EPS ₹${A.eps[ix('FY24')].toFixed(2)}) to ₹${n0(A.pat[b])} cr (EPS ₹${A.eps[b].toFixed(2)}).` },
    { pair: [
      { type: 'column', title: 'Revenue: flat at about ₹20,000 cr since FY22', unit: 'Consolidated revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹1,551 cr in FY24, ₹871 cr in FY26', unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { p: `Two things besides the contracting margin decide RVNL's profit. **Other income** was ₹${n0(A.otherIncome[b])} cr in FY26 on Screener's basis (it includes ₹${n0(FY.jvShare)} cr, RVNL's share of the profit of its railway joint ventures). Of it, ₹${n0(OI.morRecovery)} cr is interest that RVNL pays to Indian Railway Finance Corporation (IRFC) on a loan taken for the Ministry of Railways' projects and recovers from the Ministry in full: the same amount sits in finance costs (₹${n0(A.interest[b])} cr), so it adds nothing to profit. What does add to profit is other income less finance costs: ₹${n0(netOther(ix('FY24')))} cr in FY24, ₹${n0(netOther(b))} cr in FY26, ${Math.round(share(b))}% of profit before tax. It comes from bank deposits (₹${n0(OI.bankInterest)} cr in FY26, ₹${n0(OI.bankInterestPrev)} cr in FY25), interest charged to joint ventures and on advances to contractors (₹${n0(OI.otherInterest)} cr, from ₹${n0(OI.otherInterestPrev)} cr) and the joint ventures' profit. The deposits are largely clients' advance money, so this income falls when clients pay late: that is what happened in FY26.` },
    { pair: [
      { type: 'line', title: 'EBITDA margin: about 6% on nomination work, 3.8% in FY26', unit: 'Consolidated EBITDA margin (%)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 8, source: SRC.co },
      { type: 'stacked', title: 'Where profit before tax comes from', unit: '₹ crore', x: L7, series: [{ name: 'EBITDA less depreciation', values: L7.map(l => Math.round(A.ebitda[ix(l)] - A.dep[ix(l)])), fmt: 'num' }, { name: 'Other income less finance costs', values: L7.map(l => Math.round(netOther(ix(l)))), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated); other income includes the share of joint ventures\' profit' },
    ] },
    { callout: `**Our view:** RVNL's revenue is no longer set by how much the Ministry of Railways assigns to it; it is set by how much RVNL wins and executes in open bids, at a lower margin. We forecast revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} and EBITDA margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E: a recovery from FY26, which carried about ₹100 cr of costs management calls one-off, but no return to the 6% of the nomination years. EPS of ₹{{F.eps.2|n2}} in FY29E would still be below FY23's ₹${A.eps[ix('FY23')].toFixed(2)}.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Little capex, lumpy cash: operating cash swings by thousands of crores with clients\' advances',
  blocks: [
    { p: `RVNL owns almost no plant. Fixed assets are ₹${n0(A.fixedAssets[b])} cr, mostly the office it bought in Nauroji Nagar, New Delhi, in FY25 (capex ₹${n0(FY.cashflow.capexPrev)} cr that year, ₹${n0(FY.cashflow.capex)} cr in FY26). Over FY15-26 it made ₹${n0(A.cumulative.pat)} cr of net profit and ₹${n0(A.cumulative.cfo)} cr of operating cash on Screener's count. The yearly figures say little: operating cash was +₹${n0(A.cfo[ix('FY22')])} cr in FY22, −₹${n0(-A.cfo[ix('FY23')])} cr in FY23 and −₹${n0(-A.cfo[b])} cr in FY26, because the Ministry of Railways and other clients pay advances in one year and RVNL spends them in the next. In FY26 trade receivables rose by ₹${n0(-FY.cashflow.receivablesChange)} cr: about ₹3,400 cr due from the Ministry in March arrived in April 2026.` },
    { pair: [
      { type: 'column', title: 'Operating cash follows client advances, not profit', unit: '₹ crore (consolidated)', x: A.labels.slice(-8), series: [{ name: 'Net profit', values: A.pat.slice(-8), fmt: 'num' }, { name: 'Cash from operations', values: A.cfo.slice(-8), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated cash flow)' },
      { type: 'line', title: 'ROCE: 17-18% in FY23-24, 11% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', source: 'Screener.in (consolidated; before tax; capital includes the IRFC loan)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, consolidated)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Cash from operations', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      { hl: true, cells: ['**Left over after capex and dividends**', ...[['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow and profit and loss (consolidated). Interest received and paid, the IRFC loan repayments and money put into joint ventures are outside these lines' } },
    { callout: `**The capital question:** return on equity was ${n1(A.roe[ix('FY24')])}% in FY24 and ${n1(A.roe[b])}% in FY26, and is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} on our forecasts: below our ${n1(MOD.forecast.dcf.ke)}% cost of equity, and below the 12-13% management aims for in three years. Of ₹${n0(B.netWorth)} cr of net worth, ₹${n0(B.jvInvestments)} cr is invested in joint ventures that returned ₹${n0(FY.jvShare)} cr of profit (3.6%) and ₹${n0(FY.dividendFromJvs)} cr of dividends in FY26. The dividend was ₹${FY.dividend.total.toFixed(2)} a share (${FY.dividend.payoutPct}% of profit); the government's rule is the higher of 30% of profit or 4% of net worth. **An engine limit to note:** our model holds working capital at FY26's share of revenue (about ${Math.round(F.owcPct)}%, a peak because of the late March payment), so forecast free cash flow is low (₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr); the valuation chapter shows what a lower ratio does to the DCF.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Cash and advances: no debt of its own, but cash fell from ₹${n0(A.cash[b - 1])} cr to ₹${n0(A.cash[b])} cr in FY26`,
  blocks: [
    { p: `At 31-Mar-2026 RVNL had total assets of ₹${n0(B.totalAssets)} cr and net worth of ₹${n0(B.netWorth)} cr. **The borrowings are not really RVNL's.** Of ₹${n0(B.borrowings)} cr, ₹${n0(B.irfcPrincipal)} cr is principal owed to IRFC for railway projects and ₹${n0(B.irfcAccruedNonCurrent)} cr is interest accrued on it; the Ministry of Railways pays both, and the balance sheet carries matching receivables from the Ministry (lease receivables of ₹${n0(B.leaseReceivables)} cr and interest of ₹${n0(B.morInterestNonCurrent)} cr). The only bank loan is ₹${n0(B.pnbLoan)} cr. Our model offsets the IRFC loan against those receivables.` },
    { p: `**Cash is mostly other people's money.** Cash and bank balances were ₹${n0(B.cash + B.otherBank)} cr (₹${n0(B.cashPrev + B.otherBankPrev)} cr a year earlier). Against that, clients had paid ₹${n0(B.clientAdvances)} cr of advances, and RVNL held ₹${n0(B.retentionHeld)} cr of contractors' retention money and ₹${n0(B.depositsHeld)} cr of their deposits. On the other side RVNL had paid ₹${n0(B.projectAdvances)} cr of advances for projects (₹${n0(B.mobilisationAdvancesGiven)} cr of it to contractors as mobilisation advances). **Trade receivables** tripled to ₹${n0(B.tradeReceivables)} cr (₹${n0(B.tradeReceivablesPrev)} cr), of which ₹${n0(B.receivablesRelated)} cr was due from related parties, chiefly the Ministry; unbilled revenue rose to ₹${n0(B.unbilled)} cr (₹${n0(B.unbilledPrev)} cr). Management said in August 2026 that about ₹${n0(Q1.morReceivable)} cr was still due from the Ministry at the end of June, and that it plans no borrowing for two or three quarters.` },
    { pair: [
      { type: 'column', title: 'Cash and bank balances: ₹6,824 cr (FY22) to ₹968 cr (FY26)', unit: '₹ crore at year end', x: L7, series: [{ name: 'Cash', values: SA7.map(a => a.cash), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Trade receivables: about ₹1,000 cr for years, ₹5,371 cr at Mar-26', unit: '₹ crore at year end', x: L7, series: [{ name: 'Trade receivables', values: SA7.map(a => a.receivables), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (IRFC loan with accrued interest; serviced by the Ministry of Railways)', ...L5.map(l => n0(A.borrowings[ix(l)])), 'falls ~₹490 cr a year', ''],
      ['Cash and bank balances', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      ['Investments (railway joint ventures)', ...L5.map(l => n0(A.investments[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      { hl: true, cells: ['**Net treasury in our model** (cash + lien deposits + investments, IRFC loan offset)', '', '', '', '', `**${n0(TRE0)}**`, '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
    ], source: `Screener.in (consolidated); ${SRC.ar}; GAM estimates. Net treasury at Mar-26 = cash ₹${n0(A.cash[b])} cr + investments ₹${n0(A.investments[b])} cr + ₹${n0(AS.otherTreasury.base)} cr (receivables from the Ministry that service the IRFC loan, and ₹${n0(B.lienDepositsNonCurrent)} cr of deposits under lien) less borrowings ₹${n0(A.borrowings[b])} cr` } },
    { callout: `**Risks on the asset side:** (1) **Krishnapatnam Railway Company**, a 49.76% joint venture, owes RVNL ₹${n0(B.krclReceivable)} cr, of which ₹${n0(B.krclInterest)} cr is interest on late payment; the two disagree on whether interest should be simple from April 2020, and the auditor draws attention to it. ₹290 cr was collected in FY26. (2) Claims against RVNL in arbitration that it does not acknowledge as debt are ₹${n0(B.contingentArbitration)} cr (₹${n0(B.contingentArbitrationPrev)} cr); the notes say awards on the Ministry's projects are charged to those projects. (3) Provisions for loss-making (onerous) contracts rose from ₹${n1(FY.onerousProvision.mar25)} cr to ₹${n1(FY.onerousProvision.mar26)} cr. (4) RVNL has guaranteed ₹${n1(B.kinetGuarantee)} cr of the bank loan of Kinet Railway Solutions, the Vande Bharat associate. (5) The auditor found internal financial controls adequate except "control over monitoring of the estimated cost of completion of project": the estimate on which revenue and margin are booked.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government holds 72.84%, LIC 6%, and 22 lakh small shareholders most of the rest',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions hold 9%; foreign investors halved in the June 2026 quarter', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 14 lakh (Dec-23) to 22 lakh; the government has stayed at 72.84%', unit: 'Number of shareholders (lakh)', x: MOD.shareholding.periods, series: [{ name: 'Shareholders', values: MOD.shareholding.rows['No. of Shareholders'].map(v => Math.round(v / 10000) / 10), fmt: 'n1' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (consolidated)',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. share of joint ventures)' },
      { key: 'interest', name: 'Finance costs (mostly IRFC, recovered from the Ministry)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income (incl. share of joint ventures)' },
      { key: 'interest', name: 'Finance costs' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const P = require('./RVNL.research');
  const report = {
    symbol: 'RVNL', listing: 'NSE: RVNL · BSE: 542649', date: '30 September 2026', rating: P.rating, analysts: 'GAM Research — Capital Goods & Construction',
    cover: P.cover,
    sections: P.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: P.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
