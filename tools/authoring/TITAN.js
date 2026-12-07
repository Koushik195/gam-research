// Authoring source for the Titan Company initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated) and the main writer.
// Part B (TITAN.research.js + part2-6) adds business, industry, segments, moat, quality, ownership, governance, forecasts,
// street, valuation and verdict. Usage: node tools/authoring/TITAN.js (after node src/model.js TITAN)
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TITAN', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TITAN.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const A = M.annual, ix = l => A.labels.indexOf(l);
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (k, a, z, y) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / y) - 1) * 100;
const BS = C.balanceMar26, CF = C.cashFlowFY26, FC = C.financeCostFY26;
const yrs = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue ${(A.sales[ix('FY26')] / A.sales[ix('FY21')]).toFixed(1)}x in five years, profit ${(A.pat[ix('FY26')] / A.pat[ix('FY21')]).toFixed(1)}x; the margin has stayed at 9-12%`,
  blocks: [
    { p: `Titan's revenue rose from ₹${n0(A.sales[ix('FY21')])} cr in FY21 (a Covid year) to ₹${n0(A.sales[ix('FY26')])} cr in FY26, ${cagr('sales', 'FY21', 'FY26', 5).toFixed(0)}% a year. FY26 alone was +${((A.sales[ix('FY26')] / A.sales[ix('FY25')] - 1) * 100).toFixed(0)}%, but that figure includes ₹${n0(C.fy26.bullion)} cr of bullion sold at no margin (₹${n0(C.fy26.bullionFY25)} cr in FY25); excluding bullion, income grew ${C.fy26.growthPct}% to ₹${n0(C.fy26.totalIncomeExBullion)} cr. Net profit was flat for two years (₹${n0(A.pat[ix('FY23')])} cr in FY23, ₹${n0(A.pat[ix('FY25')])} cr in FY25) while the gold price, a customs-duty cut and competition squeezed the jewellery margin, then jumped ${((A.pat[ix('FY26')] / A.pat[ix('FY25')] - 1) * 100).toFixed(0)}% in FY26 to ₹${n0(A.pat[ix('FY26')])} cr.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY26')])} cr in FY26 (incl. ₹${n0(C.fy26.bullion)} cr bullion)`, unit: 'Revenue from operations (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: flat FY23-25, then +52%', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: an 8-12% business', unit: 'EBITDA margin on revenue incl. bullion (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 15, source: SRC.co + '. FY26 is 11.0% on income excluding bullion.' },
      { type: 'column', title: 'Finance cost has risen 5x since FY22', unit: '₹ crore', x: yrs, series: [{ name: 'Finance cost', values: yrs.map(y => A.interest[ix(y)]), fmt: 'num' }, { name: 'Depreciation', values: yrs.map(y => A.dep[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: `**Our view:** this is a volume-and-trust business, not a high-margin one: about 77-80% of every rupee of sales is the cost of gold and stones. Profit grows when revenue grows faster than staff, advertising and store costs. That worked in FY26 because the gold price lifted the ticket size. The cost of carrying the stock is rising too: finance cost went from ₹${n0(A.interest[ix('FY22')])} cr in FY22 to ₹${n0(A.interest[ix('FY26')])} cr in FY26 (₹${n0(FC.borrowings)} cr on borrowings, ₹${n0(FC.goldOnLoan)} cr on gold loans, ₹${n0(FC.leases)} cr on leases).` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & returns', kicker: 'Capital allocation', title: 'High returns on equity, because banks and customers fund most of the gold',
  blocks: [
    { p: `Titan needs little fixed capital: franchise partners build most stores, and cash capex was only ₹${n0(CF.capex)} cr in FY26. The capital goes into stock. Inventory was ₹${n0(BS.inventories)} cr at March 2026, up from ₹${n0(BS.inventoriesMar25)} cr a year earlier, about 70% of total assets. Return on equity was 37% in FY26 (company presentation), helped by two things that are not operating skill: gold on loan from banks funds ₹${n0(BS.goldOnLoan)} cr of stock at 1.6-5.5% interest, and the buy-out of CaratLane's minority in FY24 cut equity. Screener's ROCE, which counts all funding, is ${SCR.rows['ROCE %'][SCR.rows['ROCE %'].length - 1]}%.` },
    { pair: [
      { type: 'line', title: 'ROCE: 19-25% since FY22', unit: 'Return on capital employed (%)', x: RL.filter(l => l >= 'FY16'), series: [{ name: 'ROCE', values: SCR.rows['ROCE %'].slice(RL.indexOf('FY16')), fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in' },
      { type: 'column', title: 'Operating cash flow swings with the gold stock', unit: 'Cash from operations (₹ crore)', x: 'fin.labels', from: 'FY18', to: 'FY26', series: [{ name: 'CFO', ref: 'fin.cfo', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'FY26 cash flow: where the money came from and went (₹ crore)', head: ['Item', 'FY26', 'Comment'], wide: [2], rows: [
      ['Cash from operations (reported)', n0(CF.cfo), `FY25: ${n0(CF.cfoFY25)}`],
      ['of which: increase in gold on loan', n0(CF.goldOnLoanIncrease), 'Counted as an operating inflow; it is bank funding of stock'],
      ['of which: increase in inventory', `(${n0(CF.inventoryIncrease)})`, 'Higher gold price and more stores'],
      { hl: true, cells: ['**Cash from operations before the gold-loan increase**', `**(${n0(CF.goldOnLoanIncrease - CF.cfo)})**`, 'Growth at a rising gold price absorbs cash'] },
      ['Capex', `(${n0(CF.capex)})`, `FY25: ₹${n0(CF.capexFY25)} cr`],
      ['Damas acquisition (net of cash acquired)', `(${n0(CF.acquisition)})`, '67% stake; a further ₹1,668 cr is due by Dec-2029'],
      ['Lease payments', `(${n0(CF.leasePayments)})`, `Sub-lease receipts from franchisees: ₹${n0(CF.subLeaseReceipts)} cr`],
      ['Dividends', `(${n0(CF.dividends)})`, `FY26 dividend ₹${C.fy26.dividendPerShare} a share (₹${n0(C.fy26.dividendCr)} cr), about 26% of profit`],
    ], source: 'Annual Report FY26, consolidated cash flow statement' } },
    { callout: '**So what:** Titan is self-funding only when gold is stable. In a year like FY26 the business needs bank money (gold loans +₹7,304 cr) to grow. That is normal for a jeweller and Titan borrows at the best rates in the trade, but it means reported operating cash flow is not free cash.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & gold', kicker: 'Balance sheet', title: `₹${n0(BS.inventories)} cr of stock, funded by gold loans, short-term debt and customers`,
  blocks: [
    { p: `Screener shows borrowings of ₹${n0(A.borrowings[ix('FY26')])} cr at March 2026. That is three different things: gold on loan ₹${n0(BS.goldOnLoan)} cr, lease liabilities ₹${n0(BS.leaseLiabilities)} cr and financial debt ₹${n0(BS.borrowingsLong + BS.borrowingsShort)} cr (mostly short-term loans of 7-90 days at 4.3-7.5%). Against this Titan held ₹${n0(BS.cash + BS.otherBank + BS.currentInvestments + BS.nonCurrentInvestments)} cr of cash, deposits and investments.` },
    { exhibit: { type: 'table', title: 'Debt and cash at March 2026 (₹ crore)', head: ['Item', 'Mar-25', 'Mar-26', 'How we treat it'], wide: [3], rows: [
      ['Gold on loan', n0(BS.goldOnLoanMar25), n0(BS.goldOnLoan), 'Working-capital funding: repaid in gold in 180-270 days; the stock itself hedges the gold price. Not in net debt (same as our Kalyan Jewellers model)'],
      ['Financial borrowings', n0(10286), n0(BS.borrowingsLong + BS.borrowingsShort), 'Debt'],
      ['Lease liabilities', n0(2681), n0(BS.leaseLiabilities), 'Debt; rent is below EBITDA under Ind AS 116'],
      ['Cash, deposits and investments', n0(407 + 1177 + 1337 + 651), n0(BS.cash + BS.otherBank + BS.currentInvestments + BS.nonCurrentInvestments), 'Netted against debt'],
      { hl: true, cells: ['**Net debt incl. leases**', '', `**${n0(BS.borrowingsLong + BS.borrowingsShort + BS.leaseLiabilities - BS.cash - BS.otherBank - BS.currentInvestments - BS.nonCurrentInvestments)}**`, 'Used in the EV/EBITDA and DCF cross-checks'] },
      ['Memo: Damas put liability', '–', n0(BS.damasPutLiability), 'For the remaining 33%, payable by Dec-2029; sits in other liabilities, not in our net debt (about ₹19 a share)'],
    ], source: 'Q4FY26 presentation (balance sheet); Annual Report FY26 notes 17 and 40' } },
    { pair: [
      { type: 'line', title: 'Inventory days: ~220, up from ~175 in FY24', unit: 'Inventory days', x: RL.filter(l => l >= 'FY16'), series: [{ name: 'Inventory days', values: SCR.rows['Inventory Days'].slice(RL.indexOf('FY16')), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings incl. gold on loan and leases', unit: '₹ crore (Screener basis)', x: 'A.labels', from: 'FY18', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**How gold on loan works.** A bank lends Titan gold, not rupees. Titan sells jewellery made from it and fixes the price of the borrowed gold at about the same time, so a move in the gold price does not hit the margin on that stock. The interest (1.6-5.5%) is far below rupee borrowing costs. The risks are availability (import licences, bank lines) and the accounting gaps that arise when domestic and international gold prices diverge, as in Q1FY27.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: a Tata and Tamil Nadu government joint venture; foreign investors have been selling to domestic funds',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs down, DIIs up since 2024', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters hold 52.9%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY18–FY29E', rows: [
      { key: 'sales', name: 'Revenue (incl. bullion)', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue (incl. bullion)', yoy: true, flag: { type: 'pct', th: 40 }, hl: true },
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
  require('./TITAN.val').syncAll();
  const B = fs.existsSync(path.join(__dirname, 'TITAN.research.js')) ? require('./TITAN.research') : null;
  const report = {
    symbol: 'TITAN', listing: 'NSE: TITAN · BSE: 500114', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer durables (jewellery)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
