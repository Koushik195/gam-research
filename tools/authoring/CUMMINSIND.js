// Authoring source for the Cummins India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no minorities, so no patch). Part B
// (CUMMINSIND.research.js + part2-6, shared CUMMINSIND.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/CUMMINSIND.js  (runs CUMMINSIND.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CUMMINSIND', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'CUMMINSIND.json');
if (require.main === module && require('./CUMMINSIND.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js CUMMINSIND, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const RP = CO.relatedParty, T = CO.fy26.treasury;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 2.8x since FY21 and the EBITDA margin up from 14% to 21%: CPCB IV+ and data centres changed the business',
  blocks: [
    { p: `Revenue was flat for a decade (₹${n0(A.sales[ix('FY15')])} cr in FY15, ₹${n0(A.sales[ix('FY20')])} cr in FY20), fell to ₹${n0(A.sales[ix('FY21')])} cr in the COVID year and has since grown ${Math.round(cg('sales', 'FY21', 'FY26'))}% a year to ₹${n0(A.sales[b])} cr in FY26. The EBITDA margin (Screener basis, excluding other income) moved in an 11-17% band until FY23 and then jumped to ${A.ebitdaMargin[ix('FY24')].toFixed(1)}% in FY24 and ${A.ebitdaMargin[b].toFixed(1)}% in FY26: CPCB IV+ gensets carry 20-50% higher prices (Q4FY23 call), high-horsepower data-centre gensets carry more value, and distribution grew. Net profit rose from ₹${n0(A.pat[ix('FY21')])} cr to ₹${n0(A.pat[b])} cr (EPS ₹${A.eps[ix('FY21')].toFixed(1)} to ₹${A.eps[b].toFixed(1)}), about ${Math.round(cg('pat', 'FY21', 'FY26'))}% a year. Other income is large (₹${n0(A.otherIncome[b])} cr in FY26, ~${Math.round(A.otherIncome[b] / A.pbt[b] * 100)}% of pre-tax profit): treasury income, rent from the Pune campus and the share of profit from the Valvoline Cummins JV and the alternator associate.` },
    { pair: [
      { type: 'column', title: 'Revenue: flat for a decade, then 23% a year since FY21', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: a step up in FY24', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 24, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: 3.7x since FY21', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Material cost back to ~63% of revenue after FY22-23', unit: 'Material cost (% of revenue)', x: 'A.labels', from: 'FY15', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }], labels: 'all', min: 50, max: 75, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the FY24 step-up in margin was structural (emission-norm pricing and mix), not a commodity windfall: material cost has held at 63-64% of revenue for three years. Q1FY27 (18.0%) shows the limit: when steel, pig iron and copper spike, pricing follows a quarter or more later.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Dividends & the parent', kicker: 'Capital allocation', title: 'Capital-light: ~2% of revenue in capex, 70-77% of profit paid out, and a growing share of value flowing to Cummins Inc.',
  blocks: [
    { p: `Cummins India needs little capital: capex was ₹${n0(A.capex[ix('FY22')])}-${n0(A.capex[ix('FY24')])} cr a year in FY22-26 (1-3% of revenue) and utilisation is only 70-75% (Q1FY27 call). It pays most of its profit out: the FY26 dividend of ₹${CO.fy26.dps} a share (₹${CO.fy26.dpsInterim} interim + ₹${CO.fy26.dpsFinal} final, ₹${n0(CO.fy26.dividendTotal)} cr) was ${Math.round(CO.fy26.dps / A.eps[b] * 100)}% of EPS; Cummins Inc. received ₹${n0(CO.fy26.dividendToParent)} cr. ROE rose from ${Math.round(A.roe[ix('FY21')])}% (FY21) to ${Math.round(A.roe[b])}% (FY26) and ROCE (Screener) from ${SCR.rows['ROCE %'][RL.indexOf('FY21')]}% to ${SCR.rows['ROCE %'].at(-1)}%, with ~₹4,500 cr of treasury still on the balance sheet.` },
    { p: `**The parent's share of the economics** is the other capital-allocation question. Beyond the dividend, Cummins India paid Cummins Inc. ₹${RP.royaltyFY26} cr of royalty (₹${RP.royaltyFY25} cr in FY25) and ₹${RP.supportFY26} cr of support services (₹${RP.supportFY25} cr): ₹${n0(RP.royaltyFY26 + RP.supportFY26)} cr, ~${(Math.round((RP.royaltyFY26 + RP.supportFY26) / A.sales[b] * 1000) / 10)}% of revenue. Management says the royalty rate was standardised at 4% (previously 1-8% by service) and that nothing more should be read into it. It bought ₹${n0(RP.purchases.tataCummins)} cr from Tata Cummins and ₹${n0(RP.purchases.ctipl)} cr from Cummins Technologies India (₹${n0(RP.purchases.tataCummins + RP.purchases.ctipl + RP.purchases.others)} cr from group companies, about half of its material purchases) and sold ₹${n0(RP.sales.cumminsLtdUK)} cr to Cummins Ltd UK (AR FY26 note 41).` },
    { pair: [
      { type: 'column', title: 'Cash from operations has tracked profit', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: from 17% (FY21) to 40% (FY26)', unit: 'Return on capital employed (%)', x: RL, from: 'FY19', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 45, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY22', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Left over**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow (consolidated). Operating cash includes dividends from the JV and associate only below the line (investing), so it understates cash earnings slightly.' } },
    { callout: '**So what:** the business funds itself many times over. The open questions are not about capital but about who captures the value: royalty, support-service charges and group sourcing have grown faster than revenue since FY25.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Debt-free with ~₹4,500 cr of cash, deposits and investments; receivables rising with data-centre projects',
  blocks: [
    { p: `At Mar-2026 Cummins India had no borrowings except ₹${T.leases} cr of leases. Cash and deposits were ₹${n0(T.cashEq + T.otherBank)} cr (₹${n0(T.cashEq)} cr cash and equivalents, ₹${n0(T.otherBank)} cr other bank balances), debt mutual funds ₹${n0(T.mutualFunds)} cr, and the equity-accounted JV and associate ₹${n0(T.equityMethod)} cr (AR FY26 notes 4.1, 11, 12). Screener's investments line (₹${n0(A.investments[b])} cr) includes both the funds and the JV/associate; our model's net cash therefore includes the JV/associate at book value. Receivables rose from ₹${n0(A.receivables[ix('FY23')])} cr (FY23) to ₹${n0(A.receivables[b])} cr (FY26); debtor days ${SCR.rows['Debtor Days'][RL.indexOf('FY23')]} to ${SCR.rows['Debtor Days'].at(-1)}, as large data-centre orders carry longer payment terms.` },
    { pair: [
      { type: 'column', title: 'Receivables grew with revenue', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Working-capital days: stable at 50-60', unit: 'Days (of revenue)', x: RL, from: 'FY19', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Payable days', values: SCR.rows['Days Payable'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (leases, working capital)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and bank balances', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      ['Investments (funds + JV/associate)', ...L5.map(l => n0(A.investments[ix(l)])), '', ''],
      { hl: true, cells: ['**Net cash and investments (forecasts: engine net cash)**', ...L5.map(l => `**${n0(A.cashAndInvestments[ix(l)] - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); AR FY26; GAM estimates for Mar-27E/28E' } },
    { callout: `Cash is not a constraint and the dividend absorbs most free cash flow. On our numbers net cash rises to ₹{{F.treasury.1|num}} cr by Mar-2028 at a 75% payout. Our model holds operating working capital at FY26's ${MOD.forecast.F.owcPct.toFixed(1)}% of revenue.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Cummins Inc. 51%; foreign funds up from 14% to 21% in three years',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds bought; domestic institutions sold', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Cummins Inc. at 51% throughout', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./CUMMINSIND.partA2'));

if (require.main === module) {
  const B = require('./CUMMINSIND.research');
  const report = {
    symbol: 'CUMMINSIND', listing: 'NSE: CUMMINSIND · BSE: 500480', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Electricals',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
