// Authoring source for the Jyothy Labs initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener STANDALONE: the company has no subsidiaries and
// reports standalone only since Q1FY26; Screener's consolidated page is stale after Mar-2025).
// Part B (JYOTHYLAB.research.js + part2-6, shared JYOTHYLAB.ctx.js) adds the research chapters. JYOTHYLAB.val.js first syncs
// the derived multiples into assumptions.json. JYOTHYLAB.patch.js (applied by the engine) re-aligns Screener's tax and payout rows.
// Usage: node tools/authoring/JYOTHYLAB.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JYOTHYLAB', 'research');
const ROOT = path.join(__dirname, '..', '..');
// As-of guard (TCS.js pattern): after a results update moves assumptions.asOf, the 30-Sep-2026 initiation text stays frozen.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('JYOTHYLAB: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JYOTHYLAB.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const keepR = SCR.periods.map(p => /^Mar 20(1[7-9]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cagr = (k, a, z, y) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / y) - 1) * 100;
const BS = C.balanceMar26, M5 = C.margins5y, F26 = C.fy26;
const cfo = sum('cfo', 'FY22', 'FY26'), cap = sum('capex', 'FY22', 'FY26'), div = sum('dividendsPaid', 'FY22', 'FY26'), pat5 = sum('pat', 'FY22', 'FY26');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue has grown ${n1(cagr('sales', 'FY16', 'FY26', 10))}% a year for ten years; profit follows the gross margin, which moves with crude`,
  blocks: [
    { p: `Revenue grew from ₹${n0(A.sales[ix('FY16')])} cr in FY16 to ₹${n0(A.sales[ix('FY26')])} cr in FY26 (${n1(cagr('sales', 'FY16', 'FY26', 10))}% a year; ${n1(cagr('sales', 'FY21', 'FY26', 5))}% a year since FY21). Growth was 11-16% a year in FY22-FY24, when prices rose with costs, and only ${n1(A.salesGrowth[ix('FY25')])}% and ${n1(A.salesGrowth[ix('FY26')])}% in FY25 and FY26, when volume grew 6% a year but prices were cut. The EBITDA margin follows the gross margin: ${M5.grossMarginPct[1]}% gross and ${M5.ebitdaMarginPct[1]}% EBITDA in FY22 (the 2022 commodity spike), ${M5.grossMarginPct[4]}% and ${M5.ebitdaMarginPct[4]}% in FY25, ${M5.grossMarginPct[5]}% and ${M5.ebitdaMarginPct[5]}% in FY26, and 38.5% and 8.4% in Q1FY27. Net profit peaked at ₹${n0(A.pat[ix('FY25')])} cr in FY25 (EPS ₹${n1(A.eps[ix('FY25')])}) and was ₹${n0(A.pat[ix('FY26')])} cr in FY26 (EPS ₹${F26.eps}).` },
    { pair: [
      { type: 'column', title: `Revenue: ${n1(cagr('sales', 'FY21', 'FY26', 5))}% a year since FY21, 3-4% in the last two years`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Gross and EBITDA margin: FY24-25 was the peak, FY22-23 the last squeeze', unit: '% of revenue (company)', x: M5.fy, series: [{ name: 'Gross margin', values: M5.grossMarginPct, fmt: 'pct' }, { name: 'EBITDA margin', values: M5.ebitdaMarginPct, fmt: 'pct' }, { name: 'Advertising and promotion', values: M5.adPct, fmt: 'pct' }], labels: 'all', min: 0, max: 60, source: 'Company presentations, May-2022 to May-2026 (FY21-25 consolidated; FY26 standalone)' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹${n1(A.eps[ix('FY22')])} in FY22, ₹${n1(A.eps[ix('FY25')])} in FY25, ₹${F26.eps} in FY26`, unit: 'EPS (₹, standalone)', x: ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'EPS', values: ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => Math.round(A.eps[ix(y)] * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in (standalone)' },
      { type: 'line', title: 'EBITDA margin since FY17: 11% to 18%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 5, max: 20, source: SRC.co },
    ] },
    { callout: `**Our view:** this is a mid-single-digit volume grower whose profit is set by the spread between crude-linked input prices and what it can charge. The spread was at its widest in FY24-25 (gross margin ~50%) and at its narrowest in Q1FY27 (38.5%). Neither is normal. The ten-year range of EBITDA margin is ${n1(Math.min(...A.ebitdaMargin.slice(ix('FY17'))))}-${n1(Math.max(...A.ebitdaMargin.slice(ix('FY17'))))}% and the average ~${n1(A.ebitdaMargin.slice(ix('FY17')).reduce((s, x) => s + x, 0) / A.ebitdaMargin.slice(ix('FY17')).length)}%; we forecast 15.5% by FY29E.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Cash-rich and capex-light: five years of profit turned into cash, and most of it is still on the balance sheet',
  blocks: [
    { p: `Over FY22-26 Jyothy Labs earned ₹${n0(pat5)} cr of net profit and generated ₹${n0(cfo)} cr of operating cash (Screener). Capex took only ₹${n0(cap)} cr (₹${n1(F26.capex)} cr in FY26, ~2.3% of revenue) and dividends ₹${n0(div)} cr (₹3.50 a share in each of FY24, FY25 and FY26). The rest repaid the last borrowings (FY22-23) and built the treasury to ₹${n0(BS.treasury)} cr at Mar-26. Management says it is looking at acquisitions "very aggressively" but with "very stringent" filters; it looked at the TTK business in 2026 and did not take it forward (Q1FY27 call).` },
    { pair: [
      { type: 'column', title: 'Operating cash covers capex many times over', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex (cash)', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'Return on equity: 17% in FY22, 37% in FY24, 22% in FY26 (standalone)', unit: 'Return on equity and on capital employed (%)', x: RL, series: [{ name: 'ROE', values: RL.map(l => Math.round(A.roe[ix(l)] * 10) / 10), fmt: 'pct' }, { name: 'ROCE (Screener)', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'last', source: 'Screener.in; GAM calculation (ROE on average standalone equity)' },
    ] },
    { callout: `**The capital question:** ~₹${n0(BS.treasury)} cr of cash and investments (₹${n0(BS.treasury / C.profile.shares)} a share, ~15% of the market value) earns ~6% before tax while the business earns far more. On our numbers the treasury grows to {{F.treasury.0|num}} / {{F.treasury.1|num}} / {{F.treasury.2|num}} ₹ cr at FY27-29E year-ends if nothing is done with it. **Returns look higher on the standalone basis.** Until FY25 the headline accounts were consolidated and carried ~₹667 cr more goodwill from the 2011 Henkel India purchase (consolidated net worth ₹2,050 cr at Mar-25 against ₹1,383 cr standalone). The company's own chart puts FY26 ROE at 21.0%, or 26.8% excluding goodwill; our ROE figures are standalone.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `No debt: ₹${n0(BS.treasury)} cr of cash, deposits and mutual funds against ₹${n0(BS.leaseLiabilities)} cr of lease liabilities`,
  blocks: [
    { p: `At Mar-26 the company held ₹${n0(BS.investmentsMf)} cr of mutual funds, ₹${n0(BS.cash + BS.bankBalances)} cr of cash and bank balances and ₹${n0(BS.fdNonCurrent + BS.fdCurrentOther)} cr of longer fixed deposits: ₹${n0(BS.treasury)} cr in all, with no bank debt and ₹${n0(BS.leaseLiabilities)} cr of lease liabilities. The CFO put net cash at "about ₹850 crores" on 12-Aug-2026, after the ₹${n1(F26.dividendPaid)} cr final dividend. Working capital is lean: inventory ₹${n0(BS.inventories)} cr and receivables ₹${n0(BS.receivables)} cr against payables of ₹${n0(BS.payables)} cr; general trade buys largely on advance payment and distributors hold 15-20 days of stock. Goodwill is ₹${n0(BS.goodwill)} cr, of which ₹${n0(BS.goodwillHenkel)} cr relates to the Henkel India business; it was tested at 31-Mar-2026, before Henkel's notice, with no impairment.` },
    { pair: [
      { type: 'line', title: 'Working capital: inventory ~12 weeks of materials, receivables ~4-5 weeks of sales', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in (debtor days on revenue; inventory and payable days on cost of materials)' },
      { type: 'column', title: 'From ~₹480 cr of debt (FY18) to net cash', unit: 'Net debt incl. lease liabilities (₹ crore; negative = net cash)', x: 'A.labels', from: 'FY17', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Screener counts cash, bank balances and investments only; the company\'s cash position also includes fixed deposits filed under other assets (₹180 cr at Mar-26, ~₹158 cr at Mar-25, ~₹256 cr at Mar-24).' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, standalone)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: ['FY22', 'FY24', 'FY25', 'FY26'].map(ix).reduce((rows, i, j) => { [['Net worth', 'netWorth'], ['Borrowings incl. lease liabilities', 'borrowings'], ['Cash and investments (Screener)', 'cashAndInvestments'], ['Net fixed assets (incl. right-of-use and goodwill)', 'fixedAssets'], ['Inventories', 'inventories'], ['Trade receivables', 'receivables']].forEach(([n, k], r) => { rows[r] = rows[r] || [n]; rows[r][j + 1] = `{{A.${k}.${i}|num}}`; }); return rows; }, []), source: SRC.co + `. The company's own cash position: ₹85 cr net (Mar-22), ₹619 cr (Mar-24), ₹757 cr (Mar-25), ₹997 cr (Mar-26). In forecasts the model's "treasury" line is net cash after lease liabilities and starts from the company's figure.` } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founder\'s family 62.9% through trusts; institutions have been selling to the public',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions down, public up since 2024', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter holding steady at 62.9%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 75, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY16–FY29E (standalone)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 12 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 60 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 8 }, hl: true },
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
  require('./JYOTHYLAB.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'JYOTHYLAB.research.js')) ? require('./JYOTHYLAB.research') : null;
  const report = {
    symbol: 'JYOTHYLAB', listing: 'NSE: JYOTHYLAB · BSE: 532926', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer staples (home and personal care)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
