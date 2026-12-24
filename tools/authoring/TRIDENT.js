// Authoring source for the Trident initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Tax % / payout rows re-aligned and
// FY26 EPS on the exact share count via TRIDENT.patch.js). Part B (TRIDENT.research.js + part2-6, shared
// TRIDENT.ctx.js / ctx2.js) adds the research chapters. TRIDENT.val.js first syncs the revenue build and the derived
// multiples into assumptions.json. Usage: node tools/authoring/TRIDENT.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'TRIDENT', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/TRIDENT.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('TRIDENT: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR =JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(19|2[0-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'One boom year and four flat ones: EBITDA was ₹1,520 cr in FY22 and ₹870-950 cr in every year since',
  blocks: [
    { p: 'Revenue was ₹4,500-5,250 cr a year from FY17 to FY21, jumped 54% to ₹6,998 cr in FY22 (the post-Covid home-textile boom and record yarn prices) and has stayed between ₹6,332 cr and ₹6,987 cr since; FY26 was ₹6,701 cr (−4%). Operating EBITDA (before other income) was ₹1,520 cr in FY22 and then ₹947 cr, ₹940 cr, ₹896 cr and ₹869 cr. The margin was 18-20% in every year from FY15 to FY21 and 21.7% in FY22; it has been 13-15% for four years. Net profit was ₹834 cr in FY22 and ₹350-442 cr since. So the company added about ₹1,900 cr to its gross block after FY21 (₹5,947 cr to ₹8,092 cr at Mar-2026) and earns the same EBITDA it earned in FY19.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹6,998 cr in FY22, ₹6,701 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Operating margin: 18-22% to FY22, 13-15% since', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'The four segments in FY25 and FY26 (₹ crore; revenue before inter-segment elimination; EBIT = segment result)', head: ['', 'FY25', 'FY26', 'Change'], rows: [
      ['Yarn: revenue (incl. sales to own units)', '3,616', '3,524', '−3%'],
      ['Yarn: EBIT (margin)', '~179 (5.0%)', '216 (6.1%)', '+20%'],
      ['Towel: revenue', '2,634', '2,585', '−2%'],
      ['Towel: EBIT (margin)', '159 (6.0%)', '248 (9.6%)', '+56%'],
      ['Bedsheets: revenue', '1,339', '987', '−26%'],
      ['Bedsheets: EBIT (margin)', '198 (14.8%)', '96 (9.7%)', '−51%'],
      ['Paper and chemicals: revenue', '1,011', '1,040', '+3%'],
      ['Paper and chemicals: EBIT (margin)', '261 (25.8%)', '208 (20.0%)', '−20%'],
      ['Less: inter-segment revenue', '−1,612', '−1,435', ''],
      { hl: true, cells: ['**Revenue from operations / segment EBIT**', '**6,987 / ~798**', '**6,701 / 768**', '**−4% / −4%**'] },
    ], source: 'FY26: results filing of 19-May-2026 (NSE). FY25: Annual Report FY26, consolidated note 39, which adds small interest and other income to segment revenue; the note is printed sideways and FY25 yarn EBIT reads as ₹1,788-1,800 mn. Unallocated costs (₹134 cr in FY26) and finance cost come after segment EBIT.' } },
    { callout: '**Our view:** FY26 held up only because two segments offset two others. Towels and yarn earned ₹126 cr more; bed sheets and paper earned ₹155 cr less. Paper, 15% of revenue, still provides 27% of segment profit, and its margin has fallen from 25.8% to 20.0% to 17.6% (Q1FY27). The home-textile plants ran at 63% (towels) and 47% (bed sheets) in FY26 (CARE), which is why returns are low.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns: ROCE of 9-12% in every year but one; ₹1,400 cr of expansion in FY23-24 has not added profit',
  blocks: [
    { p: 'Capex was ₹779 cr in FY23 and ₹647 cr in FY24 (capacity expansion in yarn and home textiles), then ₹230 cr and ₹316 cr. Operating cash flow was ₹1,426 cr, ₹287 cr, ₹945 cr and ₹760 cr in FY23-26; the swings are cotton stock. The company paid ₹0.36 a share in each of FY22-25 and ₹0.50 for FY26 (₹255 cr, 68% of profit), and has already declared ₹0.50 for FY27. In September 2025 it also put ₹250 cr into Trident Global Corp, a related party (see the governance chapter). The rating agencies say no large project was planned at their last reviews: "no major capex plans in the near term", routine capex of ₹150-200 cr a year (CARE, 7-Sep-2026).' },
    { pair: [
      { type: 'column', title: 'Operating cash flow covered capex in every year but FY24', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener): 23% in FY22, 9-12% otherwise', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** ROE was 8.0-8.3% in FY24-26, below any reasonable cost of equity (we use 12.8%). We forecast {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E: better, still short of it. The balance sheet also carries land and buildings at a revalued amount (a ₹691 cr fair-valuation reserve in equity), which lowers reported returns a little. With plants half-empty in bed linen, the right use of cash is dividends and debt, not new capacity. CARE names "significantly higher than anticipated capex" as a factor that could lower the rating.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: net debt of about ₹1,000 cr, 1.1x EBITDA; rated AA; not a constraint',
  blocks: [
    { p: 'At Mar-2026 borrowings were ₹1,829 cr on Screener\'s count (₹822 cr long-term, ₹945 cr short-term, ₹61 cr leases) against ₹633 cr of cash on Screener\'s count (the rating agencies count ₹782-793 cr with deposits). Net debt was ₹987 cr on the company\'s standalone figures (1.05x its EBITDA; 0.21x equity) and ₹1,025 cr at Jun-2026. Debt rose ₹197 cr in FY26 "due to working capital requirement and strategic investments" (Crisil): the higher dividend and the TGCL stake together took about ₹500 cr (CARE). Inventory is large (₹1,205 cr) because cotton is bought between October and March. Contingent liabilities are small: ₹58 cr of income-tax and ₹7 cr of service-tax demands. Shareholders have approved up to ₹500 cr of non-convertible debentures; none had been announced as issued by 30-Sep-2026.' },
    { pair: [
      { type: 'line', title: 'Working-capital days (Screener): debtors 13, inventory 128 on cost, payables 39', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Days payable', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in (inventory and payable days are on cost of materials; the company shows 65 inventory days and 13 debtor days on sales for FY26). Some export receivables are sold to banks without recourse (CARE).' },
      { type: 'column', title: 'Borrowings incl. leases: ₹1,991 cr (FY20) → ₹1,829 cr (FY26), with a bulge in FY24', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank (Screener)', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (Mar-26: the TGCL stake)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Trade payables', '{{A.payables.8|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. No minorities at Mar-26. Ratings: CARE AA; Stable / A1+ (7-Sep-2026), Crisil AA/Stable (25-Aug-2026).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 73.7%, institutions 3.4%, and 19.7 lakh small shareholders',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters 73.7%; foreign investors 3.2%; domestic funds 0.25%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 21.4 lakh (Dec-24) → 19.7 lakh (Jun-26)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 12 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis, excl. other income)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. share of associate)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 12 }, hl: true },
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
  require('./TRIDENT.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'TRIDENT.research.js')) ? require('./TRIDENT.research') : null;
  const report = {
    symbol: 'TRIDENT', listing: 'NSE: TRIDENT · BSE: 521064', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Textiles',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
