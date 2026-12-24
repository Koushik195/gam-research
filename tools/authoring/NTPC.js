// Authoring source for the NTPC initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener.in, consolidated). NTPC.patch.js puts Net Profit on
// the attributable basis (Screener's "Profit for EPS", after minorities). Part B (NTPC.research.js + part2-4b, shared
// NTPC.ctx.js / NTPC.mult.js / NTPC.build.js) adds the research chapters. NTPC.val.js first syncs the builds and the SOTP
// multiples into assumptions.json.
// Usage: node tools/authoring/NTPC.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NTPC', 'research');
// As-of guard (TCS.js pattern): after a results update moves assumptions.asOf, this initiation script must not run
// (it would re-sync the SOTP multiples via NTPC.val.js and rewrite the 30-Sep-2026 text).
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('NTPC: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const S =JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2017);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]).map(v => (v === '' ? null : +v));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NTPC.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; net profit attributable to owners), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const K = C.capital, BS = C.balanceMar26;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Twelve years: revenue up ${(v('sales', 'FY26') / v('sales', 'FY15')).toFixed(1)}x, profit up ${(v('pat', 'FY26') / v('pat', 'FY15')).toFixed(1)}x; margins stepped up in FY20 and have held near 29-30%`,
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY15'))} cr in FY15 to ₹${n0(v('sales', 'FY26'))} cr in FY26 (${cagr(v('sales', 'FY15'), v('sales', 'FY26'), 11).toFixed(1)}% a year) and attributable profit from ₹${n0(v('pat', 'FY15'))} cr to ₹${n0(v('pat', 'FY26'))} cr (${cagr(v('pat', 'FY15'), v('pat', 'FY26'), 11).toFixed(1)}% a year; ${cagr(v('pat', 'FY15'), v('pat', 'FY26') - (C.standalone.pat.FY26 - C.standalone.adjPat.FY26), 11).toFixed(1)}% before FY26's one-offs). Revenue moves with coal prices and generation because fuel is passed through: it jumped 33% in FY23 when imported and domestic coal costs spiked and was flat in FY26 when PLF fell. Profit follows regulated equity, which is why it grows more steadily than revenue. Margins moved from 22-26% before FY20 to 27-31% since: hydro (THDC and NEEPCO, bought in Mar-2020) and a growing fixed-charge base helped, while swings in fuel cost move the percentage either way (FY23: costlier coal, lower margin).` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(v('sales', 'FY15'))} cr (FY15) to ₹${n0(v('sales', 'FY26'))} cr (FY26)`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co },
      { type: 'column', title: `Net profit: ₹${n0(v('pat', 'FY15'))} cr to ₹${n0(v('pat', 'FY26'))} cr; FY27E lower only because FY26 had one-offs`, unit: 'Net profit attributable (₹ crore; history reported)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 22-26% to FY19, 27-31% since', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROE: 10-14% for twelve years, the regulated return less under-recoveries', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.co },
    ] },
    { callout: '**Our view:** NTPC is a steady compounder of book, not of margins. Group ROE has stayed in a 10-14% band for a decade; the one big change ahead is the share of renewables and the capex step-up, both of which lower ROE before they raise it (new plants earn little until commissioned). We model {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E on earnings before one-offs.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: `Capital allocation: ₹${n0(sum('capex', 'FY22', 'FY26') / 1000)}k cr of capex in five years, a third of profit paid out, and the capex is about to double`,
  blocks: [
    { p: `Over FY22-26 NTPC generated ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr of operating cash, spent ₹${n0(sum('capex', 'FY22', 'FY26'))} cr on capex (consolidated, excluding JVs' own spending) and paid ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr of dividends; borrowings rose ₹${n0(v('borrowings', 'FY26') - v('borrowings', 'FY21'))} cr. Group capex including JVs was ₹${n0(K.groupCapex.FY25)} cr in FY25 and ₹${n0(K.groupCapex.FY26)} cr in FY26. The plan to FY37 is ₹${K.capexPlanLakhCr.total} lakh cr: ₹${K.capexPlanLakhCr.FY28_32} lakh cr in FY28-32 alone, about ₹1.2 lakh cr a year, more than double FY26. It would be funded about 70:30 debt to equity (the regulated norm), with dividends of ${K.payoutGuidePct}% of profit continuing because the government needs them.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: `Dividend per share: ₹${K.dps.FY22} (FY22) to ₹${K.dps.FY26} (FY26)`, unit: '₹ per share (declared)', x: Object.keys(K.dps), series: [{ name: 'DPS', values: Object.values(K.dps), fmt: 'n2' }], labels: 'all', source: 'Company; GoI floor for central PSUs: 30% of PAT or 4% of net worth' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex (consolidated cash)', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      ['Borrowings at year-end', ...Y5.map(l => n0(v('borrowings', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet; AR FY26. Dividends paid include dividends to minorities.' } },
    { callout: `**The capital question:** every rupee of regulated capex earns ~15.5% on its equity part once commissioned, so more capex means more profit, as long as projects finish on time and states keep paying. The risk is the mix: renewables (NGEL) earn far less than regulated thermal today, and nuclear will tie up capital for years before it earns. Free cash flow will stay negative through FY29E in our model (₹{{F.fcf.0|num}} cr in FY27E).` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${(BS.groupDebt / 1e5).toFixed(2)} lakh cr of debt, ${BS.debtToEbitda}x EBITDA, ${BS.deRatio}x equity; collections the best in years`,
  blocks: [
    { p: `At Mar-2026 the group owed ₹${n0(BS.groupDebt)} cr (long-term ₹${n0(BS.ltDebt)} cr, short-term ₹${n0(BS.stDebt)} cr) against equity of ₹${n0(BS.equityInclNci)} cr including minorities: debt to equity ${BS.deRatio}x, debt ${BS.debtToEbitda}x EBITDA. That is high for an industrial company and normal for a regulated utility (tariffs assume 70% debt). Cash was ₹${n0(A.cash[ix('FY26')])} cr; most of Screener's "investments" (₹${n0(v('investments', 'FY26'))} cr) are equity in JVs, not liquid cash. Plants under construction (CWIP) were ₹${n0(BS.cwip)} cr, and a regulatory-deferral asset of ₹${n0(BS.regDefDebit)} cr is due from future tariffs. The average cost of debt fell to ${K.avgCostOfDebtPct.FY26}% in FY26 (${K.avgCostOfDebtPct.FY25}% in FY25).` },
    { pair: [
      { type: 'column', title: 'Borrowings: up every year with capex', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'ends', source: SRC.co },
      { type: 'line', title: 'Debtor days (Screener, incl. unbilled revenue): 92 in FY21 after Covid; company basis 15 days in FY26', unit: 'Days of revenue', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in; company receivable days exclude unbilled revenue' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners\' equity)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Borrowings', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Net fixed assets', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Capital work in progress', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cwip.${ix(l)}|num}}`)],
      ['Investments (mostly JVs at equity)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.investments.${ix(l)}|num}}`)],
      ['Trade receivables (incl. unbilled)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
    ], source: SRC.co + `; AR FY26. Minority interest ₹${n0(BS.nci)} cr at Mar-26 sits in Screener's other liabilities; deferred tax liability ₹${n0(BS.dtl)} cr after the FY26 switch to the new tax regime.` } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Ownership & governance', kicker: 'Ownership', title: 'Ownership',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions: domestic up, foreign down since 2024', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government of India: 51.1% every quarter', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Government (promoter)', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./NTPC.partA2').statements;

if (require.main === module) {
  require('./NTPC.val').syncMultiples();
  const B = require('./NTPC.research');
  const report = { symbol: 'NTPC', listing: 'NSE: NTPC · BSE: 532555', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Power',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
