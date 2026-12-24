// Authoring source for the AIA Engineering initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; minorities are negligible, so no patch).
// Part B (AIAENG.research.js + part2-6, shared AIAENG.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/AIAENG.js  (runs AIAENG.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'AIAENG', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'AIAENG.json');
// As-of guard (TCS.js precedent): once a results update moves assumptions.asOf past the initiation, initiation.json stays as published.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('AIAENG: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./AIAENG.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js AIAENG, then this script again.'); process.exit(0); }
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
const nt = l => A.cashAndInvestments[ix(l)] - A.borrowings[ix(l)] + (['FY25', 'FY26'].includes(l) ? OT : 0);
const oiShare = l => Math.round(A.otherIncome[ix(l)] / A.pbt[ix(l)] * 100);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit doubled in FY23 on price, not volume; since then revenue has gone sideways and other income has done the lifting',
  blocks: [
    { p: `Revenue was ₹${n0(A.sales[ix('FY19')])}-${n0(A.sales[ix('FY21')])} cr in FY19-21, then jumped to ₹${n0(A.sales[ix('FY23')])} cr in FY23 (+${Math.round(A.salesGrowth[ix('FY22')])}% and +${Math.round(A.salesGrowth[ix('FY23')])}%) as ferrochrome, scrap and freight costs were passed on and realisation rose from ₹106/kg to ₹166/kg. Since then it has drifted: ₹${n0(A.sales[ix('FY24')])} cr (FY24), ₹${n0(A.sales[ix('FY25')])} cr (FY25), ₹${n0(A.sales[b])} cr (FY26), a ${Math.abs(cg('sales', 'FY23', 'FY26')).toFixed(1)}% a year decline. EBITDA margin (Screener basis, excluding other income) rose from ${A.ebitdaMargin[ix('FY22')].toFixed(1)}% (FY22) to ${A.ebitdaMargin[b].toFixed(1)}% (FY26). Net profit grew from ₹${n0(A.pat[ix('FY22')])} cr to ₹${n0(A.pat[b])} cr, but other income (treasury gains, FX, the joint venture) supplied ${oiShare('FY26')}% of FY26 profit before tax, against ${oiShare('FY22')}% in FY22.` },
    { pair: [
      { type: 'column', title: 'Revenue: one step up in FY23, flat since', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 20% in FY22, 28.5% in FY26', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 35, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹620 cr to ₹1,269 cr in four years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Other income: now ~30% of pre-tax profit', unit: 'Other income (₹ crore, Screener)', x: 'A.labels', from: 'FY19', series: [{ name: 'Other income', ref: 'A.otherIncome', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { callout: `**Our view:** AIA is a high-margin, cash-rich business whose operating profit has grown only through price and mix since FY23. FY26's record profit (₹${n0(A.pat[b])} cr) had a ₹170 cr FX gain and a 20% tax rate behind it. We model FY27E profit of ₹{{F.pat.0|num}} cr, below FY26, then growth with volume: EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'A cash machine that keeps the cash: ₹4,650 cr of treasury, a 12% payout, and a head office now on the capex list',
  blocks: [
    { p: `AIA needs little capital: capex was ₹${n0(A.capex[ix('FY22')])}-${n0(A.capex[ix('FY24')])} cr a year in FY22-24 and ₹104 cr in FY26 (Q4FY26 presentation), against cash from operations of ₹${n0(sumR('cfo', 'FY22', 'FY26'))} cr over five years. Capacity is 436,000 tonnes a year against 258,002 t sold, about 59% used, so growth needs no new plant for years (management: 70-75% is achievable). Shareholders got dividends of ₹16 a share (12% of profit) and one buyback (₹500 cr at ₹5,000 in Aug-2024, plus ₹116 cr of buyback tax). The rest piled up. FY27 capex is now guided at ₹350-400 cr, of which ₹170-200 cr is a new corporate house and ₹50-100 cr land for future capacity (Q1FY27 call). Return on equity is {{F.roe.0|pct}} in FY27E on our numbers, against ROCE of ${SCR.rows['ROCE %'].at(-1)}% (Screener, FY26) that management says would be far higher "without this cash".` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 17-25% with the cash inside', unit: 'Return on capital employed (%)', x: RL, from: 'FY19', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY22', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY22', 'FY26'))],
      ['Buyback incl. tax (FY25)', '–', '616', '616'],
      { hl: true, cells: ['**Left over (added to treasury, before treasury income)**', ...[['FY22', 'FY23', 0], ['FY24', 'FY26', 616], ['FY22', 'FY26', 616]].map(([a, z, bb]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z) - bb)}**`)] },
    ], source: 'Screener.in cash flow (consolidated); AR FY26 note 21 (buyback)' } },
    { callout: '**The capital question:** the board says it will hold "a little higher cash ... for a few more quarters" while the mining trials play out, then decide on distribution (Q1FY27 call). We model no buyback and a 12% payout, so net treasury rises to ₹{{F.treasury.1|num}} cr by Mar-28E, about ₹660 a share. A buyback or special dividend would lift return on equity but not EPS much, since the cash already earns ~6.5%.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt, ₹4,650 cr of treasury, and working capital that swells with the receivables cycle',
  blocks: [
    { p: `At Mar-2026 AIA had no borrowings (lease liabilities ₹10 cr; the ₹485 cr tri-party repo of Mar-2025 was a treasury arbitrage, repaid). Treasury was ₹${n0(A.investments[b])} cr of investments (debt mutual funds ₹3,681 cr, bonds ₹388 cr, government securities ₹89 cr; AR FY26 note 15), ₹${n0(A.cash[b])} cr of cash and bank, and a ₹${n0(OT)} cr inter-corporate deposit at 10% inside loans (note 18). Working capital is heavy for an exporter shipping to mines on four continents: inventory of ₹${n0(A.inventories[b])} cr and receivables of ₹${n0(A.receivables[b])} cr (84 days, up from 74) against payables of ₹${n0(A.payables[b])} cr. Q1FY27 receivables rose to 90 days.` },
    { pair: [
      { type: 'column', title: 'Net treasury tripled from ₹1,550 cr (FY22) to ₹4,650 cr', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Net treasury', values: L5.map(l => Math.round(nt(l))), fmt: 'num' }, { name: 'Borrowings', values: L5.map(l => A.borrowings[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in; AR FY26' },
      { type: 'line', title: 'Working-capital days: 100-190, swinging with receivables', unit: 'Days (of revenue)', x: RL, from: 'FY19', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Working-capital days', values: SCR.rows['Working Capital Days'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash, bank and investments', ...L5.map(l => n0(A.cashAndInvestments[ix(l)])), '', ''],
      ['Inter-corporate deposit (in loans)', ...L5.map(l => (['FY25', 'FY26'].includes(l) ? n0(OT) : '–')), '', ''],
      { hl: true, cells: ['**Net treasury (forecasts: engine net cash)**', ...L5.map(l => `**${n0(nt(l))}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); AR FY26 notes 15-18 and 26; GAM estimates for Mar-27E/28E' } },
    { callout: 'Balance-sheet risk is close to nil. The questions are about use of cash (a head office, land, possibly overseas plants) and about the receivables cycle: FY26 operating cash flow fell to ₹592 cr (47% of profit) as receivables rose ₹340 cr in Q4. Our model keeps working capital at FY26\'s share of revenue.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founder 58.5%, domestic funds 22%, foreign funds 17%, retail under 3%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic funds have bought what foreign funds sold', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: up a third in two years', unit: 'Number of shareholders', x: MOD.shareholding.periods, series: [{ name: 'Shareholders', values: MOD.shareholding.rows['No. of Shareholders'], fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./AIAENG.partA2'));

if (require.main === module) {
  const B = require('./AIAENG.research');
  const report = {
    symbol: 'AIAENG', listing: 'NSE: AIAENG · BSE: 532683', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Engineering',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
