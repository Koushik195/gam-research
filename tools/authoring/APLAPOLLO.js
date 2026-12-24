// Authoring source for the APL Apollo Tubes initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no minorities since FY22).
// Part B (APLAPOLLO.research.js + part2-6, shared APLAPOLLO.ctx.js / ctx2.js) adds the research chapters.
// APLAPOLLO.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/APLAPOLLO.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'APLAPOLLO', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('APLAPOLLO: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(19|2[0-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).annual;
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research', ppt: 'Company presentations (Q4FY25, 7-May-2025; Q4FY26, 2-May-2026)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Volume doubled in five years; profit stalled for three, then jumped 59% in FY26 as the spread per tonne recovered',
  blocks: [
    { p: 'APL Apollo is a volume-times-spread business. Sales volume rose from 1.64 Mn t (FY21) to 3.49 Mn t (FY26), a 16% annual rate. Revenue per tonne follows the price of hot-rolled steel coil, which the company passes on: ₹74,400/t in FY22 at the steel peak, ₹66,100/t in FY26. What the company keeps is EBITDA per tonne, and that is where the story turned: ₹5,386/t in FY22, ₹4,481 (FY23), ₹4,553 (FY24), a low of ₹3,797 in FY25 (a ₹1,821/t quarter in Q2FY25 after steel prices fell and inventory lost value), then ₹5,161 in FY26 after a January-2025 price increase on the general range held. Profit was ₹619-757 cr for four years (FY22-FY25) while volume grew 80%; it was ₹1,203 cr in FY26.' },
    { pair: [
      { type: 'column', title: 'Sales volume: 1.64 Mn t (FY21) to 3.49 Mn t (FY26)', unit: 'Thousand tonnes', x: SG.map(a => a.fy), series: [{ name: 'Volume', values: SG.map(a => a.volumeKt), fmt: 'num' }], labels: 'all', source: SRC.ppt },
      { type: 'column', title: 'EBITDA per tonne: ₹3,797 in FY25, ₹5,161 in FY26', unit: '₹ per tonne (company)', x: SG.map(a => a.fy), series: [{ name: 'EBITDA/t', values: SG.map(a => a.ebitdaT), fmt: 'num' }], labels: 'all', source: SRC.ppt },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue follows steel prices as well as tonnes', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Operating margin: a thin 5-8%, because steel is in revenue', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 10, source: SRC.co },
    ] },
    { callout: '**Our view:** margin percentages mislead here (they fall when steel prices rise). The two numbers that matter are tonnes and EBITDA per tonne. FY26 showed both can rise together; FY22-FY25 showed that volume growth alone does not lift profit when the spread falls. Q1FY27 had the spread (₹5,522/t) but not the tonnes (−6%).' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns: ROCE 32% (Screener) in FY26 on capex of only ₹650-700 cr a year; growth to 8 Mn t is funded from cash',
  blocks: [
    { p: 'APL Apollo built the Raipur complex (commissioned Dec-2022), the Dubai plant (Dec-2023) and debottlenecked others for ₹600-860 cr a year in FY22-FY26 (Screener capex ₹597 cr, ₹862 cr, ₹695 cr, ₹728 cr, ₹694 cr). Operating cash flow was ₹652-1,219 cr in FY22-FY25 and ₹2,103 cr in FY26 (Screener; ₹2,002 cr company), so free cash flow turned strongly positive and the company ended FY26 with ₹1,532 cr of net cash (company). Management guides ₹500-600 cr of capex a year and ₹1,400-1,500 cr still to spend on the way to 8 Mn t of capacity by FY28 (4-May-2026). Return on capital employed was 37.3% in FY26 on the company\'s definition (surplus cash excluded) and 32% on Screener\'s.' },
    { pair: [
      { type: 'column', title: 'Operating cash flow ran ahead of capex in FY24-FY26', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener basis): 22% in FY25, 32% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** we forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E and net cash rising to ₹{{F.treasury.2|num}} cr by FY29E with a 25% payout. Capacity rises 60% (5 to 8 Mn t) by FY28 while we model volume up 43% (3.49 to 5.0 Mn t by FY29E), so utilisation falls before it rises. Unless volume catches up, returns dip in FY28-29E. A buyback or a higher dividend (both mentioned by the CMD) would lift ROE.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Working capital near zero days and ₹1,532 cr of net cash at Mar-2026 (₹1,406 cr at Jun-2026)',
  blocks: [
    { p: 'Distributors pay APL Apollo fast (debtor days 3-6 since FY23) while steel suppliers give credit (payable days 42-46), so the cash conversion cycle was −12 days in FY26 (Screener). Company cash and bank balances were ₹1,985 cr at Mar-2026, of which ₹1,099 cr sits in fixed deposits and margin money that Screener carries in "other financial assets"; debt was ₹452 cr (₹498 cr with leases). Q1FY27 used cash: inventory rose ₹456 cr as volume fell, operating cash flow was −₹30 cr, and net cash fell to ₹1,406 cr. The contingent liabilities are small (₹46 cr of tax disputes, standalone).' },
    { pair: [
      { type: 'line', title: 'Cash conversion cycle: −12 days in FY26', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }, { name: 'Cash conversion cycle', values: RR('Cash Conversion Cycle'), fmt: 'num', color: '#6b4fa0' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings fell from ₹1,144 cr (FY24) to ₹498 cr (FY26)', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank (Screener; excludes FDs in other financial assets)', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade payables', '{{A.payables.8|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. FDs and margin money in other financial assets at Mar-2026: ₹1,099 cr (AR FY26 notes 5 and 13); our model adds them to cash.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 28.3% and foreign funds 35.1% at Jun-2026; a thin promoter stake for a founder-run company',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters drifted from 29.6% to 28.3%; FIIs rose to 35%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 2.06 lakh (Dec-23) to 1.59 lakh (Jun-26)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 60 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', flag: { type: 'pct', th: 40 } },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./APLAPOLLO.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'APLAPOLLO.research.js')) ? require('./APLAPOLLO.research') : null;
  const report = {
    symbol: 'APLAPOLLO', listing: 'NSE: APLAPOLLO · BSE: 533758', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Steel Pipes & Tubes',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
