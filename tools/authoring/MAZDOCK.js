// Authoring source for the Mazagon Dock Shipbuilders initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Colombo Dockyard from 19-Jan-2026).
// Part B (MAZDOCK.research.js + part2-6, shared MAZDOCK.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/MAZDOCK.js  (runs MAZDOCK.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'MAZDOCK', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'MAZDOCK.json');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('MAZDOCK: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./MAZDOCK.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js MAZDOCK, then this script again.'); process.exit(0); }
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

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Six flat years, then a boom: revenue x3 and EBITDA margin from 6% to 17% as two big programmes reached the profitable end',
  blocks: [
    { p: `Mazagon Dock's revenue was stuck at ₹3,500-4,900 cr from FY15 to FY21 and its EBITDA margin (before other income) at 4-8%: most of the profit was interest on customer advances (other income was ${Math.round(A.otherIncomeShare[ix('FY21')])}% of pre-tax profit in FY21). Then two large naval programmes (the four P-15B destroyers and the six P-75 Scorpene submarines) reached their delivery years, and the four P-17A frigates their peak build. Revenue rose from ₹${n0(A.sales[ix('FY21')])} cr in FY21 to ₹${n0(A.sales[b])} cr in FY26 (${Math.round(cg('sales', 'FY21', 'FY26'))}% a year), the EBITDA margin from ${A.ebitdaMargin[ix('FY21')].toFixed(1)}% to ${A.ebitdaMargin[ix('FY25')].toFixed(1)}% in FY25 and ${A.ebitdaMargin[b].toFixed(1)}% in FY26, and net profit from ₹${n0(A.pat[ix('FY21')])} cr to ₹${n0(A.pat[b])} cr (${Math.round(cg('pat', 'FY21', 'FY26'))}% a year). Management explains the margin plainly: a shipyard books cautiously while a ship is being built and releases the unused warranty and cost provisions when it is finished, so "at the completion of the project ... our margins are high", while new projects run at "around 12% to 15%" (CFO, Oct-2025 call).` },
    { pair: [
      { type: 'column', title: 'Revenue: flat for six years, then tripled', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 4-8% before FY23, 15-18% since', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 22, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: five times FY21', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Interest on customer money: from ~80% of pre-tax profit to ~35%', unit: 'Other income (% of profit before tax)', x: 'A.labels', from: 'FY16', series: [{ name: 'Other income share', ref: 'A.otherIncomeShare', fmt: 'pct0' }], labels: 'all', min: 0, max: 100, source: 'Screener.in; AR FY26 note 29: interest on bank deposits ₹1,008 cr of ₹1,139 cr other income' },
    ] },
    { callout: '**Our view:** FY23-26 was the harvest of contracts signed in 2005-2015 (P-75 in 2005, P-15B in 2011, P-17A in 2015). All fourteen of those vessels (four destroyers, six submarines, four frigates) have now been delivered (the last frigate on 30-Apr-2026), and the next big submarine contracts were still unsigned on 30-Sep-2026. The margin and the revenue of the next three years depend on how fast new orders replace them, and new orders start at lower margins.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Customers fund the yard: tiny capex, high ROE, and a cash pile that is mostly the Navy\'s money',
  blocks: [
    { p: `Mazagon Dock needs little capital of its own. Over FY16-26 Screener's operating cash flow (which excludes interest received) added up to only ₹${n0(A.cumulative.cfo)} cr against ₹${n0(A.cumulative.pat)} cr of net profit; capex was ₹${n0(A.cumulative.capex)} cr and dividends ₹${n0(A.cumulative.dividends)} cr. The gap was filled by interest on deposits (₹${n0(sumR('otherIncome', 'FY21', 'FY26'))} cr of other income in FY21-26, almost all interest) and by swings in customer advances. Capex is rising: ₹472 cr in FY26 on the standalone books (cranes, the 12,000-tonne floating dry dock, Nhava yard and the South Yard Annex; AR FY26), ~₹1,000 cr planned for Nhava and the South Yard Annex and ~₹1,000 cr for P-75(I) infrastructure, plus a ~₹5,000 cr greenfield commercial yard under study (CMD, Oct-2025 call). ROE was ${Math.round(A.roe[b])}% in FY26 (Screener), down from ${Math.round(A.roe[ix('FY24')])}% in FY24 as equity grew faster than profit.` },
    { pair: [
      { type: 'column', title: 'Operating cash swings with advances: −₹2,654 cr in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE above 30% since FY23', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 50, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations (excl. interest received)', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Other income (mostly interest on deposits)', n0(sumR('otherIncome', 'FY21', 'FY23')), n0(sumR('otherIncome', 'FY24', 'FY26')), n0(sumR('otherIncome', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      ['Memo: cash and investments at the end', n0(A.cashAndInvestments[ix('FY23')]), n0(A.cashAndInvestments[b]), ''],
    ], source: 'Screener.in cash flow (consolidated). Screener shows interest received under investing cash flow.' } },
    { callout: `**The capital question:** dividends follow the government's rule for state-owned companies (at least 30% of profit or 4% of net worth); MDL paid ₹18.12 a share for FY26, ~30% of standalone profit. The cash is not idle shareholder money: ₹10,303 cr of it was owed to customers as contract liabilities at Mar-2026. As the delivered programmes' advances are used up and new contracts start, cash moves with the order cycle, not with profit. Our model holds operating working capital at FY26's ${Math.round(F.owcPct)}% of revenue; free cash flow is ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr in FY27-29E.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: '₹13,096 cr of cash against ₹10,303 cr owed to customers: the advances are running down',
  blocks: [
    { p: `At Mar-2026 MDL had ₹${n0(A.cash[b])} cr of cash and bank deposits (₹2,731 cr of cash and short deposits plus ₹10,365 cr of other bank balances; AR FY26 notes 14-15, consolidated) and ₹${n0(A.investments[b])} cr of investments (mainly its 47.21% of Goa Shipyard, equity-accounted). All deposits sit in cash and bank balances, so no adjustment for deposits in other assets is needed. Borrowings of ₹${n0(A.borrowings[b])} cr are Colombo Dockyard's, consolidated from 19-Jan-2026; the parent has none. Against the cash, MDL owed customers ₹10,303 cr of contract liabilities (₹15,494 cr a year earlier) and suppliers ₹4,513 cr. As the P-15B, P-17A and P-75 vessels were delivered, contract liabilities fell by ₹5,191 cr in FY26, inventory fell from ₹${n0(A.inventories[ix('FY25')])} cr to ₹${n0(A.inventories[b])} cr and receivables rose to ₹${n0(A.receivables[b])} cr: operating cash flow was −₹${n0(-A.cfo[b])} cr and cash fell by ₹${n0(A.cash[ix('FY25')] - A.cash[b])} cr. The CFO also pointed to money received from the Navy in March-2025 and used in FY26 (Oct-2025 call).` },
    { pair: [
      { type: 'column', title: 'Cash peaked at ₹16,150 cr (Mar-25) and fell in FY26', unit: 'Cash and bank balances (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Inventory and liabilities shrink as programmes end', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Inventories', ref: 'A.inventories', fmt: 'num' }, { name: 'Other liabilities (mainly customer advances)', ref: 'A.otherLiab', fmt: 'num' }], labels: 'last', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (incl. leases)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      { hl: true, cells: ['**Cash and investments (forecasts: net of debt)**', ...L5.map(l => `**${n0(A.cashAndInvestments[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
      ['Other liabilities (contract liabilities, provisions)', ...L5.map(l => n0(A.otherLiab[ix(l)] - A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); AR FY26: contract liabilities ₹10,303 cr (₹15,494 cr at Mar-25), long-term provisions ₹1,408 cr; GAM estimates for Mar-27E/28E' } },
    { callout: `**What the cash is worth:** the cash is real and earns ~6.9% (₹1,008 cr of deposit interest in FY26), but most of it is customer money that will be spent building the ships it was paid for. We count it in the valuation, as the street does, and our model holds working capital at FY26's ${Math.round(F.owcPct)}% of revenue, which assumes new orders bring advances like the old ones. If the next submarine contracts are delayed or pay smaller advances, cash and the interest on it fall: every ₹1,000 cr of cash is ~₹50 cr of post-tax interest, ~₹1.2 a share of EPS.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government at 81.22% after the April-2025 sale; retail holds more than institutions',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic funds jumped in the 2025 share sale', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government: 84.83% to 81.22%', unit: 'Promoter (President of India) holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 70, max: 90, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, F, n0, SCR };
Object.assign(module.exports, require('./MAZDOCK.stmts'));

if (require.main === module) {
  const B = require('./MAZDOCK.research');
  const report = {
    symbol: 'MAZDOCK', listing: 'NSE: MAZDOCK · BSE: 543237', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Defence & Aerospace',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
