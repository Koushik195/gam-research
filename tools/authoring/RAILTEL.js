// Authoring source for the RailTel initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, standalone; the consolidated page stopped at Sep-2023).
// Part B (RAILTEL.research.js + part2-6, shared RAILTEL.ctx.js) adds the research chapters.
// RAILTEL.val.js first syncs the derived multiples into assumptions.json. Usage: node tools/authoring/RAILTEL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'RAILTEL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/RAILTEL.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('RAILTEL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCRJ = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = SCRJ.tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(1[6-9]|2\d)/.test(p) && `${p.slice(4, 8)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 3.2x in five years; EBITDA up only 1.9x, as low-margin projects took over',
  blocks: [
    { p: 'RailTel\'s revenue was ₹1,337 cr in FY21 and ₹4,277 cr in FY26 (26% a year). Almost all of the growth came from project work (system integration for railways and state governments), which went from 34% to 65% of revenue and earns a 4-5% segment margin. Telecom services grew ~11% a year. So the EBITDA margin fell from 24-31% (FY17-FY22) to 15% in FY25-FY26, while EBITDA still compounded ~14% a year (₹328 cr to ₹638 cr). Net profit rose from ₹140 cr to ₹346 cr; EPS from ₹4.37 to ₹10.79. Other income is small and, after the yearly provision for expected credit losses (ECL) on old receivables, adds little: ₹23.5 cr in FY26.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹4,277 cr in FY26, +23%', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹346 cr in FY26, 2.5x FY21', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: from 30% to 15% as projects grew', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: SRC.co },
      { type: 'column', title: 'Other income (after ECL) is now a small part of profit', unit: 'Other income incl. exceptional items, % of profit before tax', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Share of PBT', ref: 'fin.otherIncomeShare', fmt: 'pct0' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** RailTel is two companies in one: a fibre landlord that earns a ~35-40% EBITDA margin on ₹1,500 cr of telecom revenue, and a government contractor that earns 4-5% on ₹2,800 cr of projects. Telecom still makes about four-fifths of segment profit. Each rupee of project revenue adds a lot of turnover and little profit, so revenue growth of 20%+ turns into EBITDA growth of 10-20% and EPS growth of ~15%.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Six years: ₹2,043 cr of operating cash, ₹1,180 cr of capex, ₹512 cr of dividends; FCF is thin now',
  blocks: [
    { p: 'The fibre network is old and largely paid for, but RailTel keeps spending on it and now on data centres: cash capex was ₹80-210 cr a year in FY21-24, then ₹325 cr (FY25) and ₹272 cr (FY26); management plans ~₹300 cr in FY27. Project work needs little fixed capital but a lot of working capital: receivables rose from ₹761 cr (FY21) to ₹2,053 cr (FY26) and unbilled revenue to ₹898 cr. So free cash flow was ₹347 cr in FY24 (advances on new orders), −₹70 cr in FY25 and ₹44 cr in FY26, against ₹300-346 cr of net profit. ROE is a modest 14-16% because the balance sheet carries cash and receivables; dividends follow the DIPAM rule (~30% of profit).' },
    { pair: [
      { type: 'column', title: 'Operating cash flow vs free cash flow', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Free cash flow', ref: 'A.fcf', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROE: 10% (FY21) to 16% (FY26)', unit: 'Return on equity (%)', x: 'A.labels', from: 'FY17', series: [{ name: 'ROE', ref: 'A.roe', fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', '916', '1,127', '2,043'],
      ['Capex (cash)', '373', '807', '1,180'],
      ['Dividends paid', '264', '248', '512'],
      { hl: true, cells: ['**Left over**', '**279**', '**72**', '**351**'] },
      ['Memo: cash and bank balances at the end (Screener)', '273', '654', ''],
    ], source: 'Screener.in cash flow (standalone). Cash and bank exclude ₹141 cr of term deposits and accrued interest held in other financial assets at Mar-26 (AR FY26 note 15).' } },
    { callout: '**The capital question:** RailTel is debt-free, but the project boom has turned it from a cash generator into a business that consumes most of what it earns in working capital. The data-centre build (Noida 10 MW, edge sites) is the only large capex call; at ~₹300 cr a year it is affordable, but it leaves little room for higher dividends.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt, ~₹730 cr of net treasury, and ₹2,053 cr owed by customers (175 days)',
  blocks: [
    { p: 'At Mar-2026 RailTel held ₹397 cr of cash and equivalents (₹300 cr of it in a collection account), ₹257 cr of other bank balances and ₹142 cr of term deposits and accrued interest in other financial assets. Its only debt is ₹64 cr of lease liabilities. Net treasury: ~₹731 cr, ~₹23 a share, 9% of the market value. Against that, customers owed ₹2,053 cr (175 days of revenue) after a ₹143 cr ECL allowance, and unbilled revenue was ₹898 cr; RailTel owed suppliers ₹1,674 cr. Projects are run back-to-back: suppliers are paid when the government pays, which keeps net working capital small (~4% of revenue) but leaves RailTel exposed to slow government payers.' },
    { pair: [
      { type: 'line', title: 'Receivable days: 160-210 for a decade', unit: 'Days', x: RL, series: [{ name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Receivables have tripled since FY21', unit: 'Trade receivables (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Receivables', ref: 'A.receivables', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}'],
      ['Borrowings (leases)', '{{A.borrowings.7|num}}', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}'],
      ['Cash and bank balances', '{{A.cash.7|num}}', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}'],
      ['Trade receivables', '{{A.receivables.7|num}}', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}'],
      ['Trade payables', '{{A.payables.7|num}}', '{{A.payables.8|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}'],
    ], source: SRC.co + '. Mar-26 detail: AR FY26 notes 6, 11-15.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government 72.8%, foreign funds 4%, retail most of the rest',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds up to 4%; Indian institutions down to 1%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government stake unchanged at 72.84% since the 2021 IPO', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY16–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional ECL in actual years)', flag: { type: 'pct', th: 60 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional ECL)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./RAILTEL.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'RAILTEL.research.js')) ? require('./RAILTEL.research') : null;
  const report = {
    symbol: 'RAILTEL', listing: 'NSE: RAILTEL · BSE: 543265', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Telecom & railway services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
