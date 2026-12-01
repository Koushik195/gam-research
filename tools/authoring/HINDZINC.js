// Authoring source for the Hindustan Zinc initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no patch needed: no minorities, so
// Net Profit = profit for EPS and the engine's share count is the actual 422.53 crore). Part B (HINDZINC.research.js +
// part2-6, shared HINDZINC.ctx.js) adds the research chapters. HINDZINC.val.js first syncs the build paths and the
// derived multiples into assumptions.json.
// Usage: node tools/authoring/HINDZINC.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'HINDZINC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'HINDZINC.json'), 'utf8'));
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(1[6-9]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const cfo = sum('cfo', 'FY21', 'FY26'), capex = sum('capex', 'FY21', 'FY26'), divs = sum('dividendsPaid', 'FY21', 'FY26');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Earnings follow metal prices: EBITDA ₹13,676 cr in FY24, ₹22,080 cr in FY26, a record ₹8,050 cr in Q1FY27 alone',
  blocks: [
    { p: 'Hindustan Zinc sells about 1.05 Mt of refined zinc and lead and 600-750 t of silver a year, and volumes barely move (refined metal 1,032-1,052 kt in FY23-FY26). What moves is price. In FY23 zinc averaged US$3,319/t and EBITDA was ₹17,515 cr; in FY24 zinc fell to US$2,475 and EBITDA to ₹13,676 cr even with record silver output; in FY26 silver averaged US$53.1/oz (+75%) and the rupee weakened to 88.4 per dollar, lifting EBITDA to ₹22,080 cr (Screener; ₹22,162 cr on the company\'s definition) and net profit 34% to ₹13,832 cr (EPS ₹32.74). Q1FY27 then delivered ₹13,747 cr of revenue and ₹5,469 cr of profit in three months on zinc at US$3,466, silver at US$73.2 and the rupee at 94.6. The base business is cheap to run: the zinc cost of production fell from US$1,257/t (FY23) to US$959/t (FY26) and US$851/t in Q1FY27.' },
    { pair: [
      { type: 'column', title: 'EBITDA: flat-to-down in FY23-FY25, then a price-led jump', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹13,832 cr in FY26, a record', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue: ₹40,844 cr in FY26, silver 24% of it', unit: 'Revenue from operations (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 47-55% through the cycle', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct0' }], labels: 'all', min: 0, source: SRC.co },
    ] },
    { callout: '**Our view:** Hindustan Zinc\'s profit is set by four prices it does not control (LME zinc, LBMA silver, LME lead and the rupee) and one thing it does: cost. Volume grows only in steps, when a new smelter or mine comes on (the next is the 250 ktpa Debari smelter in 2QFY29). FY27 will be a record on Q1 prices and a zinc squeeze; our FY28-29 numbers are lower because we assume zinc and silver ease back.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `A dividend machine turning builder: ₹${n0(divs)} cr paid out in FY21-26, ₹40,000-50,000 cr of growth capex ahead`,
  blocks: [
    { p: `Over FY21-26 Hindustan Zinc generated ₹${n0(cfo)} cr of operating cash (Screener), spent ₹${n0(capex)} cr on fixed assets and paid ₹${n0(divs)} cr of dividends, more than its free cash flow: in FY23 alone it paid ₹31,901 cr (₹75.50 a share) and took on debt to do it. 61-65% of every dividend goes to Vedanta. Capex was ₹2,400-4,000 cr a year in FY21-25 and ₹5,262 cr in FY26 (₹1,971 cr growth). It now steps up: growth capex of US$500-600 m in FY27, the ₹12,000 cr Debari smelter, the ₹3,823 cr tailings plant and, if approved in 3QFY27, a ~650 ktpa smelter costing ₹24,000-25,000 cr. Management\'s five-year plan is ₹55,000-65,000 cr of pre-growth free cash flow against ₹40,000-50,000 cr of growth capex. Returns are extraordinary (ROE 77% in FY26) because the equity base is small after years of payouts and the mines are old and depreciated.` },
    { pair: [
      { type: 'column', title: 'Operating cash flow vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY16', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 22% in FY21, 70% in FY26 (a shrunken capital base)', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, Screener cash-flow basis)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(sum('cfo', 'FY21', 'FY23')), n0(sum('cfo', 'FY24', 'FY26')), n0(cfo)],
      ['Capex (fixed assets purchased)', n0(sum('capex', 'FY21', 'FY23')), n0(sum('capex', 'FY24', 'FY26')), n0(capex)],
      ['Dividends paid', n0(sum('dividendsPaid', 'FY21', 'FY23')), n0(sum('dividendsPaid', 'FY24', 'FY26')), n0(divs)],
      { hl: true, cells: ['**Left over**', `**${n0(sum('cfo', 'FY21', 'FY23') - sum('capex', 'FY21', 'FY23') - sum('dividendsPaid', 'FY21', 'FY23'))}**`, `**${n0(sum('cfo', 'FY24', 'FY26') - sum('capex', 'FY24', 'FY26') - sum('dividendsPaid', 'FY24', 'FY26'))}**`, `**${n0(cfo - capex - divs)}**`] },
      ['Memo: dividend per share (₹)', '₹18.00 (FY22) / ₹75.50 (FY23)', '₹13.00 / ₹29.00 / ₹10.00', ''],
      ['Memo: guided growth capex', '', 'FY27 US$500-600 m; ₹40,000-50,000 cr over five years', ''],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 KPIs and CFO letter; Q4FY26 deck and call' } },
    { callout: '**The capital question:** the mines and smelters earn very high returns on old capital; the new money (the 250 ktpa Debari project costs ~₹4.8 lakh a tonne of new capacity) will earn far less on a replacement-cost basis, but still well above the cost of capital at today\'s prices (management targets >18% IRR). The bigger question for minorities is the split between dividends, which Vedanta needs, and expansion.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash of ~₹5,600 cr at Mar-26 and Jun-26; AAA-rated',
  blocks: [
    { p: 'At Mar-2026 Hindustan Zinc held ₹14,468 cr of investments (mostly debt mutual funds and bonds) and ₹319 cr of cash (gross cash ~₹13,846 cr on the company\'s definition) against ₹8,728 cr of borrowings (term loans ₹4,614 cr, short-term ₹3,638 cr, leases ₹476 cr): net cash ₹5,594 cr (company), up from net debt of ₹1,169 cr a year earlier. At Jun-2026 net cash was ₹5,572 cr after paying ₹4,648 cr of dividends in the quarter. Working capital is tiny (inventories ₹2,054 cr, receivables ₹399 cr: most sales are paid in advance or on delivery). Net worth is small (₹22,629 cr) because dividends have repeatedly exceeded profit; that is why ROE looks so high.' },
    { pair: [
      { type: 'column', title: 'Borrowings vs cash and investments', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }, { name: 'Investments', ref: 'A.investments', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: 'Net worth: shrunk by the FY23 payout, rebuilding', unit: 'Net worth (₹ crore)', x: 'A.labels', from: 'FY16', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (term loans, CP, leases)', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.7|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (treasury)', '{{A.investments.7|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.7|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.7|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.7|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Other liabilities (payables, provisions, royalty due)', '{{A.otherLiab.7|num}}', '{{A.otherLiab.9|num}}', '{{A.otherLiab.10|num}}', '{{A.otherLiab.11|num}}'],
    ], source: SRC.co + '; Q4FY26 call (net cash ₹5,594 cr); Q1FY27 deck (₹5,572 cr)' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Vedanta 60.71%, Government 27.92%, a free float of ~11%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Vedanta sold down from 64.92% to 60.71% in two years', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoter (Vedanta)', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'Government', ref: 'SH.rows.Government', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Institutions still own little: FIIs 2.2%, DIIs 5.0%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 30 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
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
  const VAL = require('./HINDZINC.val'); VAL.syncPaths(); VAL.syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'HINDZINC.research.js')) ? require('./HINDZINC.research') : null;
  const report = {
    symbol: 'HINDZINC', listing: 'NSE: HINDZINC · BSE: 500188', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
