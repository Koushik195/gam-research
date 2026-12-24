// Authoring source for the Azad Engineering (AZAD) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; AZAD.patch.js puts Net Profit on the
// attributable basis). Part B (AZAD.research.js + part2-6, shared AZAD.ctx.js / ctx2.js) adds the research chapters.
// AZAD.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/AZAD.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'AZAD', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/AZAD.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('AZAD: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up five times in five years at a 30%+ margin; profit growth has slowed as the new plants add costs first',
  blocks: [
    { p: 'Azad\'s consolidated revenue grew from ₹123 cr in FY21 to ₹603 cr in FY26, about 37% a year, and the EBITDA margin (before other income) rose from 23% to 37%. Two things drove it: more part numbers with the same turbine makers (GE Vernova, Siemens Energy, Mitsubishi Heavy Industries, Baker Hughes), and a steady rise in productivity on the shop floor; management says the same product lines once ran at 18-19% EBITDA. FY23 profit (₹8 cr) was crushed by ₹29.5 cr of one-off interest on convertible debentures; FY24 carried another ₹28.7 cr, offset by ₹27.4 cr of one-off other income (restated P&L). The debentures were cleared around the Dec-2023 IPO, so FY25 onward is the clean base.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹123 cr to ₹603 cr in five years', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 23% to 37%', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 15, max: 45, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹12 cr (FY21) to ₹133 cr (FY26)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY23 includes ₹29.5 cr of one-off debenture interest (restated P&L).' },
      { type: 'column', title: 'Depreciation doubled in FY26 as the plants were capitalised', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Depreciation', ref: 'A.dep', fmt: 'num' }, { name: 'Interest', ref: 'A.interest', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** the operating record is excellent: few Indian engineering companies have compounded revenue at 37% while lifting margins. But FY26 profit of ₹133 cr included ~₹46 cr of other income (forex gains and interest on the unspent QIP money) that is mostly gone (₹3.5 cr in Q1FY27), and depreciation and interest on the new plants arrive before their revenue. That is why Q1FY27 profit rose 19.5% on 25.9% revenue growth, even with a 9.8% tax rate.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Shareholders funded the build: ₹700 cr QIP, ₹865 cr of capex in two years, ROE ~9%',
  blocks: [
    { p: 'Azad has not paid for its expansion from its own cash. Free cash flow was negative in every year since FY21: −₹78 cr in FY24, −₹240 cr in FY25 and −₹691 cr in FY26, as capex rose from ₹75 cr (FY24) to ₹572 cr (FY26) and working capital absorbed the rest. The money came from the Dec-2023 IPO, a ₹700 cr QIP at ₹1,280 a share in Mar-2025 (54.7 lakh new shares, 8.5% dilution) and, in FY26, ₹154 cr of new term loans. ROE was 9% in FY26 and has not been above 14% since listing, below a ~13% cost of equity, because most of the ₹865 cr spent in FY25-26 is not yet earning.' },
    { pair: [
      { type: 'column', title: 'Capex jumped while operating cash flow turned negative', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROE has stayed below 14% since listing', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Screener.in; GAM calculation and estimates' },
    ] },
    { callout: '**The capital question:** the eight dedicated plants at Tunikibollaram could generate ~₹1,200 cr of revenue at full use (management), roughly double FY26 group revenue, on the ₹865 cr of FY25-26 capex. If they fill, returns rise fast; our model has ROE at {{F.roe.2|pct}} by FY29E. The catch is working capital: every rupee of new revenue has needed more than a rupee of inventory and receivables, so even a full plant does not throw off cash until working capital normalises.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'From ₹434 cr of net cash to ₹272 cr of net debt in a year; inventory up 74%',
  blocks: [
    { p: 'At Mar-2025, fresh from the QIP, Azad had ₹697 cr of cash and ₹263 cr of debt. By Mar-2026 cash was ₹185 cr (₹160 cr of it unspent QIP money in deposits) and borrowings ₹457 cr (term loans and working-capital lines), so the company swung to ₹272 cr of net debt. Inventories rose 74% to ₹329 cr and receivables 40% to ₹312 cr. The Chairman calls the cash conversion cycle "the slowest-moving number in the Company": working-capital days were 244 at year end against 202 a year earlier, and normalising it is "the principal operational task of FY 2026-27". Leverage is still modest (CARE: gearing 0.30x, CARE A; Stable).' },
    { pair: [
      { type: 'column', title: 'Cash spent: ₹697 cr (FY25) to ₹185 cr (FY26)', unit: 'Cash and bank (₹ crore)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Inventory and receivables both jumped in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Inventories', ref: 'A.inventories', fmt: 'num' }, { name: 'Receivables', ref: 'A.receivables', fmt: 'num' }], labels: 'last', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.3|num}}', '{{A.netWorth.4|num}}', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}'],
      ['Borrowings', '{{A.borrowings.3|num}}', '{{A.borrowings.4|num}}', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}'],
      ['Cash and bank', '{{A.cash.3|num}}', '{{A.cash.4|num}}', '{{A.cash.5|num}}', '{{A.cash.6|num}}'],
      ['Inventories', '{{A.inventories.3|num}}', '{{A.inventories.4|num}}', '{{A.inventories.5|num}}', '{{A.inventories.6|num}}'],
      ['Trade receivables', '{{A.receivables.3|num}}', '{{A.receivables.4|num}}', '{{A.receivables.5|num}}', '{{A.receivables.6|num}}'],
      ['Fixed assets + CWIP', '{{A.fixedAssets.3|num}} + {{A.cwip.3|num}}', '{{A.fixedAssets.4|num}} + {{A.cwip.4|num}}', '{{A.fixedAssets.5|num}} + {{A.cwip.5|num}}', '{{A.fixedAssets.6|num}} + {{A.cwip.6|num}}'],
    ], source: SRC.co + '. Q4FY26 presentation (restated consolidated balance sheet): capital advances in other non-current assets ₹134 cr; GST credit ~₹100 cr to be realised by H1FY28 (Q4FY26 call).' } },
    { callout: '**What we watch:** operating cash flow. The CFO targets ~200 working-capital days in H1FY27 and 160-180 days in H2, mostly by discounting export bills so that debtor days fall from ~170-180 to ~90. Bill discounting moves the cost into finance charges rather than removing it, so we watch interest as well as receivables.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the promoter at 55.8% after a 4.9% sale in Jun-2025; foreign funds 13%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds bought after listing, then trimmed', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
      { type: 'column', title: 'Promoter: 65.9% to 55.8% (QIP dilution, then a sale)', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 70, source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 35 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 60 } },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 60 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 60 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./AZAD.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'AZAD.research.js')) ? require('./AZAD.research') : null;
  const report = {
    symbol: 'AZAD', listing: 'NSE: AZAD · BSE: 544061', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Capital Goods (Aerospace & Energy components)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
