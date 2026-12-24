// Authoring source for the Intellect Design Arena initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener.in, consolidated). INTELLECT.patch.js sets FY25-FY26 net
// profit to the attributable figure and the cover share count to 14.0176 cr (Jun-2026). Part B (INTELLECT.research.js +
// part2-4b, shared INTELLECT.ctx.js / INTELLECT.mult.js) adds the research chapters. INTELLECT.val.js first syncs the derived
// multiples into assumptions.json. FY20 profit was near zero (Rs18 cr), so charts start in FY20 to show the recovery.
// Usage: node tools/authoring/INTELLECT.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INTELLECT', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/INTELLECT.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('INTELLECT: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2020);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]).map(v => (v === '' ? null : +v));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INTELLECT.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const em = l => v('ebitdaMargin', l).toFixed(1);
const F26 = C.fy26, F25 = C.fy25, CAP = C.capitalisation;
const ru = (F26.receivables + F26.contractAssets), ruDays = ru / v('sales', 'FY26') * 365;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue doubled in five years; earnings per share did not move after FY22`,
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY21'))} cr in FY21 to ₹${n0(v('sales', 'FY26'))} cr in FY26 (${cagr(v('sales', 'FY21'), v('sales', 'FY26'), 5).toFixed(1)}% a year). Profit did not keep up. **FY21-FY22 was the recovery:** after near-zero profit in FY20 (₹${n0(v('pat', 'FY20'))} cr), EBITDA margin (Screener basis, before other income) reached ${em('FY21')}% and ${em('FY22')}%, and EPS ₹${v('eps', 'FY22').toFixed(2)}. **FY23-FY26 was the investment phase:** revenue +${((v('sales', 'FY26') / v('sales', 'FY22') - 1) * 100).toFixed(0)}%, but margin fell to ${em('FY26')}%, depreciation and amortisation rose from ₹${n0(v('dep', 'FY22'))} cr to ₹${n0(v('dep', 'FY26'))} cr as more own-product spending was capitalised and then amortised, and EPS was ₹${v('eps', 'FY26').toFixed(2)} in FY26 (₹${F26.epsPreExc.toFixed(2)} before the Labour Codes charge). In plain terms, four years of growth earned shareholders almost nothing extra per share.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(v('sales', 'FY21'))} cr (FY21) to ₹${n0(v('sales', 'FY26'))} cr (FY26)`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: 'EPS: ₹25.94 in FY22, ₹24.73 in FY26', unit: 'EPS (₹, reported)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `EBITDA margin (Screener basis): ${em('FY22')}% in FY22, ${em('FY26')}% in FY26`, unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'line', title: 'Depreciation and amortisation: 5% of revenue to 7%', unit: 'D&A (% of revenue)', x: 'A.labels', from: 'FY20', series: [{ name: 'D&A', ref: 'A.depPct', fmt: 'pct' }], labels: 'all', min: 0, max: 8, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** Intellect has built more products and won bigger deals, and revenue shows it. What it has not shown is that the growth turns into higher profit per share. Our forecasts assume a modest margin recovery (to 21.3% by FY29E), not the 24-25% some brokers pencil in.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: `Capital allocation: most of the "capex" is product development; ₹7 a share paid out for two years`,
  blocks: [
    { p: `Over FY22-26 Intellect generated ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr of operating cash, spent ₹${n0(sum('capex', 'FY22', 'FY26'))} cr on capex and paid ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr in dividends. Most of the capex is not buildings or computers: it is own product development that is capitalised (₹${n0(CAP.additions[0])} cr in FY24, ₹${n0(CAP.additions[1])} cr in FY25, ₹${n0(CAP.additions[2])} cr in FY26), to rise to ₹190-200 cr a year. The dividend went from ₹2.50 a share for FY23 and ₹3.50 for FY24 (from dividends paid) to ₹7 for both FY25 and FY26 (₹4 final + ₹3 special each year, about ₹98 cr). The one acquisition was Central 1's credit-union digital banking business in Canada (1-Mar-2025) for nil consideration: Intellect took on the staff and contracts. FY23 was the weak cash year: cash from operations fell to ₹${n0(v('cfo', 'FY23'))} cr as receivables rose.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex (mostly capitalised development)', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener): 25% in FY22, 16% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex (incl. capitalised development)', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Free cash flow', ...Y5.map(l => n0(v('cfo', l) - v('capex', l))), n0(sum('cfo', 'FY22', 'FY26') - sum('capex', 'FY22', 'FY26'))],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Free cash flow as % of net profit**', ...Y5.map(l => `**${Math.round((v('cfo', l) - v('capex', l)) / v('pat', l) * 100)}%**`), `**${Math.round((sum('cfo', 'FY22', 'FY26') - sum('capex', 'FY22', 'FY26')) / sum('pat', 'FY22', 'FY26') * 100)}%**`] },
    ], source: 'Screener.in cash flow; dividends paid in a year include the previous year\'s final dividend.' } },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(F26.cashCo)} cr of cash and no debt, but ₹${n0(ru)} cr owed by customers — ${Math.round(ruDays)} days of revenue`,
  blocks: [
    { p: `At Mar-2026 Intellect held ₹${n0(F26.cashCo)} cr of cash, deposits and investments (₹${n0(F25.cashCo)} cr a year earlier; ₹${n0(C.q1fy27.cashCo)} cr at Jun-2026) and no borrowings beyond ₹${n0(F26.leaseLiab)} cr of lease liabilities. The weak spot is what customers owe: trade receivables of ₹${n0(F26.receivables)} cr (₹${n0(F26.receivablesNonCurrent)} cr of it not due for over a year) plus ₹${n0(F26.contractAssets)} cr of unbilled revenue (work done, not yet invoiced), together ${Math.round(ruDays)} days of revenue. The company's DSO of ${F26.dso} days leaves out amounts 'contractually not due'. Against that it holds ₹${n0(F26.contractLiab)} cr of customer advances. Other intangible assets (net ₹498 cr, mostly own products) and products under development (₹${n0(CAP.iaudClosing[2])} cr) are the other large asset.` },
    { pair: [
      { type: 'line', title: 'Debtor days (Screener, billed receivables only)', unit: 'Days of revenue', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments (Screener basis, excl. long-term deposits)', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Cash position (company: cash, deposits, investments)', 'n.c.', n0(F25.cashCo), n0(F26.cashCo)],
      ['Lease liabilities (Screener borrowings)', ...['FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Trade receivables (current + non-current)', n0(C.fy24.receivables), n0(F25.receivables), n0(F26.receivables)],
      ['Unbilled revenue (contract assets)', n0(C.fy24.contractAssets), n0(F25.contractAssets), n0(F26.contractAssets)],
      { hl: true, cells: ['**Receivables + unbilled, days of revenue**', ...[['FY24', C.fy24], ['FY25', F25], ['FY26', F26]].map(([l, o]) => `**${Math.round((o.receivables + o.contractAssets) / v('sales', l) * 365)}**`)] },
      ['Products under development (capitalised, not yet live)', n0(CAP.iaudClosing[0]), n0(CAP.iaudClosing[1]), n0(CAP.iaudClosing[2])],
    ], source: SRC.co + '; AR FY25 and FY26 notes. n.c. = not compiled.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Arun Jain and group 29.6% (no pledges); foreign investors cut to 23.5% in the June quarter',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 23.5% at Jun-26 (27.8% a year earlier); DIIs up to 7.3%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter: 30.4% (Dec-23) to 29.6%, diluted by ESOP allotments', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 40, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./INTELLECT.partA2').statements;

if (require.main === module) {
  require('./INTELLECT.val').syncMultiples();
  const B = require('./INTELLECT.research');
  const report = { symbol: 'INTELLECT', listing: 'NSE: INTELLECT · BSE: 538835', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — IT Services',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
