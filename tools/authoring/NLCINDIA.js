// Authoring source for the NLC India (NLCINDIA) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener.in, consolidated; profit to owners via
// NLCINDIA.patch.js). Part B (NLCINDIA.research.js + part2-4b, shared NLCINDIA.ctx.js / .mult.js / .build.js / .val.js)
// adds the research chapters. NLCINDIA.val.js first syncs the other-income and tax builds and the SOTP multiples.
// Usage: node tools/authoring/NLCINDIA.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NLCINDIA', 'research');
// As-of guard (added with the Q2FY27 results update, as in TCS.js): once assumptions move past 30-Sep-2026 the initiation text is frozen.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('NLCINDIA: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NLCINDIA.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; profit to owners, NLCINDIA.patch.js), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const CX = C.capex, DV = C.dividends, DB = C.debt, BK = C.book, RC = C.receivables;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue up ${cagr(v('sales', 'FY15'), v('sales', 'FY26'), 11).toFixed(1)}% a year over FY15-26, but profit has followed the regulator more than the business: ROE ${n0(v('roe', 'FY22'))}-${n0(v('roe', 'FY26'))}% in the last five years`,
  blocks: [
    { p: `Revenue rose from ₹${n0(v('sales', 'FY15'))} cr (FY15) to ₹${n0(v('sales', 'FY26'))} cr (FY26) in steps, as new plants and mines came in (Tuticorin, NNTPS, the Talabira coal mines, the solar parks and, in FY25-26, Ghatampur). In between it went sideways or down (FY19 ₹${n0(v('sales', 'FY19'))} cr; FY24 ₹${n0(v('sales', 'FY24'))} cr), because a cost-plus generator's revenue follows its fuel costs, plant availability and CERC's orders. Reported profit to owners rose from ₹${n0(v('pat', 'FY22'))} cr (FY22) to ₹${n0(v('pat', 'FY26'))} cr (FY26), but much of the FY26 figure was regulatory and tax income: before those items it was ~₹1,440 cr (earnings-quality chapter).` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(v('sales', 'FY15'))} cr (FY15) to ₹${n0(v('sales', 'FY26'))} cr (FY26); Ghatampur lifts FY27E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co },
      { type: 'column', title: 'Net profit to owners: reported history, forecasts before regulatory items', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 23-46%, moved by tariff orders and plant outages', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 15, max: 50, source: SRC.co },
      { type: 'line', title: 'ROE: 8-18% reported; our forecasts (no regulatory income) sit at 6-9%', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 22, source: SRC.co },
    ] },
    { callout: '**Our view:** NLC\'s plants and mines earn regulated returns on paper; the group does not, because old Neyveli units run well below their norms, DISCOMs surrender power, CERC orders arrive years late and a third of the balance sheet is work in progress. We model ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E with no regulatory true-ups, against a reported 17.5% in FY26.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: `Capital allocation: capex up from ₹${n0(v('capex', 'FY22'))} cr (FY22) to ₹${n0(v('capex', 'FY26'))} cr (FY26), heading for ₹10,000-25,000 cr a year; the dividend got an exemption`,
  blocks: [
    { p: `Over FY22-26 the group generated ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr of operating cash, spent ₹${n0(sum('capex', 'FY22', 'FY26'))} cr on capex (cash; the company reports a record ₹${n0(CX.companyCr.FY26)} cr for FY26 on its own basis) and paid ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr of dividends. FY22-24 were the years of clean-up: states cleared old dues (the 2020-21 DISCOM liquidity package, then the 2022 late-payment-surcharge rules), receivables fell from ${n0(v('debtorDays', 'FY20'))} days of sales (FY20) to ${n0(v('debtorDays', 'FY26'))} days (FY26) and debt came down from ₹${n0(v('borrowings', 'FY21'))} cr to ₹${n0(v('borrowings', 'FY22'))} cr. Since FY25 the cash has gone back into the ground: Ghatampur, Talabira, the solar parks and now Talabira TPP (₹27,213 cr). The plan is ₹${n0(CX.planFY27)} cr for FY27 and ₹${(CX.planToFY30 / 1e5).toFixed(2)} lakh cr to FY30; we model ₹11,000-15,000 cr a year. The dividend is low for a PSU: ₹${DV.dps.FY26} a share for FY26 (₹${n0(DV.paidFY26Cr)} cr; 15% of reported EPS), and NLC obtained an exemption from the government's minimum (30% of profit or 4% of net worth) for FY25 and FY26.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex: capex overtook cash in FY25-26', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: `Dividend per share: ₹${DV.dps.FY22}-${DV.dps.FY26} since FY22, under the PSU minimum`, unit: '₹ per share', x: Object.keys(DV.dps), series: [{ name: 'DPS', values: Object.values(DV.dps), fmt: 'n2' }], labels: 'all', source: DV.src },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex (cash, Screener)', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Dividends paid (incl. to minorities)', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      ['Borrowings at year-end', ...Y5.map(l => n0(v('borrowings', l))), ''],
      ['Receivables, days of revenue', ...Y5.map(l => n0(v('debtorDays', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet; FY26 presentation (company capex)' } },
    { callout: '**The capital question:** a rupee spent on a CERC plant or mine earns 15.5% after tax on its 30% equity part from commissioning, roughly the cost of capital. NLC\'s problem has been the gap between spending and earning (Ghatampur\'s first unit ran only in Dec-2024, its approved cost up to ₹21,781 cr and a further revision to ₹23,267 cr pending) and plants that never reach their norms. We model free cash flow of ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr for FY27-29E: debt rises every year until Talabira TPP runs (2030-31).' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(DB.Mar26)} cr of debt against ₹${n0(BK.equityMar26)} cr of owners' equity; ₹${n0(v('cwip', 'FY26'))} cr in work in progress`,
  blocks: [
    { p: `At Mar-2026 the group owed ₹${n0(DB.Mar26)} cr (₹${n0(DB.Mar26split.longTerm)} cr long-term, ₹${n0(DB.Mar26split.shortTerm)} cr short-term; ₹${n0(DB.Jun26)} cr at Jun-2026) against owners' equity of ₹${n0(BK.equityMar26)} cr and minority interests of ₹${n0(BK.nciMar26)} cr (UPRVUNL's 49% of Ghatampur and TNPGCL's 11% of Tuticorin); debt to equity ${DB.deJun26}x at Jun-2026 on the company's basis. Work in progress was ₹${n0(v('cwip', 'FY26'))} cr: money spent on Talabira TPP, solar parks and mines that earns nothing yet. Receivables fell to ₹${n0(RC.consolidatedCr.Mar26)} cr (₹${n0(RC.consolidatedCr.Mar25)} cr); NLC's own power dues overdue beyond 45 days fell to ₹${n0(RC.beyond45Days.Mar26)} cr (₹${n0(RC.beyond45Days.Mar25)} cr). The balance sheet also carries ₹${n0(BK.rdaAssetMar26)} cr of regulatory-deferral assets against ₹${n0(BK.rdaLiabilityMar26)} cr of liabilities, and a deferred-tax liability of ₹${n0(BK.dtlMar26)} cr.` },
    { pair: [
      { type: 'column', title: `Borrowings: ₹${n0(v('borrowings', 'FY20'))} cr (FY20) to ₹${n0(v('borrowings', 'FY22'))} cr (FY22), back to ₹${n0(v('borrowings', 'FY26'))} cr (FY26)`, unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'ends', source: SRC.co },
      { type: 'column', title: `Receivables: ${n0(v('debtorDays', 'FY20'))} days of revenue (FY20) to ${n0(v('debtorDays', 'FY26'))} days (FY26)`, unit: 'Days of revenue', x: 'A.labels', from: 'FY17', series: [{ name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Owners\' equity', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Borrowings', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Net fixed assets', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Capital work in progress', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cwip.${ix(l)}|num}}`)],
      ['Trade receivables', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
      ['Cash and bank', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cash.${ix(l)}|num}}`)],
    ], source: SRC.co + `; AR FY26. Minority interests ₹${n0(BK.nciMar26)} cr; regulatory-deferral assets ₹${n0(BK.rdaAssetMar26)} cr, liabilities ₹${n0(BK.rdaLiabilityMar26)} cr. ${C.profile.rating}.` } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Ownership & governance', kicker: 'Ownership', title: 'Ownership',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions hold three times what foreign ones do', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government of India: 72.20% until Mar-2026, 69.47% after the June offer for sale', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Government (promoter)', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./NLCINDIA.partA2').statements;

if (require.main === module) {
  require('./NLCINDIA.val').syncMultiples();
  const B = require('./NLCINDIA.research');
  const report = { symbol: 'NLCINDIA', listing: 'NSE: NLCINDIA · BSE: 513683', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Power',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
