// Authoring source for the GE Vernova T&D India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, standalone: the company has no subsidiaries).
// Part B (GVT&D.research.js + part2-6, shared GVT&D.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/GVT&D.js  (runs GVT&D.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GVT&D', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'GVT&D.json');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('GVT&D: model is past the initiation as-of; initiation.json and the multiples left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./GVT&D.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js GVT&D, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l), OT = MOD.forecast.assumptions.otherTreasury.base;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Ten flat years, then revenue doubled in two and the margin went from losses to 27%',
  blocks: [
    { p: `Revenue was ₹${n0(A.sales[ix('FY15')])} cr in FY15 and still only ₹${n0(A.sales[ix('FY24')])} cr in FY24: years in which much of the work was low-priced turnkey contracts for state utilities, which management later exited. The company lost money in FY17, FY20, FY22 and FY23 (EBITDA −₹${n0(-A.ebitda[ix('FY20')])} cr in FY20, −₹${n0(-A.ebitda[ix('FY22')])} cr in FY22). Then the cycle turned: revenue +${Math.round(A.salesGrowth[ix('FY25')])}% in FY25 and +${Math.round(A.salesGrowth[b])}% in FY26 to ₹${n0(A.sales[b])} cr, EBITDA (Screener basis) from ₹${n0(A.ebitda[ix('FY24')])} cr to ₹${n0(A.ebitda[b])} cr, and EPS from ₹${A.eps[ix('FY24')].toFixed(2)} to ₹${A.eps[b].toFixed(2)}. Three things drove the margin: material cost fell from ${Math.round(A.materialPct[ix('FY23')])}% of revenue (FY23) to ${Math.round(A.materialPct[b])}% as exports (33% of FY26 revenue) and better-priced private and central-utility orders replaced state work; employee cost fell from ${Math.round(A.employeePct[ix('FY22')])}% to ${Math.round(A.employeePct[b])}% on twice the revenue; and factories ran full.` },
    { pair: [
      { type: 'column', title: 'Revenue: flat for a decade, +45% in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: from −6% (FY20) to 27.5% (FY26)', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: -10, max: 30, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: four loss years, then ₹1,233 cr', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Material and employee cost both fell as a share of revenue', unit: '% of revenue', x: 'A.labels', from: 'FY17', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }, { name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'last', source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the turnaround is real and large, but FY26 is close to a peak margin. The company itself guides "mid-20s" for FY27 and calls 20% a reasonable medium-term baseline; Q1FY27 gross margin was 41.3% against 48.4% a year earlier. We forecast EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Little capital needed: ~₹1,010 cr of capex over three years against ₹2,900 cr of cash; ROE above 50%',
  blocks: [
    { p: `This is a light-asset business: net fixed assets were ₹${n0(A.fixedAssets[b])} cr at Mar-2026 against ₹${n0(A.sales[b])} cr of revenue, and capex was only ₹${n0(A.capex[ix('FY25')])} cr in FY25 and ₹${n0(A.capex[b])} cr in FY26. Growth is funded by customers: advances (contract liabilities) rose from ₹305 cr to ₹1,270 cr in FY26 on the HVDC order. The ~₹1,010 cr programme announced in FY26 (Vadodara transformers and reactors +50%, new 765 kV AIS lines, HVDC valve lines at Pallavaram, a new plant at Vallam) runs to Dec-2028 on land the company already owns. ROE was ${Math.round(A.roe[b])}% in FY26 and ROCE ${SCR.rows['ROCE %'].at(-1)}% (Screener); on our numbers ROE is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E as cash piles up.` },
    { pair: [
      { type: 'column', title: 'Operating cash ran ahead of profit in FY24-26', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: from −9% (FY22) to 77% (FY26)', unit: 'Return on capital employed (%)', x: RL, from: 'FY19', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid (₹2 for FY24, ₹5 for FY25; none for FY21-23)', '0', '179', '179'],
      { hl: true, cells: ['**Left over**', `**${n0(sumR('cfo', 'FY22', 'FY23') - sumR('capex', 'FY22', 'FY23'))}**`, `**${n0(sumR('cfo', 'FY24', 'FY26') - sumR('capex', 'FY24', 'FY26') - 179)}**`, `**${n0(sumR('cfo', 'FY22', 'FY26') - sumR('capex', 'FY22', 'FY26') - 179)}**`] },
    ], source: 'Screener.in cash flow (standalone); dividends from AR FY25 and FY26 (₹2 x 25.6 cr shares paid in FY25, ₹5 in FY26)' } },
    { callout: `**The capital question:** after the committed capex and the ₹256 cr FY26 dividend (paid Sep-2026), management says ~₹1,600 cr of surplus cash is "under evaluation" with nothing firm. The payout ratio has been only ~21%, and the surplus sits partly in a group cash pool (next chapter). A higher payout or a buy-back would be the shareholder-friendly use; an acquisition from the parent would need scrutiny.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `No debt and ~₹2,500 cr of cash at Mar-2026, ₹971 cr of it lent to a GE Vernova cash pool`,
  blocks: [
    { p: `At Mar-2026 the company had ₹${n0(A.borrowings[b])} cr of lease liabilities and no borrowings, ₹${n0(A.cash[b])} cr of cash and bank balances and ₹${n0(OT)} cr lent to the GE Vernova group's Indian cash pool (an inter-corporate deposit to LM Wind Power Blades (India), repayable on demand at 5.5-6.5%, AR note 15; ₹578 cr a year earlier). Management counts both as "available cash" (₹2,499 cr at Mar-2026, ₹2,930 cr at Jun-2026), and so do we (the engine's other-treasury line). Receivables rose to ₹${n0(A.receivables[b])} cr (+${Math.round((A.receivables[b] / A.receivables[ix('FY25')] - 1) * 100)}%) and inventory to ₹${n0(A.inventories[b])} cr (+${Math.round((A.inventories[b] / A.inventories[ix('FY25')] - 1) * 100)}%) on 45% revenue growth, but customer advances, deferred income and payables grew faster, so working capital is negative.` },
    { pair: [
      { type: 'column', title: 'Receivables and inventory up; advances up more', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Debtor days down from ~200 to ~128', unit: 'Days (of revenue)', x: RL, from: 'FY19', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Payable days', values: SCR.rows['Days Payable'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings incl. leases', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and bank', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      ['Loan to the group cash pool', '–', '–', '151', '578', n0(OT), '', ''],
      { hl: true, cells: ['**Net treasury (forecasts: engine net cash)**', ...L5.map(l => `**${n0(A.cash[ix(l)] - A.borrowings[ix(l)] + ({ FY24: 151, FY25: 578, FY26: OT }[l] || 0))}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Customer advances (contract liabilities, AR)', '–', '–', '–', '305', '1,270', '', ''],
    ], source: 'Screener.in (standalone); AR FY26 notes 15 and 22; MOSL (7-Aug-2026) for the Mar-24 loan balance; GAM estimates for Mar-27E/28E' } },
    { callout: `**Two balance-sheet risks:** (1) the cash-pool loan is unsecured lending to a group company; GE Vernova Inc. guarantees it only up to ₹1,000 cr and only until 31-Dec-2026, and the company could not say on the Q1 call what the surplus cash will be used for; (2) FY26 other comprehensive income carried a ₹245 cr loss on cash-flow hedges of export receivables and orders (AR), a reminder that a third of revenue is in foreign currency. Our model holds operating working capital at FY26's ${MOD.forecast.F.owcPct.toFixed(1)}% of revenue (negative); as HVDC advances are used up, cash could be lower than we show.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: GE Vernova sold 24% in 2024 and holds exactly 51%; foreign funds bought, domestic funds sold',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds up from 1% to 23%; domestic funds down from their peak', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter: 75% to 51% in two 2024 OFS rounds', unit: 'Promoter (GE Vernova group) holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./GVT&D.partA2'));

if (require.main === module) {
  const B = require('./GVT&D.research');
  const report = {
    symbol: 'GVT&D', listing: 'NSE: GVT&D · BSE: 522275', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Electricals',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
