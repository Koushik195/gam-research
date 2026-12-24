// Authoring source for the Suzlon Energy initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; FY26 EPS on 1,371.55 cr shares, SUZLON.patch.js).
// Part B (SUZLON.research.js + part2-6, shared SUZLON.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/SUZLON.js  (runs SUZLON.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SUZLON', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'SUZLON.json');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SUZLON: model is past the initiation as-of; initiation.json and the derived multiples left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./SUZLON.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js SUZLON, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l), OT = MOD.forecast.assumptions.otherTreasury.base;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const NCB = { FY24: 831, FY25: 1071, FY26: OT }; // non-current bank balances (AR FY24, FY26)

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From ₹9,000 cr losses to ₹16,700 cr of revenue at an 18% margin; FY25-26 profits are flattered by tax credits',
  blocks: [
    { p: `Suzlon's revenue fell from ₹${n0(A.sales[ix('FY15')])} cr in FY15 to ₹${n0(A.sales[ix('FY20')])} cr in FY20 as the debt crisis starved it of working capital; it lost money in FY15, FY18, FY19, FY20 and FY22, and the profits of FY21 and FY23 came from restructuring gains (exceptional items ₹803 cr and ₹2,719 cr). The turn came with clean balance sheets and the wind-auction revival: revenue +${Math.round(A.salesGrowth[ix('FY25')])}% in FY25 and +${Math.round(A.salesGrowth[b])}% in FY26 to ₹${n0(A.sales[b])} cr, EBITDA from ₹${n0(A.ebitda[ix('FY24')])} cr to ₹${n0(A.ebitda[b])} cr (margin ${Math.round(A.ebitdaMargin[ix('FY24')])}% to ${Math.round(A.ebitdaMargin[b])}%), on deliveries of 710 MW, 1,550 MW and 2,456 MW. Reported profit (₹${n0(A.pat[ix('FY25')])} cr FY25, ₹${n0(A.pat[b])} cr FY26) includes ₹639 cr and ₹749 cr of net deferred-tax credits: before them and the FY26 exceptional gain, profit was ~₹1,440 cr and ~₹2,090 cr. Employee cost fell from ${Math.round(A.employeePct[ix('FY20')])}% of revenue (FY20) to ${Math.round(A.employeePct[b])}%; material cost rose to ${Math.round(A.materialPct[b])}% as turbine supply and EPC (lower-margin than service) grew.` },
    { pair: [
      { type: 'column', title: 'Revenue: halved to FY21, then 5x by FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 14-18% since FY21', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: -30, max: 25, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: losses, gains, then tax credits', unit: 'Net profit, reported (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Employee cost fell from 27% to 7% of revenue', unit: '% of revenue', x: 'A.labels', from: 'FY17', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }, { name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'last', source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the operating turnaround is real (EBITDA ₹537 cr in FY21, ₹3,025 cr in FY26), but the headline P/E is not: FY26 reported EPS of ₹2.33 contains ~₹0.74 of deferred-tax credits, and from FY27 the P&L carries a ~22-25% (non-cash) tax charge. We forecast EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E and EPS of ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capex is modest (~₹700 cr a year); working capital, not plant, absorbs the cash',
  blocks: [
    { p: `Capex rose from ₹${n0(A.capex[ix('FY24')])} cr (FY24) to ₹${n0(A.capex[b])} cr in FY26 (AR: ₹577 cr, of which WTG ₹459 cr and SE Forge ₹100 cr) for blade factories (new lease-backed sites added ₹255 cr of right-of-use assets) and IPR on new turbines. Management guides ~₹700 cr ± ₹100 cr a year (Q1FY27 call) and caps DevCo land and connectivity at ₹500 cr (₹200-300 cr deployed), which sits in inventory. The bigger use of cash is working capital: receivables rose ₹2,620 cr in FY26 to ₹6,487 cr (137 debtor days) on PSU contracts and inventory ₹1,278 cr. Cash from operations was ₹${n0(A.cfo[b])} cr (${Math.round(A.cfo[b] / A.ebitda[b] * 100)}% of EBITDA). Screener ROCE was ${SCR.rows['ROCE %'].at(-1)}% in FY26; on our numbers ROE is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E with no dividend.` },
    { pair: [
      { type: 'column', title: 'Operating cash lags EBITDA as receivables grow', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'EBITDA', ref: 'A.ebitda', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: from −48% (FY20) to 34% (FY26)', unit: 'Return on capital employed (%)', x: RL, from: 'FY19', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['EBITDA', n0(sumR('ebitda', 'FY22', 'FY23')), n0(sumR('ebitda', 'FY24', 'FY26')), n0(sumR('ebitda', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Equity raised (rights issue ₹1,200 cr in two calls, QIP ₹2,000 cr; approximate)', '~1,090', '~2,070', '~3,160'],
      ['Change in borrowings (incl. leases)', n0(A.borrowings[ix('FY23')] - A.borrowings[ix('FY21')]), n0(A.borrowings[b] - A.borrowings[ix('FY23')]), n0(A.borrowings[b] - A.borrowings[ix('FY21')])],
      { hl: true, cells: ['**Dividends**', '**0**', '**0**', '**0**'] },
    ], source: 'Screener.in cash flow and balance sheet; AR FY23 and FY24 (rights issue ₹600 cr on allotment Oct-2022, call money from Mar-2023; ₹99 cr of rights money and the ₹1,967 cr net QIP fell in FY24). FY23 borrowings fell mostly by OCD conversion into equity, not cash.' } },
    { callout: '**The capital question:** Suzlon 2.0 (EPC to 50% of orders by FY28, DevCo land, BESS, solar, exports) makes the business more capital-hungry. Geojit expects ROCE to fall to 23% by FY28E. The company has paid no dividend since its restructuring and says it is conserving resources.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Net worth from −₹10,983 cr (FY20) to ₹9,464 cr; ₹2,384 cr of net cash, part of it pledged to banks`,
  blocks: [
    { p: `At Mar-2026 Suzlon had ₹264 cr of borrowings (all in Renom and SE Forge; the parent has no fund-based debt) and ₹${n0(A.borrowings[b] - 264)} cr of lease liabilities, against ₹${n0(A.cash[b])} cr of current cash, ₹${n0(OT)} cr of non-current bank deposits (held mostly under lien against bank guarantees) and ₹${n0(A.investments[b])} cr of mutual funds: net cash ₹2,384 cr on the company's definition (₹2,322 cr at Jun-2026). The bigger items are working capital: receivables ₹${n0(A.receivables[b])} cr, inventory ₹${n0(A.inventories[b])} cr, payables ₹${n0(A.payables[b])} cr and customer advances (contract liabilities) ₹1,977 cr. A deferred-tax asset of ₹1,394 cr (₹645 cr a year earlier) sits in other assets. The company runs on non-fund-based limits (bank guarantees and letters of credit, ₹7,000 cr tied up in Nov-2025): their charges (₹239 cr in FY26) are most of the finance cost.` },
    { pair: [
      { type: 'column', title: 'Receivables doubled in two years', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'column', title: 'Net worth: negative until FY22, ₹9,464 cr at FY26', unit: '₹ crore (year end)', x: 'A.labels', from: 'FY17', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings incl. leases', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and current investments', ...L5.map(l => n0(A.cash[ix(l)] + A.investments[ix(l)])), '', ''],
      ['Non-current bank deposits (mostly under lien)', '–', '–', ...['FY24', 'FY25', 'FY26'].map(l => n0(NCB[l])), '', ''],
      { hl: true, cells: ['**Net cash (forecasts: engine net treasury, after leases)**', ...L5.map(l => `**${n0(A.cash[ix(l)] + A.investments[ix(l)] + (NCB[l] || 0) - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); AR FY24 and FY26 (non-current bank balances); GAM estimates for Mar-27E/28E. Non-current deposits for FY22-23 not separated.' } },
    { callout: `**Two balance-sheet points:** (1) about half the "net cash" is deposits under lien that back bank guarantees, so it is not free to distribute while the business grows; (2) our model holds operating working capital (incl. the deferred-tax asset) at FY26's ${MOD.forecast.F.owcPct.toFixed(0)}% of revenue, so cash builds slowly (₹{{F.treasury.2|num}} cr net by Mar-29E). If receivables keep rising faster than revenue, it will build more slowly still.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Tanti family owns under 12%; foreign funds and 55 lakh retail holders own the rest',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds up from 18% to 24% since Dec-2023', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Retail shareholders: 35 lakh to 55 lakh', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./SUZLON.partA2'));

if (require.main === module) {
  const B = require('./SUZLON.research');
  const report = {
    symbol: 'SUZLON', listing: 'NSE: SUZLON · BSE: 532667', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Renewables',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
