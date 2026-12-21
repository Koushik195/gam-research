// Authoring source for the Kalpataru Projects International (KPIL) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated, after KPIL.patch.js; company presentations).
// Part B (KPIL.research.js + part2-6, shared KPIL.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/KPIL.js  (runs KPIL.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'KPIL', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'KPIL.json');
if (require.main === module && require('./KPIL.val').syncMultiples().changed) { console.log('Inputs changed: run node src/model.js KPIL, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; EBITDA and finance costs on the company\'s lines), GAM Research', ppt: 'KPIL investor presentations (Q4FY23 to Q1FY27)' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], SA = L5.map(l => SG.annual.find(a => a.fy === l)), SQ = SG.quarterly;
const B = CO.fy26.balance, FY26 = CO.fy26, Q1 = CO.q1fy27, intShare = i => A.interest[i] / A.ebitda[i] * 100;
const ND = [(A.borrowings[b] || 0) - (A.cash[b] || 0) - AS.otherTreasury.base, ...F.treasury.map(t => -t)];
const cagr = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue doubled in five years at an 8% margin; FY26 profit jumped because interest fell and losses stopped',
  blocks: [
    { p: `Kalpataru's revenue grew from ₹${n0(A.sales[ix('FY21')])} cr in FY21 to ₹${n0(A.sales[b])} cr in FY26 (${n1(cagr('sales', 'FY21', 'FY26'))}% a year), with JMC Projects, the buildings contractor it merged in January 2023, already inside the consolidated numbers throughout. EBITDA (before other income, with bank guarantee and commission charges inside costs, as the company reports it) was ₹${n0(A.ebitda[ix('FY21')])} cr in FY21 and ₹${n0(A.ebitda[b])} cr in FY26. The margin fell from ${n1(A.ebitdaMargin[ix('FY21')])}% to ${n1(A.ebitdaMargin[ix('FY22')])}% in FY22, when metal and freight costs rose on fixed-price orders, and has stayed between ${n1(A.ebitdaMargin[ix('FY22')])}% and ${n1(A.ebitdaMargin[b])}% for five years. Net profit did not grow at all between FY21 (₹${n0(A.pat[ix('FY21')])} cr, helped by ₹218 cr of gains on selling transmission lines) and FY25 (₹${n0(A.pat[ix('FY25')])} cr), then rose ${Math.round((A.pat[b] / A.pat[b - 1] - 1) * 100)}% to ₹${n0(A.pat[b])} cr in FY26: revenue +${Math.round((A.sales[b] / A.sales[b - 1] - 1) * 100)}%, finance costs down ₹${n0(A.interest[b - 1] - A.interest[b])} cr after the December 2024 share issue and better collections, and a net exceptional gain of ₹${n1(FY26.exceptional)} cr.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY21')])} cr to ₹${n0(A.sales[b])} cr in five years`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: `Net profit: flat for four years, then ₹${n0(A.pat[b])} cr`, unit: 'Net profit to shareholders (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 11-12% before FY22, about 8% since', unit: 'EBITDA margin (%, company basis)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 14, source: SRC.co },
      { type: 'column', title: `Finance costs: ${Math.round(intShare(b - 1))}% of EBITDA in FY25, ${Math.round(intShare(b))}% in FY26`, unit: 'Finance costs ÷ EBITDA (%)', x: A.labels.slice(-8), series: [{ name: 'Share of EBITDA', values: A.labels.slice(-8).map((_, i) => Math.round(intShare(b - 7 + i))), fmt: 'pct0' }], labels: 'all', source: SRC.co },
    ] },
    { callout: `**Our view:** Kalpataru is a volume story with a steady, thin margin. The margin before FY22 (11-12%) belonged to a different company: a tower maker and line builder that also owned transmission lines. Today's mix, with buildings, water and urban work, earns about 8%, and management guides to small annual gains, not a return to 11%. We forecast {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E (Q1FY27: ${n1(Q1.ebitdaMargin)}%). A note on the data: Screener's annual table counts bank commission and charges (₹${n0(FY26.bankCharges)} cr in FY26) as interest, which shows FY26 EBITDA of ₹2,432 cr (9.0%) and interest of ₹693 cr. We move them back into costs for every year from the annual reports, so EBITDA and finance costs here match the company's and the brokers'. Profit is the same either way.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Cash generation is good for a contractor; the capital lost was in Brazil and in road projects',
  blocks: [
    { p: `Over FY15-26 Kalpataru made ₹${n0(A.cumulative.pat)} cr of net profit and ₹${n0(A.cumulative.cfo)} cr of operating cash (Screener's cash flow, before interest paid) and spent ₹${n0(A.cumulative.capex)} cr on capex, part of it on the transmission lines and road concessions it has since sold. In the last three years operating cash was ₹${n0(sumR('cfo', 'FY24', 'FY26'))} cr against net profit of ₹${n0(sumR('pat', 'FY24', 'FY26'))} cr. Capex has stepped up: ₹${n0(A.capex[b])} cr in FY26 on Screener's cash flow (about ₹${n0(FY26.capex)} cr on the company's count) and about ₹800 cr guided for FY27, on tunnel-boring machines, pipeline and construction equipment and a ₹150 cr rolling mill at Raipur. Return on equity was ${n1(A.roe[b])}% in FY26 and ${n1(A.roe[b - 1])}% in FY25; the company reports a return on capital employed of ${FY26.roce}% for FY26, Screener ${SCR.rows['ROCE %'].at(-1)}% (it uses year-average capital and counts bank charges as interest).` },
    { pair: [
      { type: 'column', title: 'Operating cash has run ahead of profit', unit: '₹ crore', x: A.labels.slice(-8), series: [{ name: 'Net profit', values: A.pat.slice(-8), fmt: 'num' }, { name: 'Cash from operations', values: A.cfo.slice(-8), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated cash flow, before interest paid)' },
      { type: 'line', title: 'ROCE: 13-14% in FY22-23, 18% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', source: 'Screener.in (ROCE before tax; counts bank charges as interest)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Cash from operations', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      { hl: true, cells: ['**Left over (before interest paid, which Screener shows in financing)**', ...[['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
      ['Memo: finance costs charged', n0(sumR('interest', 'FY21', 'FY23')), n0(sumR('interest', 'FY24', 'FY26')), n0(sumR('interest', 'FY21', 'FY26'))],
      ['Memo: QIP proceeds (Dec-2024)', '–', '1,000', '1,000'],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 for the QIP' } },
    { callout: `**The capital question is what is done with the surplus.** The EPC business funds itself: operating working capital was ${Math.round(F.owcPct)}% of FY26 revenue on Screener's balance sheet (about ${Math.round(F.owcPct * 3.65)} days; the company reports ${FY26.nwcDays} days), and our engine holds that ratio, giving free cash flow of ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr in FY27-29E and net debt falling from ₹${n0(ND[0])} cr to ₹${n0(ND[3])} cr by Mar-2029. The money Kalpataru has lost was outside the core: a ₹515 cr provision on Fasttel in Brazil (standalone accounts, FY26) and ₹417 cr of impairment on loans to its road companies. Management now says it is selling or closing these (Vindhyachal Expressway sold in January 2026; the Indore property project closed; Shree Shubham Logistics selling its warehouses).` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: net debt ₹${n0(Q1.netDebt)} cr against ₹${n0(A.netWorth[b])} cr of net worth; ₹${n0(B.tradeReceivables + B.contractAssets)} cr owed by clients`,
  blocks: [
    { p: `At 31-Mar-2026 Kalpataru had total assets of ₹${n0(B.totalAssets)} cr. Trade receivables were ₹${n0(B.tradeReceivables)} cr and **contract assets** (work done but not yet billed, and retention money) ₹${n0(B.contractAssets)} cr, up ₹${n0(B.contractAssets - B.contractAssetsPrev)} cr in the year; inventories were ₹${n0(B.inventories)} cr. Against these stood trade payables of ₹${n0(B.tradePayables)} cr and other current liabilities of ₹${n0(B.otherCurrentLiabilities)} cr, mostly advances from clients. Borrowings were ₹${n0(B.borrowingsNonCurrent + B.borrowingsCurrent)} cr plus ₹${n0(B.leases)} cr of leases, and cash and bank balances ₹${n0(B.cash + B.otherBank)} cr. The company's own net debt figure was ₹${n0(FY26.netDebt)} cr at March 2026 (₹${n0(FY26.netDebtPrev)} cr a year earlier) and ₹${n0(Q1.netDebt)} cr at June 2026, against ₹${n0(Q1.netDebtPrev)} cr at June 2025. The August 2026 presentation reports an upgrade by India Ratings to AA+/Stable.` },
    { pair: [
      { type: 'column', title: `Net debt: ₹${n0(SQ.find(q => q.q === 'Q2FY26').netDebt)} cr (Sep-25) to ₹${n0(Q1.netDebt)} cr (Jun-26)`, unit: '₹ crore (company definition; quarter end)', x: SQ.filter(q => q.netDebt != null).map(q => q.q), series: [{ name: 'Net debt', values: SQ.filter(q => q.netDebt != null).map(q => q.netDebt), fmt: 'num' }], labels: 'all', source: SRC.ppt },
      { type: 'column', title: 'Net debt at year end: halved in FY26', unit: '₹ crore (company definition)', x: [...L5.map(l => 'Mar-' + l.slice(2)), 'Jun-26'], series: [{ name: 'Net debt', values: [...SA.map(a => a.netDebt), Q1.netDebt], fmt: 'num' }], labels: 'all', source: SRC.ppt },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth (Screener)', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings incl. leases (Screener)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and bank (Screener)', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      ['Net debt (company; excludes leases)', ...SA.map(a => n0(a.netDebt)), '', ''],
      { hl: true, cells: ['**Net debt incl. leases (model)**', '', '', '', '', `**${n0(ND[0])}**`, `**${n0(ND[1])}**`, `**${n0(ND[2])}**`] },
      ['Net working capital (days, company, consolidated)', '–', '–', '–', SA[3].nwcDays, SA[4].nwcDays, '', ''],
    ], source: `Screener.in (consolidated); KPIL presentations; GAM estimates for Mar-27E/28E. The model's Mar-26 figure is Screener borrowings less cash less ₹${n0(AS.otherTreasury.base)} cr of interest-free loans and deposits the company counts, which equals the company's ₹${n0(FY26.netDebt)} cr plus leases` } },
    { callout: `**Risks on the asset side:** (1) receivables and contract assets together are ₹${n0(B.tradeReceivables + B.contractAssets)} cr, ${n1((B.tradeReceivables + B.contractAssets) / A.netWorth[b])} times net worth, and their value rests on management's estimates of cost to complete and of what clients will pay (a key audit matter); the allowance for expected credit losses on receivables stood at ₹${n0(FY26.otherExpenses.eclOnReceivables)} cr (₹${n0(FY26.otherExpenses.eclOnReceivablesPrev)} cr a year earlier). (2) About ₹${n0(Q1.waterDues)} cr of Jal Jeevan Mission water dues, billed and unbilled, were outstanding at the August 2026 call. (3) Net debt swings by over ₹2,000 cr within a year (₹${n0(SQ.find(q => q.q === 'Q2FY26').netDebt)} cr at September 2025): the March figure is the seasonal low, and finance costs follow the average, not the year end.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters at 33.6%, a quarter of it pledged; mutual funds own 40%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic funds are the largest owners', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter holding: 40.59% (Mar-24) to 33.58% (Jun-26)', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 25, max: 45, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (company basis)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'interest', name: 'Finance costs', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (shareholders)', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'interest', name: 'Finance costs' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit (shareholders)', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const P = require('./KPIL.research');
  const report = {
    symbol: 'KPIL', listing: 'NSE: KPIL · BSE: 522287', date: '30 September 2026', rating: P.rating, analysts: 'GAM Research — Capital Goods & Construction',
    cover: P.cover,
    sections: P.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: P.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
