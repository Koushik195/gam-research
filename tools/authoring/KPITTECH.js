// Authoring source for the KPIT Technologies initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener.in, consolidated). KPITTECH.patch.js sets the cover share
// count to the 27.4144 cr in issue and the Q1FY27 profit to the attributable figure. Part B (KPITTECH.research.js + part2-4b,
// shared KPITTECH.ctx.js / KPITTECH.mult.js) adds the research chapters. KPITTECH.val.js first syncs the derived multiples into
// assumptions.json. FY19 is a part year (listed after the Jan-2019 demerger), so charts start in FY20.
// Usage: node tools/authoring/KPITTECH.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KPITTECH', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/KPITTECH.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('KPITTECH: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2020);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]).map(v => (v === '' ? null : +v));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KPITTECH.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const gr = (l, p) => ((v('sales', l) / v('sales', p) - 1) * 100).toFixed(0);
const em = l => v('ebitdaMargin', l).toFixed(1);
const F26 = C.fy26;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Seven years as a listed company: revenue tripled in FY21-25 at a rising margin; FY26 grew only through an acquisition and profit fell',
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY21'))} cr in FY21 to ₹${n0(v('sales', 'FY26'))} cr in FY26 (${cagr(v('sales', 'FY21'), v('sales', 'FY26'), 5).toFixed(1)}% a year) and profit from ₹${n0(v('pat', 'FY21'))} cr to ₹${n0(v('pat', 'FY26'))} cr. **FY22-FY25 was the boom:** revenue +${gr('FY22', 'FY21')}%, +${gr('FY23', 'FY22')}%, +${gr('FY24', 'FY23')}% and +${gr('FY25', 'FY24')}% as carmakers spent on electric and software-defined vehicles, with Technica (FY23) adding to growth; EBITDA margin (Screener basis) rose from ${em('FY21')}% to ${em('FY25')}% and profit grew ~5.7x. **FY26 stalled:** revenue +${gr('FY26', 'FY25')}% in rupees but ~3% in constant currency, with Caresoft contributing ₹${n0(F26.caresoftRevCr)} cr; margin ${em('FY26')}% after FX and Qorix losses; profit −24% (−${(100 - F26.epsPreExc / C.fy25.epsPreExc * 100).toFixed(0)}% on EPS before one-offs).` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹2,036 cr (FY21) to ₹6,455 cr (FY26)', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: 'Net profit: peaked at ₹840 cr in FY25', unit: 'Net profit (₹ crore, reported)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin (Screener basis): 21.1% at the FY25 peak, 18.9% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 25, source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'line', title: 'Employee cost: 66% of revenue (FY21-23) to 62% (FY26)', unit: 'Employee cost (% of revenue)', x: 'A.labels', from: 'FY20', series: [{ name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'all', min: 50, max: 70, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the FY22-25 growth was real, but it rested on a few very large SDV programmes at a few OEMs. When two of them ended at once, the company had nothing of similar size ready. We model a recovery in FY28-29E but not a return to 20%+ growth.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: light on capex, ~30% of profit paid out, and the rest spent on acquisitions (₹1,541 cr for Caresoft alone)',
  blocks: [
    { p: `KPIT needs little capital for its own operations: capex was ₹${n0(sum('capex', 'FY22', 'FY26'))} cr over FY22-26 (${(sum('capex', 'FY22', 'FY26') / sum('sales', 'FY22', 'FY26') * 100).toFixed(1)}% of revenue) against operating cash flow of ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr. Dividends paid were ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr (₹8.50 a share for FY25, ₹7.50 for FY26). The bigger use of cash is acquisitions: Technica (FY23), Qorix (JV, FY25), N-Dream and Caresoft (FY26: ₹${n0(F26.caresoftConsCr)} cr incl. ₹810 cr deferred and ₹126 cr earn-out, financed partly with ₹462 cr of new unsecured bank loans in EUR and GBP). ROCE (Screener) fell from ${RR('ROCE %')[RL.indexOf('FY25')]}% (FY25) to ${RR('ROCE %').at(-1)}% (FY26) as goodwill rose and profit fell.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs dividends paid', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener)', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 45, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Acquisitions (cash, Screener)', ...Y5.map(l => n0(v('acquisitions', l) || 0)), n0(sum('acquisitions', 'FY22', 'FY26'))],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Dividends as % of cash from operations**', ...Y5.map(l => `**${Math.round(v('dividendsPaid', l) / v('cfo', l) * 100)}%**`), `**${Math.round(sum('dividendsPaid', 'FY22', 'FY26') / sum('cfo', 'FY22', 'FY26') * 100)}%**`] },
    ], source: 'Screener.in cash flow; AR FY26 (deferred and contingent consideration paid ₹582 cr in FY26). Dividends paid in a year include the previous year\'s final dividend.' } },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: ₹1,341 cr of cash, but net of acquisition loans, leases and payables KPIT was roughly cash-neutral at Mar-2026',
  blocks: [
    { p: `At Mar-2026 KPIT held ₹${n0(F26.cashCr)} cr of cash and bank balances and ₹172 cr of investments (of which ₹${n0(F26.qorixInvCr)} cr is the Qorix JV stake). Against that: ₹${n0(F26.acqDebtCr)} cr of unsecured bank loans taken in FY26 (a EUR loan of ₹221 cr due Nov-2026 and a GBP loan of ₹241 cr repayable to May-2028, ₹98 cr of it within a year), ₹${n0(F26.leaseCr)} cr of lease liabilities, and ₹${n0(F26.acqPayablesCr)} cr of acquisition payables (Caresoft ₹603 cr, N-Dream's last 10% ₹121 cr). KPIT reports net cash of ₹${n0(C.q1fy27.netCashCoCr)} cr at Jun-2026 (cash less loans); after leases and payables we put it at about −₹${n0(-(F26.cashCr + 172 - F26.qorixInvCr - F26.acqDebtCr - F26.leaseCr - F26.acqPayablesCr))} cr at Mar-2026. Goodwill and other intangibles were ₹3,353 cr at Jun-2026 (Q1FY27 investor update), against total assets of ₹7,256 cr at Mar-2026 (MOSL). Receivables are healthy at ${F26.dsoDays}-${C.q1fy27.dsoDays} days of sales.` },
    { pair: [
      { type: 'line', title: 'Debtor days (Screener)', unit: 'Days of revenue', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments (Screener basis)', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Borrowings (incl. lease liabilities)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Cash and investments (Screener basis)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cashAndInvestments.${ix(l)}|num}}`)],
      ['Acquisition payables (AR; in other liabilities)', 'n.c.', 'n.c.', n0(C.fy25.acqPayablesCr), n0(F26.acqPayablesCr)],
      ['Net fixed assets (incl. goodwill, intangibles, right-of-use)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Trade receivables', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
    ], source: SRC.co + '; AR FY26 notes 27, 31 and 56. n.c. = not compiled.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: founders 38.6% (no pledges); foreign investors halved since 2023; domestic funds 23.6%',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs down from 26.5% (Dec-23) to 13.2%; DIIs up to 23.6%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter (founders): 39.4-39.5% for years, 38.6% after a reclassification', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 50, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./KPITTECH.partA2').statements;

if (require.main === module) {
  require('./KPITTECH.val').syncMultiples();
  const B = require('./KPITTECH.research');
  const report = { symbol: 'KPITTECH', listing: 'NSE: KPITTECH · BSE: 542651', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — IT Services',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
