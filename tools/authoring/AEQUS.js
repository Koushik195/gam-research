// Authoring source for the Aequs initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; FY23 onward, see AEQUS.patch.js). Part B
// (AEQUS.research.js + part2-6, shared AEQUS.ctx.js) adds the research chapters. AEQUS.val.js first syncs the derived multiples.
// Usage: node tools/authoring/AEQUS.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AEQUS', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/AEQUS.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('AEQUS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR =JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AEQUS.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const keepR = SCR.periods.map(p => /^Mar 202[3-6]$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const cagr = (k, a, z, y) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / y) - 1) * 100;
const BS = C.balanceMar26, FY26 = C.fy26, J = C.jun26;
const FYS = ['FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue +${n1(cagr('sales', 'FY23', 'FY26', 3))}% a year since FY23, but the group has lost money in every year: −₹${n0(-A.pat[ix('FY26')])} cr in FY26`,
  blocks: [
    { p: `Aequs' revenue grew from ₹${n0(A.sales[ix('FY23')])} cr in FY23 to ₹${n0(A.sales[ix('FY26')])} cr in FY26 (FY25 dipped to ₹${n0(A.sales[ix('FY25')])} cr as toy customers destocked). EBITDA before other income (the basis we value on) was ₹${n0(A.ebitda[ix('FY23')])} cr (${n1(A.ebitdaMargin[ix('FY23')])}%) in FY23, ₹${n0(A.ebitda[ix('FY24')])} cr (${n1(A.ebitdaMargin[ix('FY24')])}%) in FY24 and ₹${n0(A.ebitda[ix('FY26')])} cr (${n1(A.ebitdaMargin[ix('FY26')])}%) in FY26. The company's own EBITDA (₹${n0(FY26.coEbitda)} cr in FY26) includes other income of ₹${n0(FY26.otherIncome)} cr, of which ₹${n0(FY26.fxGain)} cr was exchange gains. Depreciation (₹${n0(A.dep[ix('FY26')])} cr) and finance cost (₹${n0(A.interest[ix('FY26')])} cr) take the rest, and tax of ₹${n0(FY26.tax)} cr was paid on a consolidated loss before tax, so net loss was ₹${n0(-A.pat[ix('FY26')])} cr.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY23')])} cr (FY23) to ₹${n0(A.sales[ix('FY26')])} cr (FY26)`, unit: 'Revenue (₹ crore)', x: FYS, series: [{ name: 'Revenue', values: FYS.map(y => A.sales[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: `EBITDA before other income: ₹${n0(A.ebitda[ix('FY26')])} cr in FY26`, unit: 'EBITDA (₹ crore, ex other income)', x: FYS, series: [{ name: 'EBITDA', values: FYS.map(y => A.ebitda[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net loss in every year since FY23', unit: 'Net profit (₹ crore)', x: FYS, series: [{ name: 'Net profit', values: FYS.map(y => A.pat[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Depreciation and interest exceed EBITDA', unit: '₹ crore', x: FYS, series: [{ name: 'EBITDA', values: FYS.map(y => A.ebitda[ix(y)]), fmt: 'num' }, { name: 'Depreciation', values: FYS.map(y => A.dep[ix(y)]), fmt: 'num' }, { name: 'Finance cost', values: FYS.map(y => A.interest[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: `**Our view:** aerospace is profitable and growing; the group numbers are held down by the consumer start-up and by a capital base built ahead of revenue. We forecast EBITDA of {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr for FY27-29E ({{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}) and net profit of {{F.pat.0|num}} / {{F.pat.1|num}} / {{F.pat.2|num}} cr: a first full-year profit in FY28E, as management guides, but a thin one.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: `Cash: operating cash flow of −₹${n0(-A.cfo[ix('FY26')])} cr and capex of ₹${n0(A.capex[ix('FY26')])} cr in FY26; the IPO paid for it`,
  blocks: [
    { p: `Operating cash flow was ₹${n0(A.cfo[ix('FY23')])} cr in FY23, −₹${n0(-A.cfo[ix('FY24')])} cr in FY24, ₹${n0(A.cfo[ix('FY25')])} cr in FY25 and −₹${n0(-A.cfo[ix('FY26')])} cr in FY26, as inventory rose to ${RR('Inventory Days').at(-1)} days (aerospace raw material is 99% imported and held long) and the consumer ramp absorbed cash. Capex rose from ₹${n0(A.capex[ix('FY23')])} cr to ₹${n0(A.capex[ix('FY26')])} cr; FY27 guidance is ₹${n0(C.guidance.capexFY27)} cr. The IPO's fresh issue (₹${n0(C.listing.freshIssue)} cr) and pre-IPO placement repaid debt; Q1FY27 operating cash flow was −₹${n0(-C.q1fy27.ocf)} cr. No dividend has been paid.` },
    { pair: [
      { type: 'column', title: 'Free cash flow negative every year', unit: '₹ crore', x: FYS, series: [{ name: 'Cash from operations', values: FYS.map(y => A.cfo[ix(y)]), fmt: 'num' }, { name: 'Capex', values: FYS.map(y => A.capex[ix(y)]), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated cash flow)' },
      { type: 'line', title: `Return on capital: ${RR('ROCE %').at(-1)}% (Screener) in FY26`, unit: 'Return on equity and on capital employed (%)', x: RL, series: [{ name: 'ROE', values: RL.map(l => Math.round(A.roe[ix(l)] * 10) / 10), fmt: 'pct' }, { name: 'ROCE (Screener)', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'last', source: 'Screener.in; GAM calculation (ROE on average equity)' },
    ] },
    { callout: `**The capital question:** management's Vision 2031 targets a 20% ROCE, against ${RR('ROCE %').at(-1)}% today, after US$${C.vision2031.capexUsdMn[0]}-${C.vision2031.capexUsdMn[1]} mn of capex over FY27-31. It has spoken of a ~US$150 mn equity raise over the plan, and on 25-Sep-2026 the board approved ₹${n0(C.warrants.amountCr)} cr of warrants to the promoter group. We model ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E and no payout.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Net debt ₹${n0(BS.netDebt)} cr at Mar-26 after the IPO, back up to ₹${n0(J.netDebt)} cr by Jun-26`,
  blocks: [
    { p: `At Mar-26 borrowings including leases were ₹${n0(BS.borrowings)} cr against cash of ₹${n0(BS.cash)} cr and investments of ₹${n0(BS.investments)} cr: net debt ₹${n0(BS.netDebt)} cr, down from ₹${n0(A.netDebt[ix('FY25')])} cr a year earlier as the IPO money came in. By 30-Jun-2026 borrowings were ₹${n0(J.borrowings)} cr plus ₹${n0(J.leases)} cr of leases, cash ₹${n0(J.cash)} cr and investments ₹${n0(J.investments)} cr: net debt ₹${n0(J.netDebt)} cr. Inventory (₹${n0(BS.inventories)} cr) is the largest working-capital item; management plans on about ${C.guidance.nwcDays} days of net working capital.` },
    { pair: [
      { type: 'column', title: 'Net debt fell with the IPO and is rising again', unit: '₹ crore', x: [...FYS, 'Jun-26'], series: [{ name: 'Net debt', values: [...FYS.map(y => A.netDebt[ix(y)]), J.netDebt], fmt: 'num' }], labels: 'all', source: 'Screener.in; Q1FY27 presentation' },
      { type: 'line', title: `Inventory days: ${RR('Inventory Days').at(-1)} at Mar-26`, unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in (days on revenue)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.0|num}}', '{{A.netWorth.1|num}}', '{{A.netWorth.2|num}}', '{{A.netWorth.3|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.0|num}}', '{{A.borrowings.1|num}}', '{{A.borrowings.2|num}}', '{{A.borrowings.3|num}}'],
      ['Cash and investments', '{{A.cashAndInvestments.0|num}}', '{{A.cashAndInvestments.1|num}}', '{{A.cashAndInvestments.2|num}}', '{{A.cashAndInvestments.3|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.0|num}}', '{{A.fixedAssets.1|num}}', '{{A.fixedAssets.2|num}}', '{{A.fixedAssets.3|num}}'],
      ['Inventories', '{{A.inventories.0|num}}', '{{A.inventories.1|num}}', '{{A.inventories.2|num}}', '{{A.inventories.3|num}}'],
      ['Trade receivables', '{{A.receivables.0|num}}', '{{A.receivables.1|num}}', '{{A.receivables.2|num}}', '{{A.receivables.3|num}}'],
    ], source: SRC.co } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: founder-promoters hold 59%, and are adding through warrants',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters steady at 59%; DIIs down since listing', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'hbar', title: 'Holders above 5% at 31-Mar-2026', unit: '% of shares', x: C.holdersMar26.map(h => h.name), series: [{ name: 'Stake', values: C.holdersMar26.map(h => h.pct), fmt: 'pct' }], labels: 'all', source: 'AR FY26' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY23–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (ex other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 20 } },
      { key: 'otherIncome', name: 'Other income (incl. JV share)', flag: { type: 'pct', th: 50 } },
      { key: 'interest', name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./AEQUS.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'AEQUS.research.js')) ? require('./AEQUS.research') : null;
  const report = {
    symbol: 'AEQUS', listing: 'NSE: AEQUS · BSE: 544634', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Aerospace & defence',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
