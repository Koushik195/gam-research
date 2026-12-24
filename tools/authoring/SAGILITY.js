// Authoring source for the Sagility Ltd initiating-coverage report (as of 30-Sep-2026; results basis Q1FY27 = Apr-Jun 2026).
// Part A (this file): chapters built on reported financials (Screener consolidated, patched by SAGILITY.patch.js: the FY22 stub
// column dropped — about three months of trading after the January-2022 carve-out — so history is FY23-FY26; cover market value
// on 468.13 cr shares). Part B (SAGILITY.research.js + part2-4b, shared SAGILITY.ctx.js / SAGILITY.mult.js) adds the research
// chapters. SAGILITY.val.js first syncs the derived multiples. Usage: node tools/authoring/SAGILITY.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SAGILITY', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/SAGILITY.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SAGILITY: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const RAWS = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = RAWS.tables.ratios, keep = SCR.periods.map(p => /^Mar 202[3-6]$/.test(p));
const RL = SCR.periods.filter((_, i) => keep[i]).map(p => 'FY' + p.slice(-2)), RR = k => SCR.rows[k].filter((_, i) => keep[i]);
const BOR22 = RAWS.tables['balance-sheet'].rows.Borrowings[0]; // Mar-2022 (stub year, unpatched file; quoted only)
const SRC = { co: 'Company filings, Screener.in (consolidated; FY23-FY26 — the FY22 stub year after the Jan-2022 carve-out is left out), GAM Research' };

function partA() {
  const X = require('./SAGILITY.ctx');
  const { A, F, n0, n1, b, ai, fin, Y26, C } = X;
  const at = (k, y) => A[k][ai(y)], sum = (k, a, z) => A[k].slice(ai(a), ai(z) + 1).reduce((s, v) => s + (v || 0), 0);
  const S = fin('sales'), P = fin('pat'), E = fin('ebitdaMargin'), EPS = fin('eps');
  const cagr = (k, a, z) => (Math.pow(at(k, z) / at(k, a), 1 / (ai(z) - ai(a))) - 1) * 100;
  const yrs = ['FY23', 'FY24', 'FY25', 'FY26'];
  const d = (k, sign = 1) => sign * (at(k, 'FY26') - at(k, 'FY23'));
  const bridge = [at('pbt', 'FY23'), d('ebitda'), d('dep', -1), d('interest', -1), d('otherIncome'), at('pbt', 'FY26')];
  const financials = {
    id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up ~20% a year, margins flat at ~24%; profit up six-fold because the carve-out\'s costs below EBITDA melted away',
    blocks: [
      { p: `Sagility as a listed group only exists since the January-2022 carve-out from HGS, so the comparable history is four full years. Revenue grew from ₹${n0(at('sales', 'FY23'))} cr in FY23 to ₹${n0(at('sales', 'FY26'))} cr in FY26 (${n1(cagr('sales', 'FY23', 'FY26'))}% a year; +${n1(A.salesGrowth[b])}% in FY26 with BroadPath's first full year and a weaker rupee; organic constant-currency +15.0%). EBITDA margin (Screener basis, after earn-outs and share-based pay) stayed in a ${n1(Math.min(...yrs.map(y => at('ebitdaMargin', y))))}-${n1(Math.max(...yrs.map(y => at('ebitdaMargin', y))))}% band. Net profit, by contrast, went from ₹${n0(at('pat', 'FY23'))} cr to ₹${n0(at('pat', 'FY26'))} cr: the carve-out's short-lived customer-contract intangibles were fully written off by FY24 (D&A ₹${n0(at('dep', 'FY24'))} cr → ₹${n0(at('dep', 'FY25'))} cr), acquisition debt was repaid (interest ₹${n0(at('interest', 'FY23'))} cr → ₹${n0(at('interest', 'FY26'))} cr).` },
      { pair: [
        { type: 'column', title: `Revenue: ₹${n0(at('sales', 'FY23'))} cr (FY23) to ₹${n0(F.sales[2])} cr (FY29E)`, unit: 'Revenue (₹ crore)', x: S.x, series: [{ name: 'Revenue', values: S.v, fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
        { type: 'column', title: 'Net profit: six-fold in three years, then ~20% a year', unit: 'Net profit (₹ crore)', x: P.x, series: [{ name: 'Net profit', values: P.v, fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
      ] },
      { pair: [
        { type: 'line', title: 'EBITDA margin: a steady 23-25%', unit: 'EBITDA margin (%), Screener basis', x: E.x, series: [{ name: 'EBITDA margin', values: E.v, fmt: 'pct' }], labels: 'all', min: 15, max: 30, source: SRC.co + '; GAM estimates FY27-29E (before FX, which we carry in other income)' },
        { type: 'waterfall', title: `Profit before tax FY23 ₹${n0(bridge[0])} cr → FY26 ₹${n0(bridge[5])} cr: a third came from below EBITDA`, unit: '₹ crore', x: ['PBT FY23', 'Higher EBITDA', 'Lower D&A', 'Lower interest', 'Other income', 'PBT FY26'], series: [{ name: '₹ cr', values: bridge.map(Math.round), fmt: 'num' }], fmt: 'num', totalFmt: 'num', source: 'Screener.in (consolidated); FY26 PBT is after the ₹33 cr exceptional item' },
      ] },
      { exhibit: { type: 'table', title: 'Growth and returns (₹ crore)', head: ['', ...yrs], rows: [
        ['Revenue', ...yrs.map(y => n0(at('sales', y)))],
        ['Revenue growth', '–', ...yrs.slice(1).map(y => `${n1(A.salesGrowth[ai(y)])}%`)],
        ['EBITDA margin', ...yrs.map(y => `${n1(at('ebitdaMargin', y))}%`)],
        ['Depreciation and amortisation', ...yrs.map(y => n0(at('dep', y)))],
        ['Finance cost', ...yrs.map(y => n0(at('interest', y)))],
        ['Net profit', ...yrs.map(y => n0(at('pat', y)))],
        ['ROE (on book equity incl. ~₹6,400 cr of goodwill)', ...yrs.map(y => `${n1(at('roe', y))}%`)],
        ['ROCE (Screener)', ...RR('ROCE %').map(v => `${v}%`)],
      ], source: SRC.co + '. The company\'s own "adjusted ROCE" (58.9% in FY26) leaves out goodwill and acquired intangibles; ours does not.' } },
      { callout: `**Our view:** the operating business is good and steady — ~${n0(cagr('sales', 'FY23', 'FY26'))}% revenue growth with a flat 23-25% margin — but most of the spectacular profit growth (${n1(cagr('pat', 'FY23', 'FY26'))}% a year) came from two one-time levers: amortisation roll-off and debt repayment. Both are now nearly finished: the last promoter bonds go in Jan-2027 and acquired-intangible amortisation is flat at ~₹200 cr a year to FY32. From here EPS can only grow about as fast as EBITDA plus interest on a growing cash pile: we model ${n0(X.epsCagrFwd)}% a year for FY26-29E. And the ROE investors actually earn on book is only ${n1(at('roe', 'FY26'))}%, because the balance sheet carries ₹${n0(X.BM26.goodwillM / 10)} cr of goodwill (₹5,170 cr of it from the carve-out) and ₹${n0(X.BM26.intangiblesM / 10)} cr of acquired intangibles.` },
    ],
  };
  const capital = {
    id: 'capital', nav: 'Cash & capital', kicker: 'Capital allocation', title: 'Cash went to repaying the carve-out debt; from FY28 it piles up',
    blocks: [
      { p: `Sagility needs little capital: capex was ₹${n0(sum('capex', 'FY23', 'FY26'))} cr over FY23-26 (~3% of revenue; most sites are leased) against operating cash of ₹${n0(sum('cfo', 'FY23', 'FY26'))} cr, so free cash flow was ₹${n0(sum('fcf', 'FY23', 'FY26'))} cr (Screener). It went to debt: borrowings including leases fell from ₹${n0(BOR22)} cr at Mar-22 to ₹${n0(at('borrowings', 'FY26'))} cr at Mar-26, of which ₹567 cr were 8% bonds held by the promoter (₹150 cr redeemed on 4-Jul-2026, ₹417 cr due 4-Jan-2027). Acquisitions were small and mostly paid in cash: Devlin Consulting (Apr-2023, ~US$40 m), BirchAI (2024, ~US$13 m), BroadPath (Jan-2025, ₹483 cr) and CareSeed (Jun-2026, ₹136 cr), plus earn-outs (₹114 cr still payable at Mar-26). Dividends started only in FY26 (₹${Y26.dps} a share, ~8% payout). The FY25 rise in share capital was not new money from investors: the promoter funded a US$44.5 m payment of deferred consideration for HGS's US business and took shares for it.` },
      { pair: [
        { type: 'column', title: 'Operating cash vs capex and free cash flow', unit: '₹ crore', x: yrs, series: [{ name: 'Cash from operations', values: yrs.map(y => at('cfo', y)), fmt: 'num' }, { name: 'Capex', values: yrs.map(y => at('capex', y)), fmt: 'num' }, { name: 'Free cash flow', values: yrs.map(y => at('fcf', y)), fmt: 'num' }], labels: 'none', source: SRC.co },
        { type: 'column', title: 'Net debt (Screener basis, incl. leases): ₹2,311 cr to ₹207 cr; net cash from FY27E', unit: '₹ crore; net debt (+) / net cash (−)', x: [...yrs, ...F.years], series: [{ name: 'Net debt', values: [...yrs.map(y => at('netDebt', y)), ...F.treasury.map(t => -Math.round(t))], fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
      ] },
      { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...yrs, 'Four years'], rows: [
        ['Cash from operations', ...yrs.map(y => n0(at('cfo', y))), n0(sum('cfo', 'FY23', 'FY26'))],
        ['Capex', ...yrs.map(y => n0(at('capex', y))), n0(sum('capex', 'FY23', 'FY26'))],
        ['Free cash flow', ...yrs.map(y => n0(at('fcf', y))), n0(sum('fcf', 'FY23', 'FY26'))],
        ['Dividends paid', ...yrs.map(y => n0(at('dividendsPaid', y))), n0(sum('dividendsPaid', 'FY23', 'FY26'))],
        ['Borrowings incl. leases (year-end)', ...yrs.map(y => n0(at('borrowings', y))), ''],
        { hl: true, cells: ['**Net debt (+) / net cash (−), Screener basis**', ...yrs.map(y => `**${n0(at('netDebt', y))}**`), ''] },
      ], source: 'Screener.in cash flow and balance sheet (consolidated). Screener counts lease liabilities (₹533 cr at Mar-26) as debt; the company\'s net debt (₹196 cr at Mar-26) also includes leases. Acquisition payments sit in investing cash flow, not capex.' } },
      { callout: `**The capital question:** once the bonds are repaid (Jan-2027) Sagility is debt-free and should add ₹${n0(X.F.fcf[0])}-${n0(X.F.fcf[2])} cr of free cash a year in FY27-29E; our model has net cash of ~₹${n0(F.treasury[2])} cr by Mar-29 (incl. leases as debt). Management has not said what it will do with it. More tuck-in deals (it has done four in four years) and higher dividends are both likely; we assume payout rising to ${X.ASJ.payout[2]}% by FY29E. A large acquisition would change the risk profile — and the promoter, a private-equity owner selling down, has little reason to push for one.` },
    ],
  };
  return { financials, capital, at, sum };
}
module.exports = { RD, RL, RR, SRC, partA };

if (require.main === module) {
  require('./SAGILITY.val').syncMultiples();
  const pa = partA(), pb = require('./SAGILITY.partA2')(pa);
  const B = fs.existsSync(path.join(__dirname, 'SAGILITY.research.js')) ? require('./SAGILITY.research') : null;
  const parts = { financials: pa.financials, capital: pa.capital, ...pb };
  const report = {
    symbol: 'SAGILITY', listing: 'NSE: SAGILITY · BSE: 544282', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — IT Services (Healthcare outsourcing)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  // research JSONs write rupees as 'Rs'; show them as ₹ in the report
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/(^|[^A-Za-z])Rs ?(?=[0-9~])/g, '$1₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
