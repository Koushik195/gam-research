// Authoring source for the Garden Reach Shipbuilders & Engineers initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, standalone; GRSE has no subsidiaries).
// Part B (GRSE.research.js + part2-6, shared GRSE.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/GRSE.js  (runs GRSE.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GRSE', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'GRSE.json');
if (require.main === module && require('./GRSE.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js GRSE, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue x6 and EPS x5 since FY21 as P-17A and the ASW craft reached their peak build; the margin is still a thin 6-11%',
  blocks: [
    { p: `GRSE's revenue was ₹900-1,700 cr a year from FY15 to FY21 and its EBITDA margin (before other income) was between −17% and +7%: in most years interest on customer advances was nearly all of the profit (other income was ${Math.round(A.otherIncomeShare[ix('FY20')])}% of pre-tax profit in FY20). Then the three P-17A frigates (signed 2015), eight anti-submarine shallow-water craft (2019), four large survey vessels and the export ships all reached their heavy-build years. Revenue rose from ₹${n0(A.sales[ix('FY21')])} cr in FY21 to ₹${n0(A.sales[b])} cr in FY26 (${Math.round(cg('sales', 'FY21', 'FY26'))}% a year), net profit from ₹${n0(A.pat[ix('FY21')])} cr to ₹${n0(A.pat[b])} cr (${Math.round(cg('pat', 'FY21', 'FY26'))}% a year), and the EBITDA margin from ${A.ebitdaMargin[ix('FY23')].toFixed(1)}% (FY23) to ${A.ebitdaMargin[b].toFixed(1)}% (FY26). Eight ships were delivered in FY26, three of them on the last day of the year. FY26's margin was helped by re-estimating three contracts after amendments (₹62.6 cr of profit, AR note 48) and absorbed a ₹156 cr guarantee-repair provision for the delivered ships.` },
    { pair: [
      { type: 'column', title: 'Revenue: flat to FY21, then x6', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: never above 11.4%', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY18', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: -2, max: 14, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: five times FY21', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Interest on customer money: from ~95% of pre-tax profit to ~27%', unit: 'Other income (% of profit before tax)', x: 'A.labels', from: 'FY18', series: [{ name: 'Other income share', ref: 'A.otherIncomeShare', fmt: 'pct0' }], labels: 'all', min: 0, max: 110, source: 'Screener.in; AR FY26 note 21: interest income ₹246 cr of ₹274 cr other income' },
    ] },
    { callout: '**Our view:** FY22-27 is the harvest of two programmes signed in 2015-2019. By 30-Jun-2026 they were down to ₹6,334 cr of unexecuted work (P-17A ₹4,519 cr, ASW craft ₹1,815 cr), all due in FY27, and the order book had fallen to ₹13,596 cr, the lowest in ten years (CMD). The Next Generation Corvette order that should replace them was still unsigned on 30-Sep-2026, and in its design years it books only 3-5% of its value a year. FY28 revenue is likely to fall before it rises again.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'The Navy funds the yard: tiny capex, a 32% ROE and two ₹2,000 cr greenfield yards on the drawing board',
  blocks: [
    { p: `GRSE needs little capital of its own. Over FY15-26 Screener's operating cash flow (which excludes interest received) added up to ₹${n0(A.cumulative.cfo)} cr against ₹${n0(A.cumulative.pat)} cr of net profit; capex was ₹${n0(A.cumulative.capex)} cr and dividends ₹${n0(A.cumulative.dividends)} cr. The gap is interest: ₹${n0(sumR('otherIncome', 'FY21', 'FY26'))} cr of other income in FY21-26, almost all of it on deposits funded by customer advances. ROE rose from ${Math.round(A.roe[ix('FY21')])}% (FY21) to ${Math.round(A.roe[b])}% (FY26) on a net worth of only ₹${n0(A.netWorth[b])} cr. That is about to change: the CMD plans ~₹200 cr for two leased port premises, a ~₹2,200 cr greenfield yard at Raichak (West Bengal) and a ~₹2,000 cr shipbuilding, repair and recycling facility in Gujarat (PPP), to build ships the river site cannot (6-Aug-2026 call).` },
    { pair: [
      { type: 'column', title: 'Operating cash swings with advances: −₹290 cr in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY18', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE above 30% since FY24', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 50, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations (excl. interest received)', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Other income (mostly interest on deposits)', n0(sumR('otherIncome', 'FY21', 'FY23')), n0(sumR('otherIncome', 'FY24', 'FY26')), n0(sumR('otherIncome', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      ['Memo: cash and bank at the end', n0(A.cash[ix('FY23')]), n0(A.cash[b]), ''],
    ], source: 'Screener.in cash flow (standalone). Screener shows interest received under investing cash flow.' } },
    { callout: `**The capital question:** dividends follow the government's rule for state companies (at least 30% of profit or 4% of net worth); GRSE paid ₹19.60 a share for FY26, 30% of EPS. The new yards are the first real call on GRSE's own money since listing. Our model assumes ₹${F.capex.map(n0).join(' / ')} cr of capex in FY27-29E, funded from cash; with revenue falling in FY28E the advances shrink too, so free cash flow is ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr in FY27-29E.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: '₹3,388 cr of cash against ₹5,751 cr owed to customers: the cash pile is the Navy\'s float',
  blocks: [
    { p: `At Mar-2026 GRSE had ₹${n0(A.cash[b])} cr of cash and bank deposits (₹17 cr in current accounts and ₹3,371 cr of other bank balances, of which ₹210 cr is earmarked for the P-17A variable item; AR FY26 note 10) and borrowings of ₹${n0(A.borrowings[b])} cr (lease liabilities; no bank debt; CARE AAA). Against the cash it owed customers ₹5,751 cr of contract liabilities (₹6,900 cr a year earlier) and suppliers ₹${n0(A.payables[b])} cr. As eight ships were delivered in FY26, contract liabilities fell by ₹1,149 cr, receivables rose from ₹${n0(A.receivables[ix('FY25')])} cr to ₹${n0(A.receivables[b])} cr (three ships were handed over on 31-Mar-2026) and operating cash flow was −₹${n0(-A.cfo[b])} cr. Working capital is negative: customer money funds inventory (₹${n0(A.inventories[b])} cr) and more.` },
    { pair: [
      { type: 'column', title: 'Cash peaked at ₹4,328 cr (Mar-23) and has drifted down', unit: 'Cash and bank balances (₹ crore)', x: 'A.labels', from: 'FY18', series: [{ name: 'Cash', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Customer money shrinks as the big programmes end', unit: '₹ crore', x: 'A.labels', from: 'FY18', series: [{ name: 'Inventories', ref: 'A.inventories', fmt: 'num' }, { name: 'Other liabilities (mainly customer advances)', ref: 'A.otherLiab', fmt: 'num' }], labels: 'last', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (incl. leases)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      { hl: true, cells: ['**Cash and investments (forecasts: net of debt)**', ...L5.map(l => `**${n0(A.cashAndInvestments[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
      ['Other liabilities (contract liabilities, provisions)', ...L5.map(l => n0(A.otherLiab[ix(l)] - A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (standalone); AR FY26 notes 10, 18, 19: contract liabilities ₹5,751 cr (₹6,900 cr at Mar-25), guarantee-repair provision ₹165 cr; GAM estimates for Mar-27E/28E' } },
    { callout: `**What the cash is worth:** it is real and earns ~6.9% (₹246 cr of interest in FY26), but most of it is customer money that will be spent building the ships it was paid for. We count it in the valuation, as the street does (as for Mazagon Dock), and our model holds working capital at FY26's ${Math.round(F.owcPct)}% of revenue: when revenue falls in FY28E, the advances fall with it and net cash drifts down to ₹{{F.treasury.2|num}} cr by Mar-2029. A large NGC advance would reverse that; it is not in our numbers until signed. Every ₹1,000 cr of cash is ~₹48 cr of post-tax interest, ~₹4.2 a share of EPS.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government at 74.50% since the 2018 IPO, with no sale yet; institutions own barely 5%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions are a sliver; retail holds a fifth', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government: 74.50% every quarter', unit: 'Promoter (President of India) holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, F, n0, SCR };
Object.assign(module.exports, require('./GRSE.stmts'));

if (require.main === module) {
  const B = require('./GRSE.research');
  const report = {
    symbol: 'GRSE', listing: 'NSE: GRSE · BSE: 542011', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Defence & Aerospace',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
