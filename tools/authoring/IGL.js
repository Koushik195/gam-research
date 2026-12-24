// Authoring source for the Indraprastha Gas initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; IGL.patch.js only puts Net Profit on
// the attributable "profit for EPS" basis so the share count is right). Part B (IGL.research.js + part2-6, shared
// IGL.ctx.js) adds the research chapters. IGL.val.js first syncs the build-derived drivers and multiples.
// Usage: node tools/authoring/IGL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'IGL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/IGL.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('IGL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'IGL.json'), 'utf8'));
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(1[89]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const A = M.annual, ix = l => A.labels.indexOf(l), b = A.labels.length - 1;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; revenue net of excise duty on CNG), GAM Research' };
const cfo = sum('cfo', 'FY21', 'FY26'), capex = sum('capex', 'FY21', 'FY26'), divs = sum('dividendsPaid', 'FY21', 'FY26');
const roce = RR('ROCE %');
const cell = (k, l) => `{{A.${k}.${ix(l)}|num}}`;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue doubled since FY22 on gas prices; EBITDA peaked in FY24 and has fallen since',
  blocks: [
    { p: `Revenue (net of excise on CNG) rose from ₹${n0(A.sales[ix('FY21')])} cr in FY21 (a Covid year) to ₹${n0(A.sales[b])} cr in FY26, but mostly because gas got dearer: volumes grew only from 2,551 MMSCM (FY22) to 3,427 MMSCM (FY26), 7.7% a year. EBITDA peaked at ₹${n0(A.ebitda[ix('FY24')])} cr in FY24 (₹7.7 per scm) and fell to ₹${n0(A.ebitda[b])} cr in FY26 (₹5.5 per scm) as cheap domestic (APM) gas for CNG was cut from Oct-2024 and replaced by costlier gas. Depreciation rose from ₹${n0(A.dep[ix('FY21')])} cr to ₹${n0(A.dep[b])} cr with the network. Other income (interest on ~₹4,300 cr of cash plus the associates' profit) was ₹${n0(A.otherIncome[b])} cr, a third of pre-tax profit. Net profit fell from ₹${n0(A.pat[ix('FY24')])} cr (FY24) to ₹${n0(A.pat[b])} cr (FY26); EPS from ₹14.2 to ₹11.1. Q1FY27 was worse: EBITDA ₹294 cr (−42% y/y), profit to owners ₹240 cr (−44%).` },
    { pair: [
      { type: 'column', title: 'EBITDA: peaked in FY24, down 21% since', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹1,985 cr in FY24, ₹1,550 cr in FY26', unit: 'Net profit to owners (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue more than tripled since FY21 (mostly gas prices)', unit: 'Revenue from operations, net of excise (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 30% in FY21, 12% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct0' }], labels: 'all', min: 0, source: SRC.co + '. Margins move with gas costs (a pass-through); EBITDA per scm is the better measure.' },
    ] },
    { callout: '**Our view:** IGL is a mature utility whose unit margin has been squeezed by policy (APM cuts) and then by a supply shock (the 2026 West Asia crisis). Volume growth of 4-6% a year cannot offset a ₹2-4/scm fall in EBITDA per scm on 3.4 bn scm. The earnings question is not demand; it is the cost of gas and how fast IGL is willing to raise CNG prices.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `Self-funded: ₹${n0(cfo)} cr of operating cash in FY21-26 paid for ₹${n0(capex)} cr of capex and ₹${n0(divs)} cr of dividends`,
  blocks: [
    { p: `Over FY21-26 IGL generated ₹${n0(cfo)} cr of operating cash, spent ₹${n0(capex)} cr on fixed assets (Screener cash-flow basis; the company's own FY26 figure is ₹1,120 cr) and paid ₹${n0(divs)} cr of dividends, and still added to its cash. It has no debt to speak of. Return on capital employed fell from ${roce[roce.length - 6]}% (FY21) to ${roce[roce.length - 1]}% (FY26) and return on equity to ~14%: unit margins fell, and a growing pile of cash (~37% of equity) earns 6-7%. Capex is now rising to ₹1,800-2,000 cr a year (FY27 guidance), including ₹500-600 cr for 'diversification' such as a 500 MWp solar plant with Rajasthan's power utility (~₹450 cr of equity).` },
    { pair: [
      { type: 'column', title: 'Operating cash has covered capex every year', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: `ROCE: ${roce[roce.length - 6]}% in FY21, ${roce[roce.length - 1]}% in FY26`, unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: roce, fmt: 'pct0' }], labels: 'all', min: 0, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, Screener cash-flow basis)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(sum('cfo', 'FY21', 'FY23')), n0(sum('cfo', 'FY24', 'FY26')), n0(cfo)],
      ['Capex (fixed assets purchased)', n0(sum('capex', 'FY21', 'FY23')), n0(sum('capex', 'FY24', 'FY26')), n0(capex)],
      ['Dividends paid', n0(sum('dividendsPaid', 'FY21', 'FY23')), n0(sum('dividendsPaid', 'FY24', 'FY26')), n0(divs)],
      { hl: true, cells: ['**Left over**', `**${n0(sum('cfo', 'FY21', 'FY23') - sum('capex', 'FY21', 'FY23') - sum('dividendsPaid', 'FY21', 'FY23'))}**`, `**${n0(sum('cfo', 'FY24', 'FY26') - sum('capex', 'FY24', 'FY26') - sum('dividendsPaid', 'FY24', 'FY26'))}**`, `**${n0(cfo - capex - divs)}**`] },
      ['Memo: cash, deposits and debt funds at Mar-26', '', '', '4,310'],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 balance sheet' } },
    { callout: '**The capital question:** the core CGD business needs ~₹1,200-1,500 cr a year and funds it easily. The risk is the rest: a PSU-promoted company with ₹4,300 cr of cash and falling unit margins is being pushed into solar, biogas and "business development" capex where it has no edge. A higher payout would earn more for shareholders than a 500 MWp solar JV.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash ₹4,200 cr (~₹30 a share) plus associates at book: one of the strongest balance sheets in Indian utilities',
  blocks: [
    { p: 'At Mar-2026 IGL had ₹169 cr of cash, ₹2,757 cr of bank deposits and ₹1,384 cr of debt mutual funds (₹4,310 cr, ~₹31 a share) against ₹27 cr of borrowings and ₹71 cr of leases. It also holds its 50% stakes in MNGL and CUGL at ₹1,791 cr (equity method). Customers\' security deposits and capex creditors (₹2,701 cr in other current financial liabilities) fund the network, which is why working capital is strongly negative. The engine\'s "net treasury" (cash + investments − borrowings, ₹6,003 cr) includes the associates at book: we label it accordingly. The company is rated AAA (CARE).' },
    { pair: [
      { type: 'line', title: 'Receivable days ~21, payable days ~32 (FY26)', unit: 'Days', x: RL, series: [{ name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments keep growing', unit: 'Cash + investments (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash & bank', ref: 'A.cash', fmt: 'num' }, { name: 'Investments (funds + associates)', ref: 'A.investments', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', cell('netWorth', 'FY22'), cell('netWorth', 'FY24'), cell('netWorth', 'FY25'), cell('netWorth', 'FY26')],
      ['Borrowings incl. leases', cell('borrowings', 'FY22'), cell('borrowings', 'FY24'), cell('borrowings', 'FY25'), cell('borrowings', 'FY26')],
      ['Cash and bank balances', cell('cash', 'FY22'), cell('cash', 'FY24'), cell('cash', 'FY25'), cell('cash', 'FY26')],
      ['Investments (debt funds + associates at book)', cell('investments', 'FY22'), cell('investments', 'FY24'), cell('investments', 'FY25'), cell('investments', 'FY26')],
      ['Net fixed assets', cell('fixedAssets', 'FY22'), cell('fixedAssets', 'FY24'), cell('fixedAssets', 'FY25'), cell('fixedAssets', 'FY26')],
      ['Capital work in progress', cell('cwip', 'FY22'), cell('cwip', 'FY24'), cell('cwip', 'FY25'), cell('cwip', 'FY26')],
      ['Other liabilities (deposits, creditors, deferred tax)', cell('otherLiab', 'FY22'), cell('otherLiab', 'FY24'), cell('otherLiab', 'FY25'), cell('otherLiab', 'FY26')],
    ], source: SRC.co + '; AR FY26 consolidated balance sheet.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: GAIL and BPCL 22.5% each; foreign funds sold, mutual funds bought in Q1FY27',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs fell to 10.2% in Jun-26; DIIs rose to 30%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 45%, unchanged', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 30, max: 50, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY16–FY29E', rows: [
      { key: 'sales', name: 'Revenue (net of excise on CNG)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. associates)', flag: { type: 'pct', th: 25 } },
      { key: 'interest', name: 'Interest' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 15 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. associates)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./IGL.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'IGL.research.js')) ? require('./IGL.research') : null;
  const report = {
    symbol: 'IGL', listing: 'NSE: IGL · BSE: 532514', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Oil, gas & consumable fuels',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
