// Authoring source for the MTAR Technologies (MTARTECH) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; history from FY20, see MTARTECH.patch.js).
// Part B (MTARTECH.research.js + part2-6, shared MTARTECH.ctx.js / ctx2.js) adds the research chapters.
// MTARTECH.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/MTARTECH.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'MTARTECH', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('MTARTECH: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Two cycles in six years: a boom to FY23, two flat years, and a second, bigger boom from FY26',
  blocks: [
    { p: 'MTAR\'s consolidated revenue grew from ₹246 cr in FY21 to ₹876 cr in FY26 (about 29% a year), but not in a straight line. FY23 was the first peak: revenue +78% to ₹574 cr and a 26.8% EBITDA margin as Bloom Energy\'s hot-box orders surged. Then Bloom\'s orders paused: revenue was flat at ₹581 cr in FY24 and ₹676 cr in FY25, the margin fell to 18-19% as fixed costs stayed, and EPS halved from ₹33.6 to ₹17.2. FY26 brought the recovery (revenue +30%, EPS ₹30.6), and Q1FY27 the acceleration: revenue ₹361 cr (+130%), EBITDA margin 23.6%, net profit ₹50 cr (+365%).' },
    { pair: [
      { type: 'column', title: 'Revenue: flat for two years, then up again', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 34% (FY21) to 18% (FY25), back to 20%', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 40, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit fell by half in FY24-25 when Bloom paused', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Quarterly revenue: from ₹136 cr to ₹361 cr in three quarters', unit: 'Revenue (₹ crore)', x: 'Q.labels', from: 'Q1FY25', series: [{ name: 'Revenue', ref: 'Q.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { callout: '**Our view:** the growth is real and the order book (₹5,143 cr at 30-Jun-2026, almost six times FY26 revenue) supports the next two years. But FY24-FY25 showed what happens when the one big customer pauses: revenue stalls and margins fall eight points. The second cycle is bigger than the first; it is still a cycle driven by one buyer\'s capacity plans.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns: ROE 12% in FY26, heading to ~30% if the ramp holds; capex doubles to ~₹500 cr over two years',
  blocks: [
    { p: 'MTAR spent ₹90-135 cr a year on capex in FY22-FY26 and funded it with the IPO money (equity rose from ₹225 cr to ₹477 cr in FY21), operating cash flow (only positive in size from FY24) and debt. ROE was 18% in FY23, 7.5-8.6% in FY24-FY25 and 12.1% in FY26: below a ~13% cost of equity in four of the last five years. The next step is larger: about ₹500 cr of capex over FY27 and FY28 (fuel-cell Phase 2 and Phase 3, the oil & gas plant, a data-centre facility), funded by internal accruals and debt, with management targeting 4-5x asset turnover on the new capacity. On our forecasts ROE rises to {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E.' },
    { pair: [
      { type: 'column', title: 'Operating cash flow caught up with capex only in FY25-26', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROE has been below the cost of equity since FY24', unit: 'Return on equity (%)', x: 'A.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'A.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: 'Screener.in; GAM calculation' },
    ] },
    { callout: '**The capital question:** the company says working capital fell from 172 days (FY26) to 59 days (Jun-2026) on better payment terms and capital advances, and targets ~100 days for FY27. Our engine cannot follow that: it holds working capital at FY26\'s ~47% of revenue, so the model\'s net debt rises to ~₹{{F.treasury.1|num}} cr (shown negative) by FY28E. If the 100-day target holds, net debt would be several hundred crore lower. P/E, our target method, is unaffected (interest is set from the actual run-rate); the DCF and EV/EBITDA cross-checks are understated, and we show the difference in the valuation chapter.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: ₹377 cr of debt against ₹236 cr of cash and funds at Mar-2026; near net-debt-free by July',
  blocks: [
    { p: 'At Mar-2026 MTAR had borrowings of ₹377 cr (₹148 cr long-term, ₹222 cr short-term, ₹7 cr leases) against ₹21 cr of cash and bank balances and ₹215 cr in mutual funds, so net debt was ~₹140 cr on ₹823 cr of net worth. Inventories rose 45% to ₹501 cr and receivables 61% to ₹337 cr as revenue grew, but "other current liabilities" (mostly customer advances) jumped from ₹45 cr to ₹255 cr, which is why operating cash flow (₹197 cr) beat profit. At 30-Jun-2026 debt was ₹424 cr; by end-July the company held ₹379 cr in mutual funds, and the CFO put net debt at only ₹20-30 cr.' },
    { pair: [
      { type: 'column', title: 'Borrowings doubled in FY26, but so did liquid funds', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }, { name: 'Cash + investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'Inventory and receivables kept rising with revenue', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Inventories', ref: 'A.inventories', fmt: 'num' }, { name: 'Receivables', ref: 'A.receivables', fmt: 'num' }], labels: 'last', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.3|num}}', '{{A.netWorth.4|num}}', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}'],
      ['Borrowings (incl. leases)', '{{A.borrowings.3|num}}', '{{A.borrowings.4|num}}', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}'],
      ['Cash and bank', '{{A.cash.3|num}}', '{{A.cash.4|num}}', '{{A.cash.5|num}}', '{{A.cash.6|num}}'],
      ['Mutual funds (current investments)', '{{A.investments.3|num}}', '{{A.investments.4|num}}', '{{A.investments.5|num}}', '{{A.investments.6|num}}'],
      ['Inventories', '{{A.inventories.3|num}}', '{{A.inventories.4|num}}', '{{A.inventories.5|num}}', '{{A.inventories.6|num}}'],
      ['Trade receivables', '{{A.receivables.3|num}}', '{{A.receivables.4|num}}', '{{A.receivables.5|num}}', '{{A.receivables.6|num}}'],
      ['Fixed assets + CWIP', '{{A.fixedAssets.3|num}} + {{A.cwip.3|num}}', '{{A.fixedAssets.4|num}} + {{A.cwip.4|num}}', '{{A.fixedAssets.5|num}} + {{A.cwip.5|num}}', '{{A.fixedAssets.6|num}} + {{A.cwip.6|num}}'],
    ], source: SRC.co + '. Q1FY27 presentation (balance sheet Mar-23 to Mar-26: other current liabilities ₹254.9 cr at Mar-26 vs ₹44.5 cr; trade payables ₹149.9 cr).' } },
    { callout: '**What we watch:** whether the customer advances that flattered FY26 and Q1FY27 cash flow persist. They were negotiated with the big customer as volumes rose; if they unwind, working capital days go back towards 150-170 and the ₹500 cr capex plan needs more debt. ICRA upgraded the long-term rating to A+ (Stable) in Jul-2026.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters down to 29%; foreign funds up from 7% to 25% in fifteen months',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors bought the re-rating', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
      { type: 'column', title: 'Promoter holding: 37% to 29% in two and a half years', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 20, max: 45, source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 50 } },
      { key: 'interest', name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./MTARTECH.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'MTARTECH.research.js')) ? require('./MTARTECH.research') : null;
  const report = {
    symbol: 'MTARTECH', listing: 'NSE: MTARTECH · BSE: 543270', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Capital Goods, Defence & Aerospace',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
