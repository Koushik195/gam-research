// Authoring source for the Hitachi Energy India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, standalone = only accounts; POWERINDIA.patch.js drops
// the overlapping calendar-2021 column, so history is Dec-19, Dec-20, FY22 (15 months), FY23-FY26).
// Part B (POWERINDIA.research.js + part2-6, shared POWERINDIA.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/POWERINDIA.js  (runs POWERINDIA.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'POWERINDIA', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'POWERINDIA.json');
if (require.main === module && require('./POWERINDIA.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js POWERINDIA, then this script again.'); process.exit(0); }
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Screener.in (standalone; FY22 = 15 months Jan-2021 to Mar-2022), GAM Research', ar: 'Hitachi Energy India Annual Report FY26' };
const b = A.labels.length - 1, F26 = C.fy26;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Five flat years, then a step change: revenue +82% and margin from 5.6% to 15.6% in FY24-26',
  blocks: [
    { p: `Hitachi Energy India's first years after the demerger from ABB India were poor: revenue was ₹${n0(A.sales[0])} cr in calendar 2019 and ₹${n0(A.sales[ix('FY23')])} cr in FY23, and EBITDA (Screener basis, excluding other income) fell from ${n1(A.ebitdaMargin[0])}% to ${n1(A.ebitdaMargin[ix('FY23')])}% as old fixed-price orders, commodity inflation and Covid hit. FY22 is a 15-month period (Jan-2021 to Mar-2022) after the move from a December to a March year-end, so its ₹${n0(A.sales[ix('FY22')])} cr of revenue and EPS of ₹${n1(A.eps[ix('FY22')])} are not comparable (the company's 12-month FY22: revenue ₹3,927 cr, profit ₹163.9 cr). From FY24 the grid cycle turned: revenue rose ${Math.round((A.sales[b] / A.sales[ix('FY23')] - 1) * 100)}% in three years to ₹${n0(A.sales[b])} cr, EBITDA margin reached ${n1(A.ebitdaMargin[b])}% in FY26 and EPS went from ₹${n1(A.eps[ix('FY23')])} to ₹${n1(A.eps[b])}. Material cost fell from ${A.materialPct[ix('FY23')]}% to ${A.materialPct[b]}% of revenue as orders were repriced in a tight market, and employee cost from ${A.employeePct[ix('FY23')]}% to ${A.employeePct[b]}% as volumes grew.` },
    { pair: [
      { type: 'column', title: 'Revenue: flat to FY23, then +82% in three years', unit: 'Revenue (₹ crore); FY22 = 15 months', x: 'fin.labels', from: 'Dec19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹94 cr in FY23, ₹988 cr in FY26', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'Dec19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'Material cost: 61% of revenue in FY23-24, 56% in FY26', unit: 'Material cost (% of revenue)', x: 'A.labels', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }], labels: 'all', source: 'Screener.in' },
      { type: 'line', title: 'EBITDA margin: 5.6% (FY23) to 15.6% (FY26)', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'Dec19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 18, source: SRC.co },
    ] },
    { callout: `**Our view:** the FY24-26 recovery is operational, not accounting: the company's operational EBITDA (which leaves out unrealised FX) went 5.7% → 6.7% → 9.3% → 15.4% in FY23-26, Q2-Q4FY26 each ran at ~16%, and royalty fell to 3.0% of revenue. The one exceptional item was a ₹${n0(-F26.exceptional)} cr labour-code charge in Q3FY26. Part of the jump is the cycle (tight supply lets suppliers reprice), which is why we model only {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E, below most brokers.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capital: a ₹2,521 cr QIP, a ₹4,000 cr capex plan, and a token dividend',
  blocks: [
    { p: `Until FY24 Hitachi Energy India spent little (₹${n0(sumR('capex', 'FY22', 'FY24'))} cr of capex in FY22-24 on Screener's cash flow) and earned modest returns (ROE ${n1(A.roe[ix('FY23')])}% in FY23). In March 2025 it raised ₹2,520.82 cr through a QIP at ₹11,507 a share, diluting the parent from 75% to 71.31%, to fund expansion: ₹2,000 cr of capex announced in Oct-2024 plus another ₹2,000 cr (May-2026) for a greenfield large-power and HVDC converter transformer plant at Karjan, Vadodara. Capex rose to ₹${n0(A.capex[b])} cr in FY26, but ₹2,007 cr of the QIP money (81%) was still unspent at Mar-2026 and earned interest. Operating cash was strong in FY25-26 (₹${n0(A.cfo[b - 1])} cr and ₹${n0(A.cfo[b])} cr) because customer advances (₹${n0(A.customerAdvances[b])} cr at Mar-2026, from ₹${n0(A.customerAdvances[ix('FY23')])} cr in FY23) and payables funded the growth. ROE recovered to ${n1(A.roe[b])}% in FY26 even on the enlarged equity.` },
    { pair: [
      { type: 'column', title: 'Operating cash: strong in FY25-26 as advances arrived', unit: '₹ crore', x: 'A.labels', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROE: 8% in FY23, 21% in FY26 despite the QIP', unit: 'Return on equity (%)', x: 'A.labels', series: [{ name: 'ROE', ref: 'A.roe', fmt: 'pct0' }], labels: 'all', source: 'Screener.in; GAM calculation' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'Dec-19 to FY23', 'FY24-26', 'Total'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'Dec19', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'Dec19', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'Dec19', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'Dec19', 'FY26'))],
      ['Capex', n0(sumR('capex', 'Dec19', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'Dec19', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'Dec19', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'Dec19', 'FY26'))],
      ['QIP proceeds (gross)', '0', '2,521', '2,521'],
      { hl: true, cells: ['**Cash at the end of the period**', `**${n0(A.cash[ix('FY23')])}**`, `**${n0(A.cash[b])}**`, ''] },
    ], source: 'Screener.in cash flow and balance sheet; AR FY26 (QIP). FY22 = 15 months.' } },
    { callout: `**The capital question:** the capex plan (₹4,000 cr, ~₹${n0(4000 - A.capex[b] - A.capex[b - 1])} cr still to spend) is large against FY26 net worth of ₹${n0(A.netWorth[b])} cr, but cash covers it: ₹${n0(A.cash[b])} cr at Mar-2026 and CRISIL expects net cash accruals of ₹900-1,000 cr a year. Working capital is negative (customer advances and payables exceed receivables, inventory and contract assets: −${Math.abs(Math.round(MOD.forecast.F.owcPct))}% of FY26 revenue on Screener's balance sheet), and our engine holds that ratio, so growth releases a little cash. Free cash flow on our numbers: ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr in FY27-29E. The dividend (₹8 a share, ~4% payout) is a token.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: ₹4,689 cr of cash, no debt, and customers funding the working capital',
  blocks: [
    { p: `At Mar-2026 Hitachi Energy India held ₹${n0(F26.cash.cashAndEquivalents)} cr of cash and deposits (₹${n0(F26.cash.qipUnutilised)} cr of it unspent QIP money held in monitored deposits) and no borrowings apart from ₹${n0(F26.cash.leaseLiabilities)} cr of lease liabilities. Receivables were ₹${n0(A.receivables[b])} cr (${A.debtorDays[b]} days, from ${A.debtorDays[ix('FY23')]} in FY23), inventory ₹${n0(A.inventories[b])} cr and contract assets ₹${n0(F26.contractAssets)} cr; against them sat payables of ₹${n0(A.payables[b])} cr and customer advances of ₹${n0(A.customerAdvances[b])} cr. CRISIL reaffirmed AAA/Stable on 19-Jun-2026.` },
    { pair: [
      { type: 'column', title: 'Customer advances: ₹469 cr (FY23) to ₹2,723 cr (FY26)', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Customer advances', values: L5.map(l => A.customerAdvances[ix(l)]), fmt: 'num' }, { name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventory', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in balance-sheet schedules' },
      { type: 'column', title: 'Cash: from ₹128 cr to ₹4,689 cr after the QIP', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Cash and deposits', values: L5.map(l => A.cash[ix(l)]), fmt: 'num' }, { name: 'Borrowings incl. leases', values: L5.map(l => A.borrowings[ix(l)]), fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY26 note 13' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings incl. leases', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      { hl: true, cells: ['**Cash (forecasts: net of leases)**', ...L5.map(l => `**${n0(A.cash[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Inventory', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Customer advances', ...L5.map(l => n0(A.customerAdvances[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (Mar-22 = end of the 15-month period); GAM estimates for Mar-27E/28E' } },
    { callout: `**Off the balance sheet:** contingent liabilities of ₹${n0(F26.contingentLiabilities)} cr (mostly tax and GST disputes) plus ₹${n0(F26.otherTaxLitigation)} cr of other tax litigation; capital commitments of ₹${n0(F26.capitalCommitments)} cr; and ₹112.63 cr of duty saved under pre-demerger ABB export licences whose discharge certificates are outstanding, which management (with a legal opinion) says is ABB's responsibility. None is large against ₹{{F.treasury.0|num}} cr of net cash at Mar-27E.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the parent holds 71.31%; foreign funds went from 7% to 12% in a year',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs up, domestic institutions down since 2025', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Parent: 75% until the Mar-2025 QIP, 71.31% since', unit: 'Promoter (Hitachi Energy Ltd) holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, CY2019–FY29E (FY22 = 15 months)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 50 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = require('./POWERINDIA.research');
  const report = {
    symbol: 'POWERINDIA', listing: 'NSE: POWERINDIA · BSE: 543187', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Power Equipment',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
