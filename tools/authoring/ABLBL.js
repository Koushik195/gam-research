// Authoring source for the Aditya Birla Lifestyle Brands (ABLBL) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, STANDALONE; two audited years, FY25-FY26, since the
// business was demerged from ABFRL with an appointed date of 1-Apr-2024). Part B (ABLBL.research.js + part2-6, shared
// ABLBL.ctx.js) adds the research chapters. ABLBL.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/ABLBL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ABLBL', 'research');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ABLBL.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const D = JSON.parse(fs.readFileSync(path.join(RD, 'deep.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const SRC = { co: 'AR FY26 and FY25, Screener.in (standalone), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const BS = C.balanceMar26, B25 = C.balanceMar25, CF = C.cashflow, RH = D.industry.revenueHistory;
const fcfL = y => CF[y].cfo - CF[y].capex - CF[y].leasePrincipal - CF[y].leaseInterest - CF[y].interestPaid;
const ndInc = (bs) => bs.bankDebt + bs.leaseTotal - bs.cash - (bs.currentInvestments || 0);
const HS = D.street.brokers.find(s => s.broker.startsWith('HDFC') && !s.pre);
const RHY =['FY10', 'FY13', 'FY16', 'FY19', 'FY20', 'FY23', 'FY24', 'FY25', 'FY26'];
const cagrRH = (a, z, y) => (Math.pow(RH[z] / RH[a], 1 / y) - 1) * 100;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Two audited years: revenue +${n1((A.sales[1] / A.sales[0] - 1) * 100)}% to ₹${n0(A.sales[1])} cr, EBITDA margin ~16%, profit thin because leases, depreciation and interest eat most of the EBITDA`,
  blocks: [
    { p: `ABLBL has audited accounts only for FY25 (the demerged Madura Fashion & Lifestyle business from the appointed date, 1-Apr-2024) and FY26. On the standalone basis our model uses, revenue rose from ₹${n0(A.sales[0])} cr to ₹${n0(A.sales[1])} cr (+${n1((A.sales[1] / A.sales[0] - 1) * 100)}%) and EBITDA (after Ind AS 116, before other income) from ₹${n0(A.ebitda[0])} cr to ₹${n0(A.ebitda[1])} cr, a ${n1(A.ebitdaMargin[0])}% and ${n1(A.ebitdaMargin[1])}% margin. Of FY26 EBITDA, ₹${n0(A.dep[1])} cr went in depreciation (₹${n0(C.depFY26.rou)} cr of it on leased stores) and ₹${n0(C.financeCostFY26.total)} cr in finance cost (₹${n0(C.financeCostFY26.leases)} cr lease interest). Profit before exceptional items was ₹${n0(C.fy26.standalone.pbtBeforeExceptional)} cr; after the ₹${n0(-C.fy26.standalone.exceptional)} cr Labour Code charge, net profit was ₹${n0(A.pat[1])} cr (EPS ₹${C.fy26.standalone.eps}). FY25 carried a ₹${n0(-C.fy25.standalone.exceptional)} cr write-down on closing Forever 21 (net profit ₹${n0(A.pat[0])} cr).` },
    { p: `Before FY25 there are no audited carved-out accounts; the company's own chart of the business's revenue shows ₹${n0(RH.FY10)} cr in FY10, ₹${n0(RH.FY20)} cr in FY20 and ₹${n0(RH.FY24)} cr in FY24: ${n1(cagrRH('FY10', 'FY20', 10))}% a year in FY10-20 but only ${n1(cagrRH('FY20', 'FY24', 4))}% a year over FY20-24 (Covid, then a long slowdown in formal menswear) and +${n1((RH.FY25 / RH.FY24 - 1) * 100)}% in FY25. We show those figures for context only; they are not in the model.` },
    { pair: [
      { type: 'column', title: `Revenue: ${n1(cagrRH('FY10', 'FY20', 10))}% a year to FY20, ${n1(cagrRH('FY20', 'FY24', 4))}% a year in FY20-24, +7% in FY26`, unit: 'Revenue (₹ crore)', x: RHY, series: [{ name: 'Revenue', values: RHY.map(y => RH[y]), fmt: 'num' }], labels: 'all', source: 'AR FY26 p.90 (company chart; Madura Fashion & Lifestyle perimeter before FY25, consolidated FY25-26)' },
      { type: 'column', title: 'Where FY26 EBITDA went (standalone, ₹ crore)', unit: '₹ crore', x: ['EBITDA', 'Depreciation', 'Finance cost', 'Other income', 'Exceptional', 'Tax', 'Net profit'], series: [{ name: 'FY26', values: [A.ebitda[1], -C.fy26.standalone.dep, -C.fy26.standalone.financeCost, C.fy26.standalone.otherIncome, C.fy26.standalone.exceptional, -C.fy26.standalone.tax, C.fy26.standalone.pat].map(v => Math.round(v)), fmt: 'num' }], labels: 'all', source: 'AR FY26 standalone P&L; Screener.in EBITDA (revenue less operating costs)' },
    ] },
    { callout: `**Our view:** the EBITDA margin looks healthy for apparel, but it is after Ind AS 116 moved ~₹${n0(C.leasesFY26.leasePayments)} cr of store rent out of operating costs. On a pre-Ind AS basis (rent deducted), the street's yardstick, EBITDA is roughly half as large: HSIE's table shows FY26 pre-Ind AS EBITDA of ₹${n0(HS.estimates.preIndAsEbitdaFY26Mn / 10)} cr (${n1(HS.estimates.preIndAsEbitdaFY26Mn / HS.estimates.revenueFY26Mn * 100)}% of consolidated revenue) and ₹${n0(HS.estimates.preIndAsEbitdaMn[0] / 10)} cr for FY27E. That is why the P/E looks high and why every rupee of margin gain matters so much to profit.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: `Cash after leases is thin: ~₹${n0(fcfL('FY26'))} cr in FY26 (₹${n0(fcfL('FY25'))} cr in FY25) after capex, lease payments and interest`,
  blocks: [
    { p: `Operating cash flow was ₹${n0(CF.FY26.cfo)} cr in FY26 (₹${n0(CF.FY25.cfo)} cr in FY25), but under Ind AS 116 it is before store rent. In FY26 ABLBL spent ₹${n0(CF.FY26.capex)} cr on capex, paid ₹${n0(CF.FY26.leasePrincipal)} cr of lease principal and ₹${n0(CF.FY26.leaseInterest)} cr of lease interest, and ₹${n0(CF.FY26.interestPaid)} cr of other interest, leaving ~₹${n0(fcfL('FY26'))} cr. It also signed ₹${n0(C.leasesFY26.rouAdditions)} cr of new leases (₹${n0(C.leasesFY26.rouAdditionsFY25)} cr in FY25) for ~300 openings and renewals: future rent that is a form of capex. Bank debt fell from ₹${n0(B25.bankDebt)} cr to ₹${n0(BS.bankDebt)} cr; the first dividend (₹${C.dividend.fy26PerShare} a share, ₹${n1(C.dividend.total)} cr) was paid in FY27.` },
    { exhibit: { type: 'table', title: 'Cash after leases (₹ crore, standalone)', head: ['', 'FY25', 'FY26'], rows: [
      ['Cash from operations (before lease payments)', n1(CF.FY25.cfo), n1(CF.FY26.cfo)],
      ['Capex (cash)', n1(-CF.FY25.capex), n1(-CF.FY26.capex)],
      ['Lease principal + interest', n1(-CF.FY25.leasePrincipal - CF.FY25.leaseInterest), n1(-CF.FY26.leasePrincipal - CF.FY26.leaseInterest)],
      ['Other interest paid', n1(-CF.FY25.interestPaid), n1(-CF.FY26.interestPaid)],
      { hl: true, cells: ['**Free cash after leases and interest**', `**${n1(fcfL('FY25'))}**`, `**${n1(fcfL('FY26'))}**`] },
      ['Memo: new right-of-use (lease) assets', n1(C.leasesFY26.rouAdditionsFY25), n1(C.leasesFY26.rouAdditions)],
      ['Memo: bank debt at year-end', n1(B25.bankDebt), n1(BS.bankDebt)],
    ], source: 'AR FY26 standalone statement of cash flows and note 4' } },
    { callout: `**The capital question:** management says cash flow 'should make company debt-free in the next three years' and plans to pay 15-25% of profit as dividends. With ~₹${n0(fcfL('FY26'))} cr of free cash after leases in FY26, that needs a working-capital release (promised for FY27) and margin gains. We model ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E on a small equity base (₹${n0(BS.equity)} cr at Mar-26, after ₹${n0(BS.goodwill)} cr of goodwill and ₹${n0(BS.intangibles)} cr of brands and other intangibles).` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Net debt incl. leases ₹${n0(ndInc(BS))} cr at Mar-26 (bank debt ₹${n0(BS.bankDebt)} cr, leases ₹${n0(BS.leaseTotal)} cr); inventory is the swing item`,
  blocks: [
    { p: `At Mar-26 (standalone) ABLBL owed ₹${n0(BS.bankDebt)} cr to banks and debt markets (₹${n0(B25.bankDebt)} cr a year earlier) and ₹${n0(BS.leaseTotal)} cr on store leases, and held ₹${n0(BS.cash)} cr of cash: net debt ₹${n0(BS.bankDebt - BS.cash)} cr before leases (company consolidated figure ₹${n0(BS.netDebtExLeasesCo)} cr) and ₹${n0(ndInc(BS))} cr including them. Inventory was ₹${n0(BS.inventories)} cr (up from ₹${n0(2107.52)} cr: management pre-produced core products to use new factory capacity) and receivables ₹${n0(BS.receivables)} cr (down from ₹${n0(1325.48)} cr), against trade payables of ₹${n0(BS.tradePayables)} cr. Equity was only ₹${n0(BS.equity)} cr against ₹${n0(BS.goodwill + BS.intangibles)} cr of goodwill and intangibles, so book value says little about this business. Screener counts the ₹${n0(BS.investmentSubsidiary)} cr investment in the subsidiary as an investment, so the engine's net debt (₹${n0(A.borrowings[1] - A.cash[1] - A.investments[1])} cr) is ₹55 cr lower than ours; we use the engine's figure in the valuation (₹0.45 a share).` },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, standalone)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.0|num}}', '{{A.netWorth.1|num}}'],
      ['Borrowings incl. lease liabilities (Screener)', '{{A.borrowings.0|num}}', '{{A.borrowings.1|num}}'],
      ['of which lease liabilities', n0(B25.leaseTotal), n0(BS.leaseTotal)],
      ['Cash and investments (Screener)', '{{A.cashAndInvestments.0|num}}', '{{A.cashAndInvestments.1|num}}'],
      ['Net fixed assets (incl. right-of-use, goodwill, brands)', '{{A.fixedAssets.0|num}}', '{{A.fixedAssets.1|num}}'],
      ['Inventories', n0(2107.52), n0(BS.inventories)],
      ['Trade receivables', n0(1325.48), n0(BS.receivables)],
    ], source: SRC.co + '. In forecasts the model\'s "treasury" line is cash and investments less all borrowings incl. leases; new leases are in capex, so it tracks net debt incl. leases.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Birla group 46.6%; foreign funds halved, domestic funds doubled in the first year',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors out, domestic institutions in since listing', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter holding 46.6%, unchanged since listing', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 30, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY25–FY29E (standalone)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 100 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 60 } },
      { key: 'interest', name: 'Finance cost', fn: "i < g('A.labels').length ? g('A.interest')[i] : g('F.interest')[i - g('A.labels').length]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ], source: SRC.co } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ], source: 'Company, Screener.in (standalone quarterly results), GAM Research' } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./ABLBL.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'ABLBL.research.js')) ? require('./ABLBL.research') : null;
  const report = {
    symbol: 'ABLBL', listing: 'NSE: ABLBL · BSE: 544403', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer services (retail)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
