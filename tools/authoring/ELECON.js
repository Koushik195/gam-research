// Authoring source for the Elecon Engineering initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated; no minorities, so no patch).
// Part B (ELECON.research.js + part2-6, shared ELECON.ctx.js / ctx2.js).
// Usage: node tools/authoring/ELECON.js  (runs ELECON.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ELECON', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'ELECON.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/ELECON.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ELECON: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./ELECON.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js ELECON, then this script again.'); process.exit(0); }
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
const nc = l => (A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0) - A.borrowings[ix(l)];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From a debt-laden laggard to a 25% margin business in four years; FY26 slipped back',
  blocks: [
    { p: `For most of the 2010s Elecon went nowhere: revenue of ₹1,000-1,350 cr, interest of ₹74-90 cr a year (FY15-20) and EPS of ₹0.3-4.0 (FY15-21), as turnkey material-handling projects lost money and the 2010-11 Benzlers-Radicon acquisition debt weighed. Then three things happened together: MHE stopped taking turnkey EPC work (its segment loss went from ₹50 cr in FY21 to a profit from FY23), debt was repaid (borrowings ₹${n0(A.borrowings[ix('FY19')])} cr in FY19, ₹${n0(A.borrowings[ix('FY23')])} cr in FY23) and gear demand rose with Indian steel, cement and power capex. Revenue went from ₹${n0(A.sales[ix('FY21')])} cr (FY21) to ₹${n0(A.sales[ix('FY25')])} cr (FY25), the EBITDA margin (Screener basis, excluding other income) from ${n1(A.ebitdaMargin[ix('FY21')])}% to ${n1(A.ebitdaMargin[ix('FY25')])}%, and EPS from ₹${n1(A.eps[ix('FY21')])} to ₹${n1(A.eps[ix('FY25')])}. FY26 broke the run: revenue +${n1(A.salesGrowth[b])}% (gear -3.6% on US tariffs and the West Asia conflict), margin ${n1(A.ebitdaMargin[b])}% (21.3% without a ₹25 cr arbitration award), depreciation up from ₹${n0(A.dep[ix('FY25')])} cr to ₹${n0(A.dep[b])} cr, and EPS ₹${n1(A.eps[b])} after a ₹102 cr goodwill write-off and an ₹80 cr gain on the Eimco Elecon stake.` },
    { pair: [
      { type: 'column', title: `Revenue: +${Math.round(cg('sales', 'FY21', 'FY25'))}% a year FY21-25, +6% in FY26`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 11-15% before FY21, 24-25% in FY24-25, 22% in FY26', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 28, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹2.6 in FY21 to ₹18.5 in FY25; ₹15.2 in FY26', unit: 'EPS (₹, reported, split-adjusted)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE: 11% in FY21, 31% in FY24, 21% in FY26', unit: 'Return on capital employed (%)', x: RL, from: 'FY17', series: [{ name: 'ROCE', values: roce, fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { callout: `**Our view:** the FY21-25 transformation was real and came from decisions (exit EPC, repay debt, push engineered gears), not just the cycle. But FY26 showed the limits: gear EBIT margin fell from 24.4% to 18.8% and ROCE from 28% to 21% as revenue stalled and the new capacity started depreciating. We model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}, a partial recovery that stops short of FY24-25's 24.5%.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: debt repaid, cash piling up, a ₹400 cr capex programme now under way',
  blocks: [
    { p: `Between FY22 and FY26 Elecon generated ₹${n0(sumR('cfo', 'FY22', 'FY26'))} cr of operating cash, spent ₹${n0(sumR('capex', 'FY22', 'FY26'))} cr on fixed assets and paid ₹${n0(sumR('dividendsPaid', 'FY22', 'FY26'))} cr of dividends; the rest repaid debt and built a treasury of ~₹750-800 cr that the CFO says earns ~8% (Q4FY26 call). Net cash (Screener: cash and investments less borrowings including leases) went from ₹${n0(nc('FY22'))} cr at Mar-2022 to ₹${n0(nc('FY26'))} cr at Mar-2026, including the 16.62% Eimco Elecon stake (₹${n0(F26.eimco.valueCr)} cr at the 30-Sep-2026 price). The payout is low: ₹${F26.dividend.dps.toFixed(2)} a share for FY26 (13% of EPS). Capex is now stepping up: ₹400 cr over FY26-28, ~80% for gears, ₹95 cr spent in FY26, with capacity utilisation at 56-60% (Q4FY26 call). The one big acquisition (Benzlers and Radicon, 2010-11) has been written off in full.` },
    { pair: [
      { type: 'column', title: 'Cash from operations covers capex several times over', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Capex', ref: 'A.capex', fmt: 'num' }, { name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: 'Net debt to net cash in three years', unit: 'Net cash (₹ crore; negative = net debt)', x: A.labels.slice(ix('FY19')), series: [{ name: 'Net cash', values: A.labels.slice(ix('FY19')).map(nc), fmt: 'num' }], labels: 'all', source: 'Screener.in (cash and investments less borrowings incl. leases)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY22', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Left over**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow (consolidated)' } },
    { callout: '**So what:** a clean, cash-generative balance sheet, but capital sitting idle: treasury is about a third of capital employed and earns ~8% against a 21% ROCE, which is why ROCE fell (the CFO\'s own explanation, Q4FY26 call). The ₹400 cr capex has to earn gear-level returns, and a 13% payout leaves cash building further.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Net cash of ~₹${n0(Math.round(nc('FY26') / 10) * 10)} cr; receivables are the item to watch`,
  blocks: [
    { p: `At Mar-2026 Screener shows cash of ₹${n0(A.cash[b])} cr and investments of ₹${n0(A.investments[b])} cr (mutual funds, bonds, deposits and the Eimco Elecon stake) against borrowings of ₹${n0(A.borrowings[b])} cr, mostly lease liabilities and supplier finance (nil working-capital borrowings, AR FY26): net cash ₹${n0(nc('FY26'))} cr, in line with the company's "~₹700 cr". Net worth was ₹${n0(A.netWorth[b])} cr after the ₹102 cr goodwill write-off. Receivables are the swing item: ${SCR.rows['Debtor Days'].at(-1)} debtor days in FY26, up from ${SCR.rows['Debtor Days'].at(-3)} in FY24, as MHE (longer project billing) grew. ICRA upgraded the bank lines to AA (from AA-) and A1+ (AR FY26).` },
    { pair: [
      { type: 'column', title: 'Receivables are the largest working-capital item', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Debtor days back up to ~110 in FY26', unit: 'Days', x: RL, from: 'FY17', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Payable days', values: SCR.rows['Days Payable'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings incl. leases', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and investments (Screener)', ...L5.map(l => n0((A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0))), '', ''],
      { hl: true, cells: ['**Net cash (forecasts: engine)**', ...L5.map(l => `**${n0(nc(l))}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); AR FY26; GAM estimates for Mar-27E/28E. Investments include the Eimco Elecon stake at fair value.' } },
    { callout: `Our model holds operating working capital at FY26's ${MOD.forecast.F.owcPct.toFixed(1)}% of revenue and a 13% payout, so net cash builds to ₹{{F.treasury.1|num}} cr by Mar-2028 even with the capex step-up.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Patel family holds 59%; foreign funds came and partly went',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds peaked at ~10% in 2024; domestic funds still rising', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group steady at 59.3%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./ELECON.partA2'));

if (require.main === module) {
  const B = require('./ELECON.research');
  const report = {
    symbol: 'ELECON', listing: 'NSE: ELECON · BSE: 505700', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Industrials',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/\bRs\.? ?(?=\d)/g, '₹')); // one currency style: research JSONs write Rs
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
