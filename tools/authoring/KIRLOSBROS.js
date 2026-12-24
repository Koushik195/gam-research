// Authoring source for the Kirloskar Brothers initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated; KIRLOSBROS.patch.js puts net profit on the
// owners' basis: minorities ~Rs4 cr a year). Part B (KIRLOSBROS.research.js + part2-6, shared KIRLOSBROS.ctx.js / ctx2.js).
// Usage: node tools/authoring/KIRLOSBROS.js  (runs KIRLOSBROS.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'KIRLOSBROS', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'KIRLOSBROS.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/KIRLOSBROS.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('KIRLOSBROS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./KIRLOSBROS.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js KIRLOSBROS, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.match(/\d{4}/)[0].slice(2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const F26 = CO.fy26;
const roce = SCR.rows['ROCE %'];
// Screener's cash flow shows no dividends paid in FY25-26; AR FY26 (equity note) gives Rs47.6 cr and Rs55.6 cr.
const DIVP = A.labels.map((l, i) => (l === 'FY25' ? 47.6 : l === 'FY26' ? 55.6 : A.dividendsPaid[i]));
const sumD = (a, z) => DIVP.slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const avgM = (a, z) => n1(L5.slice(L5.indexOf(a), L5.indexOf(z) + 1).reduce((s, l) => s + A.ebitdaMargin[ix(l)], 0) / (L5.indexOf(z) - L5.indexOf(a) + 1));

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A margin turnaround in FY23-25 quadrupled EPS; FY26 slipped back',
  blocks: [
    { p: `Revenue grew from ₹${n0(A.sales[ix('FY21')])} cr in FY21 to ₹${n0(A.sales[b])} cr in FY26 (${n1(cg('sales', 'FY21', 'FY26'))}% a year), but FY26 grew only ${n1(A.salesGrowth[b])}%. The story is the margin: the EBITDA margin (Screener basis, excluding other income) was ${n1(A.ebitdaMargin[ix('FY22')])}% in FY22, then ${n1(A.ebitdaMargin[ix('FY23')])}%, ${n1(A.ebitdaMargin[ix('FY24')])}% and ${n1(A.ebitdaMargin[ix('FY25')])}% as the company cut low-margin project (EPC) work, raised prices, stopped the losses at the overseas units and grew engineered pumps. EPS went from ₹${n1(A.eps[ix('FY22')])} in FY22 to ₹${n1(A.eps[ix('FY23')])}, ₹${n1(A.eps[ix('FY24')])} and ₹${n1(A.eps[ix('FY25')])}. FY26 broke the run: the margin fell to ${n1(A.ebitdaMargin[b])}% (SPP UK's EBITDA fell from ₹95 cr to ₹58 cr; domestic dispatches were held up by Jal Jeevan Mission payments and the foundry ERP), and a ₹${n1(F26.labourCode)} cr labour-code charge took EPS to ₹${n1(A.eps[b])} (₹${n1(A.eps[b] + 21 / A.shares[b])} before exceptional items on Screener's basis).` },
    { pair: [
      { type: 'column', title: 'Revenue: +11% a year FY21-26, but flat in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 3-9% before FY23, 13-14% in FY24-25, 12% in FY26', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 16, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹12 in FY22 to ₹52 in FY25; ₹47 in FY26', unit: 'EPS (₹, reported, owners)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE: 11% in FY22, 27-28% in FY24-25, 20% in FY26', unit: 'Return on capital employed (%)', x: RL, from: 'FY17', series: [{ name: 'ROCE', values: roce, fmt: 'pct0' }], labels: 'all', min: 0, max: 32, source: 'Screener.in' },
    ] },
    { callout: `**Our view:** the FY23-25 turnaround was real: it came from mix (projects down from 10% of revenue in FY20 to 3% in FY26), pricing and the overseas units turning profitable, and it survived a bad FY26 at ${n1(A.ebitdaMargin[b])}%. But FY26 also showed how quickly one unit (SPP UK) and one bottleneck (the foundry) can take 1.5 points off the margin. We model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}, a recovery that stops short of FY25's ${n1(A.ebitdaMargin[ix('FY25')])}%.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: capex equal to depreciation, a ~15% payout, cash piling up',
  blocks: [
    { p: `Kirloskar Brothers spends little on fixed assets: ₹${n0(sumR('capex', 'FY22', 'FY26') / 5)} cr a year on average over FY22-26 (₹${n0(A.capex[b])} cr in FY26), and the CMD's rule is that "normally our capital expenditure is equal to depreciation", spent on modernisation (FY26's foundry project), debottlenecking and quality. It pays ~15% of profit as dividends (₹${F26.dps} a share for both FY25 and FY26). The rest has gone into cash and investments: the company's measure (excluding group companies) rose from ₹361 cr at Mar-2023 to ₹${n0(F26.cashInvCo)} cr at Mar-2026 (Q1FY27 presentation). Past acquisitions (SPP UK 2003, Kolhapur Steel 2007, Braybar 2010, SyncroFlo 2014, Rodelta 2015) took a decade to earn their keep; none has been made since 2015.` },
    { pair: [
      { type: 'column', title: 'Cash from operations covers capex two to three times', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Capex', ref: 'A.capex', fmt: 'num' }, { name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: 'Dividends: ~15% of profit', unit: 'Dividends paid (₹ crore)', x: A.labels.slice(ix('FY19')), series: [{ name: 'Dividends paid', values: DIVP.slice(ix('FY19')), fmt: 'num' }], labels: 'all', source: 'Screener.in cash flow; FY25-26 from AR FY26 (Screener shows none)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit (owners)', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumD('FY22', 'FY23')), n0(sumD('FY24', 'FY26')), n0(sumD('FY22', 'FY26'))],
      { hl: true, cells: ['**Left over**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumD(a, z))}**`)] },
    ], source: 'Screener.in cash flow (consolidated); dividends FY25-26 from AR FY26' } },
    { callout: `**So what:** cash conversion is decent but not outstanding (operating cash flow was below profit in FY25-26 as working capital grew with the order book), and the cash pile now earns more than the debt costs. The capital-allocation question is less about capex than about the overseas units: SPP UK's swing in FY26 shows that the group's acquired businesses still carry most of the earnings risk.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash of ~₹900 cr; inventory is the heavy item',
  blocks: [
    { p: `At Mar-2026 Screener shows cash of ₹${n0(A.cash[b])} cr and investments of ₹${n0(A.investments[b])} cr (including the ₹${n1(F26.jvCarrying)} cr carrying value of the Kirloskar Ebara joint venture) against borrowings of ₹${n0(A.borrowings[b])} cr including leases: net cash of about ₹${n0(A.cash[b] + A.investments[b] - A.borrowings[b])} cr. Net worth was ₹${n0(A.netWorth[b])} cr. Working capital is the big item: inventories ₹${n0(A.inventories[b])} cr (${SCR.rows['Inventory Days'].at(-1)} days, mostly work in progress on engineered orders) and receivables ₹${n0(A.receivables[b])} cr (${SCR.rows['Debtor Days'].at(-1)} days, up from ${SCR.rows['Debtor Days'].at(-2)}) against payables of ₹${n0(A.payables[b])} cr. The small-pump business sells for cash and larger domestic orders need advances or letters of credit (Q4FY26 call), which keeps receivables low for a capital-goods company. CRISIL rates the bank lines AA/Positive and A1+ (AR FY26).` },
    { pair: [
      { type: 'column', title: 'Inventory is the largest working-capital item', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Inventory days: 130-160 for a decade', unit: 'Days', x: RL, from: 'FY17', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Payable days', values: SCR.rows['Days Payable'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings incl. leases', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and investments (Screener)', ...L5.map(l => n0((A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0))), '', ''],
      { hl: true, cells: ['**Net cash (forecasts: engine)**', ...L5.map(l => `**${n0((A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0) - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); AR FY26; GAM estimates for Mar-27E/28E. Screener investments include the Kirloskar Ebara JV at carrying value.' } },
    { callout: `Our model holds operating working capital at FY26's ${MOD.forecast.F.owcPct.toFixed(1)}% of revenue and a 15% payout, so net cash builds to ₹{{F.treasury.1|num}} cr by Mar-2028. Average EBITDA margin FY22-26 was ${avgM('FY22', 'FY26')}%.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the promoter group holds 66%, but a quarter of the company is with the other side of a family dispute',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds edged up; domestic funds steady at ~10%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group unchanged at 65.95%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./KIRLOSBROS.partA2'));

if (require.main === module) {
  const B = require('./KIRLOSBROS.research');
  const report = {
    symbol: 'KIRLOSBROS', listing: 'NSE: KIRLOSBROS · BSE: 500241', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Industrials',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
