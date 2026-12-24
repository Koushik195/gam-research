// Authoring source for the Carborundum Universal (CUMI) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit on the owners' basis via
// CARBORUNIV.patch.js). Part B (CARBORUNIV.research.js + part2-6, shared CARBORUNIV.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/CARBORUNIV.js  (runs CARBORUNIV.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CARBORUNIV', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'CARBORUNIV.json');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CARBORUNIV: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./CARBORUNIV.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js CARBORUNIV, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; net profit attributable to owners), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const nd = l => A.borrowings[ix(l)] - A.cashAndInvestments[ix(l)];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue doubled in five years through acquisitions; profit per share fell back to FY21 levels as the overseas units lost money',
  blocks: [
    { p: `Revenue grew from ₹${n0(A.sales[ix('FY21')])} cr (FY21) to ₹${n0(A.sales[ix('FY23')])} cr (FY23), helped by the Rhodius and Awuko acquisitions in Germany (consolidated from FY23), and then crawled to ₹${n0(A.sales[b])} cr in FY26 (${cg('sales', 'FY23', 'FY26').toFixed(1)}% a year). EBITDA margin (Screener basis, excluding other income) fell from ${A.ebitdaMargin[ix('FY21')].toFixed(1)}% (FY21) to ${A.ebitdaMargin[b].toFixed(1)}% (FY26): Rhodius and Awuko earn little or nothing, US sanctions on VAW Russia (Jan-2025) cut its sales by a third, and Foskor Zirconia lost money. Exceptional charges of ₹104 cr (FY25, VAW) and ₹135 cr (FY26, Awuko and Foskor) took reported EPS from ₹${n1(A.eps[ix('FY24')])} (FY24) to ₹${n1(A.eps[b])}. The India (standalone) business kept growing: FY26 standalone profit ₹416 cr (+29%, including a ₹76 cr subsidiary dividend; Q4FY26 call).` },
    { pair: [
      { type: 'column', title: 'Revenue: a step-up in FY23, slow since', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 18% (FY21) to 11% (FY26)', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 22, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Owners\' net profit: ₹461 cr (FY24) to ₹195 cr (FY26)', unit: 'Net profit attributable to owners (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Other income turned negative on exceptional charges', unit: 'Other income incl. exceptional items (₹ crore, Screener)', x: 'A.labels', from: 'FY19', series: [{ name: 'Other income', ref: 'A.otherIncome', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { callout: `**Our view:** the earnings fall since FY24 is overseas, not India. Two loss-makers (Awuko, Foskor) are being closed, which removes ~₹100 cr a year of losses from FY27 on (Q4FY26 call: Awuko lost ₹75 cr in FY26, Foskor ZAR77 mn). We model FY27E profit of ₹{{F.pat.0|num}} cr and EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E, still below FY21-24 levels.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns halved: ROCE from 20% to 11% as acquisitions failed to earn their keep',
  blocks: [
    { p: `CUMI generated ₹${n0(sumR('cfo', 'FY22', 'FY26'))} cr of operating cash in FY22-26 and spent ₹${n0(sumR('capex', 'FY22', 'FY26'))} cr on capex and acquisitions (Screener) and ₹${n0(sumR('dividendsPaid', 'FY22', 'FY26'))} cr on dividends. ROCE (Screener) fell from ${SCR.rows['ROCE %'][RL.indexOf('FY24')]}% (FY24) to ${SCR.rows['ROCE %'].at(-1)}% (FY26). Capex is rising: ₹309 cr in FY26 and ~₹400 cr guided for FY27 (Q1FY27 call), aimed at advanced ceramics (substrates, metallised parts), fused-alumina capacity, thermal-spray powders and zirconia. Return on equity is {{F.roe.0|pct}} in FY27E and {{F.roe.2|pct}} in FY29E on our numbers, against a 12.5% cost of equity.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: ~20% in FY21-24, 11% in FY26', unit: 'Return on capital employed (%)', x: RL, from: 'FY19', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY22', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Left over**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow (consolidated)' } },
    { callout: '**The capital question:** the FY22-25 acquisitions in Germany and the older ones in Russia and South Africa have so far cost more than they earned. Management now says it waits "four to eight quarters" before exiting a weak business (Q1FY27 call), and has closed two. The new money goes into ceramics and grains in India, where returns have been good; we model ~₹400 cr a year.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Almost no net debt, but ₹297 cr of the cash is stuck in Russia and inventory runs at 200 days',
  blocks: [
    { p: `At Mar-2026 CUMI had borrowings of ₹${n0(A.borrowings[b])} cr (up from ₹${n0(A.borrowings[ix('FY25')])} cr; working-capital lines and leases) against cash and investments of ₹${n0(A.cashAndInvestments[b])} cr, so net cash of ₹${n0(-nd('FY26'))} cr; debt-to-equity was 0.05 at Jun-2026 (Q1FY27 call). But ₹297 cr of VAW's cash cannot leave Russia (AR FY26 note 29A). Working capital is heavy: inventory ₹${n0(A.inventories[b])} cr (${SCR.rows['Inventory Days'].at(-1)} days) and receivables ₹${n0(A.receivables[b])} cr against payables ₹${n0(A.payables[b])} cr. Goodwill was ₹297 cr, of which ₹164 cr relates to VAW, whose ₹1,191 cr of assets are a key audit matter (AR FY26).` },
    { pair: [
      { type: 'column', title: 'Net cash (debt): small either way', unit: '₹ crore (year end; positive = net cash)', x: L5, series: [{ name: 'Net cash', values: L5.map(l => Math.round(-nd(l))), fmt: 'num' }, { name: 'Borrowings', values: L5.map(l => A.borrowings[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in' },
      { type: 'line', title: 'Inventory ~200 days; working-capital days 57-97', unit: 'Days', x: RL, from: 'FY19', series: [{ name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Working-capital days', values: SCR.rows['Working Capital Days'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash, bank and investments', ...L5.map(l => n0(A.cashAndInvestments[ix(l)])), '', ''],
      { hl: true, cells: ['**Net cash (forecasts: engine net cash)**', ...L5.map(l => `**${n0(-nd(l))}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); AR FY26 notes 5A and 29A; GAM estimates for Mar-27E/28E' } },
    { callout: 'Balance-sheet risk is low. Two things to watch: VAW (sanctions could force a further write-down of ₹1,191 cr of assets; the FY25 impairment covered only balances held abroad) and inventory, which absorbs most of the cash the business makes. Our model keeps working capital at FY26\'s share of revenue.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Murugappa 38.9%, domestic institutions 29%, foreign 11%, public 21%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter stake drifting down; DIIs steady near 29%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: ~65,000', unit: 'Number of shareholders', x: MOD.shareholding.periods, series: [{ name: 'Shareholders', values: MOD.shareholding.rows['No. of Shareholders'], fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./CARBORUNIV.partA2'));

if (require.main === module) {
  const B = require('./CARBORUNIV.research');
  const report = {
    symbol: 'CARBORUNIV', listing: 'NSE: CARBORUNIV · BSE: 513375', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Engineering',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
