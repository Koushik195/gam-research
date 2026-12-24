// Authoring source for the Schneider Electric Infrastructure initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, standalone: the company has no subsidiaries).
// Part B (SCHNEIDER.research.js + part2-6, shared SCHNEIDER.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/SCHNEIDER.js  (runs SCHNEIDER.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SCHNEIDER', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'SCHNEIDER.json');
// The initiation text and multiples are frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update is
// written by tools/authoring/SCHNEIDER.update-<Q>.js and initiation.json / the derived multiples are left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SCHNEIDER: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen).'); process.exit(0); }
if (require.main === module && require('./SCHNEIDER.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js SCHNEIDER, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Seven loss years, a four-year recovery to a 14.5% margin in FY25, then commodity costs took half of it back',
  blocks: [
    { p: `Revenue was ₹${n0(A.sales[ix('FY15')])} cr in FY15 and ₹${n0(A.sales[ix('FY21')])} cr in FY21: six years without growth, and a loss in every one of the seven years to FY21 (₹${n0(-A.pat[ix('FY17')])} cr in FY17). Then revenue grew 18%, 16%, 24% and 19% a year to ₹${n0(A.sales[ix('FY25')])} cr in FY25, material cost fell from ${Math.round(A.materialPct[ix('FY22')])}% of revenue (FY22) to ${Math.round(A.materialPct[ix('FY25')])}% and employee cost from ${Math.round(A.employeePct[ix('FY21')])}% to ${Math.round(A.employeePct[ix('FY25')])}%, so EBITDA (Screener basis, excluding other income) rose from ₹${n0(A.ebitda[ix('FY21')])} cr to ₹${n0(A.ebitda[ix('FY25')])} cr (${A.ebitdaMargin[ix('FY25')].toFixed(1)}%) and EPS from a loss to ₹${A.eps[ix('FY25')].toFixed(2)}. FY26 broke the run: revenue +${Math.round(A.salesGrowth[b])}% to ₹${n0(A.sales[b])} cr, but gross margin fell from 39.1% to 37.5% as copper, aluminium and steel rose on fixed-price orders, EBITDA fell to ₹${n0(A.ebitda[b])} cr (${A.ebitdaMargin[b].toFixed(1)}%) and EPS to ₹${A.eps[b].toFixed(2)}.` },
    { pair: [
      { type: 'column', title: 'Revenue: flat to FY21, then +19% a year (FY21-25)', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: from −10% (FY17) to 14.5% (FY25), 12.8% in FY26', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: -12, max: 18, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: losses FY15-21, peak ₹268 cr in FY25', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Material cost fell to 62-63% of revenue; it stopped falling in FY26', unit: '% of revenue', x: 'A.labels', from: 'FY17', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }, { name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'last', source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the recovery from losses is real (seven years of profit growth in volume and mix), but the margin is thin and exposed. FY25\'s 14.5% is the best in the company\'s history; Q4FY26 (7.6%) and Q1FY27 (5.2%) show how fast commodity costs on fixed-price orders eat it. We forecast EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E: a recovery, not a new high.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'A ₹477 cr capacity programme funded from cash flow; no dividend has ever been paid',
  blocks: [
    { p: `Capex was ₹${n0(A.capex[ix('FY24')])} cr in FY24, ₹${n0(A.capex[ix('FY25')])} cr in FY25 and ₹${n0(A.capex[b])} cr in FY26 (CWIP ₹102 cr at Mar-2026) against net fixed assets of ₹${n0(A.fixedAssets[b])} cr: a light-asset assembler. The programme as on 31-Jul-2026 is ₹477 cr: a new vacuum-interrupter plant in Kolkata (₹184 cr; 80,000 to 2,50,000 units), Kolkata breakers (₹107 cr; 5,000 to 45,000), Vadodara MV panels (₹156 cr; 8,000 to 14,000), RMUs (₹16 cr) and transformers (₹14 cr; 5,500 to 7,000 MVA). Most completes in calendar 2027, a few lines in 2028. Return on capital employed was ${SCR.rows['ROCE %'].at(-1)}% in FY26 (Screener; 41% in FY25); ROE is not meaningful before FY24 because net worth was negative or tiny. On our numbers ROE is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E.` },
    { pair: [
      { type: 'column', title: 'Operating cash ran ahead of profit in FY22-25, not in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: from −25% (FY17) to 41% (FY25), 30% in FY26', unit: 'Return on capital employed (%)', x: RL, from: 'FY17', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', '0', '0', '0'],
      { hl: true, cells: ['**Left over (to cash and debt repayment)**', `**${n0(sumR('cfo', 'FY22', 'FY23') - sumR('capex', 'FY22', 'FY23'))}**`, `**${n0(sumR('cfo', 'FY24', 'FY26') - sumR('capex', 'FY24', 'FY26'))}**`, `**${n0(sumR('cfo', 'FY22', 'FY26') - sumR('capex', 'FY22', 'FY26'))}**`] },
    ], source: 'Screener.in cash flow (standalone); no equity dividend declared since listing (AR FY26 Board\'s report)' } },
    { callout: '**The capital question:** the company has never paid an equity dividend. Retained earnings only turned positive in FY25 (−₹64 cr at Mar-2024, +₹414 cr at Mar-2026), and the board kept FY26\'s profit "to conserve resources" for capex. Meanwhile it pays the parent ~7% of revenue in trademark, data, management-support and shared-service charges and ~₹30 cr a year of interest on group loans and preference shares. Minorities get growth, if it comes, and nothing else yet.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Group-funded: ₹443 cr of loans and preference shares from Schneider companies, ₹358 cr of cash',
  blocks: [
    { p: `At Mar-2026 the company owed ₹242 cr on an inter-corporate deposit from Schneider Electric IT Business India (5.9-6.3%, due 27-Jun-2028) and ₹201 cr on 8% cumulative redeemable preference shares held by two group companies (20-year, issued 2015-16), plus ₹104 cr of leases; it held ₹358 cr of cash. Screener shows borrowings of ₹${n0(A.borrowings[b])} cr (it carries the preference capital at face value plus accrual). Net debt is small next to a market value of ~₹28,800 cr, but the funding is all from the parent group, and a cash-pooling arrangement with the same group company covers daily needs. Receivables rose to ₹${n0(A.receivables[b])} cr (+${Math.round((A.receivables[b] / A.receivables[ix('FY25')] - 1) * 100)}%) and inventory to ₹${n0(A.inventories[b])} cr (+${Math.round((A.inventories[b] / A.inventories[ix('FY25')] - 1) * 100)}%) on 10% revenue growth; payables (+${Math.round((A.payables[b] / A.payables[ix('FY25')] - 1) * 100)}%) funded part of it.` },
    { pair: [
      { type: 'column', title: 'Receivables and inventory grew faster than revenue in FY26', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Cash conversion cycle: −15 days (FY15) to ~60 days now', unit: 'Days (of revenue)', x: RL, from: 'FY19', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Payable days', values: SCR.rows['Days Payable'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth (Screener basis)', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Net worth (company basis, AR KPIs)', '36', '151', '296', '562', '774', '', ''],
      ['Borrowings incl. preference shares and leases (Screener)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and bank', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      { hl: true, cells: ['**Net cash / (net debt) (forecasts: engine)**', ...L5.map(l => `**${n0(A.cash[ix(l)] - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
    ], source: 'Screener.in (standalone); AR FY26 KPIs and notes 9, 11, 12; GAM estimates for Mar-27E/28E' } },
    { callout: `**Two balance-sheet points:** (1) the gap between the two net-worth lines is the equity component of the group preference shares and loans, which the company counts and Screener does not; on either basis shareholders' equity was close to nil until FY23; (2) our model holds operating working capital at FY26's ${MOD.forecast.F.owcPct.toFixed(1)}% of revenue and keeps the group loans in place (we assume the ICD is rolled over in 2028), so net debt turns to net cash only in FY29E.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Schneider holds the maximum 75%; institutions own only 8%, retail investors 17%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign and domestic funds edged up from ~2% each to 3-5%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Public (mostly individuals): 17% of the company', unit: 'Public holding (%)', x: 'SH.periods', series: [{ name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'ends', min: 0, max: 25, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./SCHNEIDER.partA2'));

if (require.main === module) {
  const B = require('./SCHNEIDER.research');
  const report = {
    symbol: 'SCHNEIDER', listing: 'NSE: SCHNEIDER · BSE: 534139', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Electricals',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
