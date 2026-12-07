// Authoring source for the Dixon Technologies initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit = profit to owners via
// DIXON.patch.js). Part B (DIXON.research.js + part2-6, shared DIXON.ctx.js) adds the research chapters.
// DIXON.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/DIXON.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'DIXON', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; net profit attributable to owners), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 11 times since FY20 at a 3.8-5% margin; reported profit flattered by one-off gains',
  blocks: [
    { p: 'Dixon\'s revenue grew from ₹4,400 cr in FY20 to ₹48,873 cr in FY26, about 49% a year, as the mobile PLI scheme turned it into India\'s largest Android phone assembler (Motorola, Xiaomi, Transsion through Ismartu, Samsung job work). FY25 alone added 120% (Ismartu from August 2024 and the Motorola ramp). The margin went the other way: operating (EBITDA) margin was 5.0% in FY20 and 3.8% in FY26, because phones, which earn ~3.5%, grew from a small part of revenue to 91%. Profit to owners was ₹1,439 cr in FY26, but ₹594 cr of that was one-off: fair-value gains on the Aditya Infotech shares Dixon received for its security-camera JV, and the gain on moving lighting into a JV with Signify. On the company\'s adjusted basis profit was ₹706 cr in FY25 and ₹845 cr in FY26 (+20%).' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹4,400 cr in FY20, ₹48,873 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 5.0% in FY20, 3.8% in FY26 as phones took over', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 2, max: 6, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Reported vs adjusted profit to owners (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Reported profit to owners', '368', '1,096', '1,439', '663'],
      ['less: Aditya Infotech fair-value gains (pre-tax)', '–', '460', '665', '519'],
      ['less: gain on lighting transfer (pre-tax)', '–', '–', '28', '–'],
      { hl: true, cells: ['**Adjusted profit to owners (company)**', '**368**', '**706**', '**845**', '**218**'] },
      ['Adjusted EPS (₹)', '61.5', '117.2', '138.9', '35.9'],
      ['Minorities (non-controlling interest)', '7', '137', '205', '55'],
    ], source: 'Q4FY26 and Q1FY27 presentations (12-May-2026, 31-Jul-2026); AR FY26 notes 37 and 62. Adjusted EPS = adjusted profit ÷ shares implied by reported EPS.' } },
    { callout: '**Our view:** Dixon is a volume machine, not a margin story. Revenue follows its customers\' phone volumes and memory prices (passed through); profit follows incentives and minorities. The headline trailing P/E of ~42x on reported EPS is misleading: on adjusted EPS of ₹139 the stock traded at ~94x trailing earnings on 30-Sep-2026.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'High returns on little capital, now being spent on components and joint ventures',
  blocks: [
    { p: 'An assembler needs little capital: customers pay quickly and suppliers wait, so working capital was negative (−8 days in FY26) and net fixed assets of ₹3,911 cr carried ₹48,873 cr of revenue. Return on capital employed was 44.8% and ROE 28.1% in FY26 on the company\'s adjusted basis. Over FY21-FY26 Dixon generated ₹4,685 cr of operating cash and spent ₹3,558 cr on capex; the balance and ₹263 cr of share issues (ESOPs, minority partners) funded acquisitions (Ismartu ₹322 cr in FY25, 51% of Q-Tech India in FY26). The next phase is more capital-hungry: display modules with HKC, camera modules (Q-Tech), a 1 mn sq ft Noida plant and the Inventec IT plant. Most of it is done in partnerships in which a foreign partner keeps 26-49%, so a rising share of profit belongs to minorities.' },
    { pair: [
      { type: 'column', title: 'Capex has grown with revenue but stayed below operating cash', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener basis): 23-40% over FY22-FY26', unit: 'Return on capital employed (%)', x: RL.slice(-6), series: [{ name: 'ROCE', values: RR('ROCE %').slice(-6), fmt: 'pct0' }], labels: 'all', min: 0, max: 50, source: 'Screener.in (includes one-off gains in FY25-26)' },
    ] },
    { callout: '**The capital question:** the returns are high because the capital is small, not because margins are. Every new venture (Vivo 51%, Q-Tech 51%, Inventec 60%, Longcheer 74%, Ismartu 50.1%) shares profit with a partner. We model owners keeping ~58-59% of pre-tax profit from FY28E (61% in FY26). Dividends are token (₹10 a share for FY26, about 7% of adjusted profit).' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash at year-end, but working capital swings by ₹1,000 cr+ inside a quarter',
  blocks: [
    { p: 'At Mar-2026 Dixon had ₹1,241 cr of cash, bank and short-term investments against ₹468 cr of borrowings: net cash ₹773 cr (company basis). Screener\'s ₹994 cr of borrowings also includes lease liabilities. Three months later the picture had flipped: inventory rose from ₹3,837 cr to ₹6,728 cr (memory chips bought ahead of price rises), receivables from ₹6,530 cr to ₹8,526 cr, operating cash flow was −₹341 cr and net cash fell to ~₹226 cr. Payables fund most of the business (93 days in FY26). Non-controlling interests were ₹710 cr of equity at Mar-2026 and ₹764 cr at Jun-2026. Off balance sheet: ₹530 cr of disputed claims (₹398 cr customs and excise), ₹294 cr of capital commitments, and the ₹1,110 cr PLI receivable discussed under earnings quality.' },
    { pair: [
      { type: 'line', title: 'Working-capital days: suppliers fund the stock', unit: 'Days (of revenue)', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Net worth (to owners): ₹1,285 cr in FY23, ₹4,677 cr in FY26', unit: 'Net worth (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases (Screener)', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (incl. Aditya stake, JVs)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
    ], source: SRC.co + '. Contingent liabilities and commitments: AR FY26 consolidated note 46.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 28.6%, institutions 46%, a fast-growing retail base',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters sold down; Indian funds bought what foreign funds sold', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 2.7 lakh (Dec-23) to 4.7 lakh (Jun-26)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 60 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 100 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./DIXON.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'DIXON.research.js')) ? require('./DIXON.research') : null;
  const report = {
    symbol: 'DIXON', listing: 'NSE: DIXON · BSE: 540699', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Durables',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
