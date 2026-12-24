// Authoring source for the CG Power and Industrial Solutions initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit on the owners' basis via
// CGPOWER.patch.js). Part B (CGPOWER.research.js + part2-6, shared CGPOWER.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/CGPOWER.js  (runs CGPOWER.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CGPOWER', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'CGPOWER.json');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CGPOWER: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./CGPOWER.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js CGPOWER, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const OT = MOD.forecast.assumptions.otherTreasury.base;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From a near-collapse to ₹12,400 cr of revenue in six years; margins flat at 13-14% since FY23',
  blocks: [
    { p: `Revenue fell from ₹${n0(A.sales[ix('FY19')])} cr in FY19 to ₹${n0(A.sales[ix('FY21')])} cr in FY21 as the old promoters' related-party dealings came to light (now under CBI, SFIO and ED investigation), lenders froze credit and loss-making European subsidiaries were deconsolidated. Under Murugappa control it rebuilt to ₹${n0(A.sales[b])} cr in FY26, ${Math.round(cg('sales', 'FY21', 'FY26'))}% a year from the trough and ${Math.round(cg('sales', 'FY23', 'FY26'))}% a year in FY23-26. EBITDA margin (Screener basis) jumped from ${Math.round(A.ebitdaMargin[ix('FY21')])}% in FY21 to ${Math.round(A.ebitdaMargin[ix('FY23')])}% in FY23 and has stayed at ${Math.round(A.ebitdaMargin[ix('FY25')])}-${Math.round(A.ebitdaMargin[ix('FY24')])}% since: Power Systems' margin doubled, but Industrial Systems' halved and semiconductors added losses. Reported profit is noisy: FY21-FY24 carry ₹2,100 cr of exceptional gains (debt settlement, deconsolidation, land) and a ₹556 cr discontinued-operations gain in FY24, so reported EPS (₹9.68 FY21, ₹9.34 FY24) overstates the business. EPS before those items rose from ₹3.4 (FY22) to ₹7.9 (FY26).` },
    { pair: [
      { type: 'column', title: 'Revenue: collapse to FY21, then 33% a year', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 13-14% for four years', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: -5, max: 18, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Reported profit is distorted by one-offs before FY25', unit: 'Net profit, owners (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Material cost: ~70% of revenue throughout', unit: 'Material cost (% of revenue)', x: 'A.labels', from: 'FY17', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }], labels: 'all', min: 55, max: 80, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the turnaround is real and complete: CG Power earns a 13-14% EBITDA margin with no debt. Growth since FY24 has come almost entirely from Power Systems. The consolidated margin has not expanded because Industrial Systems weakened and semiconductor losses grew. We expect the margin to rise to ~14.7% by FY29E as semiconductor losses close, not because Power Systems\' margin rises further.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capex quadrupled in two years and the QIP paid for it; returns fall from 50%+ to ~20%',
  blocks: [
    { p: `CG Power spent little on capacity while it repaired the balance sheet: capex was ₹${n0(A.capex[ix('FY22')])} cr in FY22 and ₹${n0(A.capex[ix('FY23')])} cr in FY23. It then rose to ₹${n0(A.capex[ix('FY25')])} cr (FY25) and ₹${n0(A.capex[b])} cr (FY26, net of OSAT grants) for transformer, switchgear and semiconductor plants, and we model ₹{{F.capex.0|num}} cr in FY27E. The ₹3,000 cr QIP at ₹660 (Jul-2025) funds it. Return on equity fell from ${Math.round(A.roe[ix('FY23')])}% (FY23) to ${Math.round(A.roe[b])}% (FY26) as equity doubled; ROCE (Screener) from ${SCR.rows['ROCE %'][RL.indexOf('FY23')]}% to ${SCR.rows['ROCE %'].at(-1)}%. On our forecasts ROE is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E: still above the 12.5% cost of equity, but no longer exceptional.` },
    { pair: [
      { type: 'column', title: 'Cash from operations lagged profit in FY25-26', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: from 61% (FY23) to 27% (FY26)', unit: 'Return on capital employed (%)', x: RL, from: 'FY21', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: -10, max: 70, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit (incl. one-offs)', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY22', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Left over (before acquisitions and the QIP)**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow (consolidated). FY22-23 operating cash includes the unwinding of the old payables.' } },
    { callout: `**The capital question:** for the next two years CG Power is a builder: on our numbers free cash flow is ₹{{F.fcf.0|num}} cr in FY27E and ₹{{F.fcf.1|num}} cr in FY28E before it turns clearly positive. The OSAT plant is the biggest open-ended commitment: a ₹7,584 cr project with ~₹4,900 cr of central and state support, where CG Semi (92.3% CG) funds the rest and the losses until it fills.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Debt-free with ~₹4,300 cr of net cash after the QIP; receivables are the watch item`,
  blocks: [
    { p: `At Mar-2026 CG Power had ₹${n0(A.borrowings[b])} cr of borrowings (mostly leases) against ₹${n0(A.cash[b])} cr of cash and bank balances, ₹${n0(A.investments[b])} cr of investments (liquid funds plus the ₹50 cr EdgeCortix stake) and ₹${n0(OT)} cr of fixed deposits that sit in 'other financial assets' (QIP money; AR FY26 notes 7 and 15). We count those deposits as treasury (the engine's otherTreasury line). Receivables rose from ₹${n0(A.receivables[ix('FY25')])} cr to ₹${n0(A.receivables[b])} cr (+${Math.round((A.receivables[b] / A.receivables[ix('FY25')] - 1) * 100)}%) on 25% revenue growth: Power Systems' export and utility customers pay later (CFO, May-2026). Debtor days rose from ${SCR.rows['Debtor Days'][RL.indexOf('FY23')]} (FY23) to ${SCR.rows['Debtor Days'].at(-1)} (FY26).` },
    { pair: [
      { type: 'column', title: 'Receivables and inventory grew faster than revenue in FY26', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Working-capital days rising since FY23', unit: 'Days (of revenue)', x: RL, from: 'FY21', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Payable days', values: SCR.rows['Days Payable'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash, bank and investments', ...L5.map(l => n0(A.cashAndInvestments[ix(l)])), '', ''],
      ['Deposits in other financial assets', ...L5.map(l => (l === 'FY26' ? n0(OT) : '–')), '', ''],
      { hl: true, cells: ['**Net treasury (forecasts: engine net cash)**', ...L5.map(l => `**${n0(A.cashAndInvestments[ix(l)] - A.borrowings[ix(l)] + (l === 'FY26' ? OT : 0))}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); AR FY26 notes 7 and 15; GAM estimates for Mar-27E/28E' } },
    { callout: `Cash is not the constraint: net treasury of ~₹${n0(A.cashAndInvestments[b] - A.borrowings[b] + OT)} cr covers our FY27-28E capex. Our model holds operating working capital at FY26's ${F.owcPct.toFixed(1)}% of revenue; if receivables keep rising faster than sales, cash is lower. CG Semi's grant receivables (₹572 cr recognised, ₹361 cr received by Dec-2025) are another timing risk.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: TII 56.3%, domestic institutions up from 12% to 18% in two years',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic funds bought; foreign funds trimmed', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter diluted to 56.4% by the QIP', unit: 'Promoter (TII and Murugappa group) holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 65, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./CGPOWER.partA2'));

if (require.main === module) {
  const B = require('./CGPOWER.research');
  const report = {
    symbol: 'CGPOWER', listing: 'NSE: CGPOWER · BSE: 500093', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Electricals',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
