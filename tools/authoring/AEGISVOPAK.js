// Authoring source for the Aegis Vopak Terminals initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated, FY25-26 restated for HALPG; Net Profit
// attributable to AVTL shareholders via AEGISVOPAK.patch.js). Part B (AEGISVOPAK.research.js + part2-6, shared
// AEGISVOPAK.ctx.js) adds the research chapters. AEGISVOPAK.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/AEGISVOPAK.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'AEGISVOPAK', 'research');
// The initiation text (and its derived multiples) are frozen at 30-Sep-2026. Once the model rolls to a results-update date,
// the update is written by tools/authoring/AEGISVOPAK.update-<Q>.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('AEGISVOPAK: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'AEGISVOPAK.json'), 'utf8'));
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const RT = SCR.tables.ratios, CF = SCR.tables['cash-flow'];
const keepR = RT.periods.map(p => /^Mar 202[3-6]$/.test(p));
const RL = RT.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => RT.rows[k].filter((_, i) => keepR[i]);
const cfv = (k, p) => CF.rows[k][CF.periods.indexOf(p)];
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; FY25-26 restated for HALPG; net profit attributable to AVTL shareholders), GAM Research' };
const cfo = sum('cfo', 'FY23', 'FY26'), inv = ['Mar 2023', 'Mar 2024', 'Mar 2025', 'Mar 2026'].reduce((s, p) => s + cfv('Cash from Investing Activity', p), 0);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue 2.6x and EBITDA 3x since FY23; profit has only just arrived',
  blocks: [
    { p: `AVTL was formed in Nov-2021 and its first full year was FY23. Revenue rose from ₹${n0(A.sales[ix('FY23')])} cr (FY23) to ₹${n0(A.sales[ix('FY26')])} cr (FY26) and EBITDA from ₹${n0(A.ebitda[ix('FY23')])} cr to ₹${n0(A.ebitda[ix('FY26')])} cr, as capacity was bought and built (Kandla liquids, Mangalore and Pipavav LPG, Haldia). The EBITDA margin climbed from 65% to 74% because tank costs are mostly fixed. Profit came later: FY23 was break-even because interest (₹138 cr) and depreciation (₹91 cr) ate almost all of EBITDA. The IPO in Jun-2025 repaid ₹2,016 cr of debt, so FY26 interest halved to ₹110 cr and attributable profit reached ₹${n0(A.pat[ix('FY26')])} cr (EPS ₹2.80). In Q1FY27 EBITDA was ₹179 cr (+16% y/y) but profit fell (₹66 cr vs ₹71 cr) as depreciation and interest on new assets arrived before the war-hit LPG volumes recovered.` },
    { pair: [
      { type: 'column', title: 'EBITDA ₹229 cr (FY23) to ₹687 cr (FY26)', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY23', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Attributable profit: zero in FY23, ₹310 cr in FY26', unit: 'Net profit after minorities (₹ crore)', x: 'fin.labels', from: 'FY23', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue: liquids and LPG fees, no commodity sales', unit: 'Revenue from operations (₹ crore)', x: 'fin.labels', from: 'FY23', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 65% in FY23, 74% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY23', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct0' }], labels: 'all', min: 0, source: SRC.co + '. Q1FY27: 76.7%.' },
    ] },
    { callout: '**Our view:** this is a utility-like fee business: ~75% EBITDA margins, no commodity risk, revenue that grows only when capacity and volumes grow. The catch is capital intensity. Each rupee of revenue needs ~₹8 of fixed assets, so depreciation and interest absorb most of EBITDA and profit lags the build-out by two to three years.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `₹${n0(-inv)} cr invested in FY23-26 against ₹${n0(cfo)} cr of operating cash; ROCE stuck at ~8%`,
  blocks: [
    { p: `Over FY23-26 AVTL generated ₹${n0(cfo)} cr of operating cash and invested ₹${n0(-inv)} cr (Screener investing cash flow, including terminals bought from group companies: Mangalore ₹671 cr, the Pipavav cryogenic tank, HALPG ₹702 cr paid to Aegis Gas). The gap was funded first by debt (borrowings incl. leases ₹2,374 cr at Mar-23, ₹4,018 cr at Mar-25), then by the IPO (₹2,800 cr in Jun-2025) and ₹1,690 cr of NCDs. ROCE has been 8-9% every year, below a ~11% cost of capital, because new capacity takes time to fill and because assets bought from the group came at full prices. Management plans US$1.2 bn of cumulative capex by Mar-2027 (gross block ~₹10,000 cr), ₹4,000-5,000 cr a year for the next two years and US$5 bn by 2030-31.` },
    { pair: [
      { type: 'column', title: 'Investment far ahead of operating cash', unit: '₹ crore', x: ['FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Cash from operations', values: ['Mar 2023', 'Mar 2024', 'Mar 2025', 'Mar 2026'].map(p => cfv('Cash from Operating Activity', p)), fmt: 'num' }, { name: 'Cash invested', values: ['Mar 2023', 'Mar 2024', 'Mar 2025', 'Mar 2026'].map(p => -cfv('Cash from Investing Activity', p)), fmt: 'num' }], labels: 'all', source: 'Screener.in cash flow (consolidated)' },
      { type: 'line', title: 'ROCE: 8-9% through the build-out', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** the plan is several times the current asset base, and the group builds the terminals and sells them to AVTL (build-and-transfer; up to ₹5,000 cr each with Aegis Logistics, Aegis Gas and Sea Lord Containers sought for FY28-30). Returns therefore depend on the transfer prices as much as on volumes. Management caps debt at 0.6x gearing and 3.5x EBITDA, so most of the plan needs new equity: the promoters (86.94%) must bring the public float to 25% by Jun-2028 anyway.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net debt ₹1,811 cr plus ₹1,613 cr of port leases at Mar-26; rated AA (positive)',
  blocks: [
    { p: 'At Mar-2026 AVTL had borrowings of ₹2,118 cr (₹347 cr long-term, ₹1,771 cr current, which includes NCDs due within a year) and ₹1,613 cr of port lease liabilities, against ₹307 cr of cash and bank balances. The company reports net debt of ₹1,811 cr (excluding leases) and net debt to equity of 0.41x. Another ₹764 cr sat in capital advances (mostly paid to group builders) and ₹210 cr in CWIP: money already spent on assets that do not yet earn. Equity attributable to AVTL was ₹4,291 cr after the IPO, and non-controlling interests ₹128 cr. India Ratings rates the company IND AA with a positive outlook.' },
    { pair: [
      { type: 'line', title: 'Receivable days: 74 in FY26', unit: 'Days', x: RL, series: [{ name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings incl. leases: ₹3,731 cr at Mar-26', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY23', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Equity attributable to AVTL', '{{A.netWorth.0|num}}', '{{A.netWorth.1|num}}', '{{A.netWorth.2|num}}', '{{A.netWorth.3|num}}'],
      ['Borrowings incl. port leases', '{{A.borrowings.0|num}}', '{{A.borrowings.1|num}}', '{{A.borrowings.2|num}}', '{{A.borrowings.3|num}}'],
      ['Cash and bank balances', '{{A.cash.0|num}}', '{{A.cash.1|num}}', '{{A.cash.2|num}}', '{{A.cash.3|num}}'],
      ['Net fixed assets (incl. right-of-use)', '{{A.fixedAssets.0|num}}', '{{A.fixedAssets.1|num}}', '{{A.fixedAssets.2|num}}', '{{A.fixedAssets.3|num}}'],
      ['Capital work in progress', '{{A.cwip.0|num}}', '{{A.cwip.1|num}}', '{{A.cwip.2|num}}', '{{A.cwip.3|num}}'],
      ['Other liabilities (incl. non-controlling interests)', '{{A.otherLiab.0|num}}', '{{A.otherLiab.1|num}}', '{{A.otherLiab.2|num}}', '{{A.otherLiab.3|num}}'],
    ], source: SRC.co + '; Q4FY26 presentation (balance sheet); AR FY26 key ratios. Mar-25 other liabilities include ₹1,064 cr of other financial liabilities (pre-IPO).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Aegis 44.71% and Vopak 42.23%; only ~13% is free float',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions hold ~10.7% between them', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 86.94% since listing', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 70, max: 90, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY23–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 40 } },
      { key: 'interest', name: 'Interest (incl. leases)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (after minorities)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (after minorities)', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./AEGISVOPAK.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'AEGISVOPAK.research.js')) ? require('./AEGISVOPAK.research') : null;
  const report = {
    symbol: 'AEGISVOPAK', listing: 'NSE: AEGISVOPAK · BSE: 544407', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Oil, gas & consumable fuels',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
