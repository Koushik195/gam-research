// Authoring source for the Cello World initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated from FY21, the first consolidated year; the
// FY19-20 standalone stub years are dropped by CELLO.patch.js). Part B (CELLO.research.js + part2-6, shared CELLO.ctx.js) adds the
// research chapters. CELLO.val.js first syncs the derived multiples into assumptions.json. CELLO.patch.js (applied by the engine)
// puts FY25-26 on the company's restated post-scheme basis (22.55 cr shares) and earlier periods on owners' profit.
// Usage: node tools/authoring/CELLO.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CELLO', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CELLO.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SGA = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).annual;
const A = M.annual, ix = l => A.labels.indexOf(l);
const keepR = SCR.periods.map(p => /^Mar 20(2[1-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated from FY21; FY25-26 restated for the Wim Plast scheme), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cagr = (k, a, z, y) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / y) - 1) * 100;
const cfo = sum('cfo', 'FY22', 'FY26'), cap = sum('capex', 'FY22', 'FY26');
const netCash = (A.cash[ix('FY26')] || 0) + (A.investments[ix('FY26')] || 0) - (A.borrowings[ix('FY26')] || 0);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue up ${n1(cagr('sales', 'FY21', 'FY26', 5))}% a year since FY21, but only ${n1(cagr('sales', 'FY24', 'FY26', 2))}% a year since listing; the EBITDA margin fell from 25% to 20%`,
  blocks: [
    { p: `Revenue doubled from ₹${n0(A.sales[ix('FY21')])} cr in FY21 to ₹${n0(A.sales[ix('FY24')])} cr in FY24 (the post-Covid boom in bottles, lunch boxes and casseroles, plus writing instruments built from scratch under Unomax). Since the Nov-2023 listing growth has slowed to ${n1(cagr('sales', 'FY24', 'FY26', 2))}% a year: consumerware kept growing ~10% a year, but writing instruments fell in FY25 and furniture went nowhere. FY26 revenue of ₹${n0(A.sales[ix('FY26')])} cr (+${n1(A.salesGrowth[ix('FY26')])}%) was helped by the Cello pen brand from Q4. The EBITDA margin (excluding other income) fell from ${n1(A.ebitdaMargin[ix('FY24')])}% in FY24 to ${n1(A.ebitdaMargin[ix('FY26')])}% in FY26 as two new plants (Falna glass, Rajasthan steel) ran below capacity and steel bottles bought from Indian makers cost more than Chinese imports.` },
    { pair: [
      { type: 'column', title: `Revenue: ${n1(cagr('sales', 'FY21', 'FY26', 5))}% a year since FY21, single digits since FY24`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 25-27% until FY24, 20% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 30, source: SRC.co + '. Excludes other income (the company\'s own "EBITDA" includes it).' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹16.16 in FY25, ₹14.70 in FY26 (restated, post-scheme shares)', unit: 'EPS (₹)', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'EPS', values: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => Math.round(A.eps[ix(y)] * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in (owners\' share to FY24); company restated EPS on 22.55 cr shares for FY25-26 (Q1FY27 presentation)' },
      { type: 'line', title: 'Gross margin: ~50-53% for five years, 49.8% in FY26', unit: '% of revenue', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Gross margin', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => SGA.find(r => r.fy === y).grossMargin), fmt: 'pct' }], labels: 'all', min: 40, max: 60, source: 'Q1FY27 investor presentation (company figures)' },
    ] },
    { callout: `**Our view:** Cello is a well-run branded maker of everyday household goods with a gross margin near 50%, but it has not grown much since it listed. The FY26 margin fall is mostly self-inflicted and fixable (new plants still filling up), and the Cello pen brand adds growth; but price competition from Chinese glass and steel, and weak discretionary demand, are not in Cello's control. FY26 profit (₹${n0(A.pat[ix('FY26')])} cr) was below FY24's.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Heavy capex in FY24-26 and a ₹737 cr QIP have left ₹710 cr of net cash and a falling ROE',
  blocks: [
    { p: `Over FY22-26 Cello generated ₹${n0(cfo)} cr of operating cash (Screener) and spent ₹${n0(cap)} cr on capex: the Falna glassware furnace (commissioned Mar-2024), the Rajasthan steel plant, Cello pen moulds and machines, and capacity in plastics. Working capital is heavy for a consumer company (receivables ~118 days, inventory ~190 days of cost; Screener), so only ~${Math.round(sum('cfo', 'FY24', 'FY26') / sum('pat', 'FY24', 'FY26') * 100)}% of FY24-26 profit turned into operating cash. The Jul-2024 QIP (₹737 cr at ₹852) repaid ₹361 cr of loans from the promoters and their relatives and left the rest in treasury.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: free cash thin in FY24-26', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex (cash)', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE from 53% (FY22) to 17% (FY26): more capital, less profit', unit: 'Return on equity and on capital employed (%)', x: RL, series: [{ name: 'ROE', values: RL.map(l => Math.round(A.roe[ix(l)] * 10) / 10), fmt: 'pct' }, { name: 'ROCE (Screener)', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'last', source: 'Screener.in; GAM calculation (ROE on average equity). FY21-22 returns are flattered by a small pre-IPO equity base.' },
    ] },
    { callout: '**The capital question:** capex now drops to maintenance (₹90-110 cr a year in our model) and cash builds (treasury {{F.treasury.0|num}} / {{F.treasury.1|num}} / {{F.treasury.2|num}} ₹ cr at FY27-29E year-ends). Management wants acquisitions in adjacent categories and does not favour buybacks (Q1FY27 call); the dividend is ₹1.50 a share (~10% payout). Until the cash is used well, it earns ~7% and holds ROE near 12-13%.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Net cash of ₹${n0(netCash)} cr at Mar-26; ₹1,285 cr tied up in inventory and receivables`,
  blocks: [
    { p: `At Mar-26 the group held ₹${n0(A.investments[ix('FY26')])} cr of investments (mostly debt mutual funds) and ₹${n0(A.cash[ix('FY26')])} cr of cash against ₹${n0(A.borrowings[ix('FY26')])} cr of short-term borrowings and leases: ₹${n0(netCash)} cr of net cash, ~10% of the market value at the 30-Sep close. Inventory (₹535 cr) and receivables (₹750 cr) are large because Cello sells 20,000+ SKUs through 5,000+ distributors and gives general-trade credit; receivable days rose from 94 (FY23) to 118 (FY26). There is no minority interest after the Wim Plast scheme (FY25 and FY26 restated).` },
    { pair: [
      { type: 'line', title: 'Working capital: receivables ~118 days, inventory ~190 days', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in (debtor days on revenue; inventory and payable days on cost of goods)' },
      { type: 'column', title: 'From net debt to net cash after the QIP', unit: 'Net debt incl. lease liabilities (₹ crore; negative = net cash)', x: 'A.labels', from: 'FY21', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY21-24 borrowings include loans from the promoters, repaid in FY25.' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (incl. minority interests to FY24)', '{{A.netWorth.1|num}}', '{{A.netWorth.3|num}}', '{{A.netWorth.4|num}}', '{{A.netWorth.5|num}}'],
      ['Borrowings incl. lease liabilities', '{{A.borrowings.1|num}}', '{{A.borrowings.3|num}}', '{{A.borrowings.4|num}}', '{{A.borrowings.5|num}}'],
      ['Cash and investments', '{{A.cashAndInvestments.1|num}}', '{{A.cashAndInvestments.3|num}}', '{{A.cashAndInvestments.4|num}}', '{{A.cashAndInvestments.5|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.1|num}}', '{{A.fixedAssets.3|num}}', '{{A.fixedAssets.4|num}}', '{{A.fixedAssets.5|num}}'],
      ['Inventories', '{{A.inventories.1|num}}', '{{A.inventories.3|num}}', '{{A.inventories.4|num}}', '{{A.inventories.5|num}}'],
      ['Trade receivables', '{{A.receivables.1|num}}', '{{A.receivables.3|num}}', '{{A.receivables.4|num}}', '{{A.receivables.5|num}}'],
    ], source: SRC.co + '. Minority interests (Wim Plast\'s outside shareholders) were ₹185-221 cr in FY22-24; nil after the scheme. In forecasts the model\'s "treasury" line is net cash.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Rathod family 75%; pre-IPO private-equity funds still hold ~6.8%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions ~15%; foreign investors down to 3%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
      { type: 'column', title: 'Promoters 78% to 75% with the Jul-2024 QIP (new shares, not a sale)', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 90, source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (ex other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 60 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./CELLO.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'CELLO.research.js')) ? require('./CELLO.research') : null;
  const report = {
    symbol: 'CELLO', listing: 'NSE: CELLO · BSE: 544012', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer durables (housewares)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
