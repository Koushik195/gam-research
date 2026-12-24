// Authoring source for The Ramco Cements initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no patch needed: minorities are nil
// and Net Profit ÷ EPS gives 23.64 cr shares vs 23.63 cr actual). Part B (RAMCOCEM.research.js + part2-6, shared
// RAMCOCEM.ctx.js) adds the research chapters. RAMCOCEM.val.js first syncs the business-line build into the segment
// drivers and writes the derived EV/EBITDA and P/E multiples and the listed-stake adjustment into assumptions.json.
// Usage: node tools/authoring/RAMCOCEM.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'RAMCOCEM', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/RAMCOCEM.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('RAMCOCEM: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR =JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'RAMCOCEM.json'), 'utf8')).annual;
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26') };
const LAND = { fy25: 459.79, fy26: 638.03, ril: 326.99 }; // standalone cash flow (Q4FY26 update p.24); Ramco Industries shares (AR FY25)
const bi = ['FY23', 'FY24', 'FY25', 'FY26'].map(ix);
const tk = (k, i) => `{{A.${k}.${i}|num}}`;
const NDX = CO.balanceSheet.netDebtToEbitda, NDY = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 70% in five years; EBITDA lower than in FY21; profit propped up by land sales',
  blocks: [
    { p: `Ramco's consolidated revenue went from ₹${n0(MOD.sales[ix('FY21')])} cr in FY21 to ₹${n0(MOD.sales[ix('FY26')])} cr in FY26 as volume rose from 10.0 MT to 18.8 MT on new capacity (19.4 to 26.4 MTPA). EBITDA (Screener basis, before other income) did not follow: ₹${n0(MOD.ebitda[ix('FY21')])} cr in FY21, ₹${n0(MOD.ebitda[ix('FY23')])} cr in FY23 (fuel spike), ₹${n0(MOD.ebitda[ix('FY24')])} cr in FY24, ₹${n0(MOD.ebitda[ix('FY25')])} cr in FY25 (southern price slump) and ₹${n0(MOD.ebitda[ix('FY26')])} cr in FY26, still below FY21. Interest rose from ₹88 cr to ₹${n0(419)} cr and depreciation doubled, so reported profit of ₹${n0(MOD.pat[ix('FY26')])} cr in FY26 contains ₹439 cr of exceptional gains after tax (mostly land); before exceptional items it was ₹260 cr, a third of FY21's ₹783 cr.` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹1,558 cr (FY21), ₹1,186-1,565 cr since; our FY27-29E ₹1,480-2,070 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Reported profit: FY25-26 lifted by land and share sales', unit: 'Net profit (₹ crore, reported)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY25 includes ₹168 cr and FY26 ₹439 cr of exceptional gains after tax (Screener).' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 29% in FY21, 14-17% since FY23', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 35, source: SRC.co },
      { type: 'column', title: 'Revenue follows capacity', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** Ramco is a volume story that has not yet earned a return. On our basis (Screener operating profit ÷ cement + construction-chemicals tonnes) it earned ₹1,562 a tonne in FY21, ₹789 in FY23, ₹667 in FY25 and ₹764 in FY26. We assume ₹720 in FY27E (fuel peak in Q2, TN limestone tax gone from 22-Aug), ₹830 in FY28E and ₹860 in FY29E: in line with the street, and half the FY21 peak.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'A ₹7,300 cr capex cycle (FY21-24) that returns have not yet repaid; land sales filled the gap',
  blocks: [
    { p: `Over FY21-FY23 Ramco generated ₹${n0(cash.cfo1)} cr of operating cash and spent ₹${n0(cash.cx1)} cr on capex; over FY24-FY26, ₹${n0(cash.cfo2)} cr and ₹${n0(cash.cx2)} cr. Borrowings rose from ₹1,637 cr (Mar-19) to ₹4,936 cr (Mar-24). The turn came from asset sales, not operations: ₹${n0(LAND.ril)} cr for Ramco Industries shares sold to promoter-group companies (Oct-2024) and ₹${n0(LAND.fy25 + LAND.fy26)} cr from non-core assets (mainly surplus land) in FY25-FY26 cut net debt to ₹3,664 cr at Mar-26 (company basis, 2.47x EBITDA). About ₹126 cr of saleable non-core assets remain. Returns have been poor: ROCE ${RR('ROCE %').slice(-6).join('% / ')}% in FY21-FY26 (Screener), below any reasonable cost of capital since FY22.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex above operating cash in five of the six years FY19-FY24', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 15% (FY21), 5-9% since FY22', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 20, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      { hl: true, cells: ['**Operating cash less capex**', `**${n0(cash.cfo1 - cash.cx1)}**`, `**${n0(cash.cfo2 - cash.cx2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2)}**`] },
      ['Asset sales: Ramco Industries shares + non-core land (standalone)', '–', n0(LAND.ril + LAND.fy25 + LAND.fy26), n0(LAND.ril + LAND.fy25 + LAND.fy26)],
      ['Memo: borrowings at the end (Screener)', `${n0(MOD.borrowings[ix('FY23')])} (Mar-23)`, `${n0(MOD.borrowings[ix('FY26')])} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated); asset-sale proceeds from the AR FY25 (₹326.99 cr) and the Q4FY26 update (₹459.79 cr FY25, ₹638.03 cr FY26). Interest and dividends come on top.' } },
    { callout: '**The capital question:** the FY21-24 build-out (Kolimigundla, Jayanthipuram, Vizag, Haridaspur) roughly doubled clinker capacity, but it arrived as southern prices fell, and EBITDA per tonne halved. Debt was brought down by selling land and group shares, a one-time lever that is now nearly spent. The next growth (31 MTPA in FY27, then a Karnataka greenfield) must be paid for by operations.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt ₹3,664 cr (2.5x EBITDA) at Mar-26, after land sales; ₹3,938 cr at Jun-26`,
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹3,852 cr (long-term ₹2,804 cr, short-term ₹1,048 cr) against ₹188 cr of cash: net debt ₹3,664 cr on the company's definition, 2.47x EBITDA (3.51x a year earlier). Screener (borrowings incl. ₹19 cr of leases, less ₹227 cr of cash and bank and ₹60 cr of investments) gives ₹${n0(MOD.netDebt[ix('FY26')])} cr; our model and EV history use that basis. Net debt rose to ₹3,938 cr at Jun-26 (standalone) on Q1 working capital. ICRA rates the long-term debt AA+. Off the balance sheet: ₹420 cr of bank guarantees and disputed claims incl. the Competition Commission penalty of ₹258.63 cr (cement cartel case, under appeal) and ₹110 cr of excise disputes (AR FY26 note 49).` },
    { pair: [
      { type: 'column', title: 'Net debt ÷ EBITDA: 1.9x (FY21) to 3.6x (FY23), 2.5x (FY26)', unit: 'Net debt ÷ EBITDA (x, company)', x: NDY, series: [{ name: 'Net debt/EBITDA', values: NDY.map(f => NDX[f]), fmt: 'x' }], labels: 'all', source: 'AR FY26 fifteen-year table (standalone)' },
      { type: 'line', title: 'Payables now fund inventory and receivables (Screener basis)', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, Screener)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings incl. leases', ...bi.map(i => tk('borrowings', i))],
      ['Cash and bank balances', ...bi.map(i => tk('cash', i))],
      ['Investments (associates at book)', ...bi.map(i => tk('investments', i))],
      ['Net fixed assets', ...bi.map(i => tk('fixedAssets', i))],
      ['Capital work in progress', ...bi.map(i => tk('cwip', i))],
      ['Inventories', ...bi.map(i => tk('inventories', i))],
    ], source: SRC.co + '. AR FY26 consolidated balance sheet and capital-management note 64.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Ramco group 42.6%, mostly through two listed group companies; LIC and Indian funds hold most of the float',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter steady at ~42.6%; domestic institutions dominate the float', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 54,000 shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener includes exceptional items)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (reported)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. land gains)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const vr = require('./RAMCOCEM.val').syncVal();
  if (vr.changed && !fs.existsSync(path.join(RD, 'initiation.json'))) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'RAMCOCEM.research.js')) ? require('./RAMCOCEM.research') : null;
  const report = {
    symbol: 'RAMCOCEM', listing: 'NSE: RAMCOCEM · BSE: 500260', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Cement & Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
