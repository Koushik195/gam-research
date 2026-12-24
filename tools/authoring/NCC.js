// Authoring source for the NCC Ltd initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). STANDALONE data.
// Part A (this file): chapters built on reported financials (Screener standalone, after NCC.patch.js; company presentations).
// Part B (NCC.research.js + part2-6, shared NCC.ctx.js / ctx1.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/NCC.js  (runs NCC.val.js first; if multiples or finance costs change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'NCC', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'NCC.json');
// As-of guard (as in TCS.js): after a results update moves assumptions.asOf, the 30-Sep initiation text stays frozen.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('NCC: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./NCC.val').syncMultiples().changed) { console.log('Inputs changed: run node src/model.js NCC, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research', ppt: 'NCC investor presentations (Q4FY26, Q1FY27) and results calls' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], SA = L5.map(l => SG.annual.find(a => a.fy === l)), SQ = SG.quarterly;
const B = CO.fy26.balance, Q1 = CO.q1fy27, intShare = i => A.interest[i] / A.ebitda[i] * 100;
const CASHINV = MOD.forecast.assumptions._cashAndInvestments, GD = [A.borrowings[b], ...F.treasury.map(t => CASHINV - t)];
const cagr = (a, z, n) => (Math.pow(z / a, 1 / n) - 1) * 100;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue more than doubled in four years, then fell; margin has slipped from 12% to 8%',
  blocks: [
    { p: `NCC's standalone revenue was ₹${n0(A.sales[ix('FY21')])} cr in FY21 and ₹${n0(A.sales[ix('FY25')])} cr in FY25 (${n1(cagr(A.sales[ix('FY21')], A.sales[ix('FY25')], 4))}% a year), then fell ${Math.round((1 - A.sales[b] / A.sales[b - 1]) * 100)}% to ₹${n0(A.sales[b])} cr in FY26 when state governments stopped paying on time for rural water projects and NCC slowed the work. EBITDA (before other income) was ₹${n0(A.ebitda[b])} cr: the margin, ${n1(A.ebitdaMargin[ix('FY20')])}% in FY20 and ${n1(A.ebitdaMargin[ix('FY23')])}% in FY23, was ${n1(A.ebitdaMargin[b])}% in FY26, as bids became more competitive and fixed costs were spread over less revenue. Finance costs (₹${n0(A.interest[b])} cr) take ${Math.round(intShare(b))}% of EBITDA. Net profit was ₹${n0(A.pat[b])} cr (EPS ₹${A.eps[b].toFixed(2)}), barely above FY23 (₹${n0(A.pat[ix('FY23')])} cr) on 31% more revenue, and about the same as FY19 (₹${n0(A.pat[ix('FY19')])} cr, EPS ₹${A.eps[ix('FY19')].toFixed(2)}).` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹7,256 cr (FY21) to ₹19,206 cr (FY25), then −9%', unit: 'Standalone revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: FY26 back to the FY19 and FY23 level', unit: 'Standalone net profit (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: about 12% in FY19-21, 8.3% in FY26', unit: 'Standalone EBITDA margin (%)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 14, source: SRC.co },
      { type: 'column', title: 'Finance costs took 45% of EBITDA in FY26', unit: 'Finance costs ÷ EBITDA (%)', x: A.labels.slice(-8), series: [{ name: 'Share of EBITDA', values: A.labels.slice(-8).map((_, i) => Math.round(intShare(b - 7 + i))), fmt: 'pct0' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** NCC has no shortage of work and no control over when it is paid for it. FY26 showed that: record orders, lower revenue. We forecast revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} and EBITDA margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E: a recovery from a weak base, inside management\'s guidance for FY27, with no return to the 10%+ margins of FY22-23. All figures in this report are standalone unless we say otherwise: that is the basis management guides on and brokers value; the subsidiaries (a coal-mining contract, real estate, smart meters) add about 17% to FY26 EPS on a consolidated basis.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Growth is paid for with working capital: FY26 needed ₹767 cr of new debt on lower revenue',
  blocks: [
    { p: `Over FY15-26 NCC made ₹${n0(A.cumulative.pat)} cr of net profit and ₹${n0(A.cumulative.cfo)} cr of operating cash (Screener, before interest paid) and spent ₹${n0(A.cumulative.capex)} cr on capex. The business needs little fixed capital in buildings and water, more in mining and tunnelling: capex was ₹${n0(A.capex[b])} cr in FY26 on Screener's cash flow (₹${n0(CO.fy26.capex)} cr on the company's count, including a tunnel-boring machine), against ₹${n0(A.capex[b - 1])} cr in FY25. What it needs most is working capital: unbilled revenue rose from ₹${n0(B.unbilledPrev)} cr to ₹${n0(B.unbilled)} cr in FY26 and retention money from ₹${n0(B.retentionPrev)} cr to ₹${n0(B.retention)} cr while revenue fell. Gross debt rose from ₹${n0(B.grossDebtPrev)} cr to ₹${n0(B.grossDebt)} cr in the year, and investments rose by ₹173 cr, mainly equity for the smart-meter subsidiaries.` },
    { pair: [
      { type: 'column', title: 'Operating cash has kept pace with profit, before interest', unit: '₹ crore (standalone)', x: A.labels.slice(-8), series: [{ name: 'Net profit', values: A.pat.slice(-8), fmt: 'num' }, { name: 'Cash from operations', values: A.cfo.slice(-8), fmt: 'num' }], labels: 'none', source: 'Screener.in (standalone cash flow; interest paid is shown in financing)' },
      { type: 'line', title: 'ROCE: 20-21% in FY24-25, 15% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', source: 'Screener.in (standalone; before tax)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, standalone)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Cash from operations (before interest paid)', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Finance costs charged', n0(sumR('interest', 'FY21', 'FY23')), n0(sumR('interest', 'FY24', 'FY26')), n0(sumR('interest', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      { hl: true, cells: ['**Left over after finance costs, capex and dividends**', ...[['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('interest', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow and profit and loss (standalone)' } },
    { callout: `**The capital question:** operating working capital was ~${Math.round(F.owcPct)}% of FY26 revenue on Screener's balance sheet (the company's own measure, excluding cash and margin money, is 28%; 27% at June 2026). Our engine holds that ratio, so growth absorbs cash: free cash flow is ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr in FY27-29E and gross debt rises from ₹${n0(GD[0])} cr to about ₹${n0(GD[3])} cr by Mar-2029. Management expects standalone debt to be stable or modestly lower by Mar-2027 as water dues are collected; we do not assume it. Return on equity was ${n1(A.roe[b])}% in FY26 and stays below 9% on our forecasts: under our ${n1(MOD.forecast.dcf.ke)}% discount rate. The dividend (₹2.20 a share since FY23, ${Math.round(2.2 / A.eps[b] * 100)}% of FY26 EPS) is affordable.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(B.unbilled + B.retention + B.tradeReceivables)} cr owed by clients against ₹${n0(B.netWorth)} cr of net worth`,
  blocks: [
    { p: `At 31-Mar-2026 NCC (standalone) had total assets of ₹${n0(B.totalAssets)} cr. Three lines are money owed by clients: **unbilled revenue** ₹${n0(B.unbilled)} cr (work done and booked as revenue, not yet certified by the client's engineer), **retention money** ₹${n0(B.retention)} cr (the 5-10% of each bill clients hold back until the defect period ends) and **trade receivables** ₹${n0(B.tradeReceivables)} cr (certified bills not yet paid). Together they are ${n1((B.unbilled + B.retention + B.tradeReceivables) / B.netWorth)} times net worth. They are funded by trade payables (₹${n0(B.tradePayables)} cr, mostly sub-contractors and suppliers who wait as NCC waits), clients' mobilisation advances (₹${n0(B.mobilisationAdvance)} cr, 60% of them interest-bearing at about 9.1%) and borrowings of ₹${n0(B.grossDebt)} cr. Cash was ₹${n0(B.cash)} cr plus ₹${n0(B.otherBank)} cr of margin deposits with banks. By June 2026 gross debt was ₹${n0(Q1.grossDebt)} cr and net debt ₹${n0(Q1.netDebt)} cr (0.31 times net worth); unbilled revenue had risen to ₹${n0(Q1.unbilled)} cr while receivables fell to ₹${n0(Q1.tradeReceivables)} cr.` },
    { pair: [
      { type: 'column', title: 'Standalone net debt: ₹706 cr (Mar-25) to ₹2,008 cr (Jun-26)', unit: '₹ crore (gross debt less cash; company definition)', x: SQ.filter(q => q.netDebt != null).map(q => q.q), series: [{ name: 'Net debt', values: SQ.filter(q => q.netDebt != null).map(q => q.netDebt), fmt: 'num' }], labels: 'all', source: SRC.ppt },
      { type: 'column', title: 'Working capital: 77 days (Mar-25), 119 at the peak, 95 (Jun-26)', unit: 'Net working capital excl. cash (days, standalone)', x: SQ.filter(q => q.nwcDays != null).map(q => q.q), series: [{ name: 'NWC days', values: SQ.filter(q => q.nwcDays != null).map(q => q.nwcDays), fmt: 'num' }], labels: 'all', source: SRC.ppt + ' (quarterly values read from the chart)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, standalone)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      { hl: true, cells: ['**Gross debt**', ...L5.map(l => `**${n0(A.borrowings[ix(l)])}**`), `**${n0(GD[1])}**`, `**${n0(GD[2])}**`] },
      ['Cash and margin deposits (Screener)', ...L5.map(l => n0(A.cash[ix(l)])), 'held flat', 'held flat'],
      ['Investments (mostly subsidiaries)', ...L5.map(l => n0(A.investments[ix(l)])), 'held flat', 'held flat'],
      ['Net debt, company definition (excl. margin deposits)', '', '', '', n0(B.netDebtPrev), n0(B.netDebt), '', ''],
      ['Trade-receivable days (company)', '', '', '', B.recvDaysPrev, B.recvDays, '', ''],
    ], source: 'Screener.in (standalone); NCC presentations; GAM estimates for Mar-27E/28E (working capital held at FY26\'s share of revenue; cash and investments held flat, so debt absorbs the cash flow)' } },
    { callout: `**Risks on the asset side:** (1) the auditor's one key audit matter is whether trade receivables and contract assets will be recovered; NCC provides only 1.5-2.5% against them (allowance on unbilled revenue ₹${n0(B.unbilledEcl)} cr); (2) Jal Jeevan Mission: ₹2,771 cr of receivables and unbilled revenue at June 2026, down from ₹3,015 cr at March on the Uttar Pradesh projects alone; collections are coming (₹610 cr in Q1FY27, ₹413 cr in July) but depend on state budgets; (3) ₹${n0(B.investments)} cr of investments and ₹${n0(B.loansGroup)} cr of loans to group companies sit outside the construction business; NCC has written down overseas subsidiaries in each of the last two years (₹38.6 cr in FY25, ₹21.5 cr in FY26); (4) disputed tax demands of ₹${n0(B.contingentTax)} cr, and many arbitrations whose outcome management will not forecast; the consolidated accounts also show disputes with NHAI of ₹512 cr under contingent liabilities (₹63 cr a year earlier).` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters hold only 23%; foreign investors have gone from 27% to 11% in two years',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs sold; domestic funds and the public bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 22.0% to 23.1%, bought in small steps', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 20, max: 25, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (standalone)',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (net of exceptional items)' },
      { key: 'interest', name: 'Finance costs', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income (net of exceptional items)' },
      { key: 'interest', name: 'Finance costs' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const P = require('./NCC.research');
  const report = {
    symbol: 'NCC', listing: 'NSE: NCC · BSE: 500294', date: '30 September 2026', rating: P.rating, analysts: 'GAM Research — Capital Goods & Construction',
    cover: P.cover,
    sections: P.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: P.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
