// Authoring source for the Bikaji Foods International initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated; FY15-19 standalone, before subsidiaries).
// Part B (BIKAJI.research.js + part2-6, shared BIKAJI.ctx.js) adds the research chapters. BIKAJI.val.js first syncs the derived
// multiples into assumptions.json. BIKAJI.patch.js (applied by the engine) puts owners' profit in place of group profit.
// Usage: node tools/authoring/BIKAJI.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BIKAJI', 'research');
const ROOT = path.join(__dirname, '..', '..');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BIKAJI.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const keepR = SCR.periods.map(p => /^Mar 20(1[7-9]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated from FY20; FY15-19 standalone), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cagr = (k, a, z, y) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / y) - 1) * 100;
const BS = C.balanceMar26, H5 = C.history5y, PLI = C.pli, F26 = C.fy26;
const cfo = sum('cfo', 'FY22', 'FY26'), cap = sum('capex', 'FY22', 'FY26'), div = sum('dividendsPaid', 'FY22', 'FY26');
const pliPct = y => PLI.byYear[y] / A.sales[ix(y)] * 100;
const debt = BS.borrowingsCurrent + BS.borrowingsNonCurrent;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue up ${n1(cagr('sales', 'FY21', 'FY26', 5))}% a year since FY21 to ₹${n0(A.sales[ix('FY26')])} cr; profit is lumpy because raw materials and a government incentive swing the margin`,
  blocks: [
    { p: `Revenue grew from ₹${n0(A.sales[ix('FY21')])} cr in FY21 to ₹${n0(A.sales[ix('FY26')])} cr in FY26 (${n1(cagr('sales', 'FY21', 'FY26', 5))}% a year; ${n1(cagr('sales', 'FY23', 'FY26', 3))}% a year since the Nov-2022 listing), about two-thirds from volume (FY26 volume +9.5%, revenue +14.4%) and the rest from price, mix and acquisitions (The Hazelnut Factory stores from Oct-2024). The EBITDA margin is the swing factor. It fell to ${n1(A.ebitdaMargin[ix('FY22')])}% in FY22 when raw-material costs rose (company gross margin ${H5.grossMarginPct[0]}%), jumped to ${n1(A.ebitdaMargin[ix('FY24')])}% in FY24 when they eased and the production-linked incentive (PLI) was ₹${n1(PLI.byYear.FY24)} cr (${n1(pliPct('FY24'))}% of revenue), then settled at ${n1(A.ebitdaMargin[ix('FY26')])}% in FY26 (PLI ₹${n1(PLI.byYear.FY26)} cr, ${n1(pliPct('FY26'))}% of revenue). Net profit to shareholders was ₹${n0(A.pat[ix('FY24')])} cr in FY24, ₹${n0(A.pat[ix('FY25')])} cr in FY25 and ₹${n0(A.pat[ix('FY26')])} cr in FY26 (EPS ₹${n1(A.eps[ix('FY26')])}); FY26 includes a ₹${n1(-F26.exceptional)} cr exceptional loss from a fire at a contract manufacturer.` },
    { pair: [
      { type: 'column', title: `Revenue: ${n1(cagr('sales', 'FY21', 'FY26', 5))}% a year since FY21`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: commodity cycle plus PLI', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 5, max: 20, source: SRC.co + '. Includes PLI (₹93 cr FY24, ₹60 cr FY25, ₹51 cr FY26).' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹10.6 in FY24, ₹8.0 in FY25, ₹10.3 in FY26', unit: 'EPS (₹)', x: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'EPS', values: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => Math.round(A.eps[ix(y)] * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in (consolidated; owners\' share)' },
      { type: 'line', title: 'Gross margin (company): 27% in FY22, 35% in FY24 and FY26', unit: '% of revenue', x: H5.fy, series: [{ name: 'Gross margin', values: H5.grossMarginPct, fmt: 'pct' }, { name: 'EBITDA margin', values: H5.ebitdaMarginPct, fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: 'AR FY26 key-metrics pages (company figures; FY25 restated for the Vindhyawasini merger)' },
    ] },
    { callout: `**Our view:** Bikaji has compounded volume at high single digits and revenue in the mid-teens for five years, which is fast for Indian food. Its margins are those of a commodity processor (gross margin ~35%): raw materials and bought-in goods are ~65% of revenue, and price rises follow cost rises with a lag, as in FY22-23. And ~1.7% of FY26 revenue (all of it EBITDA) is a PLI incentive that ends after FY27. Profit growth from here depends on mix (western snacks, sweets, exports, stores) and on scale lifting the margin enough to absorb the end of PLI.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Self-funded growth: operating cash has paid for capex, acquisitions and a small dividend',
  blocks: [
    { p: `Over FY22-26 Bikaji generated ₹${n0(cfo)} cr of operating cash (Screener) and spent ₹${n0(cap)} cr on capex (new lines, plants and an automated warehouse) plus ~₹175 cr on stakes in Ariba Foods (₹60 cr), The Hazelnut Factory (₹101 cr) and the rest of Petunt (₹15 cr) (company filings). Dividends took only ₹${n0(div)} cr (₹1.25 a share for FY26, ~12% of profit). Capacity of 3.25 lakh tonnes is ~48% used, so management guides to lower capex (~₹100 cr in FY27, mainly a sweets plant at Bikaner) while volumes grow into the plants.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: free cash positive since FY23', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex (cash)', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROE 15-17% outside the FY24 peak', unit: 'Return on equity and on capital employed (%)', x: RL, series: [{ name: 'ROE', values: RL.map(l => Math.round(A.roe[ix(l)] * 10) / 10), fmt: 'pct' }, { name: 'ROCE (Screener)', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'last', source: 'Screener.in; GAM calculation (ROE on average equity)' },
    ] },
    { callout: '**The capital question:** with net cash, falling capex needs and a 12% payout, cash will build (our model: treasury {{F.treasury.0|num}} / {{F.treasury.1|num}} / {{F.treasury.2|num}} ₹ cr at FY27-29E year-ends). Management\'s choice so far has been small acquisitions (snack brands, frozen food, a sweets retailer, a Nepal JV) rather than higher dividends. Each deal is small, but together they add minority interests, a put option and related-party complexity to what was a simple business (see Governance).' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Net cash: ₹${n0(BS.grossTreasury)} cr of cash, deposits and investments against ₹${n0(debt)} cr of bank debt and ₹${n0(BS.leaseLiabilities)} cr of leases`,
  blocks: [
    { p: `At Mar-26 the group held ₹${n0(BS.grossTreasury)} cr of cash, bank deposits (incl. ₹${n0(BS.marginMoneyInOtherBank + BS.marginNonCurrent + BS.marginCurrentOther)} cr of margin money against borrowings and guarantees) and investments, and owed ₹${n0(debt)} cr of bank borrowings (mostly working-capital loans) and ₹${n0(BS.leaseLiabilities)} cr of lease liabilities (mostly The Hazelnut Factory's stores): net cash of ~₹${n0(BS.netCashAfterLeases)} cr after leases. It also carries a ₹${n1(BS.putOptionLiability)} cr liability for the put option it wrote on a further 15% of Ariba Foods, and has lent ₹${n1(BS.loansToBodyCorporates)} cr to contract manufacturers at ${BS.loanRatePct}%. Working capital is lean for a food company: inventory ₹${n0(BS.inventories)} cr and receivables ₹${n0(BS.receivables)} cr (13-14 days of revenue each) against payables of ₹${n0(BS.payables)} cr.` },
    { pair: [
      { type: 'line', title: 'Working capital: ~2 weeks of inventory and of receivables', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in (debtor days on revenue; inventory and payable days on cost of materials)' },
      { type: 'column', title: 'Net cash since FY24 (Screener basis)', unit: 'Net debt incl. lease liabilities (₹ crore; negative = net cash)', x: 'A.labels', from: 'FY18', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Screener counts only cash, bank balances and investments; the company\'s figure also includes non-current deposits and accrued interest.' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (incl. minority interests)', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. lease liabilities', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments (Screener)', '{{A.cashAndInvestments.7|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      ['Net fixed assets (incl. right-of-use and goodwill)', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Inventories', '{{A.inventories.7|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.7|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
    ], source: SRC.co + `. Owners' equity at Mar-26 was ₹${n0(BS.equityOwners)} cr and minority interests ₹${n0(BS.nci)} cr (AR FY26). In forecasts the model's "treasury" line adds ₹103 cr of deposits Screener leaves out, so it starts from the company's gross figure less borrowings.` } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Agarwal family 73.9%; domestic funds up, foreign investors down',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up from 12% to 17.5%; foreign investors down to 4.6%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter holding ~74-75% since listing; 1% sold in Aug-2025', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 90, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY16–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (incl. PLI)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 60 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./BIKAJI.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'BIKAJI.research.js')) ? require('./BIKAJI.research') : null;
  const report = {
    symbol: 'BIKAJI', listing: 'NSE: BIKAJI · BSE: 543653', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer staples (packaged foods)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
