// Authoring source for the Oracle Financial Services Software initiating-coverage report (as of 30-Sep-2026, Q1FY27
// basis). Part A (this file): chapters built on reported financials (Screener, consolidated; cover share count via
// OFSS.patch.js). Part B (OFSS.research.js + part2-4b, shared OFSS.ctx.js/ctx2.js) adds the research chapters.
// Usage: node tools/authoring/OFSS.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'OFSS', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/OFSS.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('OFSS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2019);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'OFSS.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'OFSS annual reports, Screener.in (consolidated), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const mg = l => v('ebitda', l) / v('sales', l) * 100;
const FY = C.fy26, TA = FY.incomeTaxAssetsNonCurrentRsM / 10, TL = FY.taxLitigation;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A steady compounder: revenue +9% and profit +8% a year since FY21 at a 45% margin, until one deal doubled a quarter',
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY21'))} cr in FY21 to ₹${n0(v('sales', 'FY26'))} cr in FY26, ${cagr(v('sales', 'FY21'), v('sales', 'FY26'), 5).toFixed(1)}% a year, and net profit from ₹${n0(v('pat', 'FY21'))} cr to ₹${n0(v('pat', 'FY26'))} cr, ${cagr(v('pat', 'FY21'), v('pat', 'FY26'), 5).toFixed(1)}% a year. In the five years before (FY16-21) revenue grew only ${cagr(v('sales', 'FY16'), v('sales', 'FY21'), 5).toFixed(1)}% a year. A weaker rupee did much of the work: about 91% of revenue is earned abroad and the rupee lost ~3.7% a year against the dollar over FY21-26, so constant-currency growth was nearer 5%. The margin is what sets OFSS apart: EBITDA was ${mg('FY21').toFixed(1)}% of revenue in FY21 (a pandemic low in travel and hiring), settled at 43-45% in FY23-25 and was ${mg('FY26').toFixed(1)}% in FY26 (${((v('ebitda', 'FY26') + 76.6) / v('sales', 'FY26') * 100).toFixed(1)}% before the ₹77 cr Labour Codes charge), about twice the large IT services firms'. Then Q1FY27 broke the pattern: a ~US$100 m perpetual licence sold to one US bank lifted quarterly revenue to ₹3,125 cr (+69%) and net profit to ₹1,416 cr (+121%).` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹5,000 cr to ₹7,700 cr in five years', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E (FY27E includes the ₹935 cr deal)' },
      { type: 'column', title: 'Net profit: ₹1,760 cr to ₹2,640 cr', unit: 'Net profit (₹ crore, reported)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBIT margin: 42-47%, a product company\'s economics', unit: 'EBIT margin (%), Screener basis (EBITDA − depreciation)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBIT margin', ref: 'fin.ebitMargin', fmt: 'pct' }], labels: 'all', min: 30, max: 60, source: SRC.co + '; FY27E includes the deal and severance' },
      { type: 'line', title: 'Employee cost: 44-49% of revenue', unit: 'Employee cost (% of revenue)', x: 'A.labels', from: 'FY19', series: [{ name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'all', min: 30, max: 60, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** OFSS is a mature, very profitable, slow-growing software business: high-single-digit rupee growth, mid-single-digit in constant currency, at margins services firms cannot reach. FY27 will look spectacular because of one transaction; it is a one-time monetisation of a client relationship, not a new growth rate, and the bank\'s recurring fees go with it.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: almost every rupee of profit goes back to shareholders, and 72% of it to Oracle',
  blocks: [
    { p: `OFSS needs almost no capital: capex was ₹${n0(sum('capex', 'FY22', 'FY26'))} cr over FY22-26 (${(sum('capex', 'FY22', 'FY26') / sum('sales', 'FY22', 'FY26') * 100).toFixed(1)}% of revenue) against operating cash flow of ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr. It made no acquisitions and no buybacks. Instead it paid ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr of dividends, ${Math.round(sum('dividendsPaid', 'FY22', 'FY26') / sum('cfo', 'FY22', 'FY26') * 100)}% of operating cash flow: ₹190 a share for FY22, ₹225 for FY23, ₹240 for FY24, ₹265 for FY25 and ₹400 for FY26 (two interims: ₹130 in October 2025 and ₹270 in April 2026; ${Math.round(400 / v('eps', 'FY26') * 100)}% of EPS). Cash still drifted between ₹5,100 cr and ₹6,000 cr. Oracle owns 72.4%, so most of the payout goes to the parent; FY25's ₹265 cost ₹2,303 cr and FY26's first interim ₹1,131 cr (AR FY26). The policy suits a controlling shareholder that wants cash upstream; for minorities it means a ~3.8% yield and no reinvestment story.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs dividends paid', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 35-45%, despite ₹5,500 cr of idle cash', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 60, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Dividends as % of cash from operations**', ...Y5.map(l => `**${Math.round(v('dividendsPaid', l) / v('cfo', l) * 100)}%**`), `**${Math.round(sum('dividendsPaid', 'FY22', 'FY26') / sum('cfo', 'FY22', 'FY26') * 100)}%**`] },
      ['Dividend declared for the year (₹ a share)', '190', '225', '240', '265', '400', ''],
      ['Cash and bank balances at year-end', ...Y5.map(l => n0(v('cash', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet (consolidated); AR FY23, FY25, FY26 (dividends declared)' } },
    { callout: '**What to expect:** with no acquisitions in sight and Oracle as the main beneficiary, the payout should stay near 100% of profit. The FY27 deal adds ~₹580 cr of one-off profit after tax (~₹67 a share), which may come back as a larger dividend. We assume 100% of each year\'s EPS; the dividend is outside our price-only rating rule (a ~3.8% yield on the 30-Sep price).' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Net cash ₹${n0(v('cash', 'FY26') - v('borrowings', 'FY26'))} cr, no debt, and ₹${n0(TA)} cr of tax paid and stuck in disputes`,
  blocks: [
    { p: `OFSS has no debt: Screener "borrowings" of ₹${n0(v('borrowings', 'FY26'))} cr at Mar-26 are lease liabilities. Cash and bank balances were ₹${n0(v('cash', 'FY26'))} cr (₹4,022 cr in 3-12-month deposits, ₹390 cr in money-market funds, ₹1,005 cr in current accounts, largely abroad), about 6% of market value; OFSS publishes a balance sheet only half-yearly, so Mar-26 is the latest at 30-Sep. Three items matter beyond cash. **Tax:** non-current income-tax assets of ₹${n0(TA)} cr are taxes paid in advance or under protest; disputed tax claims total ₹${n0(TL.disputedRsM / 10)} cr (₹${n0(TL.demandNetRsM / 10)} cr net of payments), including ₹2,065 cr of Indian income-tax demands for FY15-FY20 at the first appeal stage (CIT Appeals); OFSS provides only ₹${n0(TL.provisionRsM / 10)} cr and calls an outflow remote. **Receivables:** ${FY.dsoDays} days of sales at Mar-26, steady at 58-66 days for two years. **Goodwill:** ~₹609 cr from old acquisitions, unchanged.` },
    { pair: [
      { type: 'line', title: 'Debtor days: 59-76, no drift', unit: 'Days of revenue', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Cash: ₹5,100-6,000 cr for five years', unit: 'Cash and bank balances (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Lease liabilities (only "borrowings")', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Cash and bank balances', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cash.${ix(l)}|num}}`)],
      ['Net fixed assets (incl. goodwill and right-of-use)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Trade receivables', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
    ], source: SRC.co + '. Non-current income-tax assets Rs1,081 cr and disputed tax claims Rs3,268 cr at Mar-26 (AR FY26).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Oracle 72.4%, free float ~28%, foreign investors buying in 2026',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors back to ~10%; domestic funds ~9%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Oracle: 72.8% to 72.4% (ESOP dilution only)', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 70, max: 75, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (FY27E includes the ₹935 cr perpetual licence)', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis: operating income + D&A)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income (interest, FX and derivatives, tax-refund interest)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 15 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};
module.exports.statements = statements;

if (require.main === module) {
  const B = require('./OFSS.research');
  const report = {
    symbol: 'OFSS', listing: 'NSE: OFSS · BSE: 532466', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — IT Services',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
