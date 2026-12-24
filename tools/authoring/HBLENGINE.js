// Authoring source for the HBL Engineering initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated).
// Part B (HBLENGINE.research.js + part2-6, shared HBLENGINE.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/HBLENGINE.js  (runs HBLENGINE.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'HBLENGINE', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'HBLENGINE.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update is written
// by tools/authoring/HBLENGINE.update-<Q>.js instead, and initiation.json is left as published.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('HBLENGINE: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./HBLENGINE.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js HBLENGINE, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Ten flat years, then Kavach: profit up eightfold in three years, from a peak that is already behind',
  blocks: [
    { p: `For a decade HBL was a ₹900-1,600 cr battery company: revenue was ₹${n0(A.sales[ix('FY15')])} cr in FY15 and ₹${n0(A.sales[ix('FY23')])} cr in FY23, EBITDA margins 7-11% and net profit ₹14-98 cr. Then Kavach orders arrived. Revenue reached ₹${n0(A.sales[ix('FY24')])} cr in FY24, dipped to ₹${n0(A.sales[ix('FY25')])} cr in FY25 while RDSO's version-4.0 approval held up deliveries, and jumped ${Math.round(A.salesGrowth[b])}% to ₹${n0(A.sales[b])} cr in FY26. EBITDA margin went from ${Math.round(A.ebitdaMargin[ix('FY23')])}% (FY23) to ${Math.round(A.ebitdaMargin[ix('FY24')])}-${Math.round(A.ebitdaMargin[ix('FY25')])}% (FY24-25) and ${Math.round(A.ebitdaMargin[b])}% (FY26), and net profit from ₹${n0(A.pat[ix('FY23')])} cr to ₹${n0(A.pat[b])} cr. Material cost fell from ${Math.round(A.materialPct[ix('FY23')])}% of revenue to ${Math.round(A.materialPct[b])}%: Kavach electronics carry far more value added than batteries. FY26 is unlikely to be repeated soon: Q2FY26 alone earned ₹387 cr of the year's ₹814 cr on a 44% margin, and the margin was 12% in Q4FY26 and 23% in Q1FY27.` },
    { pair: [
      { type: 'column', title: 'Revenue: flat for a decade, then Kavach', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹98 cr in FY23, ₹814 cr in FY26', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'Material cost: 61% of revenue in FY23, 42% in FY26', unit: 'Material cost (% of revenue)', x: 'A.labels', from: 'FY16', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }], labels: 'all', min: 30, max: 70, source: 'Screener.in' },
      { type: 'line', title: 'EBITDA margin: 7-11% before Kavach, 34% at the FY26 peak', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: SRC.co },
    ] },
    { callout: '**Our view:** the step-up from batteries to Kavach electronics is real, but FY26 margins came from one unusually profitable 2024 CLW order executed after competitors had not yet qualified. Newer Kavach orders are won in competitive tenders, and HBL lost the 6,300-unit tender in Jan-2026 on price. We model the margin at {{F.ebitdaMargin.0|pct}} in FY27E, easing to {{F.ebitdaMargin.2|pct}} by FY29E as Kavach declines, still above the 19-20% of FY24-25.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Little capex, high returns at the peak, and a growing pile of cash the Board plans to invest in funds and start-ups',
  blocks: [
    { p: `Over FY15-26 HBL generated ₹${n0(A.cumulative.cfo)} cr of operating cash and spent ₹${n0(A.cumulative.capex)} cr on capex and ₹${n0(A.cumulative.acquisitions)} cr on investments (associates such as Tonbo Imaging and Naval Systems & Technologies, an SME fund, mutual funds). Capex was ₹${n0(A.capex[ix('FY25')])} cr in FY25 and ₹${n0(A.capex[b])} cr in FY26 (Screener cash flow): an engineering-intensive, not capital-intensive, business by design ("avoid capital intensive products", AR FY26). ROE was ${Math.round(A.roe[b])}% and ROCE ${SCR.rows['ROCE %'].at(-1)}% in FY26 against ${Math.round(A.roe[ix('FY23')])}% and ${SCR.rows['ROCE %'][RL.indexOf('FY23')]}% in FY23. Dividends are small: ₹3 a share for FY26 (10% of EPS).` },
    { pair: [
      { type: 'column', title: 'Operating cash tracked profit in FY24-26 (~90-96%)', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 13-14% before Kavach, 59% at the FY26 peak', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 65, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Investments and associates', n0(sumR('acquisitions', 'FY21', 'FY23')), n0(sumR('acquisitions', 'FY24', 'FY26')), n0(sumR('acquisitions', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      ['Memo: cash and investments at the end (incl. associates)', n0(A.cashAndInvestments[ix('FY23')]), n0(A.cashAndInvestments[b]), ''],
    ], source: 'Screener.in cash flow (consolidated)' } },
    { callout: '**The capital question:** the Board says surplus cash will go to R&D, higher dividends, limited-partner stakes in PE funds for small enterprises, direct start-up stakes (Xalten Systems in Q1FY27) and "the secondary market" (AR FY26). That is a holding-company habit in an operating company, and it is why we treat other income as a modest yield on cash. On our forecasts free cash flow is ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr in FY27-29E and net cash reaches ₹{{F.treasury.2|num}} cr by Mar-29E.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Debt-free, ~₹820 cr of cash and liquid investments; Kavach pushed receivables up',
  blocks: [
    { p: `At Mar-2026 HBL had ₹${n0(A.borrowings[b])} cr of borrowings and leases, ₹552 cr of cash and bank balances, ₹272 cr of mutual funds, commercial paper and an SME fund, and ₹130 cr of equity-accounted associates (Screener's "investments" of ₹${n0(A.investments[b])} cr include all three investment lines). Receivables rose from ₹${n0(A.receivables[ix('FY25')])} cr to ₹${n0(A.receivables[b])} cr as Kavach billing reached Indian Railways; inventory was ₹${n0(A.inventories[b])} cr. Provisions jumped to ₹236 cr (₹88 cr a year earlier), mostly the ₹93 cr Kavach warranty provision. CARE rates the bank facilities A+ (Positive) / A1+ (Feb-2026).` },
    { pair: [
      { type: 'column', title: 'Receivables jumped with Kavach billing in FY26', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'all', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Inventory days 140-200, a battery-maker\'s long cycle', unit: 'Days (of revenue)', x: RL, series: [{ name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Receivable days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Payable days', values: SCR.rows['Days Payable'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings incl. leases', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      { hl: true, cells: ['**Cash and investments (forecasts: net of borrowings)**', ...L5.map(l => `**${n0(A.cashAndInvestments[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); GAM estimates for Mar-27E/28E. Cash and investments include equity-accounted associates (₹130 cr at Mar-26).' } },
    { callout: `Cash is not the issue: HBL is debt-free and CARE notes it surrendered its Kavach-specific working-capital limits by Dec-2025. Our model holds operating working capital at FY26's ${Math.round(F.owcPct)}% of revenue. Kavach receivables are owed by Indian Railways and are safe, but they are slow: receivables were 71 days of revenue at Mar-26 (Screener) and the 2024 CLW order showed that a missed delivery deadline cancels the balance of an order.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founder\'s family trust holds 51%, promoters 59%; institutions hold under 7%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds 5-7%, domestic funds about 1%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters unchanged at 59.1%', unit: 'Promoter and promoter group holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 65, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = require('./HBLENGINE.research');
  const report = {
    symbol: 'HBLENGINE', listing: 'NSE: HBLENGINE · BSE: 517271', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Defence & Industrials',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
