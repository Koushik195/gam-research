// Authoring source for the Thermax initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit on the owners' basis via
// THERMAX.patch.js). Part B (THERMAX.research.js + part2-6, shared THERMAX.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/THERMAX.js  (runs THERMAX.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'THERMAX', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'THERMAX.json');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('THERMAX: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./THERMAX.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js THERMAX, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const OT = MOD.forecast.assumptions.otherTreasury.base;
const nt = l => A.cashAndInvestments[ix(l)] - A.borrowings[ix(l)] + (l === 'FY26' ? OT : 0);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue doubled in five years; the margin only reached 10% once, in FY26',
  blocks: [
    { p: `Revenue fell to ₹${n0(A.sales[ix('FY21')])} cr in the COVID year and then grew ${Math.round(cg('sales', 'FY21', 'FY24'))}% a year to FY24 as industrial capex returned, before slowing to +${Math.round(A.salesGrowth[ix('FY25')])}% (FY25) and +${Math.round(A.salesGrowth[b])}% (FY26). EBITDA margin (Screener basis, excluding other income) sat at ${Math.round(A.ebitdaMargin[ix('FY21')])}-${Math.round(A.ebitdaMargin[ix('FY23')])}% in FY21-23, rose to ${A.ebitdaMargin[ix('FY24')].toFixed(1)}% in FY24 and reached ${A.ebitdaMargin[b].toFixed(1)}% in FY26, its best since FY16. Net profit to owners rose from ₹${n0(A.pat[ix('FY21')])} cr to ₹${n0(A.pat[b])} cr. Two exceptional gains flatter FY24 (₹75 cr: land sale less a provision) and FY26 (₹61 cr: provision write-back and interest on a refunded deposit), so FY25's dip (−2%) is smaller underneath.` },
    { pair: [
      { type: 'column', title: 'Revenue: COVID dip, then 2.2x in five years', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 7-10% for a decade', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 14, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Profit to owners: 3.5x since FY21', unit: 'Net profit, owners (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Other income: a fifth to a third of pre-tax profit', unit: 'Other income (₹ crore, Screener; incl. exceptional gains)', x: 'A.labels', from: 'FY19', series: [{ name: 'Other income', ref: 'A.otherIncome', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { callout: '**Our view:** Thermax grows with Indian and export industrial capex, but has never turned scale into a high margin. FY26\'s 9.6% came with ₹91 cr of legacy losses still to come (booked in Q1FY27). We model 8.4% / 9.9% / 10.3% for FY27-29E: a new high, because the loss-making legacy projects end in FY27, but below what the bullish brokers assume.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capex went from ₹80 cr to ₹900 cr a year, mostly into Green Solutions assets; returns have not risen',
  blocks: [
    { p: `Until FY22 Thermax was asset-light: capex of ₹${n0(A.capex[ix('FY21')])}-${n0(A.capex[ix('FY22')])} cr a year. Since FY23 it has spent ₹${n0(A.capex[ix('FY23')])}-${n0(A.capex[ix('FY26')])} cr a year, most of it on build-own-operate assets in Green Solutions: TOESL's biomass steam plants on customers' sites and FEPL's group-captive wind and solar parks. Capital work in progress reached ₹${n0(A.cwip[b])} cr at Mar-2026. Borrowings rose from ₹${n0(A.borrowings[ix('FY22')])} cr to ₹${n0(A.borrowings[b])} cr to fund it. Return on equity has stayed at ${Math.round(A.roe[ix('FY24')])}-${Math.round(A.roe[b])}% and ROCE (Screener) fell from ${SCR.rows['ROCE %'][RL.indexOf('FY24')]}% (FY24) to ${SCR.rows['ROCE %'].at(-1)}% (FY26). On our forecasts ROE is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E, around the 12.5% cost of equity in FY27E and above it after.` },
    { pair: [
      { type: 'column', title: 'Cash from operations is lumpy; capex is not', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 17% in FY24, 14% in FY26', unit: 'Return on capital employed (%)', x: RL, from: 'FY19', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit (owners)', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY22', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Left over (funded by new borrowing)**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow (consolidated)' } },
    { callout: `**The capital question:** the core businesses (products, projects, chemicals) need little capital, about ₹250 cr of capex in FY27 by management's guidance. Green Solutions needs a lot: ₹3,398 cr of segment assets at Mar-2026 for a segment that broke even. Management now says FEPL "was not the right business for Thermax" and wants a partner to take "substantial majority" in FY27 (Q1FY27 call). That would release capital and debt; until it happens, we model free cash flow of ₹{{F.fcf.0|num}} cr in FY27E and ₹{{F.fcf.1|num}} cr in FY28E.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash has shrunk to under ₹1,000 cr as project debt replaced cash; working capital is still customer-funded',
  blocks: [
    { p: `At Mar-2026 Thermax had ₹${n0(A.borrowings[b])} cr of borrowings, against ₹${n0(A.cash[b])} cr of cash and bank, ₹${n0(A.investments[b])} cr of investments (mainly debt mutual funds and corporate bonds) and ₹${n0(OT)} cr of bank deposits maturing after twelve months held in other assets (AR FY26 note 33). Of the debt, ₹1,643 cr is secured term loans of 4-21 years at 7.4-8.7% (AR FY26 note 16): project finance for FEPL's and TOESL's plants. Net treasury fell from ₹${n0(nt('FY22'))} cr (FY22) to ₹${n0(nt('FY26'))} cr. The core business is funded by customers: advances from customers were ₹1,900 cr and trade payables ₹${n0(A.payables[b])} cr at Mar-2026, against receivables of ₹${n0(A.receivables[b])} cr and inventory of ₹${n0(A.inventories[b])} cr.` },
    { pair: [
      { type: 'column', title: 'Borrowings up 6x since FY22', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Borrowings', values: L5.map(l => A.borrowings[ix(l)]), fmt: 'num' }, { name: 'Cash and investments', values: L5.map(l => A.cashAndInvestments[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in' },
      { type: 'line', title: 'Working-capital days: negative, i.e. customer-funded', unit: 'Days (of revenue)', x: RL, from: 'FY19', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Working-capital days', values: SCR.rows['Working Capital Days'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash, bank and investments', ...L5.map(l => n0(A.cashAndInvestments[ix(l)])), '', ''],
      ['Long bank deposits in other assets', ...L5.map(l => (l === 'FY26' ? n0(OT) : '–')), '', ''],
      { hl: true, cells: ['**Net treasury (forecasts: engine net cash)**', ...L5.map(l => `**${n0(nt(l))}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Capital work in progress', ...L5.map(l => n0(A.cwip[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); AR FY26 notes 16 and 33; GAM estimates for Mar-27E/28E' } },
    { callout: 'Thermax is not stretched: the parent is cash-rich and the project debt is long-dated and secured on contracted assets. But the "net cash" story many investors remember (₹2,000 cr+ in FY21-22) is over while Green Solutions stays on the books. Our model keeps operating working capital at FY26\'s share of revenue; Q1FY27\'s ₹300 cr of unshipped goods shows how quickly that can swing.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Bhathena-Aga family 62%, employee trusts 5.5%, institutions 27%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds sold in FY26; domestic funds bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: nearly doubled in two years', unit: 'Number of shareholders', x: MOD.shareholding.periods, series: [{ name: 'Shareholders', values: MOD.shareholding.rows['No. of Shareholders'], fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./THERMAX.partA2'));

if (require.main === module) {
  const B = require('./THERMAX.research');
  const report = {
    symbol: 'THERMAX', listing: 'NSE: THERMAX · BSE: 500411', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Electricals',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
