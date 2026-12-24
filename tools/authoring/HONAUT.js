// Authoring source for the Honeywell Automation India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, standalone = the whole company: no subsidiaries, so no
// patch). Part B (HONAUT.research.js + part2-6, shared HONAUT.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/HONAUT.js  (runs HONAUT.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'HONAUT', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'HONAUT.json');
// As-of guard (TCS.js precedent): after a results update the model is past 30-Sep-2026; the initiation text and its multiples stay frozen.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('HONAUT: model is past the initiation as-of; initiation.json and the multiples left unchanged (frozen).'); process.exit(0); }
if (require.main === module && require('./HONAUT.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js HONAUT, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const T = CO.fy26.treasury, F26 = CO.fy26, RP = CO.relatedParty, CTC = F26.costToComplete;
const SA = SG.annual.filter(a => a.cogsPct);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 59% since FY22, profit up 55%, but EPS is where it was in FY20: margins gave back the growth',
  blocks: [
    { p: `Revenue grew from ₹${n0(A.sales[ix('FY20')])} cr in FY20 to ₹${n0(A.sales[b])} cr in FY26 (${Math.round(cg('sales', 'FY20', 'FY26'))}% a year), with a dip in FY21-22 (COVID and chip shortages). Profit did not follow: net profit was ₹${n0(A.pat[ix('FY20')])} cr in FY20 and ₹${n0(A.pat[b])} cr in FY26, so EPS moved from ₹${n0(A.eps[ix('FY20')])} to ₹${n0(A.eps[b])} in six years. The reason is margin: the EBITDA margin (Screener basis, excluding other income) fell from ${A.ebitdaMargin[ix('FY20')].toFixed(1)}% in FY20-21 to ${A.ebitdaMargin[ix('FY22')].toFixed(1)}% in FY22, held at 14-15% to FY25 and fell to ${A.ebitdaMargin[b].toFixed(1)}% in FY26. Cost of goods sold rose from 53.2% of sales (FY23) to 61.5% (FY26, AR MD&A) as low-margin projects and loss provisions came through. Other income (₹${n0(A.otherIncome[b])} cr, ~${Math.round(A.otherIncome[b] / A.pbt[b] * 100)}% of pre-tax profit) is almost all interest on ₹3,800 cr of bank deposits.` },
    { pair: [
      { type: 'column', title: 'Revenue: +6% a year FY20-26, after a COVID and supply-chain dip', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: from 19-20% to 13%', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 5, max: 22, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: flat at ~₹525 cr for two years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Cost of goods: 53% of sales in FY23, 61.5% in FY26', unit: 'Cost of goods sold (% of sales)', x: SA.map(a => a.fy), series: [{ name: 'Cost of goods sold', values: SA.map(a => a.cogsPct), fmt: 'pct' }], labels: 'all', min: 40, max: 70, source: 'AR FY23-FY26, Management Discussion and Analysis' },
    ] },
    { callout: '**Our view:** HAIL grew its revenue but not its earning power. The FY23-26 squeeze was not commodities: it was project mix and execution (loss provisions of ₹100 cr+ a year in FY25-26). Q4FY26 (15.7%) and Q1FY27 (14.3%) are the first signs that it is easing; we model a recovery to 14-15%, not a return to FY21\'s 19-20%.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & the parent', kicker: 'Capital allocation', title: 'Capital allocation: cash piles up at ~5%, an 18-19% payout, and ~40% of revenue tied to Honeywell',
  blocks: [
    { p: `HAIL needs almost no capital: capex was ₹${n0(A.capex[ix('FY22')])}-${n0(A.capex[ix('FY26')])} cr a year in FY22-26 (under 1% of revenue) and fixed assets are ₹${n0(A.fixedAssets[b])} cr against ₹${n0(A.sales[b])} cr of revenue. But it pays out little: the FY26 dividend of ₹${F26.dps} a share (₹${n0(F26.dividendTotal)} cr) was ${Math.round(F26.dps / A.eps[b] * 100)}% of EPS; Honeywell received ₹${n0(F26.dividendToParent)} cr. The rest accumulates as bank deposits (₹${n0(T.total)} cr at Mar-2026) earning ~5%. That is why ROE fell from ${Math.round(A.roe[ix('FY21')])}% (FY21) to ${Math.round(A.roe[b])}% (FY26) while ROCE (Screener) fell from ${SCR.rows['ROCE %'][RL.indexOf('FY21')]}% to ${SCR.rows['ROCE %'].at(-1)}%: the operating business earns far more on its capital, but the cash dilutes returns.` },
    { p: `**The parent's share of the economics.** There is no royalty line. Instead Honeywell charges corporate overhead allocations (₹${n1(RP.overheadAlloc)} cr in FY26, ₹${n1(RP.overheadAllocFY25)} cr in FY25, ~3.4% of revenue). HAIL bought ₹${n0(RP.purchasesFromGroup)} cr of goods and services from group companies (₹${n0(RP.purchasesMeasurex)} cr from Honeywell Measurex, Ireland) and sold ₹${n0(RP.salesToGroup)} cr to them (~${RP.groupShareOfSales}% of revenue; AR FY26 note 29). Exports are almost entirely to Honeywell affiliates, so the transfer price on engineering services and contract manufacturing sets a third of HAIL's revenue.` },
    { pair: [
      { type: 'column', title: 'Cash from operations has tracked profit', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: from 35% (FY20) to 17% (FY26) as cash piled up and margins fell', unit: 'Return on capital employed (%)', x: RL, from: 'FY19', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY22', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Left over (added to deposits)**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow (standalone). Interest received on deposits sits in investing cash flow, so cash from operations excludes it.' } },
    { callout: '**So what:** the cash is a cushion, not a growth engine. At a 19% payout, deposits grow by ~₹500 cr a year; a higher payout or a special dividend would lift ROE, but the board has raised the dividend only ₹5 a share a year since FY22.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Debt-free with ₹3,806 cr of deposits; receivables and contract assets are the working-capital story',
  blocks: [
    { p: `At Mar-2026 HAIL had no borrowings except ₹${T.leases} cr of leases. Cash and deposits were ₹${n0(T.total)} cr (₹${n0(T.cashEq)} cr cash and short deposits, ₹${n0(T.otherBank)} cr deposits of 3-12 months; AR FY26 notes 7-8), about ${Math.round(T.total / (MOD.price.last * MOD.forecast.F.shares) * 100)}% of the market value at the as-of close. Trade receivables were ₹${n0(A.receivables[b])} cr (debtor days ${SCR.rows['Debtor Days'].at(-1)}) and unbilled contract assets a further ₹465 cr (note 21.1). Contingent liabilities are modest (₹${n0(F26.contingent.directTax + F26.contingent.indirectTax + F26.contingent.other + F26.contingent.thirdParty)} cr, mostly tax demands under appeal). The provision for estimated cost to complete on loss-making contracts was ₹${n1(CTC.closing)} cr at Mar-2026 after ₹${n1(CTC.additions)} cr of additions in FY26 (₹${n1(CTC.additionsFY25)} cr in FY25; note 35).` },
    { pair: [
      { type: 'column', title: 'Receivables grew with revenue', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Payable days have fallen; the cash cycle is now near zero', unit: 'Days', x: RL, from: 'FY19', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Payable days', values: SCR.rows['Days Payable'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (lease liabilities)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and bank deposits', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      { hl: true, cells: ['**Net cash (forecasts: engine net cash)**', ...L5.map(l => `**${n0(A.cash[ix(l)] - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (standalone); AR FY26; GAM estimates for Mar-27E/28E' } },
    { callout: `Our model holds operating working capital at FY26's ${MOD.forecast.F.owcPct.toFixed(1)}% of revenue; net cash rises to ₹{{F.treasury.1|num}} cr by Mar-2028 at a 19% payout.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Honeywell 75%, mutual funds ~10%, foreign funds 4%: a 25% free float',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds edged up; domestic institutions edged down', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Honeywell at 75% throughout: the most it can hold', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./HONAUT.partA2'));

if (require.main === module) {
  const B = require('./HONAUT.research');
  const report = {
    symbol: 'HONAUT', listing: 'NSE: HONAUT · BSE: 517174', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Electricals',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
