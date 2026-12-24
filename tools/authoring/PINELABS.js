// Authoring source for the Pine Labs initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; FY23 onward, see PINELABS.patch.js). Part B
// (PINELABS.research.js + part2-6, shared PINELABS.ctx.js) adds the research chapters. PINELABS.val.js first syncs the derived
// multiples into assumptions.json.
// Usage: node tools/authoring/PINELABS.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PINELABS', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/PINELABS.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('PINELABS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PINELABS.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const keepR = SCR.periods.map(p => /^Mar 202[3-6]$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const cagr = (k, a, z, y) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / y) - 1) * 100;
const BS = C.balanceMar26, FY26 = C.fy26, J = C.jun26;
const FYS = ['FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue +${n1(cagr('sales', 'FY23', 'FY26', 3))}% a year since FY23; a ₹${n0(-A.pat[ix('FY24')])} cr loss (FY24) turned into a ₹${n0(A.pat[ix('FY26')])} cr profit (FY26)`,
  blocks: [
    { p: `Pine Labs' revenue grew from ₹${n0(A.sales[ix('FY23')])} cr in FY23 to ₹${n0(A.sales[ix('FY26')])} cr in FY26 (restated group accounts; the years before the Singapore-to-India "flip" are on a different perimeter and are left out). Reported EBITDA (after the non-cash ESOP charge, before other income) was close to zero in FY23-24, ₹${n0(A.ebitda[ix('FY25')])} cr (${n1(A.ebitdaMargin[ix('FY25')])}%) in FY25 and ₹${n0(A.ebitda[ix('FY26')])} cr (${n1(A.ebitdaMargin[ix('FY26')])}%) in FY26. The company's "adjusted EBITDA" (₹${n0(FY26.adjEbitda)} cr in FY26) adds back the ESOP charge (₹${n0(FY26.esop)} cr) and a few other items. Depreciation is heavy (₹${n0(A.dep[ix('FY26')])} cr in FY26) because Pine Labs owns the card machines it rents to merchants, so FY26 was the first year of net profit (₹${n0(A.pat[ix('FY26')])} cr).` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY23')])} cr (FY23) to ₹${n0(A.sales[ix('FY26')])} cr (FY26)`, unit: 'Revenue (₹ crore)', x: FYS, series: [{ name: 'Revenue', values: FYS.map(y => A.sales[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: `Reported EBITDA: ₹${n0(A.ebitda[ix('FY23')])} cr (FY23) to ₹${n0(A.ebitda[ix('FY26')])} cr (FY26)`, unit: 'EBITDA (₹ crore, after ESOP charge)', x: FYS, series: [{ name: 'EBITDA', values: FYS.map(y => A.ebitda[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: `Net profit: first full year in the black in FY26 (₹${n0(A.pat[ix('FY26')])} cr)`, unit: 'Net profit (₹ crore)', x: FYS, series: [{ name: 'Net profit', values: FYS.map(y => A.pat[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Depreciation still takes most of EBITDA', unit: '₹ crore', x: FYS, series: [{ name: 'EBITDA', values: FYS.map(y => A.ebitda[ix(y)]), fmt: 'num' }, { name: 'Depreciation', values: FYS.map(y => A.dep[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: `**Our view:** the operating turnaround is real (reported EBITDA margin from ${n1(A.ebitdaMargin[ix('FY23')])}% in FY23 to ${n1(A.ebitdaMargin[ix('FY26')])}% in FY26), but Q1FY27 showed that growth now comes partly from lower-margin distribution. We forecast reported EBITDA of {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr for FY27-29E ({{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}) and net profit of {{F.pat.0|num}} / {{F.pat.1|num}} / {{F.pat.2|num}} cr.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: `Cash: operating cash flow of ₹${n0(FY26.cfoCo)} cr in FY26 after funding merchants' early settlement; ROE still ${n1(A.roe[ix('FY26')])}%`,
  blocks: [
    { p: `Operating cash flow was ₹${n0(A.cfo[ix('FY26')])} cr in FY26 (₹${n0(A.cfo[ix('FY25')])} cr in FY25) against adjusted EBITDA of ₹${n0(FY26.adjEbitda)} cr. The company shows it before and after "early settlement", money it pays merchants before the card networks and banks pay it (mostly on EMI and affordability sales): ₹${n0(FY26.cfoExEarly)} cr before, ₹${n0(FY26.cfoCo)} cr after in FY26; in Q1FY27 ₹${n0(C.q1fy27.ocfExEarly)} cr before and −₹${n0(-C.q1fy27.ocfInclEarly)} cr after, a seasonal swing. Capex (devices and software) was ₹${n0(FY26.capex)} cr. No dividend has been paid; the IPO's fresh money repaid debt and sits in deposits for devices, technology and subsidiaries.` },
    { pair: [
      { type: 'column', title: 'Operating cash flow turned positive in FY25', unit: '₹ crore', x: FYS, series: [{ name: 'Net profit', values: FYS.map(y => A.pat[ix(y)]), fmt: 'num' }, { name: 'Cash from operations', values: FYS.map(y => A.cfo[ix(y)]), fmt: 'num' }, { name: 'Capex', values: FYS.map(y => A.capex[ix(y)]), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated cash flow)' },
      { type: 'line', title: `Return on equity: ${n1(A.roe[ix('FY26')])}% in FY26`, unit: 'Return on equity and on capital employed (%)', x: RL, series: [{ name: 'ROE', values: RL.map(l => Math.round(A.roe[ix(l)] * 10) / 10), fmt: 'pct' }, { name: 'ROCE (Screener)', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'last', source: 'Screener.in; GAM calculation (ROE on average equity)' },
    ] },
    { callout: `**The capital question:** equity of ₹${n0(BS.netWorth)} cr includes ₹${n0(BS.goodwill)} cr of goodwill (mainly Qwikcilver) and ₹${n0(BS.ownTreasury)} cr of own net cash, so even a 20% EBITDA margin earns a single-digit return for now. We model ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E with no payout.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `₹${n0(BS.cashTotal)} cr of cash on the balance sheet, but only ₹${n0(BS.ownTreasury)} cr of it is Pine Labs' own (net of debt and leases)`,
  blocks: [
    { p: `At Mar-26 the consolidated balance sheet showed ₹${n0(BS.cash)} cr of cash and ₹${n0(BS.otherBank)} cr of other bank balances. Of that, ₹${n0(BS.earmarked)} cr sits in earmarked accounts: money collected from prepaid and gift cards and merchant settlement money in nodal/escrow accounts, which "cannot be used for general purposes" (AR FY26 note 16). Against it sit ₹${n0(BS.prepaidLiab)} cr of liabilities towards prepaid cards and ₹${n0(BS.otherFinLiab)} cr of other financial liabilities (mostly due to merchants). Taking the earmarked money out, own cash and deposits were ₹${n0(BS.ownGross)} cr (including ₹${n0(BS.ipoDeposits)} cr of IPO money in deposits), borrowings ₹${n0(BS.borrowings)} cr and leases ₹${n0(BS.leases)} cr: own net treasury ₹${n0(BS.ownTreasury)} cr. The company reported net cash of ₹${n0(J.netCash)} cr at 30-Jun-2026 (gross ₹${n0(J.grossCash)} cr, borrowings ₹${n0(J.borrowings)} cr).` },
    { pair: [
      { type: 'column', title: `Cash on the balance sheet vs Pine Labs' own (Mar-26)`, unit: '₹ crore', x: ['Cash + bank balances', 'Earmarked (customers\' money)', 'Own cash and deposits', 'Own net treasury'], series: [{ name: '₹ crore', values: [BS.cashTotal, BS.earmarked, BS.ownGross, BS.ownTreasury], fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated balance sheet, notes 15, 16, 19 and 5; GAM definition' },
      { type: 'line', title: `Debtor days: ${RR('Debtor Days').at(-1)} at Mar-26`, unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in (debtor days on revenue)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.0|num}}', '{{A.netWorth.1|num}}', '{{A.netWorth.2|num}}', '{{A.netWorth.3|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.0|num}}', '{{A.borrowings.1|num}}', '{{A.borrowings.2|num}}', '{{A.borrowings.3|num}}'],
      ['Cash and investments (Screener, incl. earmarked balances)', '{{A.cashAndInvestments.0|num}}', '{{A.cashAndInvestments.1|num}}', '{{A.cashAndInvestments.2|num}}', '{{A.cashAndInvestments.3|num}}'],
      ['Net fixed assets (incl. goodwill and intangibles)', '{{A.fixedAssets.0|num}}', '{{A.fixedAssets.1|num}}', '{{A.fixedAssets.2|num}}', '{{A.fixedAssets.3|num}}'],
      ['Trade receivables', '{{A.receivables.0|num}}', '{{A.receivables.1|num}}', '{{A.receivables.2|num}}', '{{A.receivables.3|num}}'],
    ], source: SRC.co + '. In forecasts the model\'s treasury excludes the earmarked balances (₹' + n0(BS.earmarked) + ' cr at Mar-26) and nets off borrowings and leases.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no promoter; pre-IPO funds selling down, domestic funds buying',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up from 11% (Dec-25) to 25% (Jun-26)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public (incl. pre-IPO investors)', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'hbar', title: 'Holders above 5% at 31-Mar-2026', unit: '% of shares', x: C.holdersMar26.map(h => h.name), series: [{ name: 'Stake', values: C.holdersMar26.map(h => h.pct), fmt: 'pct' }], labels: 'all', source: 'AR FY26 note 17(d)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY23–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (after ESOP charge)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 20 } },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 50 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./PINELABS.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'PINELABS.research.js')) ? require('./PINELABS.research') : null;
  const report = {
    symbol: 'PINELABS', listing: 'NSE: PINELABS · BSE: 544606', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial platforms',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
