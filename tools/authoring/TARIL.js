// Authoring source for the Transformers and Rectifiers (India) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; net profit attributable to owners via
// TARIL.patch.js). Part B (TARIL.research.js + part2-6, shared TARIL.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/TARIL.js  (runs TARIL.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'TARIL', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'TARIL.json');
// As-of guard (added with the Q2FY27 results update, 14-Oct-2026): after the initiation the text stays frozen.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('TARIL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./TARIL.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js TARIL, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A decade of 6-11% margins, then the transformer shortage: revenue doubled and EPS rose more than 5x in two years',
  blocks: [
    { p: `Revenue was ₹${n0(A.sales[ix('FY15')])} cr in FY15 and ₹${n0(A.sales[ix('FY24')])} cr in FY24, and the EBITDA margin sat between 6% and 11% for ten years: TARIL was a mid-sized, price-taking transformer maker with heavy working capital and thin profits (EPS ₹0.02-0.53 in FY20-22 after adjusting for the 2025 bonus). Then the grid build-out and a global transformer shortage arrived together. Revenue rose ${Math.round(A.salesGrowth[ix('FY25')])}% in FY25 and ${Math.round(A.salesGrowth[b])}% in FY26 to ₹${n0(A.sales[b])} cr; EBITDA (Screener basis, excluding other income) went from ₹${n0(A.ebitda[ix('FY24')])} cr to ₹${n0(A.ebitda[b])} cr; EPS from ₹${A.eps[ix('FY24')].toFixed(2)} to ₹${A.eps[b].toFixed(2)}. The margin came mainly from material cost, which fell from ${Math.round(A.materialPct[ix('FY22')])}% of revenue (FY22) to ${Math.round(A.materialPct[b])}% as pricing improved and the subsidiaries began supplying bushings, tanks and CRGO; employee and other costs stayed flat as a share of revenue.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹553 cr to ₹1,291 cr in nine years, then +56% and +24%', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 6-11% for a decade, 15-16% since FY25', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit to owners: never above ₹44 cr to FY24; ₹264 cr in FY26', unit: 'Net profit attributable to owners (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Material cost fell from 80% of revenue to 68%', unit: '% of revenue', x: 'A.labels', from: 'FY17', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }, { name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'last', source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the step-up is real (the order book is over 4x its Mar-2023 level and output is at a record), but FY26 showed its limits: the margin slipped from 16.2% to 15.3% on copper costs and ESOP and MD-commission provisions, and growth slowed to 8% by Q1FY27. Management guides 16% standalone including other income for FY27. We forecast an EBITDA margin (Screener basis) of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E, giving half of the promised backward-integration gain.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capital-hungry growth: ₹620 cr raised in equity, ₹1,000 cr+ of capex ahead, and cash still flowing into working capital',
  blocks: [
    { p: `TARIL raised ₹120 cr in a preferential issue (Oct-2023) and ₹500 cr in a QIP at ₹665 a share (Jun-2024; ₹332.5 after the bonus). The money went into capacity (the 40,000 to 75,000 MVA programme, still unfinished; Changodar expansion ~₹150 cr), the 51% CRGO-processing acquisition (Jan-2025) and working capital; ~₹145 cr was still unused in Jun-2026. Next is a ₹900-1,000 cr backward-integration programme (copper conductor, pressboard, bushings, fabrication), of which ~₹500 cr is to be finance-leased. ROE was ${Math.round(A.roe[b])}% in FY26 (${Math.round(A.roe[ix('FY25')])}% in FY25) and ROCE ${SCR.rows['ROCE %'].at(-1)}% (Screener); on our numbers ROE is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E.` },
    { pair: [
      { type: 'column', title: 'Operating cash: negative in FY26 despite record profit', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 8-10% for years, 28% in FY25, 23% in FY26', unit: 'Return on capital employed (%)', x: RL, from: 'FY19', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-24', 'FY25-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY24')), n0(sumR('cfo', 'FY25', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit to owners', n0(sumR('pat', 'FY22', 'FY24')), n0(sumR('pat', 'FY25', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY24')), n0(sumR('capex', 'FY25', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Equity raised (preferential issue Oct-2023; QIP Jun-2024)', '120', '500', '620'],
      { hl: true, cells: ['**Operating cash less capex**', `**${n0(sumR('cfo', 'FY22', 'FY24') - sumR('capex', 'FY22', 'FY24'))}**`, `**${n0(sumR('cfo', 'FY25', 'FY26') - sumR('capex', 'FY25', 'FY26'))}**`, `**${n0(sumR('cfo', 'FY22', 'FY26') - sumR('capex', 'FY22', 'FY26'))}**`] },
    ], source: 'Screener.in cash flow (consolidated); AR FY2023-24 (preferential issue); Business Standard (QIP allotment, 14-Jun-2024). FY25 capex includes the CRGO-unit acquisition.' } },
    { callout: '**The capital question:** in five years the business has generated almost no free cash after capex; growth was paid for by shareholders (₹620 cr) and banks (borrowings ₹457 cr at Mar-2026). Management says capex needs no new debt (QIP money plus leases) and that working capital will fall to 120-130 days. Both promises matter: our model, which holds working capital at FY26\'s ~50% of revenue, ends Mar-2028 with net debt of ₹' + Math.round(-MOD.forecast.F.treasury[1]) + ' cr, against ~₹132 cr at Mar-2026.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Working capital jumped in FY26: current receivables ₹887 cr, inventory ₹616 cr, borrowings up 61%',
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(A.borrowings[b])} cr (₹${n0(A.borrowings[ix('FY25')])} cr a year earlier), against ₹${n0(A.cash[b])} cr of cash and ₹${n0(A.investments[b])} cr of investments (mostly unused QIP money), so net debt was ~₹${n0(A.borrowings[b] - A.cash[b] - A.investments[b])} cr. Current receivables rose to ₹${n0(A.receivables[b])} cr (+${Math.round((A.receivables[b] / A.receivables[ix('FY25')] - 1) * 100)}%) and inventory to ₹616 cr (+${Math.round((A.inventories[b] / A.inventories[ix('FY25')] - 1) * 100)}%) on 24% revenue growth, while payables fell; part of the receivables jump is amounts moving from "due after a year" to current, and the total (current plus non-current) rose 36%, from ₹806 cr to ₹1,095 cr (AR FY26 notes); the cash conversion cycle went from 94 to ~200 days (AR FY26). FY25's low debtor days (85) were the exception: in FY15-FY24 they were 158-256. **Supplier financing:** ₹250 cr of the ₹457 cr of borrowings is vendor financing, where banks or platforms pay TARIL's suppliers early and TARIL owes the bank, with recourse (about ₹90 cr a year earlier): part of what used to be trade payables is now debt. Management attributes the build-up to back-ended execution and to stocking raw material against supply shocks, and expects collections to improve (some receivables were collected in Apr-2026).` },
    { pair: [
      { type: 'column', title: 'Receivables and inventory up sharply in FY26', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Cash conversion cycle back to ~200 days', unit: 'Days', x: RL, from: 'FY19', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Cash conversion cycle', values: SCR.rows['Cash Conversion Cycle'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and investments', ...L5.map(l => n0((A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0))), '', ''],
      { hl: true, cells: ['**Net cash (negative = net debt; forecasts: engine net cash)**', ...L5.map(l => `**${n0((A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0) - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
    ], source: 'Screener.in (consolidated); GAM estimates for Mar-27E/28E' } },
    { callout: `**Balance-sheet risk:** this is the weakest part of the story. Our model holds operating working capital at FY26's ${MOD.forecast.F.owcPct.toFixed(0)}% of revenue, so every ₹100 cr of extra revenue needs ~₹50 cr of funding; with ~₹500 cr of finance leases on top, net debt rises even as profits grow. If management delivers its 120-130 day target, cash would be several hundred crore better than we show; if utilities pay slowly, worse.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Mamtora family holds 64%; institutions bought in 2024 and largely left; retail holders tripled',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign and domestic funds peaked in late 2024 and have sold since', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter: 69.7% to 64.4% through the equity raises', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 75, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./TARIL.partA2'));

if (require.main === module) {
  const B = require('./TARIL.research');
  const report = {
    symbol: 'TARIL', listing: 'NSE: TARIL · BSE: 532928', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Electricals',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
