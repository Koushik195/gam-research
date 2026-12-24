// Authoring source for the Timken India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated; standalone before FY25, when there was no
// subsidiary; TIMKEN.patch.js only strips the "(S)" label suffix). Part B (TIMKEN.research.js + part2-6, shared TIMKEN.ctx.js /
// ctx2.js) adds the research chapters.
// Usage: node tools/authoring/TIMKEN.js  (runs TIMKEN.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'TIMKEN', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'TIMKEN.json');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('TIMKEN: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./TIMKEN.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js TIMKEN, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.match(/\d{4}/)[0].slice(2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; standalone to FY24), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const F26 = CO.fy26, RP = CO.relatedParty, ONE = CO.fy25OneOffs;
const roce = SCR.rows['ROCE %'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 58% since FY22; EBITDA margin down five points; EPS flat for three years',
  blocks: [
    { p: `Revenue grew from ₹${n0(A.sales[ix('FY20')])} cr in FY20 to ₹${n0(A.sales[b])} cr in FY26 (${Math.round(cg('sales', 'FY20', 'FY26'))}% a year), with a COVID dip in FY21 and a 56% jump in FY22. Profit grew less: EPS was ₹${n1(A.eps[ix('FY23')])} in FY23, ₹${n1(A.eps[ix('FY24')])} in FY24, ₹${n1(A.eps[ix('FY25')])} in FY25 (₹${n1(A.eps[ix('FY25')] - ONE.epsImpact)} before a ₹${n1(ONE.epsImpact)} one-off from the tax pricing agreement) and ₹${n1(A.eps[b])} in FY26. The EBITDA margin (Screener basis, excluding other income) peaked at ${n1(A.ebitdaMargin[ix('FY22')])}% in FY22 and has slipped every year since to ${n1(A.ebitdaMargin[b])}% in FY26: steel and freight costs, a richer share of lower-margin exports and traded goods, and from FY26 the fixed costs of the new Bharuch plant before it fills. Depreciation rose from ₹${n0(A.dep[ix('FY25')])} cr to ₹${n0(A.dep[b])} cr in FY26 as Bharuch was capitalised, and other income fell from ₹${n0(A.otherIncome[ix('FY25')])} cr to ₹${n0(A.otherIncome[b])} cr as cash was spent.` },
    { pair: [
      { type: 'column', title: 'Revenue: +13.6% a year FY20-26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 23% in FY22, 18% in FY26', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 25, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹52-55 for three years (FY25 boosted by a one-off)', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Depreciation steps up as Bharuch is capitalised', unit: 'Depreciation (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Depreciation', ref: 'fin.dep', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** Timken has grown its sales well, but FY23-26 was an investment phase that diluted returns: ~₹940 cr of capex in three years, mostly for Bharuch, is not yet earning. FY27-29E is about whether that capacity fills. We model margin recovery to ~19.8%, not back to FY22\'s 23%.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & the parent', kicker: 'Capital allocation', title: 'Capital allocation: a ₹750 cr plant, a group acquisition, one big dividend, and a royalty to Ohio',
  blocks: [
    { p: `Capex jumped from ₹${n0(A.capex[ix('FY23')])} cr in FY23 to ₹${n0(A.capex[ix('FY24')])} cr, ₹${n0(A.capex[ix('FY25')])} cr and ₹${n0(A.capex[b])} cr in FY24-26 (about 9-12% of revenue), chiefly the ~₹750 cr Bharuch plant for spherical and cylindrical roller bearings, which made only ₹80 cr of revenue in FY26. In FY26 Timken also paid ₹128.8 cr to Timken Europe BV for Timken GGB Technology (plain bearings) and ₹${n0(F26.dividendPaidFY26)} cr of dividends (₹36 a share for FY25, of which ₹${n0(F26.dividendToParentFY26)} cr went to the parent). Cash and liquid funds fell from ₹${n0(F26.cashAndMFSAFY25)} cr to ₹${n0(F26.cashAndMFSA)} cr (standalone). The regular dividend is ₹2.5 a share (~5% of EPS).` },
    { p: `**The parent's share of the economics.** Timken India pays The Timken Company a royalty of ₹${n1(RP.royalty)} cr (FY26; ₹${n1(RP.royaltyFY25)} cr in FY25), ${RP.royaltyPctSales}% of revenue. It bought ₹${n0(RP.purchasesFromGroup)} cr of goods from group companies in FY26 (₹${n0(RP.wuxiPurchases)} cr from Timken Wuxi, China; ₹${n0(RP.timkenCorpPurchases)} cr from The Timken Corporation, US), about a third of revenue, most of it bearings it resells, and sold ₹${n0(RP.salesToGroup)} cr to them, about a fifth (AR FY26 note 36). So the parent sets the price of roughly half of the flows through the P&L.` },
    { pair: [
      { type: 'column', title: 'Capex: ₹940 cr in FY24-26, mostly Bharuch', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Capex', ref: 'A.capex', fmt: 'num' }, { name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 29% in FY23, 19% in FY26', unit: 'Return on capital employed (%)', x: RL, from: 'FY19', series: [{ name: 'ROCE', values: roce, fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY22', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Left over**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow (consolidated from FY25). FY26 also paid ₹128.8 cr for Timken GGB (investing cash flow).' } },
    { callout: '**So what:** the capex cycle is near its end (FY27E ~₹340 cr including the ₹120 cr rail line, then lower). If Bharuch reaches an asset turn of ~2x, ROCE recovers; if it stays a substitute for imports at thin margins, the ₹750 cr will keep diluting returns.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Debt-free, but the cash pile is gone and working capital is heavy',
  blocks: [
    { p: `At Mar-2026 Timken had no bank debt (₹${n0(A.borrowings[b])} cr of lease liabilities), cash of ₹${n0(A.cash[b])} cr and investments of ₹${n0(A.investments[b])} cr (consolidated). Working capital is the big item: inventories ₹${n0(A.inventories[b])} cr (${SCR.rows['Inventory Days'].at(-1)} days) and receivables ₹${n0(A.receivables[b])} cr (${SCR.rows['Debtor Days'].at(-1)} days), against payables of ₹${n0(A.payables[b])} cr. Contingent liabilities are ₹${n0(F26.contingent.indirectTax + F26.contingent.directTax + F26.contingent.providentFund + F26.contingent.other)} cr, the largest a ₹${n0(F26.contingent.providentFund)} cr Provident Fund damages claim (2024) that the company is fighting in the Jharkhand High Court and has not provided for (AR FY26 note 33).` },
    { pair: [
      { type: 'column', title: 'Inventory and receivables grew with sales', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Cash conversion cycle: ~115-140 days', unit: 'Days', x: RL, from: 'FY19', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Payable days', values: SCR.rows['Days Payable'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (leases)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and investments', ...L5.map(l => n0((A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0))), '', ''],
      { hl: true, cells: ['**Net cash (forecasts: engine net cash)**', ...L5.map(l => `**${n0((A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0) - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated; standalone to FY24); AR FY26; GAM estimates for Mar-27E/28E' } },
    { callout: `Our model holds operating working capital at FY26's ${MOD.forecast.F.owcPct.toFixed(1)}% of revenue and a 5% payout, so net cash rebuilds to ₹{{F.treasury.1|num}} cr by Mar-2028 as capex falls.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Timken 51%, domestic funds 30%, foreign funds 7%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions bought what foreign funds sold', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Timken cut its stake to 51% in Jun-2024', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 65, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./TIMKEN.partA2'));

if (require.main === module) {
  const B = require('./TIMKEN.research');
  const report = {
    symbol: 'TIMKEN', listing: 'NSE: TIMKEN · BSE: 522113', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Industrials',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
