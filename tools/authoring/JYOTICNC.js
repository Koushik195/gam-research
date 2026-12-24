// Authoring source for the Jyoti CNC Automation initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; FY18 standalone; no minorities, no patch).
// Part B (JYOTICNC.research.js + part2-6, shared JYOTICNC.ctx.js) adds the research chapters.
// JYOTICNC.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/JYOTICNC.js
const fs = require('fs');
const path = require('path');
// As-of guard (TCS.js precedent; Team A, 24-Dec-2026): tools/publish.js runs this script before it records a results update.
// Past the 30-Sep-2026 initiation as-of it must not rewrite initiation.json or let JYOTICNC.val.js re-derive the multiples
// (that re-derivation put a target different from the Q2FY27 note into the history event on 22-Dec-2026).
if (require.main === module && JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'JYOTICNC', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('JYOTICNC: model is past the initiation as-of; initiation.json and the multiples left unchanged (frozen text).'); process.exit(0); }
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JYOTICNC', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2020 && +p.slice(4) <= 2026);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; FY18 standalone), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From losses to a 25% margin in three years; FY26 growth slowed to 15%',
  blocks: [
    { p: 'Jyoti\'s consolidated revenue fell from ₹965 cr in FY19 to ₹532 cr in FY21 and the company lost money for four years (FY20-FY23; ₹180 cr of losses in all), with borrowings of ₹835 cr against a net worth of ₹82 cr at Mar-2023 (Screener). Then demand, the IPO and capacity came together: revenue rose to ₹1,338 cr (FY24), ₹1,818 cr (FY25) and ₹2,093 cr (FY26), and the EBITDA margin from 8% (FY23) to 22.5%, 27.0% and 25.2%. Net profit went from a ₹5 cr loss in FY23 to ₹336 cr in FY26. Growth slowed in FY26 (+15%) because Rajkot ran out of capacity (89.5% used on a 6,000-machine base; AR FY26) and Huron reversed ₹67 cr of revenue in Q4. Q1FY27 revenue rose 24% but profit fell 20% (Huron billed less than it built, a ₹10 cr unrealised forex loss and interest on the new plant\'s loans).' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹532 cr in FY21, ₹2,093 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 1-10% before the IPO, 22-27% since', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: four loss years, then ₹151-336 cr', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Gross margin up from 41% (FY23) to 55% (FY26)', unit: 'Gross margin (%), revenue less materials', x: 'A.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Gross margin', ref: 'A.grossMargin', fmt: 'pct' }], labels: 'all', min: 30, max: 60, source: SRC.co },
    ] },
    { callout: '**Our view:** the turnaround is real: a bigger, better-priced mix (aerospace and defence was 39% of FY26 revenue) and operating leverage on a fixed cost base lifted the margin from single digits to ~25%. But FY26 showed the limits: capacity capped volume, realisation per machine is falling as entry-level machines grow, and Huron swung to a ₹56 cr pre-tax loss. We forecast revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} and an EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E, below management\'s 25-30% growth and ~25% margin.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Three years of negative free cash flow: the IPO money went into plants and inventory',
  blocks: [
    { p: 'Since the IPO Jyoti has spent ₹747 cr on capex (FY24-FY26: ₹114 cr, ₹310 cr, ₹323 cr) while operating cash flow was −₹48 cr, −₹105 cr and +₹54 cr (Screener; FY26 after ₹32.9 cr of funds seized at Huron, AR FY26 cash-flow statement). Free cash flow was −₹847 cr in three years. The ₹1,000 cr IPO (Jan-2024, all new shares) first repaid debt (borrowings ₹835 cr at Mar-2023 to ₹304 cr at Mar-2024); borrowings then rose again to ₹853 cr at Mar-2026, ₹308 cr of it new term loans for the 10,000-machine plant. No dividend has been paid. ROE was 20.9% (FY24), 20.7% (FY25) and 18.2% (FY26); ROCE 21-24% (Screener).' },
    { pair: [
      { type: 'column', title: 'Capex rose to ₹310-323 cr a year; operating cash flow did not cover it', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: negative before FY22, 21-24% since FY24', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: -5, max: 30, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore, FY24-FY26)', head: ['', 'FY24', 'FY25', 'FY26', 'Three years'], rows: [
      ['Cash from operations', '−48', '−105', '54', '−99'],
      ['Capex (incl. capital advances)', '114', '310', '323', '747'],
      { hl: true, cells: ['**Free cash flow**', '**−163**', '**−415**', '**−269**', '**−847**'] },
      ['IPO, all fresh issue (Jan-2024, gross)', '1,000', '–', '–', '1,000'],
      ['Borrowings at year end', '304', '497', '853', ''],
    ], source: 'Screener.in cash flow and balance sheet (consolidated); AR FY26 (IPO, note 15)' } },
    { callout: '**The capital question:** the business earns a good return on paper, but almost none of it has turned into cash yet. Each extra ₹100 of revenue has needed ₹75-170 of extra working capital on our reading of the Screener balance sheets (inventory, receivables and unbilled revenue). Management expects operating cash flow of ~50% of EBITDA in FY27 (Q1FY27 call). Our model holds working capital at FY26\'s ratio, so it shows operating cash flow of ₹{{F.cfo.0|num}} cr / ₹{{F.cfo.1|num}} cr / ₹{{F.cfo.2|num}} cr in FY27-29E and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}. Cash conversion is the main thing to watch.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: '₹700 cr of net debt and working capital of 89% of revenue',
  blocks: [
    { p: 'At Mar-2026 Jyoti had borrowings of ₹853 cr (₹410 cr long-term, mainly term loans for the new plant; ₹439 cr short-term, mostly cash credit; AR FY26 notes 17A-B) against cash and deposits of ₹137 cr and investments of ₹16 cr: net debt ~₹700 cr, 1.3x FY26 EBITDA. Management\'s limit is debt of about 2x EBITDA ("1:2"), and debt was "almost same" at the Q1FY27 call. The balance sheet is dominated by working capital: inventory ₹1,166 cr (raw materials and components ₹760 cr, work in progress ₹287 cr), trade receivables ₹599 cr and **unbilled revenue of ₹613 cr** (revenue booked on contracts but not yet invoiced, up from ₹529 cr), against trade payables of ₹510 cr. Screener\'s inventory days are 453 and the cash conversion cycle 359 days. Jyoti also carried ₹264 cr of standby letters of credit and comfort letters and ₹177 cr of letters of credit and guarantees (AR FY26 note 33).' },
    { pair: [
      { type: 'line', title: 'Inventory 453 days, receivables 104 days at FY26', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings: ₹835 cr (FY23), ₹304 cr after the IPO, ₹853 cr (FY26)', unit: 'Borrowings, ₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}', '{{A.netWorth.7|num}}', '{{A.netWorth.8|num}}'],
      ['Borrowings', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}', '{{A.borrowings.7|num}}', '{{A.borrowings.8|num}}'],
      ['Cash and bank balances', '{{A.cash.5|num}}', '{{A.cash.6|num}}', '{{A.cash.7|num}}', '{{A.cash.8|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.8|num}}'],
      ['Inventories', '{{A.inventories.5|num}}', '{{A.inventories.6|num}}', '{{A.inventories.7|num}}', '{{A.inventories.8|num}}'],
      ['Trade receivables', '{{A.receivables.5|num}}', '{{A.receivables.6|num}}', '{{A.receivables.7|num}}', '{{A.receivables.8|num}}'],
      ['Trade payables', '{{A.payables.5|num}}', '{{A.payables.6|num}}', '{{A.payables.7|num}}', '{{A.payables.8|num}}'],
      ['Unbilled revenue (in other financial assets)', '–', '–', '529', '613'],
    ], source: SRC.co + '. Unbilled revenue: AR FY26 note 13.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Jadeja family 62.55%; funds bought in 2024-25 and sold in 2026',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 5.8% to 9.9% (Sep-25), back to 6.3% (Jun-26)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 37,000 to ~90,000', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY18–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Interest' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Interest' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const v = require('./JYOTICNC.val').sync();
  if (v.changed) console.log('assumptions changed: run node src/model.js JYOTICNC, then this script again');
  const B = fs.existsSync(path.join(__dirname, 'JYOTICNC.research.js')) ? require('./JYOTICNC.research') : null;
  const report = {
    symbol: 'JYOTICNC', listing: 'NSE: JYOTICNC · BSE: 544081', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Capital Goods',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
