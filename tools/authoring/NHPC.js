// Authoring source for the NHPC (NHPC) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener.in, consolidated, profit to owners; FY26 P&L restated
// to the company's presentation by NHPC.patch.js). Part B (NHPC.research.js + part2-4b, shared NHPC.ctx.js / .mult.js /
// .build.js) adds the research chapters. NHPC.val.js first syncs the other-income and tax builds and the multiples.
// Usage: node tools/authoring/NHPC.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NHPC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NHPC.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated, profit to owners; FY26 on the company\'s presentation), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const CX = C.capex, DV = C.dividends, DB = C.debt, BK = C.book;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `A lost decade: revenue up ${cagr(v('sales', 'FY15'), v('sales', 'FY26'), 11).toFixed(1)}% a year and ROE 7-11% from FY15 to FY26, while the plants that should have grown it sat unfinished`,
  blocks: [
    { p: `Revenue went from ₹${n0(v('sales', 'FY15'))} cr in FY15 to ₹${n0(v('sales', 'FY26'))} cr in FY26 (${cagr(v('sales', 'FY15'), v('sales', 'FY26'), 11).toFixed(1)}% a year) and profit to owners from ₹${n0(v('pat', 'FY15'))} cr to ₹${n0(v('pat', 'FY26'))} cr (₹${n0(v('pat', 'FY23'))} cr at the FY23 peak). The reason is simple: capacity hardly grew. Installed capacity was about 7,200 MW at Mar-2025; the big projects approved in the 2000s were stuck: Subansiri Lower (2,000 MW) stood still from Dec-2011 to Oct-2019 because of protests and court cases, and Parbati-II (800 MW), approved in 2002, was commissioned only in Apr-2025. Meanwhile capital work in progress rose from ₹${n0(v('cwip', 'FY15'))} cr (FY15) to ₹${n0(v('cwip', 'FY25'))} cr (FY25), money spent that earned nothing in the P&L. Revenue also swings with the rain: generation ranged from ${n0(C.generationMu.FY18)} MU (FY18) to ${n0(C.generationMu.FY20)} MU (FY20).` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(v('sales', 'FY15'))} cr (FY15) to ₹${n0(v('sales', 'FY26'))} cr (FY26); the step-up comes in FY27-28E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co },
      { type: 'column', title: `Net profit to owners: ₹2,000-3,900 cr a year for a decade`, unit: 'Net profit (₹ crore; history reported)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 44-62%, moved by rainfall, true-ups and one-offs', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 30, max: 75, source: SRC.co },
      { type: 'line', title: 'ROE: 7-11%, well below the regulated 15.5-16.5%, because a third of the capital earned nothing', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 15, source: SRC.co },
    ] },
    { callout: '**Our view:** NHPC\'s plants earn their regulated return; the group does not, because so much of its capital sat in projects that took 15-20 years to finish. That is now changing: 1,850 MW was added in FY26 and another ~2,000 MW is due by early FY28. We model ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E: better, but still far below the 15.5-16.5% CERC allows, because the next wave of capital (Dibang, Teesta-VI, Ratle, Kamala) is already going in.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: `Capital allocation: capex up from ₹${n0(CX.FY22)} cr (FY22) to ₹${n0(CX.FY26)} cr (FY26), paid for with debt; the dividend was cut to the government floor`,
  blocks: [
    { p: `Over FY22-26 the group generated ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr of operating cash, spent ₹${n0(sum('capex', 'FY22', 'FY26'))} cr on capex (cash, Screener; ₹${n0(Y5.reduce((s, l) => s + CX[l], 0))} cr on the company's basis) and paid ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr of dividends (including NHDC's payments to its minority owner, the Madhya Pradesh government). The gap was borrowed: debt went from ₹${n0(v('borrowings', 'FY21'))} cr (Mar-21) to ₹${n0(v('borrowings', 'FY26'))} cr (Mar-26). NHPC pays the minimum the government asks of central PSUs, the higher of 30% of profit or 4% of net worth: DPS was ₹${DV.dps.FY22}-${DV.dps.FY25} for FY22-25 and ₹${DV.dps.FY26} for FY26 (4% of standalone net worth; 43% of reported EPS). Capex is guided at ₹${n0(CX.FY27target)} cr for FY27.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex: a gap every year since FY23', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: `Dividend per share: ₹${DV.dps.FY22}-${DV.dps.FY25}, then ₹${DV.dps.FY26} for FY26`, unit: '₹ per share', x: Object.keys(DV.dps), series: [{ name: 'DPS', values: Object.values(DV.dps), fmt: 'n2' }], labels: 'all', source: 'AR FY26; Q1FY27 presentation. GoI floor for central PSUs: 30% of PAT or 4% of net worth' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex (cash, Screener)', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Capex (company; FY22 standalone)', ...Y5.map(l => n0(CX[l])), n0(Y5.reduce((s, l) => s + CX[l], 0))],
      ['Dividends paid (incl. to minorities)', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      ['Borrowings at year-end', ...Y5.map(l => n0(v('borrowings', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet; Q1FY27 presentation (capex)' } },
    { callout: '**The capital question:** a rupee spent on a CERC hydro plant earns 15.5-16.5% after tax on its 30% equity part, but only from commissioning, and NHPC\'s plants have taken 10-20 years to build. Until the backlog earns, capex runs ahead of operating cash: we model free cash flow of ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr for FY27-29E and net debt rising to ~₹78,000 cr. The dividend stays at the floor.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(DB.Mar26)} cr of debt against ₹${n0(BK.equityMar26)} cr of owners' equity; ₹${n0(v('cwip', 'FY26'))} cr still in work in progress`,
  blocks: [
    { p: `At Mar-2026 the group owed ₹${n0(DB.Mar26)} cr (₹${n0(DB.Mar25)} cr a year earlier) against owners' equity of ₹${n0(BK.equityMar26)} cr and minority interests of ₹${n0(BK.nciMar26)} cr (mostly the Madhya Pradesh government's 48.92% of NHDC); debt to equity ${DB.deConsolidated} on the company's basis. As Parbati-II, three Subansiri units and the Karnisar solar plant were commissioned, net fixed assets doubled to ₹${n0(v('fixedAssets', 'FY26'))} cr and work in progress fell from ₹${n0(v('cwip', 'FY25'))} cr to ₹${n0(v('cwip', 'FY26'))} cr. The balance sheet also carries ₹${n0(BK.rdaAssetMar26)} cr of regulatory deferral assets (amounts CERC rules let NHPC recover later, such as the Kishanganga depreciation moderation and Subansiri transmission charges) against ₹${n0(BK.rdaLiabilityMar26)} cr of liabilities. Receivables were ₹${n0(C.receivables.Mar26.reported)} cr, of which ₹${n0(C.receivables.Mar26.unbilled)} cr unbilled; only ₹${n0(C.receivables.Mar26.over45d)} cr was overdue beyond 45 days.` },
    { pair: [
      { type: 'column', title: `Borrowings: ₹${n0(v('borrowings', 'FY21'))} cr (FY21) to ₹${n0(v('borrowings', 'FY26'))} cr (FY26)`, unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'ends', source: SRC.co },
      { type: 'column', title: 'Work in progress: built up to ₹50,601 cr (FY25), now being commissioned', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'CWIP', ref: 'A.cwip', fmt: 'num' }], labels: 'ends', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Owners\' equity', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Borrowings', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Net fixed assets', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Capital work in progress', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cwip.${ix(l)}|num}}`)],
      ['Trade receivables (incl. unbilled)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
      ['Cash and bank', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cash.${ix(l)}|num}}`)],
    ], source: SRC.co + `; AR FY26. Minority interests ₹${n0(BK.nciMar26)} cr; regulatory deferral assets ₹${n0(BK.rdaAssetMar26)} cr, liabilities ₹${n0(BK.rdaLiabilityMar26)} cr. AAA (ICRA, CARE, India Ratings).` } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Ownership & governance', kicker: 'Ownership', title: 'Ownership',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions bought the government\'s Jun-2026 sale', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government of India: 67.4% until Mar-2026, 61.39% after the offer for sale', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Government (promoter)', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./NHPC.partA2').statements;

if (require.main === module) {
  require('./NHPC.val').syncMultiples();
  const B = require('./NHPC.research');
  const report = { symbol: 'NHPC', listing: 'NSE: NHPC · BSE: 533098', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Power',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
