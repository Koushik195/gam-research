// Authoring source for the PB Fintech initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated). Part B (POLICYBZR.research.js + part2-6,
// shared POLICYBZR.ctx.js) adds the research chapters. POLICYBZR.val.js first syncs the derived P/E multiples into assumptions.json.
// Usage: node tools/authoring/POLICYBZR.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'POLICYBZR', 'research');
// As-of guard (TCS.js precedent): after a results update moves assumptions.asOf, the 30-Sep-2026 initiation text and its
// derived P/E multiples (POLICYBZR.val.js) stay frozen; tools/publish.js runs this script on every publish.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('POLICYBZR: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'POLICYBZR.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const keepR = SCR.periods.map(p => /^Mar 20(19|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cagr = (k, a, z, y) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / y) - 1) * 100;
const BS = C.balanceMar26, FY26 = C.fy26;
const cfo = sum('cfo', 'FY24', 'FY26'), cap = sum('capex', 'FY24', 'FY26'), patS = sum('pat', 'FY24', 'FY26');
const FYS = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const oiShare = Math.round(A.otherIncome[ix('FY26')] / A.pbt[ix('FY26')] * 100);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue +${n1(cagr('sales', 'FY22', 'FY26', 4))}% a year since FY22; losses of ₹${n0(-A.pat[ix('FY22')])} cr (FY22) turned into a ₹${n0(A.pat[ix('FY26')])} cr profit (FY26), half of it interest income`,
  blocks: [
    { p: `PB Fintech's revenue grew from ₹${n0(A.sales[ix('FY21')])} cr in FY21 to ₹${n0(A.sales[ix('FY26')])} cr in FY26. For most of that time it spent heavily on advertising and staff ahead of revenue: EBITDA was −₹${n0(-A.ebitda[ix('FY22')])} cr in FY22, the year of the IPO (Nov-2021). Losses narrowed every year after that. EBITDA turned positive in FY25 (₹${n0(A.ebitda[ix('FY25')])} cr, ${n1(A.ebitdaMargin[ix('FY25')])}%) and reached ₹${n0(A.ebitda[ix('FY26')])} cr (${n1(A.ebitdaMargin[ix('FY26')])}%) in FY26. EBITDA here is after the non-cash ESOP charge (₹${n0(FY26.esop)} cr in FY26), which the company's "adjusted EBITDA" (₹${n0(FY26.adjEbitda)} cr) leaves out. Net profit turned positive a year earlier, in FY24 (₹${n0(A.pat[ix('FY24')])} cr), because interest on the IPO cash was larger than the operating loss. In FY26 other income (₹${n0(A.otherIncome[ix('FY26')])} cr) was still ${oiShare}% of profit before tax.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY20')])} cr (FY20) to ₹${n0(A.sales[ix('FY26')])} cr (FY26)`, unit: 'Revenue (₹ crore)', x: FYS, series: [{ name: 'Revenue', values: FYS.map(y => A.sales[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: `EBITDA turned positive in FY25 and reached ₹${n0(A.ebitda[ix('FY26')])} cr in FY26`, unit: 'EBITDA (₹ crore, after ESOP charge)', x: FYS, series: [{ name: 'EBITDA', values: FYS.map(y => A.ebitda[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: `Net profit: ₹${n0(A.pat[ix('FY24')])} cr (FY24), ₹${n0(A.pat[ix('FY25')])} cr (FY25), ₹${n0(A.pat[ix('FY26')])} cr (FY26)`, unit: 'Net profit (₹ crore)', x: FYS, series: [{ name: 'Net profit', values: FYS.map(y => A.pat[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Other income was larger than pre-tax profit until FY25', unit: '₹ crore', x: ['FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Other income', values: ['FY23', 'FY24', 'FY25', 'FY26'].map(y => A.otherIncome[ix(y)]), fmt: 'num' }, { name: 'Profit before tax', values: ['FY23', 'FY24', 'FY25', 'FY26'].map(y => A.pbt[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: `**Our view:** the operating turnaround is real (EBITDA margin from ${n1(A.ebitdaMargin[ix('FY23')])}% to ${n1(A.ebitdaMargin[ix('FY26')])}% in three years) and was still gathering speed in Q1FY27. It now meets a regulator that wants to cut what distributors are paid. We forecast EBITDA of {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr for FY27-29E: up in FY27, down in FY28 when the proposed caps would start, and back up in FY29.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: `Cash conversion is weak: ₹${n0(cfo)} cr of operating cash over FY24-26 against ₹${n0(patS)} cr of profit; ROE ${n1(A.roe[ix('FY26')])}%`,
  blocks: [
    { p: `Operating cash flow was ₹${n0(cfo)} cr over FY24-26 (FY26: ₹${n0(A.cfo[ix('FY26')])} cr) against ₹${n0(patS)} cr of net profit and ₹${n0(cap)} cr of capex (Screener). Two things explain the gap. First, interest on the treasury book (most of other income) is an investing cash flow, not an operating one. Second, receivables, mostly commission due from insurers, rose from ₹${n0(A.receivables[ix('FY24')])} cr at Mar-24 to ₹${n0(A.receivables[ix('FY26')])} cr at Mar-26 (Screener; ₹${n0(BS.receivables)} cr in the annual report including unbilled revenue): ${RR('Debtor Days').at(-1)} days of revenue at Mar-26 against ${RR('Debtor Days').at(-2)} a year earlier. Capex is small (asset-light). No dividend has been paid.` },
    { pair: [
      { type: 'column', title: 'Operating cash flow is far below profit', unit: '₹ crore', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Net profit', values: ['FY24', 'FY25', 'FY26'].map(y => A.pat[ix(y)]), fmt: 'num' }, { name: 'Cash from operations', values: ['FY24', 'FY25', 'FY26'].map(y => A.cfo[ix(y)]), fmt: 'num' }, { name: 'Capex', values: ['FY24', 'FY25', 'FY26'].map(y => A.capex[ix(y)]), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated cash flow)' },
      { type: 'line', title: `Return on equity: ${n1(A.roe[ix('FY26')])}% in FY26`, unit: 'Return on equity and on capital employed (%)', x: RL, series: [{ name: 'ROE', values: RL.map(l => Math.round(A.roe[ix(l)] * 10) / 10), fmt: 'pct' }, { name: 'ROCE (Screener)', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'last', source: 'Screener.in; GAM calculation (ROE on average equity)' },
    ] },
    { callout: `**The capital question:** PB Fintech has ₹${n0(BS.treasuryTotal)} cr of cash, deposits and investments (Mar-26) and a ₹${n0(BS.associatePbHealth)} cr stake in PB Healthcare (hospitals). Equity of ₹${n0(BS.netWorth)} cr earns a single-digit return because so much of it is cash. Management has talked about using it for new businesses (hospitals, possibly insurance manufacturing or reinsurance). We model ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E with no payout.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `₹${n0(BS.treasuryTotal)} cr of cash and investments, ₹${n0(BS.leaseTotal)} cr of leases and no bank debt`,
  blocks: [
    { p: `At Mar-26 PB Fintech held ₹${n0(BS.treasuryTotal)} cr of treasury on our definition (₹${n0(BS.treasuryMar25)} cr a year earlier): ₹${n0(BS.investmentsNC + BS.investmentsCur)} cr of investments (excluding the associate), ₹${n0(BS.cash + BS.otherBank)} cr of cash and bank balances and ₹${n0(BS.fdOtherFinNC + BS.fdOtherFinCur)} cr of fixed deposits that sit in "other financial assets" (Screener carries them in other assets). Borrowings on Screener (₹${n0(A.borrowings[ix('FY26')])} cr) are lease liabilities (₹${n1(BS.leaseTotal)} cr in the annual report). PB Healthcare Services, the hospital venture, stopped being a subsidiary in Apr-2025 and is carried as an associate at ₹${n1(BS.associatePbHealth)} cr. Net worth was ₹${n0(BS.netWorth)} cr.` },
    { pair: [
      { type: 'line', title: `Debtor days: ${RR('Debtor Days').at(-1)} at Mar-26`, unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in (debtor days on revenue)' },
      { type: 'column', title: `Treasury: ₹${n0(BS.treasuryMar25)} cr (Mar-25) → ₹${n0(BS.treasuryTotal)} cr (Mar-26)`, unit: '₹ crore', x: ['Mar-25', 'Mar-26'], series: [{ name: 'Cash, deposits and investments', values: [BS.treasuryMar25, BS.treasuryTotal], fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated balance sheet and note 7; GAM definition (excludes the PB Healthcare associate)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}', '{{A.netWorth.7|num}}', '{{A.netWorth.8|num}}'],
      ['Borrowings (lease liabilities)', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}', '{{A.borrowings.7|num}}', '{{A.borrowings.8|num}}'],
      ['Cash and investments (Screener; excludes deposits in other assets)', '{{A.cashAndInvestments.5|num}}', '{{A.cashAndInvestments.6|num}}', '{{A.cashAndInvestments.7|num}}', '{{A.cashAndInvestments.8|num}}'],
      ['Net fixed assets (incl. right-of-use assets)', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.8|num}}'],
      ['Trade receivables', '{{A.receivables.5|num}}', '{{A.receivables.6|num}}', '{{A.receivables.7|num}}', '{{A.receivables.8|num}}'],
    ], source: SRC.co + '. Screener\'s "cash and investments" includes the PB Healthcare associate from Mar-26 and leaves out the fixed deposits in other financial assets; in forecasts the model\'s treasury adds those deposits and nets off the lease liabilities.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no promoter; domestic funds have overtaken foreign investors',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up from 19% (Dec-23) to 40% (Jun-26)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'hbar', title: 'Largest holders at 31-Mar-2026', unit: '% of shares', x: ['Info Edge', 'Macritchie Investments', 'NPS Trust (SBI PF)', 'Diphda Internet Services', 'Yashish Dahiya', 'HDFC Mid-Cap Fund'], series: [{ name: 'Stake', values: [6.47, 6.47, 4.17, 4.08, 3.86, 3.63], fmt: 'pct' }], labels: 'all', source: 'AR FY26 top-ten shareholders' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY18–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (after ESOP charge)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 30 } },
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
  require('./POLICYBZR.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'POLICYBZR.research.js')) ? require('./POLICYBZR.research') : null;
  const report = {
    symbol: 'POLICYBZR', listing: 'NSE: POLICYBZR · BSE: 543390', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial platforms',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
