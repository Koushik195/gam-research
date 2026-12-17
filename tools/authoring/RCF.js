// Authoring source for the RCF (Rashtriya Chemicals and Fertilizers) initiating-coverage report
// (as of 30-Sep-2026, Q1FY27 basis). Part A (this file): chapters built on reported financials
// (Screener, consolidated). Part B (RCF.research.js, merging RCF.part2-6.js on RCF.ctx.js) adds the
// research chapters. Usage: node tools/authoring/RCF.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'RCF', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'RCF.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8')), BS = C.balanceSheetMar26;
const A = M.annual, i = l => A.labels.indexOf(l), b = i('FY26');
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(i(a), i(z) + 1).reduce((s, v) => s + (v || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

// Where the cash went, FY17-26 (Screener cash flow)
const cf = (a, z) => ({ cfo: sumR('cfo', a, z), capex: sumR('capex', a, z), div: sumR('dividendsPaid', a, z) });
const c1 = cf('FY17', 'FY21'), c2 = cf('FY22', 'FY26'), tot = { cfo: c1.cfo + c2.cfo, capex: c1.capex + c2.capex, div: c1.div + c2.div };
const debtChange = A.borrowings[b] - A.borrowings[i('FY16')];
const negYears = A.labels.slice(i('FY15')).filter((_, k) => A.fcf[k + i('FY15')] < 0).length;
const roceMed = (a => a.sort((x, y) => x - y)[Math.floor(a.length / 2)])(SCR.rows['ROCE %'].slice(-10));
const subsidyDays = Math.round(BS.subsidyReceivable / A.sales[b] * 365);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue follows gas and nutrient prices; profit follows chemicals',
  blocks: [
    { p: `RCF's revenue was ₹${n0(A.sales[i('FY16')])} cr in FY16 and ₹${n0(A.sales[b])} cr in FY26. Most of the rise is price, not tonnes: urea revenue includes a subsidy that moves with the cost of gas, and traded fertilisers grew from under ₹1,000 cr a year to ₹5,926 cr. Revenue peaked at ₹${n0(A.sales[i('FY23')])} cr in FY23, when gas and fertiliser prices spiked after the Russia-Ukraine war. EBITDA (operating profit before other income) has swung between ₹${n0(A.ebitda[i('FY18')])} cr (FY18) and ₹${n0(A.ebitda[i('FY23')])} cr (FY23); the margin has been between ${n1(A.ebitdaMargin[i('FY24')])}% and ${n1(A.ebitdaMargin[i('FY15')])}% in twelve years. Net profit was ₹${n0(A.pat[i('FY23')])} cr at the FY23 peak, ₹${n0(A.pat[i('FY24')])} cr a year later and ₹${n0(A.pat[b])} cr in FY26.` },
    { pair: [
      { type: 'column', title: 'Revenue: doubled with prices, not volumes', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.co },
      { type: 'column', title: `EBITDA: ₹${n0(A.ebitda[i('FY23')])} cr in FY23, ₹${n0(A.ebitda[i('FY24')])} cr in FY24`, unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: a thin 3-9%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 12, source: SRC.co },
      { type: 'column', title: 'Quarterly net profit: lumpy, with a record March 2026 quarter', unit: 'Net profit (₹ crore)', x: 'Q.labels', series: [{ name: 'Net profit', ref: 'Q.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: `**So what:** revenue is a poor guide to RCF. About four-fifths of it is fertiliser sold at prices the Government sets or shapes, at a segment margin of 1-5%. The profit that moves comes from ₹1,600-3,200 cr of industrial chemicals, where the segment margin has ranged from 12% to 27% (and 42% in the June 2026 quarter). FY22-23 was a chemicals boom, FY24-25 was normal, and FY26-27 is a second, war-time spike. We value the company on what it earns after the spike.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & capital allocation', kicker: 'Capital allocation', title: `Ten years of cash: ₹${n0(tot.cfo)} cr earned, ₹${n0(tot.capex)} cr spent on plants, and the big bills are still to come`,
  blocks: [
    { p: `Over FY17-26 RCF generated ₹${n0(tot.cfo)} cr of operating cash, but in a very uneven way: FY21 alone brought in ₹${n0(A.cfo[i('FY21')])} cr when the Government cleared years of subsidy arrears, and cash from operations was negative in five of the ten years. Capex took ₹${n0(tot.capex)} cr and dividends ₹${n0(tot.div)} cr. Free cash flow was negative in ${negYears} of the last twelve years. Screener's return on capital employed has a ten-year median of ${roceMed}%, below any reasonable cost of capital (we use 10.4%); it was 21% in FY23 and 6-7% in FY24-25.` },
    { pair: [
      { type: 'column', title: 'Operating cash flow swings with subsidy payments', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: `ROCE: ${roceMed}% median, 10% in FY26`, unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY17-21', 'FY22-26', 'Ten years'], rows: [
      ['Cash from operations', n0(c1.cfo), n0(c2.cfo), n0(tot.cfo)],
      ['Capex', n0(c1.capex), n0(c2.capex), n0(tot.capex)],
      ['Free cash flow', n0(c1.cfo - c1.capex), n0(c2.cfo - c2.capex), n0(tot.cfo - tot.capex)],
      ['Dividends paid', n0(c1.div), n0(c2.div), n0(tot.div)],
      { hl: true, cells: ['**Left after capex and dividends (before interest paid and Talcher equity)**', `**${n0(c1.cfo - c1.capex - c1.div)}**`, `**${n0(c2.cfo - c2.capex - c2.div)}**`, `**${n0(tot.cfo - tot.capex - tot.div)}**`] },
      ['Change in borrowings (Mar-16 → Mar-26)', '', '', n0(debtChange)],
    ], source: SRC.co } },
    { callout: `**Capital allocation from here:** RCF had ₹${n0(BS.cwip)} cr of work in progress and ₹3,180 cr of capital commitments at March 2026, plus ₹1,068 cr of equity still owed to the Talcher coal-gasification joint venture. Against that it earns ~₹700 cr a year of cash profit (net profit plus depreciation) and pays out 30% of profit. ICRA's words: "most of these investments are likely to be debt funded and will yield returns only over the longer term." The projects are chosen with the Government's self-sufficiency aims in mind (NPK capacity, coal-based urea), not on return alone, and minority shareholders have no say in them.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & subsidy', kicker: 'Balance sheet', title: `₹${n0(BS.borrowings)} cr of debt, most of it funding what the Government owes`,
  blocks: [
    { p: `RCF's balance sheet is mostly working capital. At March 2026 it was owed ₹${n0(BS.subsidyReceivable)} cr of subsidy (₹${n0(BS.subsidyReceivablePY)} cr a year earlier), about ${subsidyDays} days of revenue, including ₹630 cr of extra compensation on imported DAP and TSP that it has booked on an estimated basis. Borrowings were ₹${n0(BS.borrowings)} cr (₹${n0(BS.borrowingsPY)} cr) and cash only ₹${n0(BS.cash + BS.otherBank)} cr (₹${n0(BS.cashPY)} cr). Total assets jumped from ₹11,267 cr to ₹${n0(BS.totalAssets)} cr, but ~₹3,600 cr of that is urea RCF imports on the Government's account: a receivable from the Government and a matching payable to suppliers that largely unwound by June 2026.` },
    { exhibit: { type: 'table', title: 'Net debt and the items around it (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Long-term borrowings', '923', n0(BS.borrowingsLong)],
      ['Short-term borrowings (incl. current maturities)', '1,829', n0(BS.borrowingsShort)],
      ['Less: cash and bank balances', `(${n0(BS.cashPY)})`, `(${n0(BS.cash + BS.otherBank)})`],
      { hl: true, cells: ['**Net debt (company basis)**', `**${n0(BS.borrowingsPY - BS.cashPY)}**`, `**${n0(BS.borrowings - BS.cash - BS.otherBank)}**`] },
      ['Less: investments (mostly the Talcher stake, ₹1,094 cr at equity value)', '(1,095)', `(${n0(BS.investments)})`],
      { hl: true, cells: ['**Net debt, model basis** (the engine counts investments as treasury)', `**${n0(A.borrowings[b - 1] - A.cash[b - 1] - A.investments[b - 1])}**`, `**${n0(A.borrowings[b] - A.cash[b] - A.investments[b])}**`] },
      ['Memo: subsidy receivable from the Government', n0(BS.subsidyReceivablePY), n0(BS.subsidyReceivable)],
      ['Memo: receivable for urea imported on Government account (other current financial assets)', n0(BS.otherCurrentFinAssetsPY), n0(BS.otherCurrentFinAssets)],
      ['Memo: other current financial liabilities (incl. payable for those imports)', n0(BS.otherCurrentFinLiabPY), n0(BS.otherCurrentFinLiab)],
      ['Memo: Talcher equity still to be paid', '1,268', '1,068'],
    ], source: 'Audited FY26 results (consolidated balance sheet), Annual Report FY26, Screener.in. Screener\'s borrowings (₹4,128 cr) include ₹15 cr of lease liabilities' } },
    { pair: [
      { type: 'line', title: 'Receivable days: 144-192 before FY21, 44-93 since', unit: 'Days', x: RL, series: [{ name: 'Receivable days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings track the subsidy the Government owes', unit: 'Borrowings (₹ crore)', x: 'A.labels', from: 'FY16', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Subsidy is the swing item.** Until FY21 the Government paid five to six months late and RCF borrowed ₹3,500-4,800 cr to bridge it; when arrears were cleared in FY21, borrowings halved. Payments have been timely since, but receivables rose again in FY26 (93 days against 67), and the FY27 subsidy budget (₹1.71 lakh cr) is below FY26\'s revised spend while gas and fertiliser prices are higher. ICRA would see a receivable period above 150 days as a negative for the rating. Each ₹1,000 cr of delayed subsidy costs ~₹75 cr of interest a year, about ₹1 of EPS. The debt is rated AA (ICRA, India Ratings) because the owner is the Government, not because the cash flow covers it comfortably: interest cover was 3.6x in Q1FY27.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Government holds 75%; institutions own under 3%',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs ~2.4%, DIIs ~0.3%: almost no institutional holders', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government unchanged at 75% since 2017', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter (President of India)', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY18–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (rent, interest, misc.; incl. exceptional gains in history)' },
      { key: 'interest', name: 'Finance cost', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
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
  const B = fs.existsSync(path.join(__dirname, 'RCF.research.js')) ? require('./RCF.research') : null;
  const report = {
    symbol: 'RCF', listing: 'NSE: RCF · BSE: 524230', date: '30 September 2026', rating: B?.rating || 'SELL', analysts: 'GAM Research — Chemicals & Fertilisers',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
