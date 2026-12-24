// Authoring source for the Triveni Turbine initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no minorities, so no patch).
// Part B (TRITURBINE.research.js + part2-6, shared TRITURBINE.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/TRITURBINE.js  (runs TRITURBINE.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'TRITURBINE', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'TRITURBINE.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/TRITURBINE.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('TRITURBINE: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./TRITURBINE.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js TRITURBINE, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const OT = MOD.forecast.assumptions.otherTreasury.base;
const nt = l => A.cashAndInvestments[ix(l)] - A.borrowings[ix(l)] + (l === 'FY26' ? OT : 0);
const T = C.fy26.treasury;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue 3.1x in five years at a steady ~20% margin; FY26 was the first pause',
  blocks: [
    { p: `Revenue fell to ₹${n0(A.sales[ix('FY21')])} cr in the COVID year and then grew ${Math.round(cg('sales', 'FY21', 'FY25'))}% a year to ₹${n0(A.sales[ix('FY25')])} cr in FY25, helped by the end of the GE joint venture in Sep-2021, which let Triveni sell turbines up to 100 MW on its own, and by exports (from 30% of revenue in FY22 to 58% in FY26). FY26 grew only ${Math.round(A.salesGrowth[b])}%. EBITDA margin (Screener basis, excluding other income) has been remarkably stable: ${Math.round(A.ebitdaMargin[ix('FY22')])}-${Math.round(A.ebitdaMargin[ix('FY24')])}% in FY22-24, ${A.ebitdaMargin[ix('FY25')].toFixed(1)}% in FY25 and ${A.ebitdaMargin[b].toFixed(1)}% in FY26. Net profit went from ₹${n0(A.pat[ix('FY21')])} cr to ₹${n0(A.pat[b])} cr. Two items distort the line: FY22 includes a ₹198 cr pre-tax gain from the GE settlement (so FY23 looks like a fall), and FY26 a ₹16 cr labour-code charge.` },
    { pair: [
      { type: 'column', title: 'Revenue: tripled from FY21 to FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 18-23% for a decade', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: FY22 inflated by the GE settlement', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Other income: treasury income on ~₹1,000 cr of cash', unit: 'Other income (₹ crore, Screener; incl. exceptional items)', x: 'A.labels', from: 'FY19', series: [{ name: 'Other income', ref: 'A.otherIncome', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { callout: '**Our view:** Triveni has turned scale into profit without losing margin, which few Indian capital-goods makers manage. The problem now is growth, not margin: order intake was flat in FY26 and Q1FY27 profit fell 21% on a weak mix. We model EBITDA margin of 18.5% / 21.0% / 21.5% for FY27-29E: a dip this year, then back to the FY25-26 level as the low-margin NTPC order ends and aftermarket and exports grow.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & returns', kicker: 'Capital allocation', title: 'Asset-light: capex is 2-3% of revenue, so most profit comes back as cash, dividends or a buyback',
  blocks: [
    { p: `Triveni makes turbines in two plants in Bengaluru (Peenya and Sompura) and buys in 30-70% of each order's value (Q1FY27 call). Capex was ₹${n0(A.capex[ix('FY22')])}-${n0(A.capex[ix('FY25')])} cr a year in FY22-25 and ₹${n0(A.capex[b])} cr in FY26 (corporate office, machines, the Sompura testing extension). Return on equity was ${Math.round(A.roe[ix('FY24')])}% in FY24, ${Math.round(A.roe[ix('FY25')])}% in FY25 and ${Math.round(A.roe[b])}% in FY26 despite ~₹1,000 cr of cash earning 7%; ROCE (Screener) ${SCR.rows['ROCE %'].at(-1)}%. Cash went to shareholders: a ₹190 cr buyback at ₹350 in Dec-2022 (₹236 cr with tax and costs) and dividends of ₹${n0(A.dividendsPaid[b])} cr in FY26 (₹4.25 a share). On our forecasts ROE is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E.` },
    { pair: [
      { type: 'column', title: 'Cash from operations fell as receivables rose', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 41% in FY25, 34% in FY26', unit: 'Return on capital employed (%)', x: RL, from: 'FY19', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 50, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit (FY22 incl. GE settlement)', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY22', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY22', 'FY26'))],
      ['Buyback (incl. tax and costs)', '236', '0', '236'],
      { hl: true, cells: ['**Left over**', ...[['FY22', 'FY23', 236], ['FY24', 'FY26', 0], ['FY22', 'FY26', 236]].map(([a, z, bb]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z) - bb)}**`)] },
    ], source: 'Screener.in cash flow (consolidated); AR FY23 (buyback ₹2,356 mn incl. tax and costs)' } },
    { callout: `**The capital question is simple here:** Triveni needs little capital, so the questions are whether working capital keeps rising (receivables of ₹${n0(C.fy26.receivables)} cr at Mar-2026, ${C.fy26.receivableDays} days against ${C.fy26.receivableDaysPrior}) and what it does with the cash pile. We model free cash flow of ₹{{F.fcf.0|num}} cr in FY27E and ₹{{F.fcf.1|num}} cr in FY28E and a 38% payout, so net cash keeps building.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Debt-free with ~₹970 cr of treasury, about 6% of the market value`,
  blocks: [
    { p: `At Mar-2026 Triveni had no borrowings except ₹${n0(A.borrowings[b])} cr of lease liabilities. Treasury was ₹${n0(T.total)} cr: cash ₹${n0(T.cash)} cr, other bank balances ₹${n0(T.otherBankBalances)} cr, debt mutual funds ₹${n0(T.currentInvestments)} cr, and ₹${n0(OT)} cr of bank deposits with original maturity over a year that the accounts show inside other financial assets (AR FY26 note 7). We add those deposits to treasury (they are cash, not working capital), so net treasury is ₹${n0(nt('FY26'))} cr, ${Math.round(nt('FY26') / (MOD.price.last * A.shares[b]) * 100)}% of the 30-Sep market value. Customers' advances (₹${n0(287)} cr) and trade payables (₹${n0(C.fy26.tradePayables)} cr) fund most of the inventory and receivables; working capital is usually negative at quarter ends (Q4FY26 call), but receivables jumped at Mar-2026 on year-end billing of large projects.` },
    { pair: [
      { type: 'column', title: 'Treasury: steady near ₹600 cr on Screener\'s lines, ~₹970 cr with long deposits', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Cash and investments (Screener)', values: L5.map(l => A.cashAndInvestments[ix(l)]), fmt: 'num' }, { name: 'Borrowings (leases)', values: L5.map(l => A.borrowings[ix(l)]), fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY26 note 7' },
      { type: 'line', title: 'Working-capital days turned positive in FY25-26', unit: 'Days (of revenue)', x: RL, from: 'FY19', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Working-capital days', values: SCR.rows['Working Capital Days'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (lease liabilities)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash, bank and investments (Screener)', ...L5.map(l => n0(A.cashAndInvestments[ix(l)])), '', ''],
      ['Long bank deposits in other assets', ...L5.map(l => (l === 'FY26' ? n0(OT) : 'n.d.')), '', ''],
      { hl: true, cells: ['**Net treasury (forecasts: engine net cash)**', ...L5.map(l => `**${n0(nt(l))}${l === 'FY26' ? '' : '*'}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); AR FY26 note 7; GAM estimates for Mar-27E/28E. *Before Mar-2026, long deposits inside other assets are not separated (n.d.), so net treasury is understated.' } },
    { callout: 'Nothing to worry about on solvency. The watch-points are receivables (₹639 cr, up 76% in a year) and the share of treasury income in profit: other income was 13-16% of FY26 pre-tax profit (Screener and reported bases). Net treasury is ~₹29 a share, about 5% of the price, so the P/E is paying for cash only at the margin.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Sawhney family 55.8%, foreign funds 21%, domestic funds 16%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds sold through FY26; domestic funds bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: peaked in 2025', unit: 'Number of shareholders', x: MOD.shareholding.periods, series: [{ name: 'Shareholders', values: MOD.shareholding.rows['No. of Shareholders'], fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./TRITURBINE.partA2'));

if (require.main === module) {
  const B = require('./TRITURBINE.research');
  const report = {
    symbol: 'TRITURBINE', listing: 'NSE: TRITURBINE · BSE: 533655', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Electricals',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
