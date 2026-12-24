// Authoring source for the Ratnamani Metals & Tubes initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit to owners via RATNAMANI.patch.js).
// Part B (RATNAMANI.research.js + part2-6, shared RATNAMANI.ctx.js / ctx2.js) adds the research chapters.
// RATNAMANI.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/RATNAMANI.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'RATNAMANI', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/RATNAMANI.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('RATNAMANI: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(19|2[0-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; profit to owners), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Three years of falling profit: EPS ₹88.9 (FY24), ₹77.6 (FY25), ₹68.9 (FY26) and ₹11.7 in Q1FY27',
  blocks: [
    { p: 'Revenue rose from ₹2,298 cr in FY21 to a peak of ₹5,186 cr in FY25 (oil and gas, water and export projects), then fell 13% to ₹4,494 cr in FY26 as carbon-steel volumes dropped and Middle East shipments were held up. Operating EBITDA (before other income) peaked at ₹897 cr (17.7%) in FY24 and was ₹758 cr (16.9%) in FY26; the margin held because the new subsidiaries earn more than the parent. Profit to owners went from ₹323 cr (FY22) to ₹623 cr (FY24), then ₹544 cr and ₹483 cr. Q1FY27 was the weakest quarter in three years: revenue ₹972 cr (−16%), standalone revenue −30%, profit to owners ₹82 cr (−38%).' },
    { pair: [
      { type: 'column', title: 'Revenue peaked at ₹5,186 cr in FY25 and fell 13% in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Operating margin stayed in a 15-18% band through the cycle', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Where the money is made: the legal entities (₹ crore)', head: ['Entity (business, stake)', 'FY25 revenue', 'FY26 revenue', 'FY26 PAT', 'Q1FY27 revenue', 'Q1FY27 EBITDA'], rows: [
      ['Ratnamani standalone (stainless and carbon-steel pipes, 100%)', '4,876', '3,689', '434', '741', '105 (incl. other income)'],
      ['Ravi Technoforge (bearing rings, 75%)', '284', '377', '18', '97', '13'],
      ['Ratnamani Finow Spooling Solutions (pipe spools, 51%)', '56', '390', '90', '120', '64'],
      { hl: true, cells: ['**Consolidated**', '**5,186**', '**4,494**', '**534 (483 to owners)**', '**972**', '**180 (incl. other income)**'] },
    ], source: 'Annual Report FY26 (Board\'s report section 23); Q4FY26 and Q1FY27 presentations. Entity figures are before inter-company eliminations; the company\'s EBITDA includes other income.' } },
    { callout: '**Our view:** the parent business is in a down-leg (FY26 standalone revenue −24%, Q1FY27 −30%), and the group is being held up by two young subsidiaries. The spool JV made ₹49 cr of profit in Q1FY27 on ₹120 cr of revenue, more than the parent\'s ₹54 cr on ₹741 cr, but Ratnamani owns only 51% of it.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns: ROCE from 28% (FY24) to 18% (FY26) during a ₹1,380 cr expansion',
  blocks: [
    { p: 'Ratnamani spent ₹142 cr on fixed assets in FY23, ₹213 cr in FY24, ₹329 cr in FY25 and ₹485 cr in FY26 (Screener). The current programme is ₹1,380 cr: ₹560 cr in the parent (Kutch HSAW, LSAW and CSAW lines, Odisha) and ₹820 cr in subsidiaries and the Saudi JV (AR FY26). Kutch HSAW (1,00,000 t) and the Odisha coating plant were finished in Q1FY27; the RFSS spool plant and the RTL forging line are due in Dec-2026 and the Saudi plant by Mar-2028. Operating cash flow has covered capex in each of the last four years (₹936 cr in FY26 as inventory and receivables fell with revenue).' },
    { pair: [
      { type: 'column', title: 'Operating cash flow covered capex every year since FY23', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener basis): 28% in FY24, 18% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** we forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E against a 12.5% cost of equity. New capacity only earns its keep if the parent\'s volumes come back; the subsidiaries earn high returns on small capital, but half of RFSS\'s profit belongs to the partner.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash ~₹590 cr at Mar-2026; working capital is the heavy item (cash cycle ~210 days)',
  blocks: [
    { p: 'At Mar-2026 the group had ₹318 cr of borrowings (incl. ₹13 cr of leases; mostly subsidiary loans and FD-backed overdrafts) against ₹74 cr of cash, ₹644 cr of liquid and money-market funds and ₹190 cr of bank deposits: net treasury ~₹590 cr. The parent is debt-free; management put free cash at "close to INR800 crores" (18-May-2026). The heavy item is working capital: inventory ₹1,275 cr (174 days on Screener) and receivables ₹1,013 cr (82 days) against payables of ₹340 cr, a cash conversion cycle of ~210 days. Our model holds working capital at FY26\'s share of revenue, so the growth we forecast absorbs cash (net treasury dips in FY28E).' },
    { pair: [
      { type: 'line', title: 'Cash conversion cycle (Screener): 177 days in FY24, 210 in FY25-26', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Cash conversion cycle', values: RR('Cash Conversion Cycle'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings stay small: ₹153-318 cr since FY22', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners; minorities ₹97 cr at Mar-26 sit outside)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank (Screener)', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (liquid and money-market funds)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
    ], source: SRC.co + '. Not in the table: bank deposits ₹190 cr (Mar-26, in other financial assets). Contingent items (AR FY26 note 28): indirect-tax disputes ₹36.8 cr, income tax ₹8.4 cr; capital commitments ₹166 cr; export obligations under advance authorisation ₹441 cr and EPCG ₹196 cr.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Sanghvi family 59.8% (52.2% through one family trust); mutual funds ~19%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters flat at 59.77%; domestic funds up, foreign funds down', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 32-40 thousand', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 60 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (to owners)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (to owners)', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./RATNAMANI.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'RATNAMANI.research.js')) ? require('./RATNAMANI.research') : null;
  const report = {
    symbol: 'RATNAMANI', listing: 'NSE: RATNAMANI · BSE: 520111', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Steel Pipes',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
