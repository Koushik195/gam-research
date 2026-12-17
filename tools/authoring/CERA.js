// Authoring source for the Cera Sanitaryware initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, standalone). Part B (CERA.research.js + part2-6,
// shared CERA.ctx.js / CERA.ctx2.js) adds the research chapters. CERA.val.js first syncs the revenue growth (product-line
// build) and the derived multiples into assumptions.json. CERA.patch.js re-aligns Screener's tax and payout rows and restores
// the as-reported Q2FY26 revenue.
// Usage: node tools/authoring/CERA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CERA', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'CERA.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2020 && +p.slice(4) <= 2026);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research' };
const ix = fy => MOD.labels.indexOf(fy);
const sumA = (k, from, to) => MOD[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cash = [['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => ({ cfo: sumA('cfo', a, z), capex: sumA('capex', a, z), div: Math.abs(sumA('dividendsPaid', a, z)) }));
const BUYBACK = 162; // FY25 buyback incl. tax and costs (AR FY26 cash-flow statement: Rs162.09 cr)
const mi = (fy, k) => `{{A.${k}.${ix(fy)}|num}}`;
const left = (c, bb) => n0(c.cfo - c.capex - c.div - bb);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 11% a year since FY21, but the margin has fallen for three years',
  blocks: [
    { p: 'Cera\'s revenue rose from ₹1,202 cr in FY21 to ₹2,050 cr in FY26, about 11% a year. Most of that came in two years: FY22 (+20%, the post-Covid rebound) and FY23 (+25%, housing recovery and price rises). Then growth stalled: +4% in FY24, +2% in FY25 and +7% in FY26, as retail renovation demand stayed weak and only project sales grew. The EBITDA margin (before other income) rose from 12.5% in FY21 to 16.3% in FY23 and has fallen every year since: 15.8%, 15.3% and 13.1% in FY26, the lowest since FY21. The causes in FY26 were dearer brass, higher trade discounts, no price rise for most of the year and the cost of launching two new brands. Net profit peaked at ₹246 cr in FY25 and fell 17% to ₹204 cr in FY26. Profit held up better than EBITDA through FY24-FY25 only because treasury income jumped from ₹25 cr to ₹59 cr.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹1,202 cr in FY21, ₹2,050 cr in FY26; slow since FY23', unit: 'Revenue (₹ crore, old presentation)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 16.3% in FY23, 13.1% in FY26', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 18, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹246 cr in FY25, ₹204 cr in FY26', unit: 'Net profit (₹ crore), reported', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROE: 19% in FY23-FY24, 14.5% in FY26', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.co },
    ] },
    { callout: '**Our view:** the last three years show a good brand that could not hold its margin when demand was slow and inputs rose. FY27 is different on the top line (prices up 12-16%, volumes up 10-18% in Q1), but the margin has yet to follow: Q1FY27 was 10.1%. Our forecasts take the margin back to 14.3-14.5% by FY28-29, inside what management calls sustainable (14-15%) and below the 15-16% of FY23-FY25.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Little capital needed, so cash piles up: ₹943 cr and no firm plan for it',
  blocks: [
    { p: `Over FY21-FY26 Cera generated ₹${n0(cash[2].cfo)} cr of operating cash, spent ₹${n0(cash[2].capex)} cr on capex and paid ₹${n0(cash[2].div)} cr of dividends (Screener). Capex was ₹10-63 cr a year because about half of what Cera sells is made by others. ROCE was 22-26% in FY22-FY25 and 19% in FY26 (Screener), well above the cost of capital, and it is understated: more than half of capital employed is cash and debt mutual funds earning 6-7%. The one large return of cash was the Aug-2024 buyback (1,08,333 shares at ₹12,000; ₹${BUYBACK} cr including tax). The dividend has risen from ₹35 a share for FY22 to ₹75 for FY26 (47% of profit). Still, cash and equivalents grew from ₹736 cr at Sep-2025 to ₹943 cr at Jun-2026.` },
    { pair: [
      { type: 'column', title: 'Capex is a small fraction of operating cash flow', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 26% in FY23, 19% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash[0].cfo), n0(cash[1].cfo), n0(cash[2].cfo)],
      ['Capex', n0(cash[0].capex), n0(cash[1].capex), n0(cash[2].capex)],
      ['Dividends paid', n0(cash[0].div), n0(cash[1].div), n0(cash[2].div)],
      ['Buyback incl. tax (FY25)', '0', n0(BUYBACK), n0(BUYBACK)],
      { hl: true, cells: ['**Left over (added to cash and investments)**', `**${left(cash[0], 0)}**`, `**${left(cash[1], BUYBACK)}**`, `**${left(cash[2], BUYBACK)}**`] },
    ], source: 'Screener.in cash flow; AR FY26 cash-flow statement (buyback ₹162.09 cr including tax and expenses)' } },
    { callout: '**The capital question:** the business earns high returns on very little capital and has nowhere obvious to put the cash. The only project on the table is a ~₹150 cr sanitaryware plant that has been deferred before and awaits a decision by March 2027. At ₹943 cr, cash is about 14% of the market value and earned ₹44 cr in FY26. A second buyback or a higher payout would lift ROE; management has promised neither.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash, no debt; working capital is the thing to watch',
  blocks: [
    { p: 'At Mar-2026 Cera held ₹815 cr of investments (almost all debt mutual funds, at fair value) and ₹48 cr of cash and bank balances, against ₹0.9 cr of borrowings and ₹46 cr of lease liabilities. The company counts ₹853 cr of cash and equivalents at Mar-2026 and ₹943 cr at Jun-2026. Working capital is where the money is tied up: inventories of ₹396 cr and receivables of ₹274 cr at Mar-2026 against payables of ₹220 cr. Inventory days on Screener\'s basis rose from 96 in FY21 to 163 in FY25 as Cera stocked a wider range, and fell to 139 in FY26; the company\'s own measure of net working capital improved from 78 days at Mar-2025 to 64 at Mar-2026 and 50 at Jun-2026. Receivables rose with the share of project sales (39-43% of revenue), which are sold on credit.' },
    { pair: [
      { type: 'line', title: 'Inventory days 163 to 139 in FY26; receivable days 38 to 49 since FY23', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Investments: ₹262 cr at Mar-2020, ₹815 cr at Mar-2026', unit: 'Investments, mostly debt mutual funds (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', mi('FY21', 'netWorth'), mi('FY24', 'netWorth'), mi('FY25', 'netWorth'), mi('FY26', 'netWorth')],
      ['Borrowings incl. leases', mi('FY21', 'borrowings'), mi('FY24', 'borrowings'), mi('FY25', 'borrowings'), mi('FY26', 'borrowings')],
      ['Investments (debt mutual funds)', mi('FY21', 'investments'), mi('FY24', 'investments'), mi('FY25', 'investments'), mi('FY26', 'investments')],
      ['Cash and bank balances', mi('FY21', 'cash'), mi('FY24', 'cash'), mi('FY25', 'cash'), mi('FY26', 'cash')],
      ['Net fixed assets', mi('FY21', 'fixedAssets'), mi('FY24', 'fixedAssets'), mi('FY25', 'fixedAssets'), mi('FY26', 'fixedAssets')],
      ['Inventories', mi('FY21', 'inventories'), mi('FY24', 'inventories'), mi('FY25', 'inventories'), mi('FY26', 'inventories')],
      ['Trade receivables', mi('FY21', 'receivables'), mi('FY24', 'receivables'), mi('FY25', 'receivables'), mi('FY26', 'receivables')],
      ['Trade payables', mi('FY21', 'payables'), mi('FY24', 'payables'), mi('FY25', 'payables'), mi('FY26', 'payables')],
    ], source: SRC.co + '. Net worth fell slightly in FY25 despite ₹246 cr of profit because of the ₹162 cr buyback and ₹78 cr of dividends.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Somany family 54%; foreign funds sold through FY26, domestic funds bought',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 23% to 14% (Sep-24 to Mar-26); DIIs 6% to 14%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 33,000 to 1.79 lakh in Sep-2024, 1.32 lakh now', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 15 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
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
  const v = require('./CERA.val').sync();
  if (v.changed) console.log('assumptions changed: run node src/model.js CERA, then this script again');
  const B = fs.existsSync(path.join(__dirname, 'CERA.research.js')) ? require('./CERA.research') : null;
  const report = {
    symbol: 'CERA', listing: 'NSE: CERA · BSE: 532443', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
