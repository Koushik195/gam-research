// Authoring source for the Cupid Ltd initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener STANDALONE fetch, patched by CUPID.patch.js; standalone =
// consolidated to within Rs0.1 cr; the consolidated copy is in research/screener-consolidated.json).
// Part B (CUPID.research.js + part2-6, shared CUPID.ctx.js) adds the research chapters. CUPID.val.js first syncs the derived
// multiples into assumptions.json.
// Usage: node tools/authoring/CUPID.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CUPID', 'research');
const ROOT = path.join(__dirname, '..', '..');
// As-of guard (added with the Q2FY27 results update): after the initiation the report text is frozen.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CUPID: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CUPID.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const keepR = SCR.periods.map(p => /^Mar 20(1[7-9]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (standalone, = consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cagr = (k, a, z, y) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / y) - 1) * 100;
const BS = C.balanceMar26, F26 = C.fy26, INV = C.investments;
const cfo = sum('cfo', 'FY22', 'FY26'), cap = sum('capex', 'FY22', 'FY26'), pat5 = sum('pat', 'FY22', 'FY26'), ebitda5 = sum('ebitda', 'FY22', 'FY26');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue was flat at ₹133-183 cr for six years, then doubled in FY26; the margin followed`,
  blocks: [
    { p: `Revenue was ₹${n0(A.sales[ix('FY20')])} cr in FY20 (a one-year spike),₹${n0(A.sales[ix('FY22')])} cr in FY22 and ₹${n0(A.sales[ix('FY25')])} cr in FY25: ${n1(cagr('sales', 'FY20', 'FY25', 5))}% a year over five years. FY26 then jumped ${n1(A.salesGrowth[ix('FY26')])}% to ₹${n0(F26.revenue)} cr, exports more than doubled (₹${n0(C.fy25.exports)} cr to ₹${n0(F26.exports)} cr) and the new FMCG range reached ₹${n0(C.productMix.FY26.fmcg)} cr. EBITDA margin has ranged from ${n1(Math.min(...A.ebitdaMargin.slice(ix('FY17'))))}% to ${n1(Math.max(...A.ebitdaMargin.slice(ix('FY17'))))}% since FY17 and was ${F26.ebitdaMarginPct}% in FY26 (company basis). Net profit rose from ₹${n0(A.pat[ix('FY25')])} cr to ₹${n0(F26.pat)} cr; ₹${n1(C.otherIncomeFY26.fvtplGain + C.otherIncomeFY26.fxOnInvestments)} cr of it (pre-tax) was fair-value and currency gains on investments.` },
    { pair: [
      { type: 'column', title: 'Revenue: six flat years, then a doubling', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 17% to 33% and back again more than once', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 45, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹15-41 cr for seven years, ₹108 cr in FY26', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Other income: 34% of pre-tax profit in FY25, 24% in FY26', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: `**Our view:** until FY25 this was a ₹150-180 cr tender supplier whose profit moved with order timing. FY26 is a genuine break: revenue and EBITDA nearly tripled in two years (FY24 ₹${n0(C.fy24.ebitda)} cr EBITDA, FY26 ₹${n0(F26.ebitda)} cr). But one year does not make a trend, the step-up rode a weak rupee and large tenders, and the company itself calls quarter-to-quarter results variable because of "the timing of large institutional orders" (AR FY26 MD&A).` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Cash: profit has not turned into cash for three years; the money raised went into a new plant and a retailer\'s warrants',
  blocks: [
    { p: `Over FY22-26 Cupid earned ₹${n0(pat5)} cr of net profit and ₹${n0(ebitda5)} cr of EBITDA, but generated only ₹${n0(cfo)} cr of operating cash (Screener): working capital absorbed the rest. Operating cash flow was ₹${n0(A.cfo[ix('FY24')])} cr in FY24, ₹${n0(A.cfo[ix('FY25')])} cr in FY25 and ₹${n0(A.cfo[ix('FY26')])} cr in FY26 against EBITDA of ₹${n0(A.ebitda[ix('FY24')])} / ${n0(A.ebitda[ix('FY25')])} / ${n0(A.ebitda[ix('FY26')])} cr. Capex took ₹${n0(cap)} cr. In FY24 the company raised equity through convertible warrants issued on a preferential basis (EOGM of 21-Feb-2024; financing inflow ₹${n0(A.cff[ix('FY24')])} cr). No dividend has been paid for FY24-26. In April-May 2026 ₹${n1(INV.baazar.deployedApr26 + INV.baazar.deployedMay26)} cr went into Baazar Style Retail warrants and shares (commitment ₹${n1(INV.baazar.commitment)} cr) and in July 2026 USD 5 mn into the GII Healthcare Fund.` },
    { pair: [
      { type: 'column', title: 'Operating cash lags EBITDA badly since FY24', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'EBITDA', ref: 'A.ebitda', fmt: 'num' }, { name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex (cash)', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'Return on equity: 13-21% for years, 27% in FY26', unit: 'Return on equity and on capital employed (%)', x: RL, series: [{ name: 'ROE', values: RL.map(l => Math.round(A.roe[ix(l)] * 10) / 10), fmt: 'pct' }, { name: 'ROCE (Screener)', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'last', source: 'Screener.in; GAM calculation (ROE on average equity)' },
    ] },
    { callout: `**The capital question:** a company with ₹${n0(BS.equity)} cr of net worth has committed ₹${n0(INV.baazar.commitment)} cr to warrants of a listed value-fashion retailer, to buy shelf space for its own FMCG products. It is an equity bet outside the core business; its value moves with Baazar Style's share price (a ₹${n1(Math.abs(C.q1fy27.oci))} cr fair-value loss went through other comprehensive income in Q1FY27). The rest of the commitment (~₹212 cr) is payable only if Cupid converts the remaining warrants. Our model does not include it (engine limit): converting would take the treasury close to zero by FY28E.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Net cash of ~₹${n0(BS.cash + BS.nonCurrentInvestments - BS.borrowings - BS.lease)} cr at Mar-26, but working capital is ~${Math.round((BS.inventories + BS.receivables - BS.payables) / F26.revenue * 365)} days of sales`,
  blocks: [
    { p: `At Mar-26 Cupid held ₹${n1(BS.cash)} cr of cash and bank balances and ₹${n1(BS.nonCurrentInvestments)} cr of non-current investments (the GII Healthcare Fund and strategic stakes), against borrowings of ₹${n1(BS.borrowings)} cr (₹${n1(BS.nonCurrentBorrowings)} cr long-term, ₹${n1(BS.currentBorrowings)} cr short-term) and lease liabilities of ₹${n1(BS.lease)} cr. Inventories were ₹${n1(BS.inventories)} cr (management holds more than six months of raw materials, including crude-linked inputs) and receivables ₹${n1(BS.receivables)} cr; payables ₹${n1(BS.payables)} cr. Capital commitments for Palava were ₹${n1(BS.capitalCommitments)} cr and CWIP ₹${n1(BS.cwip)} cr. The Q1FY27 deployments (₹${n1(INV.baazar.deployedApr26 + INV.baazar.deployedMay26)} cr into Baazar Style, ~₹41.7 cr into GII) came after this date.` },
    { pair: [
      { type: 'line', title: 'Working capital: inventory and receivables have ballooned since FY24', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in (debtor days on revenue; inventory and payable days on cost of materials)' },
      { type: 'column', title: 'Net cash (negative = net cash) has grown with the FY24 equity raise and FY26 profit', unit: 'Net debt (₹ crore; negative = net cash)', x: 'A.labels', from: 'FY17', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Screener counts cash, bank balances and investments (incl. strategic stakes).' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: ['FY22', 'FY24', 'FY25', 'FY26'].map(ix).reduce((rows, i, j) => { [['Net worth', 'netWorth'], ['Borrowings incl. leases', 'borrowings'], ['Cash and investments (Screener)', 'cashAndInvestments'], ['Net fixed assets', 'fixedAssets'], ['Inventories', 'inventories'], ['Trade receivables', 'receivables']].forEach(([n, k], r) => { rows[r] = rows[r] || [n]; rows[r][j + 1] = `{{A.${k}.${i}|num}}`; }); return rows; }, []), source: SRC.co + '. In forecasts the model\'s "treasury" line is net cash (cash + investments - borrowings).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 46%, institutions almost absent, retail holders up 2.4x in fifteen months',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters up, FIIs small, domestic institutions near zero', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Number of shareholders: 1.2 lakh to 3.0 lakh', unit: 'Shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY16–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 80 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./CUPID.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'CUPID.research.js')) ? require('./CUPID.research') : null;
  const report = {
    symbol: 'CUPID', listing: 'NSE: CUPID · BSE: 530843', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer staples (personal care) and healthcare consumables',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
