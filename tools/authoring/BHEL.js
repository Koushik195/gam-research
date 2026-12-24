// Authoring source for the Bharat Heavy Electricals initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; AR FY26 for company-basis items).
// Part B (BHEL.research.js + part2-6, shared BHEL.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/BHEL.js  (runs BHEL.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BHEL', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'BHEL.json');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('BHEL: model is past the initiation as-of; initiation.json and the multiples left unchanged (frozen).'); process.exit(0); }
if (require.main === module && require('./BHEL.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js BHEL, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research', ar: 'BHEL Annual Report FY26 (Financial Performance Trend, standalone)' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], SA = L5.map(l => SG.annual.find(a => a.fy === l));

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A lost decade, then a turnaround: revenue back above FY15 only in FY26, margin from losses to 7.6%',
  blocks: [
    { p: `BHEL's revenue was ₹${n0(A.sales[ix('FY15')])} cr in FY15, fell to ₹${n0(A.sales[ix('FY21')])} cr in FY21 as thermal ordering dried up and Covid stopped sites, and only passed the FY15 level in FY26 (₹${n0(A.sales[b])} cr). EBITDA (Screener basis, excluding other income) was negative in FY16, FY20 and FY21 (−₹${n0(-A.ebitda[ix('FY21')])} cr in FY21) and 3-5% of revenue in FY22-25. FY26 was the first year of the new cycle: revenue +${Math.round(A.salesGrowth[b])}%, EBITDA ₹${n0(A.ebitda[b])} cr (${A.ebitdaMargin[b].toFixed(1)}%), net profit ₹${n0(A.pat[b])} cr and EPS ₹${A.eps[b].toFixed(2)}, three times FY25. Employee cost, the biggest fixed cost, fell from ${Math.round(A.employeePct[ix('FY21')])}% of revenue in FY21 to ${Math.round(A.employeePct[b])}% in FY26 as headcount shrank from ${n0(SA[0].employees)} (FY22) to ${n0(SA[4].employees)} and revenue grew: that operating leverage is the core of the margin story.` },
    { pair: [
      { type: 'column', title: 'Revenue: a decade-long dip, then +19% a year in FY25-26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: losses in FY16, FY20-21; ₹1,600 cr in FY26', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'Employee cost: from 31% of revenue (FY21) to 19%', unit: 'Employee cost (% of revenue)', x: 'A.labels', from: 'FY15', series: [{ name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'all', source: 'Screener.in' },
      { type: 'line', title: 'EBITDA margin: negative in FY20-21, 7.6% in FY26', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: -20, max: 12, source: SRC.co },
    ] },
    { callout: '**Our view:** the FY26 turnaround is real (volume and fixed-cost leverage), but it is one year old and partly helped by items that do not repeat at will: an FX gain of ₹440 cr and a net provision write-back of ₹177 cr in FY26 (AR). FY22-24 profits leaned even more on write-backs (₹1,037-1,526 cr a year), which is why we treat the pre-FY26 history as near-zero earnings. We forecast EBITDA margin rising to {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} in FY27-29E as the orders won since FY24 are executed.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Twelve years of near-zero cash: operating cash barely covered dividends and capex',
  blocks: [
    { p: `Over FY15-26 BHEL generated only ₹${n0(A.cumulative.cfo)} cr of operating cash in total against ₹${n0(A.cumulative.pat)} cr of net profit, spent ₹${n0(A.cumulative.capex)} cr on capex and paid ₹${n0(A.cumulative.dividends)} cr of dividends (Screener). The gap was funded by running down the large cash pile it had built in the boom and by short-term borrowings (₹${n0(A.borrowings[b])} cr at Mar-2026). Returns have been far below the cost of capital: ROE ${A.roe[b].toFixed(1)}% in FY26 and 1-3% in FY22-25, ROCE ${SCR.rows['ROCE %'].at(-1)}% (Screener). FY25-26 broke the pattern: operating cash of ₹${n0(A.cfo[b - 1])} cr and ₹${n0(A.cfo[b])} cr as customer advances on new orders came in (contract liabilities ₹${n0(SA[2].contractLiab)} cr at Mar-24, ₹${n0(SA[4].contractLiab)} cr at Mar-26, AR) and collections reached 143% of revenue.` },
    { pair: [
      { type: 'column', title: 'Operating cash: negative in FY23-24, strong in FY25-26', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: below 10% for a decade', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      { hl: true, cells: ['**Left over**', ...[['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
      ['Memo: borrowings at the end', n0(A.borrowings[ix('FY23')]), n0(A.borrowings[b]), ''],
    ], source: 'Screener.in cash flow and balance sheet (consolidated)' } },
    { callout: `**The capital question:** BHEL needs little capex (₹671 cr in FY26, ~2% of revenue) but a lot of working capital: contract assets, inventory and receivables net of advances and payables were ~${Math.round(MOD.forecast.F.owcPct)}% of FY26 revenue on Screener's balance sheet. Our engine holds that ratio, so growth absorbs cash and free cash flow is ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr in FY27-29E. That is conservative: new orders carry advances (JM Financial expects working-capital days to fall from 164 to 105 in FY27E). The dividend stays at the 30% DIPAM floor.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: ₹29,400 cr of contract assets, advances up sharply, debt down',
  blocks: [
    { p: `At Mar-2026 BHEL (standalone, AR) held ₹${n0(SA[4].cashCo)} cr of cash and bank balances against ₹${n0(SA[4].borrowingsCo)} cr of short-term borrowings (working-capital loans and commercial paper), so it was net cash of ~₹${n0(SA[4].cashCo - SA[4].borrowingsCo)} cr. The asset side is dominated by **contract assets** (work done but not yet billable) of ₹${n0(SA[4].contractAssets)} cr, flat for five years at ₹26,500-29,400 cr, plus receivables of ₹${n0(SA[4].receivablesCo)} cr (100 days, the best in ten years) and inventory of ₹${n0(SA[4].inventoryCo)} cr (up ₹${n0(SA[4].inventoryCo - SA[3].inventoryCo)} cr in a year as manufacturing for new orders ramps up). On the other side, **customer advances** (contract liabilities) rose from ₹${n0(SA[2].contractLiab)} cr to ₹${n0(SA[4].contractLiab)} cr in two years: the new thermal orders came with advances, which is what turned operating cash positive.` },
    { pair: [
      { type: 'column', title: 'Customer advances tripled in two years', unit: '₹ crore (year end, standalone)', x: L5, series: [{ name: 'Contract assets', values: SA.map(a => a.contractAssets), fmt: 'num' }, { name: 'Customer advances', values: SA.map(a => a.contractLiab), fmt: 'num' }, { name: 'Trade receivables', values: SA.map(a => a.receivablesCo), fmt: 'num' }], labels: 'none', source: SRC.ar },
      { type: 'column', title: 'Cash up, borrowings down in FY26', unit: '₹ crore (year end, standalone)', x: L5, series: [{ name: 'Cash and bank', values: SA.map(a => a.cashCo), fmt: 'num' }, { name: 'Borrowings', values: SA.map(a => a.borrowingsCo), fmt: 'num' }], labels: 'all', source: SRC.ar },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth (Screener)', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (Screener)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      { hl: true, cells: ['**Cash and investments (forecasts: net of borrowings)**', ...L5.map(l => `**${n0(A.cashAndInvestments[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Contract assets (AR)', ...SA.map(a => n0(a.contractAssets)), '', ''],
      ['Trade receivables (AR)', ...SA.map(a => n0(a.receivablesCo)), '', ''],
      ['Inventory (AR)', ...SA.map(a => n0(a.inventoryCo)), '', ''],
      ['Customer advances / contract liabilities (AR)', ...SA.map(a => n0(a.contractLiab)), '', ''],
    ], source: 'Screener.in (consolidated); AR FY26 (standalone) for working-capital lines; GAM estimates for Mar-27E/28E' } },
    { callout: `**Risks on the asset side:** contract assets and receivables (₹38,600 cr together) are a key audit matter; ₹196 cr is overdue from a Sudanese customer and is still treated as good (₹177 cr PBT hit if provided, Q1FY27 results note); and customers' liquidated-damages claims for late delivery stand at ₹3,673 cr in contingent liabilities (₹2,942 cr a year earlier). Ratings improved: CRISIL upgraded BHEL to AA (stable) on 3-Jul-2026. In our model cash moves from ₹{{F.treasury.0|num}} cr (Mar-27E, net) to ₹{{F.treasury.2|num}} cr by Mar-29E because working capital grows with revenue.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government at 58.17% after a 5% sale; domestic funds bought it',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions absorbed the OFS', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government: 63.17% to 58.17% in Feb-2026', unit: 'Promoter (President of India) holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 18 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 50 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = require('./BHEL.research');
  const report = {
    symbol: 'BHEL', listing: 'NSE: BHEL · BSE: 500103', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Power Equipment',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
