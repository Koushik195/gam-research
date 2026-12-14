// Authoring source for the Grindwell Norton initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated). Part B (GRINDWELL.research.js + part2-6, shared
// ctx.js / ctx2.js) adds the research chapters. Usage: node tools/authoring/GRINDWELL.js (runs GRINDWELL.val.js first; if the multiples
// change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GRINDWELL', 'research');
if (require.main === module && require('./GRINDWELL.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js GRINDWELL, then this script again.'); process.exit(0); }
const X = require('./GRINDWELL.ctx');
const { C, A, F26, M, n0, n1, b, ix } = X;
const RL = A.labels, R = X.S.tables.ratios, ratio = r => RL.map(l => R.rows[r][R.periods.indexOf(`Mar 20${l.slice(2)}`)]);
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], at = (k, l) => A[k][ix(l)];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Two fast years, two slow ones, and a recovery under way',
  blocks: [
    { p: `Sales jumped 23-26% a year in FY22 and FY23 as factories reopened and the company bought PRS Permacel (tapes, May-2022). Growth then fell to about 5% a year, and FY25 profit slipped 4%. FY26 was better: revenue +${n1(A.salesGrowth[b])}% to ₹${n0(A.sales[b])} cr and EPS +${n1(A.epsGrowth[b])}% to ₹${n1(A.eps[b])}. Over the three years from FY23, though, EPS has grown only ${n1(cg('eps', 'FY23', 'FY26'))}% a year.` },
    { pair: [
      { type: 'column', title: `Revenue: ${Math.round(cg('sales', 'FY20', 'FY26'))}% a year since FY20`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY18', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'line', title: 'EBITDA margin: near 20% for four years, below 19% since', unit: 'EBITDA margin (%, before other income)', x: 'fin.labels', from: 'FY18', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 14, max: 22, source: 'Screener.in' },
    ] },
    { p: `**What squeezed the margin.** Materials rose from ${n1(at('materialPct', 'FY24'))}% of sales in FY24 to ${n1(at('materialPct', 'FY26'))}% in FY26 (more imported and bought-in goods), and depreciation almost doubled from ₹${n0(at('dep', 'FY23'))} cr to ₹${n0(A.dep[b])} cr in three years as new plants opened. Staff cost helped a little: ${n1(at('employeePct', 'FY26'))}% of sales against ${n1(at('employeePct', 'FY24'))}%.` },
    { exhibit: { type: 'table', title: 'Where other income comes from, FY26 (₹ crore)', head: ['Item', 'Amount', 'Will it recur?'], wide: [2], rows: [
      ['Gains on mutual funds', n1(F26.mfGains + F26.mfFairValue), 'Yes, while cash is invested this way'],
      ['Interest on deposits and bonds', n1(F26.interestIncome), 'Yes'],
      ['Dividend from Saint-Gobain India (1.93% stake)', n1(F26.dividendSGIPL), 'Yes; the same in FY25'],
      ['Other (sundry, part of segment results)', n1(F26.otherIncomeTotal - F26.mfGains - F26.mfFairValue - F26.interestIncome - F26.dividendSGIPL), 'Mostly'],
      { hl: true, cells: ['**Total**', `**${n1(F26.otherIncomeTotal)}**`, `${Math.round(F26.otherIncomeTotal / F26.pbt * 100)}% of profit before tax`] },
    ], source: 'AR FY26 (other-income note)' } },
    { callout: '**Our view:** there are no one-offs to strip out here; reported EPS is the real EPS. Screener labels part of the treasury income "exceptional", but it comes in every year.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & payouts', kicker: 'Capital allocation', title: 'Capital allocation: careful, with a cash pile that keeps growing',
  blocks: [
    { p: `Grindwell Norton invested heavily in FY22-24 (a coated-abrasives line, ceramics at Halol, the PRS Permacel purchase) and has eased off since. Free cash flow was ₹${n0(at('fcf', 'FY25'))} cr and ₹${n0(at('fcf', 'FY26'))} cr in the last two years. About half of profit goes out as dividends (₹${F26.dps} a share for FY26). The rest has piled up: cash and investments reached ₹${n0(A.cashAndInvestments[b])} cr at Mar-2026, about ₹${n0(A.cashAndInvestments[b] / X.shares)} a share, including the Saint-Gobain India stake at ₹${n0(C.sgipl.fairValue)} cr.` },
    { pair: [
      { type: 'column', title: 'Capex peaked in FY23; cash flow has doubled since', unit: '₹ crore', x: L5, series: [{ name: 'Capex', values: L5.map(l => at('capex', l)), fmt: 'num' }, { name: 'Free cash flow', values: L5.map(l => at('fcf', l)), fmt: 'num' }], labels: 'all', source: 'Screener.in (FY23 capex includes PRS Permacel)' },
      { type: 'line', title: 'Return on capital employed: 28% in FY23, 21% now', unit: 'ROCE (%)', x: RL.slice(3), series: [{ name: 'ROCE', values: ratio('ROCE %').slice(3), fmt: 'pct0' }], labels: 'all', min: 10, max: 32, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-24', 'FY25-26', 'Five years'], rows: [
      ...[['Cash from operations', 'cfo'], ['Net profit', 'pat'], ['Capex (and the FY23 purchase)', 'capex'], ['Dividends paid', 'dividendsPaid']].map(([t, k]) => [t, n0(sumR(k, 'FY22', 'FY24')), n0(sumR(k, 'FY25', 'FY26')), n0(sumR(k, 'FY22', 'FY26'))]),
      { hl: true, cells: ['**Left over**', ...[['FY22', 'FY24'], ['FY25', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow' } },
    { callout: `**So what:** the core business earns ${Math.round(A.coreRoce[b])}% before tax on the capital it uses; idle money drags the reported ROCE down to ${A.roce[b]}%. A higher payout would lift returns. The company has not said it plans one, so we keep the payout at ${X.AS.payout[0]}%.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'No bank debt, and working capital at its leanest in years',
  blocks: [
    { p: `The only borrowings are lease liabilities (₹${n0(A.borrowings[b])} cr). Cash is tied up in the business for ${A.ccc[b]} days, down from ${A.ccc[ix('FY23')]} in FY23. Some of that is better stock control; the rest is slower payment to suppliers, up from ${A.payableDays[ix('FY23')]} to ${A.payableDays[b]} days. Saint-Gobain companies are part of it: the company owed them ₹${n0(C.relatedParty.payables.FY26)} cr at Mar-2026, against ₹${n0(C.relatedParty.payables.FY25)} cr a year earlier.` },
    { pair: [
      { type: 'column', title: 'Stock is flat on higher sales; payables are up', unit: '₹ crore (year end)', x: L5, series: [['Trade receivables', 'receivables'], ['Inventories', 'inventories'], ['Trade payables', 'payables']].map(([name, k]) => ({ name, values: L5.map(l => at(k, l)), fmt: 'num' })), labels: 'none', source: 'Screener.in' },
      { type: 'line', title: 'Cash tied up in the business: 39 days in FY26', unit: 'Cash conversion cycle (days)', x: RL.slice(3), series: [{ name: 'Days', values: ratio('Cash Conversion Cycle').slice(3), fmt: 'num' }], labels: 'all', min: 0, max: 140, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(at('netWorth', l))), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Lease liabilities', ...L5.map(l => n0(at('borrowings', l))), '', ''],
      ['Cash and investments', ...L5.map(l => n0(at('cashAndInvestments', l))), '', ''],
      { hl: true, cells: ['**Net cash and investments**', ...L5.map(l => `**${n0(-at('netDebt', l))}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Fixed assets and work in progress', ...L5.map(l => n0(at('fixedAssets', l) + at('cwip', l))), '', ''],
      ['Trade receivables', ...L5.map(l => n0(at('receivables', l))), '', ''],
      ['Inventories', ...L5.map(l => n0(at('inventories', l))), '', ''],
    ], source: 'Screener.in; GAM estimates' } },
    { p: `**Foreign exchange.** The company spends more in foreign currency (₹${n0(F26.fxOutflow)} cr in FY26) than it earns (₹${n0(F26.fxEarnings)} cr), so a weaker rupee hurts. It says its exposure is "appropriately hedged", yet it booked a net exchange loss of ₹${n1(F26.fxLoss)} cr in FY26 after a ₹${n1(F26.fxGainFY25)} cr gain in FY25 (AR FY26). The sum is small: ${n1(F26.fxLoss / F26.pbt * 100)}% of profit before tax.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Saint-Gobain 52%, Indian founding families 6%, and patient local funds',
  blocks: [
    { pair: [
      { type: 'line', title: 'Local institutions have replaced foreign ones', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 58% throughout', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 65, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

if (require.main === module) {
  const B = require('./GRINDWELL.research');
  const report = {
    symbol: 'GRINDWELL', listing: 'NSE: GRINDWELL · BSE: 506076', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Industrials',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: require('./GRINDWELL.partA2').statements }),
    statementNotes: B.statementNotes,
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
module.exports = { financials, capital, balance, ownershipBase };
