// Authoring source for the ABB India initiating-coverage report (as of 30-Sep-2026, Q2CY26 basis, December year).
// Part A (this file): chapters built on reported financials (Screener STANDALONE = consolidated; CY25 restated to continuing
// operations and the Robotics gain taken out of the Mar-2026 quarter by ABB.patch.js). Part B (ABB.research.js + part2-6, shared
// ABB.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/ABB.js  (runs ABB.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ABB', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'ABB.json');
// As-of guard (as in TCS.js): after a results update moves assumptions.asOf, neither re-derive the multiples nor rewrite the frozen 30-Sep text.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ABB: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./ABB.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js ABB, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'CY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (standalone = consolidated); CY25 restated to continuing operations (ex-Robotics); GAM Research' };
const b = A.labels.length - 1;
const L5 = ['CY21', 'CY22', 'CY23', 'CY24', 'CY25'];
const RY = CO.royalty, RPT = CO.rpt, CASH = CO.cash, DV = CO.dividends;
const fee = y => RY.royaltyTech[y] + RY.trademark[y];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 2.1x since CY20 and the EBITDA margin up from 5% to 19% by CY24, then back to 13%: margins are the story',
  blocks: [
    { p: `ABB India's revenue fell to ₹${n0(A.sales[ix('CY20')])} cr in the COVID year (after the Power Grids business left in the 2019 demerger) and has since grown ${Math.round(cg('sales', 'CY20', 'CY25'))}% a year to ₹${n0(A.sales[b])} cr in CY25 (continuing operations: Robotics, sold in March 2026, is taken out of CY25; CY24 and earlier still include it, ₹444 cr in CY24). The EBITDA margin (Screener basis, excluding other income) climbed from ${A.ebitdaMargin[ix('CY20')].toFixed(1)}% in CY20 to ${A.ebitdaMargin[ix('CY24')].toFixed(1)}% in CY24 as volumes, price discipline and cheap metals came together, then fell to ${A.ebitdaMargin[b].toFixed(1)}% in CY25 and 12.7% in H1CY26: material cost rose from 55% of revenue (CY24) to 63% (Q2CY26).` },
    { p: `Profit followed: net profit rose from ₹${n0(A.pat[ix('CY20')])} cr (CY20) to ₹${n0(A.pat[ix('CY24')])} cr (CY24), then fell ${Math.abs(Math.round(A.patGrowth[b]))}% to ₹${n0(A.pat[b])} cr in CY25. CY21 and CY22 profits include one-off gains (Dodge business and property sales, ₹121 cr; turbocharger sale, ₹339 cr). Other income is large: ₹${n0(A.otherIncome[b])} cr in CY25 (${Math.round(A.otherIncome[b] / A.pbt[b] * 100)}% of profit before tax), mostly interest on ~₹5,800 cr of bank deposits.` },
    { pair: [
      { type: 'column', title: 'Revenue: 16-17% a year since CY20', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'CY19', to: 'CY25', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: a peak of 19% in CY24', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'CY19', to: 'CY25', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 22, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: 8.5x from CY20 to CY24, then -11%', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'CY19', to: 'CY25', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Material cost: 55% of revenue in CY24, 58% in CY25 (63% in Q2CY26)', unit: 'Material cost (% of revenue)', x: 'A.labels', from: 'CY19', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }], labels: 'all', min: 45, max: 70, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the CY24 margin was a peak, not a new normal. Half of the CY20-24 gain was real (scale, mix, pricing, localisation); the rest came from low metal costs and a favourable rupee that have since reversed. We model a recovery to ~15% EBITDA margin by CY27-28E, not a return to 19%.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Dividends & the parent', kicker: 'Capital allocation', title: 'Capital-light, cash-rich, 50% payout plus special dividends; and a rising share of revenue paid to ABB group',
  blocks: [
    { p: `ABB India needs little capital: capex was ₹${n0(Math.min(...L5.map(l => A.capex[ix(l)])))}-${n0(Math.max(...L5.map(l => A.capex[ix(l)])))} cr a year in CY21-25 (1.5-2.5% of revenue). Management has a USD 75-80 mn programme (~₹650-700 cr) for the next two years, including a second factory at Nelamangala (commissioned Q1CY26) for data-centre products. Since CY23 the dividend has been ~50% of EPS (DPS ₹${DV.dps.CY23}, ₹${DV.dps.CY24}, ₹${DV.dps.CY25}); disposal proceeds are paid out as special dividends, most recently the ₹90 interim of Jul-2026 (~₹1,907 cr), which returned the ₹1,568 cr Robotics proceeds plus half of H1CY26 profit.` },
    { p: `**The parent's share of the economics.** ABB India pays ABB group royalty and technology fees (₹${n0(RY.royaltyTech.CY25)} cr in CY25, mostly to ABB Schweiz AG) and a trade-mark fee to the holding company (₹${n0(RY.trademark.CY25)} cr): ${(fee('CY25') / 13202.73 * 100).toFixed(2)}% of revenue against ${(fee('CY21') / 6934 * 100).toFixed(2)}% in CY21. Group IT, management and other services cost another ₹${n0(RY.groupServices.CY25)} cr (6.3% of revenue, ₹${n0(RY.groupServices.CY24)} cr in CY24). Purchases from group companies were ₹${n0(RPT.CY25.purchasesFromGroup)} cr (24% of revenue, up from 20%) and sales to them ₹${n0(RPT.CY25.salesToGroup)} cr. The holding company received ₹${n0(RPT.CY25.dividendToParent)} cr of dividends in CY25 (AR 2025 note 43).` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs net profit', unit: '₹ crore', x: 'A.labels', from: 'CY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: 'Royalty, technology and trade-mark fees to ABB group', unit: '₹ crore', x: L5, series: [{ name: 'Royalty and technology fees', values: L5.map(y => RY.royaltyTech[y]), fmt: 'num' }, { name: 'Trade-mark fee', values: L5.map(y => RY.trademark[y]), fmt: 'num' }], labels: 'none', source: 'Annual reports 2021-2025 (other expenses; related-party notes)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'CY21-22', 'CY23-25', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'CY21', 'CY22')), n0(sumR('cfo', 'CY23', 'CY25')), n0(sumR('cfo', 'CY21', 'CY25'))],
      ['Net profit', n0(sumR('pat', 'CY21', 'CY22')), n0(sumR('pat', 'CY23', 'CY25')), n0(sumR('pat', 'CY21', 'CY25'))],
      ['Capex', n0(sumR('capex', 'CY21', 'CY22')), n0(sumR('capex', 'CY23', 'CY25')), n0(sumR('capex', 'CY21', 'CY25'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'CY21', 'CY22')), n0(sumR('dividendsPaid', 'CY23', 'CY25')), n0(sumR('dividendsPaid', 'CY21', 'CY25'))],
      { hl: true, cells: ['**Left over (added to cash)**', ...[['CY21', 'CY22'], ['CY23', 'CY25'], ['CY21', 'CY25']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow (CY25 as reported, incl. Robotics). CY21-22 net profit includes ₹460 cr of disposal gains whose cash sits in investing flows.' } },
    { callout: '**So what:** the business funds itself and pays half its profit out. The open question is not capital but who captures the value: fees, group services and group purchases have grown faster than revenue, and some Indian orders are now booked by overseas ABB units (Q2CY26 call).' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Debt-free with ~₹5,800 cr of cash and deposits; negative working capital most years',
  blocks: [
    { p: `At Dec-2025 ABB India had no borrowings except ₹${n0(A.borrowings[b])} cr of leases. Cash and bank deposits were ₹${n0(CASH.Dec25.total)} cr (₹${n0(CASH.Dec25.cashEq)} cr cash and equivalents, ₹${n0(CASH.Dec25.deposits)} cr deposits of 3-12 months; AR 2025 notes 13-14), 47% of total assets. At Jun-2026 cash was ~₹7,200 cr after the Robotics proceeds (Q2CY26 call), before the ~₹1,907 cr interim dividend paid in Aug-2026. Customer advances and long supplier credit (payable days ${A.payableDays[b]}) fund inventories and receivables: working-capital days were ${A.wcDays[b]} in CY25 and negative in CY20-24.` },
    { pair: [
      { type: 'column', title: 'Receivables and inventories rose with revenue; payables kept pace', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance sheet schedules)' },
      { type: 'line', title: 'Working-capital days: around zero', unit: 'Days (of revenue)', x: RL, from: 'CY19', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Payable days', values: SCR.rows['Days Payable'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Dec-' + l.slice(2)), 'Dec-26E', 'Dec-27E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (leases)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and bank balances', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      { hl: true, cells: ['**Net cash (forecasts: engine net treasury)**', ...L5.map(l => `**${n0(A.cashAndInvestments[ix(l)] - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (standalone); AR 2025; GAM estimates for Dec-26E/27E' } },
    { callout: `Cash is not a constraint. On our numbers net cash ends CY26E at ₹{{F.treasury.0|num}} cr (after the ₹90 dividend) and rises to ₹{{F.treasury.2|num}} cr by Dec-2028 at a 50% payout. Interest on it is ~13% of our CY27E profit before tax, so treasury income is a meaningful part of the EPS we value. Our model holds operating working capital at CY25's ${MOD.forecast.F.owcPct.toFixed(1)}% of revenue.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: ABB group 75% (the legal maximum); foreign funds down from 12% to 8%, domestic funds up from 5% to 10%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds sold; domestic institutions bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'ABB group at 75% throughout', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./ABB.partA2'));

if (require.main === module) {
  const B = require('./ABB.research');
  const report = {
    symbol: 'ABB', listing: 'NSE: ABB · BSE: 500002', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Electricals',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
