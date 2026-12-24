// Authoring source for the SJVN Ltd (SJVN) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener.in, consolidated, profit to owners; SJVN.patch.js
// fixes the share count and re-aligns tax and payout). Part B (SJVN.research.js + part2-4b, shared SJVN.ctx.js / .mult.js /
// .build.js) adds the research chapters. SJVN.val.js first syncs the business, other-income and dividend builds and the multiples.
// Usage: node tools/authoring/SJVN.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SJVN', 'research');
// As-of guard (TCS.js pattern): the initiation text is frozen at 30-Sep-2026. Once a results update moves assumptions.asOf,
// this script neither re-derives the multiples (SJVN.val.js) nor rewrites initiation.json; the update script writes the update.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SJVN: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SJVN.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated, profit to owners), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const CX = C.capex, DV = C.dividends, DB = C.debt, BK = C.book, RC = C.receivables;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Five lost years for shareholders: EPS fell from ₹${n2(v('eps', 'FY21'))} (FY21) to ₹${n2(v('eps', 'FY26'))} (FY26) and ROE from ${Math.round(v('roe', 'FY21'))}% to ${n2(v('roe', 'FY26')).slice(0, 3)}%, while debt rose fifteen-fold to build the next SJVN`,
  blocks: [
    { p: `For a decade SJVN was two run-of-river plants in Himachal Pradesh (Nathpa Jhakri, 1,500 MW, and Rampur, 412 MW): revenue of ₹2,200-3,100 cr, EBITDA margins of 71-87%, little debt and a fat dividend. Profit peaked at ₹${n0(v('pat', 'FY15'))} cr in FY15 and was ₹${n0(v('pat', 'FY21'))} cr in FY21. Then it set out to grow ten-fold (25 GW by 2030): borrowings went from ₹${n0(v('borrowings', 'FY21'))} cr (Mar-21) to ₹${n0(v('borrowings', 'FY26'))} cr (Mar-26) and work in progress from ₹${n0(v('cwip', 'FY21'))} cr to ₹${n0(v('cwip', 'FY25'))} cr (Mar-25). Little of it earned anything until FY26: interest and depreciation on the first new plants (Naitwar Mori, the solar parks, Buxar Unit-1, Bikaner) arrived before their revenue matured, so profit fell to ₹${n0(v('pat', 'FY26'))} cr in FY26, and that figure includes ₹671 cr (pre-tax) of earlier years' tariff true-ups. Before one-offs FY26 EPS was ~₹0.86.` },
    { pair: [
      { type: 'column', title: `Revenue: flat at ₹2,200-3,100 cr for a decade, ₹${n0(v('sales', 'FY26'))} cr in FY26 with Buxar and true-ups`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co },
      { type: 'column', title: `Net profit to owners: ₹${n0(v('pat', 'FY21'))} cr (FY21) to ₹${n0(v('pat', 'FY26'))} cr (FY26); we model a recovery`, unit: 'Net profit (₹ crore; history reported)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: from a pure-hydro 75-87% towards ~61% as coal and solar join', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 40, max: 95, source: SRC.co },
      { type: 'line', title: 'ROE: 13-16% as a two-plant company, 4.5% in FY26', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.co },
    ] },
    { callout: '**Our view:** SJVN\'s old plants still earn their regulated return; the group does not, because the new capital has come in faster than its earnings. FY27-28 is when that should turn: Buxar\'s second unit (Sep-2026), the 850 MW GUVNL solar and SGEL\'s backlog. We model ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E: a recovery, but still below the 15.5% CERC allows on hydro and thermal equity, because the next wave (Arun-3, Luhri-I, Sunni Dam) sits in work in progress until 2029-30, and the solar plants earn less.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: `Capital allocation: ₹${n0(Y5.reduce((s, l) => s + CX[l], 0))} cr of capex in five years, all borrowed; the dividend held at the government's floor`,
  blocks: [
    { p: `Over FY22-26 the group generated ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr of operating cash, spent ₹${n0(sum('capex', 'FY22', 'FY26'))} cr on capex (cash, Screener; ₹${n0(Y5.reduce((s, l) => s + CX[l], 0))} cr on the company's basis) and paid ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr of dividends. The gap was borrowed. Capex delivery lags guidance: FY26 was ₹${n0(CX.FY26)} cr against a ₹${n0(CX.FY26target)} cr target, and FY27 is guided at ~₹${n0(CX.FY27guided)} cr. The business plan to 2030 calls for ~₹${n0(CX.plan2530)} cr, funded 70:30 by debt and equity, with an IPO of SJVN Green Energy and InvITs named as options; nothing had been filed by 30-Sep-2026. SJVN pays the minimum the government asks of central PSUs (the higher of 30% of profit or 4% of net worth): DPS ₹${DV.dps.FY21} (FY21), ₹${DV.dps.FY22}-${DV.dps.FY24} (FY22-24), ₹${DV.dps.FY25} (FY25) and ₹${DV.dps.FY26} (FY26, ${DV.payoutStandaloneFY26}% of standalone profit, 92% of consolidated EPS).` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex: a gap every year since FY22', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: `Dividend per share: ₹${DV.dps.FY21} (FY21) to ₹${DV.dps.FY26} (FY26)`, unit: '₹ per share', x: Object.keys(DV.dps), series: [{ name: 'DPS', values: Object.values(DV.dps), fmt: 'n2' }], labels: 'all', source: 'AR FY26 (dividend history). GoI floor for central PSUs: 30% of PAT or 4% of net worth' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex (cash, Screener)', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Capex (company)', ...Y5.map(l => n0(CX[l])), n0(Y5.reduce((s, l) => s + CX[l], 0))],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      ['Borrowings at year-end', ...Y5.map(l => n0(v('borrowings', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet; FY26 investor presentation (company capex)' } },
    { callout: '**The capital question:** a rupee in a CERC hydro or thermal plant earns 15.5% after tax on its 30% equity part, but only once it runs at the norm; a rupee in competitively bid solar at ₹2.5-2.7 a unit earns far less (SGEL lost money in FY25 and FY26 and wrote down five plants). Until Arun-3, Luhri-I and Sunni Dam run (2029-30), capex runs ahead of cash: we model free cash flow of ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr for FY27-29E and net debt rising to ~₹47,000 cr.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(DB.Mar26)} cr of group debt against ₹${n0(BK.nwMar26)} cr of equity (2.3x); ₹${n0(v('cwip', 'FY26'))} cr still in work in progress`,
  blocks: [
    { p: `At Mar-2026 the group owed ₹${n0(DB.Mar26)} cr (₹${n0(DB.Mar25)} cr a year earlier): debt to equity ${DB.deConsolidated}x (${DB.deMar25}x at Mar-25), against 0.17x five years earlier. Part is in foreign currency, which cost ₹${n0(DB.fxLossFY26)} cr of exchange losses in FY26 (₹${n0(DB.fxLossFY25)} cr in FY25), booked in finance costs. As Buxar Unit-1 and Bikaner were capitalised, net fixed assets doubled to ₹${n0(v('fixedAssets', 'FY26'))} cr and work in progress fell from ₹${n0(v('cwip', 'FY25'))} cr to ₹${n0(v('cwip', 'FY26'))} cr. Receivables jumped to ₹${n0(v('receivables', 'FY26'))} cr (${RC.debtorDays26} days): standalone ₹${n0(RC.Mar26.standalone)} cr, of which ₹${n0(RC.Mar26.unbilled)} cr unbilled true-ups, and Buxar had collected only ₹254 cr of its ₹521 cr of FY26 billing by May-2026. ₹${n0(C.hpDispute.booked)} cr sits in the three Himachal projects the state wants back, and ₹${n0(BK.heldForSale)} cr in Etalin, held for sale to NHPC.` },
    { pair: [
      { type: 'column', title: `Borrowings: ₹${n0(v('borrowings', 'FY21'))} cr (FY21) to ₹${n0(v('borrowings', 'FY26'))} cr (FY26)`, unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'ends', source: SRC.co },
      { type: 'column', title: `Work in progress: ₹${n0(v('cwip', 'FY25'))} cr at the FY25 peak, Buxar and Bikaner now capitalised`, unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'CWIP', ref: 'A.cwip', fmt: 'num' }], labels: 'ends', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Owners\' equity', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Borrowings', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Net fixed assets', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Capital work in progress', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cwip.${ix(l)}|num}}`)],
      ['Trade receivables (incl. unbilled)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
      ['Cash and bank', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cash.${ix(l)}|num}}`)],
    ], source: SRC.co + `; AR FY26. Minority interests ₹${n0(BK.nciMar26)} cr; standalone regulatory deferral assets ₹${n0(BK.rdaStandaloneMar26)} cr.` } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Ownership & governance', kicker: 'Ownership', title: 'Ownership',
  blocks: [
    { pair: [
      { type: 'column', title: 'Shareholders: 0.3 million (Mar-23) to 1.56 million (Mar-25); 1.37 million at Jun-26', unit: 'Number of shareholders (million)', x: ['Mar-23', 'Dec-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Shareholders', values: [0.32, 0.66, 1.18, 1.56, 1.40, 1.37], fmt: 'n2' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Institutions own little: FIIs 2.8%, DIIs 3.7% at Jun-26', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./SJVN.partA2').statements;

if (require.main === module) {
  require('./SJVN.val').syncMultiples();
  const B = require('./SJVN.research');
  const report = { symbol: 'SJVN', listing: 'NSE: SJVN · BSE: 533206', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Power',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
