// Authoring source for the Power Grid (POWERGRID) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener.in, consolidated; FY26 P&L restated to the company's
// presentation by POWERGRID.patch.js). Part B (POWERGRID.research.js + part2-4b, shared POWERGRID.ctx.js / .mult.js /
// .build.js) adds the research chapters. POWERGRID.val.js first syncs the other-income build and the multiples.
// Usage: node tools/authoring/POWERGRID.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'POWERGRID', 'research');
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2017);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]).map(v => (v === '' ? null : +v));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'POWERGRID.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; FY26 on the company\'s presentation), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const K = C.capital, BS = C.balanceMar26, CX = C.capex;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Twelve years in two halves: profit up ${(v('pat', 'FY22') / v('pat', 'FY15')).toFixed(1)}x to FY22 as the network was built, then flat for four years while capex dried up`,
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY15'))} cr in FY15 to ₹${n0(v('sales', 'FY22'))} cr in FY22 (${cagr(v('sales', 'FY15'), v('sales', 'FY22'), 7).toFixed(1)}% a year) and profit from ₹${n0(v('pat', 'FY15'))} cr to ₹${n0(v('pat', 'FY22'))} cr, as the build-out of FY16-FY19 (₹22,000-26,000 cr of capex a year) was commissioned. Then growth stopped: revenue was ₹${n0(v('sales', 'FY26'))} cr in FY26 (${cagr(v('sales', 'FY22'), v('sales', 'FY26'), 4).toFixed(1)}% a year since FY22) and profit ₹${n0(v('pat', 'FY26'))} cr, below FY22's ₹${n0(v('pat', 'FY22'))} cr (which carried ₹2,652 cr of exceptional items after tax on Screener, the year five TBCB SPVs were transferred to PGInvIT). Two things explain it: capex fell to ₹7,000-10,000 cr a year in FY21-FY23 because few new lines were awarded, and under CERC rules the tariff of an asset steps down after 12 years once its loans are repaid, so an ageing network shrinks its revenue unless new assets replace it.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(v('sales', 'FY15'))} cr (FY15) to ₹${n0(v('sales', 'FY26'))} cr (FY26); flat since FY23`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co },
      { type: 'column', title: `Net profit: ₹${n0(v('pat', 'FY15'))} cr to ₹${n0(v('pat', 'FY22'))} cr by FY22, ~₹15,500 cr since`, unit: 'Net profit (₹ crore; history reported)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 85-88% for a decade; FY19 a presentation effect, FY26 lower on smart-meter construction income', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 70, max: 95, source: SRC.co },
      { type: 'line', title: 'ROE: 18% in FY20-21, drifting down to ~15% as equity grows faster than profit', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.co },
    ] },
    { callout: '**Our view:** Power Grid is a bond-like compounder of book whose earnings have stalled, not a growth stock yet. The capex restart (₹12,500 cr in FY24, ₹39,967 cr in FY26) will lift profit only as assets are commissioned, and much of the new work is competitively bid (TBCB) at lower returns than the old regulated assets. We model ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E, below the 16-18% of FY21-FY26.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: `Capital allocation: ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr paid out in five years while capex was low; now capex has tripled and the payout is falling`,
  blocks: [
    { p: `Over FY22-26 Power Grid generated ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr of operating cash, spent ₹${n0(sum('capex', 'FY22', 'FY26'))} cr on capex (cash, Screener) and paid ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr of dividends; borrowings went from ₹${n0(v('borrowings', 'FY21'))} cr (Mar-21) to ₹${n0(v('borrowings', 'FY24'))} cr (FY24) and back up to ₹${n0(v('borrowings', 'FY26'))} cr as capex restarted. Consolidated capex (company basis) was ₹${n0(CX.capex.FY22)} / ${n0(CX.capex.FY23)} / ${n0(CX.capex.FY24)} / ${n0(CX.capex.FY25)} / ${n0(CX.capex.FY26)} cr for FY22-26. The payout was 52% of profit in FY22, 61-67% in FY23-FY25 and 53% in FY26 (DPS ₹${K.dps.FY26.toFixed(2)}, the same as FY25). Equity for TBCB projects is funded from internal cash; the rest is borrowed (domestic bonds, banks, a JBIC green loan).` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex: a surplus until FY24, a gap since', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: 'Dividends paid: ₹8,371-11,219 cr a year since FY22', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'ends', source: 'Screener.in cash flow; GoI floor for central PSUs: 30% of PAT or 4% of net worth' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex (cash, Screener)', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Capex (company, consolidated)', ...Y5.map(l => n0(CX.capex[l])), n0(Y5.reduce((s, l) => s + CX.capex[l], 0))],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      ['Borrowings at year-end', ...Y5.map(l => n0(v('borrowings', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet; AR FY26 five-year table; Q4FY26 presentation' } },
    { callout: '**The capital question:** a regulated rupee of capex earns 15-15.5% post-tax on its 30% equity part once commissioned; a TBCB rupee earns what was bid, typically less in the early years. With capex at ₹37,000-45,000 cr a year, free cash flow turns negative and debt rises by ~₹15,000-20,000 cr a year in our model. That is fine for an AAA-rated utility, but it means the dividend stops growing for a while.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${(BS.debt / 1e5).toFixed(2)} lakh cr of debt against ₹${(BS.equity / 1e5).toFixed(2)} lakh cr of equity; collections strong`,
  blocks: [
    { p: `At Mar-2026 the group owed ₹${n0(BS.debt)} cr (long-term ₹${n0(BS.ltDebt)} cr, short-term ₹${n0(BS.stDebt)} cr) against equity of ₹${n0(BS.equity)} cr: debt to equity ${BS.deRatio}, which is what regulated tariffs assume (70:30 for new assets). Cash and bank balances were ₹${n0(BS.cash + BS.otherBank)} cr. Capital work in progress rose to ₹${n0(v('cwip', 'FY26'))} cr (Screener; ₹${n0(C.q1fy27.cwip)} cr at Jun-26, company) and finance-lease receivables on new TBCB lines to ₹${n0(BS.leaseReceivablesPv)} cr (₹${n0(BS.leaseReceivablesPvFY25)} cr a year earlier). Receivable days on the company's basis fell from ${C.operations.receivableDays.FY24} (FY24) to ${C.operations.receivableDays.FY26} (FY26) as states paid under the late-payment-surcharge rules; Screener's debtor days (${RR('Debtor Days').at(-1)}) include unbilled revenue.` },
    { pair: [
      { type: 'column', title: 'Borrowings: down FY20-FY24, up again with capex', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'ends', source: SRC.co },
      { type: 'column', title: 'Capital work in progress: ₹12,854 cr (FY22) to ₹43,747 cr (FY26)', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'CWIP', ref: 'A.cwip', fmt: 'num' }], labels: 'ends', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Borrowings', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Net fixed assets', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Capital work in progress', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cwip.${ix(l)}|num}}`)],
      ['Trade receivables (incl. unbilled)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
      ['Cash and bank', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cash.${ix(l)}|num}}`)],
    ], source: SRC.co + `; AR FY26. Deferred tax liability ₹${n0(BS.dtl)} cr (₹${n0(BS.dtlFY25)} cr) after the expected move to the new tax regime; regulatory deferral asset ₹${n0(BS.rdaAsset)} cr (₹${n0(BS.rdaAssetFY25)} cr); assets held for sale ₹${n0(BS.heldForSale)} cr (JV stakes).` } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Ownership & governance', kicker: 'Ownership', title: 'Ownership',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions: domestic up, foreign down', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government of India: 51.34% every quarter', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Government (promoter)', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./POWERGRID.partA2').statements;

if (require.main === module) {
  require('./POWERGRID.val').syncMultiples();
  const B = require('./POWERGRID.research');
  const report = { symbol: 'POWERGRID', listing: 'NSE: POWERGRID · BSE: 532898', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Power',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
