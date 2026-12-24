// Authoring source for the Mahanagar Gas initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated from FY23, standalone before; no
// patch: minorities are negligible and the UEPL acquisition is inside the consolidated figures from FY23). Part B
// (MGL.research.js + part2-6, shared MGL.ctx.js) adds the research chapters. MGL.val.js first syncs drivers and multiples.
// Usage: node tools/authoring/MGL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'MGL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/MGL.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('MGL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'MGL.json'), 'utf8'));
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(1[89]|2\d)/.test(p) && `${p.slice(4, 8)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const A = M.annual, ix = l => A.labels.indexOf(l), b = A.labels.length - 1;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated from FY23, standalone before; revenue net of excise duty on CNG), GAM Research' };
const cfo = sum('cfo', 'FY23', 'FY26'), capex = sum('capex', 'FY23', 'FY26'), divs = sum('dividendsPaid', 'FY23', 'FY26');
const roce = RR('ROCE %');
const cell = (k, l) => `{{A.${k}.${ix(l)}|num}}`;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 2.3x since FY22; EBITDA peaked in FY24 at ₹1,844 cr and has fallen 22% since',
  blocks: [
    { p: `Revenue (net of excise on CNG) rose from ₹${n0(A.sales[ix('FY22')])} cr in FY22 to ₹${n0(A.sales[b])} cr in FY26, about half from volume (3.00 to 4.59 mmscmd, +11% a year including the Unison GAs) and half from dearer gas passed on. Profit did not follow. EBITDA jumped to ₹${n0(A.ebitda[ix('FY24')])} cr in FY24 (₹13.5 per scm) as gas costs fell back after the 2022 price spike faster than selling prices, then fell to ₹${n0(A.ebitda[ix('FY25')])} cr and ₹${n0(A.ebitda[b])} cr (₹8.6 per scm; ₹8.0 without a one-off reversal of oil-company trade margins in Q1FY26) as cheap domestic (APM) gas for CNG was cut from Oct-2024 and the West Asia crisis raised LNG costs in Mar-2026. Depreciation doubled from ₹${n0(A.dep[ix('FY22')])} cr to ₹${n0(A.dep[b])} cr with the network. Net profit fell from ₹${n0(A.pat[ix('FY24')])} cr (FY24, EPS ₹130) to ₹${n0(A.pat[b])} cr (FY26, EPS ₹85). Q1FY27: EBITDA ₹342 cr (−32% y/y, +32% q/q), net profit ₹193 cr (−40% y/y).` },
    { pair: [
      { type: 'column', title: 'EBITDA: a FY24 windfall, then three years down', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹1,285 cr in FY24, ₹841 cr in FY26', unit: 'Net profit to owners (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue: ₹2,153 cr in the Covid year, ₹8,246 cr in FY26', unit: 'Revenue from operations, net of excise (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 43% in FY21, 17.5% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct0' }], labels: 'all', min: 0, source: SRC.co + '. Margins move with gas costs (a pass-through); EBITDA per scm is the better measure.' },
    ] },
    { callout: '**Our view:** MGL is a growing utility whose unit margin is set in Delhi (by APM allocation) and in Doha (by LNG prices), not in Mumbai. Volume growth of 7-9% a year is real and among the best of the large city gas companies, but a ₹5/scm fall in EBITDA per scm since FY24 has more than offset it. The earnings question is the cost of gas and how much of it MGL is willing to pass on.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `Self-funded so far: ₹${n0(cfo)} cr of operating cash in FY23-26 paid for ₹${n0(capex)} cr of capex and ₹${n0(divs)} cr of dividends`,
  blocks: [
    { p: `Over FY23-26 MGL generated ₹${n0(cfo)} cr of operating cash, spent ₹${n0(capex)} cr on fixed assets (Screener cash-flow basis; the company's FY26 figure is ₹1,069 cr) and paid ₹${n0(divs)} cr of dividends (₹26-30 a share a year); it also paid ₹531 cr for Unison Enviro in FY23. Return on capital employed fell from ${roce[roce.length - 3]}% in FY24 to ${roce[roce.length - 1]}% in FY26 and return on equity from 28% to 14%. The next phase is different: capex guidance for FY27 was raised on 31-Jul-2026 to ₹1,500-1,800 cr (from ~₹1,200 cr) to lay pipe while permissions are easy, against operating cash of ~₹1,100-1,200 cr and a ₹296 cr dividend. Management is "prepared to raise debt" for the first time.` },
    { pair: [
      { type: 'column', title: 'Operating cash has covered capex and dividends, just', unit: '₹ crore', x: 'A.labels', from: 'FY23', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }, { name: 'Dividends', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: `ROCE: ${roce[roce.length - 3]}% in FY24, ${roce[roce.length - 1]}% in FY26`, unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: roce, fmt: 'pct0' }], labels: 'all', min: 0, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, Screener cash-flow basis)', head: ['', 'FY23-24', 'FY25-26', 'Four years'], rows: [
      ['Cash from operations', n0(sum('cfo', 'FY23', 'FY24')), n0(sum('cfo', 'FY25', 'FY26')), n0(cfo)],
      ['Capex (fixed assets purchased)', n0(sum('capex', 'FY23', 'FY24')), n0(sum('capex', 'FY25', 'FY26')), n0(capex)],
      ['Dividends paid', n0(sum('dividendsPaid', 'FY23', 'FY24')), n0(sum('dividendsPaid', 'FY25', 'FY26')), n0(divs)],
      { hl: true, cells: ['**Left over (before the UEPL purchase)**', `**${n0(sum('cfo', 'FY23', 'FY24') - sum('capex', 'FY23', 'FY24') - sum('dividendsPaid', 'FY23', 'FY24'))}**`, `**${n0(sum('cfo', 'FY25', 'FY26') - sum('capex', 'FY25', 'FY26') - sum('dividendsPaid', 'FY25', 'FY26'))}**`, `**${n0(cfo - capex - divs)}**`] },
      ['Memo: Unison Enviro acquisition (Feb-2023)', '531', '', '531'],
      ['Memo: cash, deposits and debt funds at Mar-26', '', '', '1,150'],
    ], source: 'Screener.in cash flow (consolidated); AR FY23 (UEPL price); AR FY26 balance sheet' } },
    { callout: '**The capital question:** MGL is spending its cash pile on the core business, where it has a licence and a long runway (Thane, Raigad, the ex-UEPL GAs and 1.5 mn idle home connections), which is the right place. The worries are at the edges: the battery-cell JV is on hold, the electric three-wheeler associate has not broken even, and a 350 TPD biogas plant is next. A ₹30 dividend held flat while EPS falls means the payout drifts up to ~40% just as borrowing begins.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash ~₹930 cr (~₹94 a share) after leases; no borrowings yet',
  blocks: [
    { p: 'At Mar-2026 MGL had ₹57 cr of cash, ₹57 cr of bank deposits and ₹1,036 cr of debt mutual funds (₹1,150 cr, ~₹116 a share) and no borrowings, only ₹218 cr of lease liabilities. It also holds ₹112 cr of non-current investments, mainly its associates (3EV Industries, International Battery Company) at equity. Customers\' security deposits (₹1,110 cr) and trade payables fund the network, which is why working capital is strongly negative (−56 days). The engine\'s "net treasury" (cash + investments − leases, ₹1,039 cr) includes the associates at book: we label it accordingly. Rated ICRA AAA (stable).' },
    { pair: [
      { type: 'line', title: 'Receivable days ~20, payable days ~31 (FY26)', unit: 'Days', x: RL, series: [{ name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments: ₹1,538 cr (Mar-23) to ₹1,262 cr (Mar-26)', unit: 'Cash + investments (₹ crore)', x: 'A.labels', from: 'FY22', series: [{ name: 'Cash & bank', ref: 'A.cash', fmt: 'num' }, { name: 'Investments (funds + associates)', ref: 'A.investments', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', cell('netWorth', 'FY22'), cell('netWorth', 'FY24'), cell('netWorth', 'FY25'), cell('netWorth', 'FY26')],
      ['Lease liabilities (no borrowings)', cell('borrowings', 'FY22'), cell('borrowings', 'FY24'), cell('borrowings', 'FY25'), cell('borrowings', 'FY26')],
      ['Cash and bank balances', cell('cash', 'FY22'), cell('cash', 'FY24'), cell('cash', 'FY25'), cell('cash', 'FY26')],
      ['Investments (debt funds + associates at book)', cell('investments', 'FY22'), cell('investments', 'FY24'), cell('investments', 'FY25'), cell('investments', 'FY26')],
      ['Net fixed assets', cell('fixedAssets', 'FY22'), cell('fixedAssets', 'FY24'), cell('fixedAssets', 'FY25'), cell('fixedAssets', 'FY26')],
      ['Capital work in progress', cell('cwip', 'FY22'), cell('cwip', 'FY24'), cell('cwip', 'FY25'), cell('cwip', 'FY26')],
      ['Other liabilities (deposits, creditors, deferred tax)', cell('otherLiab', 'FY22'), cell('otherLiab', 'FY24'), cell('otherLiab', 'FY25'), cell('otherLiab', 'FY26')],
    ], source: SRC.co + '; AR FY26 consolidated balance sheet.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: GAIL 32.5%, Government of Maharashtra 10%; foreign funds 23%, domestic institutions 23%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds down from 34% (Sep-24) to 23%; domestic institutions up', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter (GAIL): 32.5%, unchanged since 2019', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 20, max: 40, source: 'BSE shareholding pattern, Screener.in' },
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
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 25 } },
      { key: 'interest', name: 'Interest (mostly leases)' },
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
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./MGL.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'MGL.research.js')) ? require('./MGL.research') : null;
  const report = {
    symbol: 'MGL', listing: 'NSE: MGL · BSE: 539957', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Oil, gas & consumable fuels',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
