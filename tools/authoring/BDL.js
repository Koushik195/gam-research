// Authoring source for the Bharat Dynamics (BDL) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, standalone; BDL has no subsidiaries).
// Part B (BDL.research.js + part2-6, shared BDL.ctx.js / ctx2.js) adds the research chapters.
// BDL.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/BDL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BDL', 'research');
// As-of guard (as in TCS.js): after a results update moves assumptions.asOf, neither re-derive the multiples nor rewrite the frozen 30-Sep text.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('BDL: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(1[6-9]|2[0-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A lost decade in the P&L: FY26 revenue was half of FY17\'s, and interest income made three-quarters of pre-tax profit',
  blocks: [
    { p: 'BDL\'s reported numbers have gone sideways for ten years. Revenue was ₹4,887 cr in FY17 (Screener; the company\'s own peak "turnover" is ₹4,588 cr in FY18), fell to ₹1,914 cr in the Covid year FY21, and has moved between ₹2,369 cr and ₹3,345 cr since; FY26 was ₹2,442 cr. Net profit was ₹444 cr in FY15 and ₹420 cr in FY26; EPS ₹12.1 and ₹11.5. The pattern is lumpy because BDL books a missile batch only when the Army, Air Force or Navy accepts it, after firing trials and quality clearances; a held-up clearance moves hundreds of crore from one year to the next. FY26 is the extreme case: value of production was ₹3,215 cr but revenue only ₹2,442 cr, and finished goods waiting for dispatch rose from ₹775 cr to ₹1,231 cr (AR FY26 note 33).' },
    { pair: [
      { type: 'column', title: 'Revenue: no growth since FY17', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin swings from 9% to 26%', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹420-613 cr for a decade', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Other income: 75% of FY26 pre-tax profit', unit: 'Other income as % of profit before tax', x: 'A.labels', from: 'FY16', series: [{ name: 'Other income share', ref: 'A.otherIncomeShare', fmt: 'pct0' }], labels: 'all', source: 'Screener.in; AR FY26 note 31: interest on bank deposits ₹298 cr of ₹424 cr other income' },
    ] },
    { callout: '**Our view:** the earnings record says nothing about the order book, and the order book says little about any single year. What changed is the backlog: ₹26,176 cr at Mar-2026, 10.7x FY26 revenue, of which the company expects to execute ₹4,650 cr within a year and ₹5,600 cr in the year after (AR FY26 note 38(20)D). FY27-29 profit depends on turning those orders into accepted deliveries, at a margin that has never been stable.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Customers fund the business; returns fell to 10% because the cash pile grew and profit did not',
  blocks: [
    { p: 'BDL needs little capital. Over FY15-26 it generated ₹4,256 cr of operating cash and spent ₹1,704 cr on fixed assets, leaving ₹2,552 cr of free cash flow; it paid ₹2,021 cr in dividends (Screener). Operating cash swings with customer advances: negative in FY15 and FY17-18, ₹2,130 cr in FY23 when large Akash and Astra advances arrived. Capex is rising: ₹283 cr in FY25 and ₹229 cr in FY26, for three greenfield sites (Ibrahimpatnam near Hyderabad for surface-to-air missiles, Jhansi for propellants and rocket motors, Amravati), and capital commitments were ₹75 cr at Mar-2026 (₹185 cr a year earlier; AR FY26 note 38(6)). ROE fell from 18% in FY24 to 10% in FY26 as profit fell and equity kept growing.' },
    { pair: [
      { type: 'column', title: 'Operating cash follows customer advances', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: from 40%+ to 14%', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 50, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** dividends follow the government\'s rule for state-owned companies (at least 30% of profit or 4% of net worth, whichever is higher). For FY26 BDL paid ₹4.50 interim and recommended ₹0.40 final, ₹4.90 a share or 43% of EPS (AR FY26). Because 4% of net worth (~₹170 cr) is close to 30-40% of profit, the payout rises in weak years. We forecast 35%. The cash pile (₹4,709 cr) is mostly customers\' money, not surplus: it shrinks as the advances are worked off.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: '₹4,709 cr of cash against ₹6,252 cr of customer advances: the balance sheet runs on other people\'s money',
  blocks: [
    { p: 'At Mar-2026 BDL had no debt and ₹4,709 cr of cash and bank deposits (₹863 cr of cash and short deposits plus ₹3,846 cr of 3-12 month deposits; AR FY26 notes 12-13), about ₹128 a share. Against it, it owed customers ₹6,252 cr of contract liabilities (advances, mostly from the Ministry of Defence: ₹3,205 cr non-current and ₹2,340 cr current from the ministry alone; notes 22, 27 and 38(20)C), up from ₹5,180 cr. The advances paid for an inventory build: inventories rose from ₹2,645 cr to ₹4,626 cr in FY26 (finished goods ₹1,231 cr, work in progress ₹703 cr, the rest materials), and trade payables almost doubled to ₹2,835 cr. Receivables fell to ₹423 cr (Screener; ₹727 cr in the company\'s presentation, which includes other items) as the ministry paid down old bills.' },
    { pair: [
      { type: 'column', title: 'Cash and bank: ₹1,561 cr (FY21) to ₹4,709 cr (FY26)', unit: 'Cash and bank balances (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Inventory jumped in FY26; so did customer money', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Inventories', ref: 'A.inventories', fmt: 'num' }, { name: 'Other liabilities (mainly customer advances)', ref: 'A.otherLiab', fmt: 'num' }], labels: 'last', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (incl. leases)', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank deposits', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Other liabilities (customer advances, payables, provisions)', '{{A.otherLiab.8|num}}', '{{A.otherLiab.9|num}}', '{{A.otherLiab.10|num}}', '{{A.otherLiab.11|num}}'],
    ], source: SRC.co + '. AR FY26: contract liabilities ₹6,252 cr (₹5,180 cr at Mar-25); contract assets ₹304 cr (₹784 cr); warranty provision ₹133 cr; onerous-contract provision ₹40 cr (₹141 cr).' } },
    { callout: '**What the cash is worth:** the cash is real and earns ~7%, but it exists because the armed forces pay ahead. As the FY26 inventory is delivered, advances are used up; new orders (₹15,000 cr hoped for in FY27) bring new ones. Our model holds operating working capital at FY26\'s ratio to revenue (an engine rule), so it assumes new advances keep pace with deliveries; if they lag, cash and interest income are lower than we forecast. Roughly half of FY26 pre-tax profit was interest on this money.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government at 74.93%, foreign funds down to 1.7%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian institutions hold ~11%; foreign funds have sold', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government stake 74.93% since the 2021 sale', unit: 'Promoter (Government of India) holding (%)', x: 'SH.periods', series: [{ name: 'Government of India', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 40 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 50 }, hl: true },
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
  require('./BDL.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'BDL.research.js')) ? require('./BDL.research') : null;
  const report = {
    symbol: 'BDL', listing: 'NSE: BDL · BSE: 541143', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Defence & Aerospace',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
