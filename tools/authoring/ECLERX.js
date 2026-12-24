// Authoring source for the eClerx Services Ltd initiating-coverage report (as of 30-Sep-2026; results basis Q1FY27 = Apr-Jun 2026).
// Part A (this file): chapters built on reported financials (Screener consolidated; ECLERX.patch.js realigns the tax and payout
// rows and sets the cover market value on 9.4051 cr shares). Part B (ECLERX.research.js + part2-4b, shared ECLERX.ctx.js /
// ECLERX.mult.js) adds the research chapters. ECLERX.val.js first syncs the derived multiples. Usage: node tools/authoring/ECLERX.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ECLERX', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/ECLERX.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ECLERX: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const RAWS = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = RAWS.tables.ratios, keep = SCR.periods.map(p => /^Mar 202[1-6]$/.test(p));
const RL = SCR.periods.filter((_, i) => keep[i]).map(p => 'FY' + p.slice(-2)), RR = k => SCR.rows[k].filter((_, i) => keep[i]);
const EMP = RAWS.schedules['profit-loss'].Expenses['Employee Cost %'];
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

function partA() {
  const X = require('./ECLERX.ctx');
  const { A, F, n0, n1, n2, ai, fin, Y26, BM26 } = X;
  const at = (k, y) => A[k][ai(y)], sum = (k, a, z) => A[k].slice(ai(a), ai(z) + 1).reduce((s, v) => s + (v || 0), 0);
  const S = fin('sales'), P = fin('pat'), E = fin('ebitdaMargin');
  const cagr = (k, a, z) => (Math.pow(at(k, z) / at(k, a), 1 / (ai(z) - ai(a))) - 1) * 100;
  const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
  const d = (k, sign = 1) => sign * (at(k, 'FY26') - at(k, 'FY23'));
  const bridge = [at('pbt', 'FY23'), d('ebitda'), d('dep', -1), d('interest', -1), d('otherIncome'), at('pbt', 'FY26')];
  const emp = yrs.map(y => EMP['Mar 20' + y.slice(2)]);
  const financials = {
    id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue up ${n0(cagr('sales', 'FY21', 'FY26'))}% a year since FY21 and EPS up ${n0(cagr('eps', 'FY21', 'FY26'))}%, with the margin down from ${n0(at('ebitdaMargin', 'FY22'))}% to ${n0(at('ebitdaMargin', 'FY26'))}%`,
    blocks: [
      { p: `Revenue grew from ₹${n0(at('sales', 'FY21'))} cr in FY21 to ₹${n0(at('sales', 'FY26'))} cr in FY26 (${n1(cagr('sales', 'FY21', 'FY26'))}% a year). In dollars the company went from US$354 m in FY24 to US$${Y26.usdRevenueM} m in FY26 (+${Y26.usdGrowthPct}% in FY26), so most of the rupee growth is real volume, helped by a weaker rupee. Employee cost rose from ${emp[0]}% of revenue in FY21 to ${emp.at(-1)}% in FY26 (Screener), and the operating EBITDA margin fell from ${n1(at('ebitdaMargin', 'FY22'))}% in FY22 to ${n1(at('ebitdaMargin', 'FY25'))}% in FY25 before recovering to ${n1(at('ebitdaMargin', 'FY26'))}% in FY26. D&A rose from ₹${n0(at('dep', 'FY21'))} cr to ₹${n0(at('dep', 'FY26'))} cr as leased centres were added (right-of-use depreciation ₹${n0(Y26.rouDepCr)} cr in FY26). EPS grew faster than profit because buybacks cut the share count from ${n2(at('shares', 'FY21'))} cr to ${n2(at('shares', 'FY26'))} cr (bonus-adjusted).` },
      { pair: [
        { type: 'column', title: `Revenue: ₹${n0(at('sales', 'FY21'))} cr (FY21) to ₹${n0(F.sales[2])} cr (FY29E)`, unit: 'Revenue (₹ crore)', x: S.x, series: [{ name: 'Revenue', values: S.v, fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
        { type: 'column', title: `Net profit: ₹${n0(at('pat', 'FY21'))} cr to ₹${n0(at('pat', 'FY26'))} cr in five years`, unit: 'Net profit (₹ crore)', x: P.x, series: [{ name: 'Net profit', values: P.v, fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
      ] },
      { pair: [
        { type: 'line', title: `Operating EBITDA margin: ${n0(at('ebitdaMargin', 'FY22'))}% in FY22, ${n0(at('ebitdaMargin', 'FY25'))}% in FY25, ~24-25% in our forecasts`, unit: 'EBITDA margin (%), before forex gains', x: E.x, series: [{ name: 'EBITDA margin', values: E.v, fmt: 'pct' }], labels: 'all', min: 15, max: 35, source: SRC.co + '; GAM estimates FY27-29E' },
        { type: 'waterfall', title: `Profit before tax FY23 ₹${n0(bridge[0])} cr → FY26 ₹${n0(bridge[5])} cr`, unit: '₹ crore', x: ['PBT FY23', 'Higher EBITDA', 'Higher D&A', 'Higher finance cost', 'Other income', 'PBT FY26'], series: [{ name: '₹ cr', values: bridge.map(Math.round), fmt: 'num' }], fmt: 'num', totalFmt: 'num', source: 'Screener.in (consolidated)' },
      ] },
      { exhibit: { type: 'table', title: 'Growth and returns (₹ crore)', head: ['', ...yrs], rows: [
        ['Revenue', ...yrs.map(y => n0(at('sales', y)))],
        ['Revenue growth', ...yrs.map(y => `${n1(A.salesGrowth[ai(y)])}%`)],
        ['Employee cost, % of revenue', ...emp.map(v => `${v}%`)],
        ['Operating EBITDA margin', ...yrs.map(y => `${n1(at('ebitdaMargin', y))}%`)],
        ['Depreciation and amortisation (incl. leases)', ...yrs.map(y => n0(at('dep', y)))],
        ['Other income (treasury income, forex)', ...yrs.map(y => n0(at('otherIncome', y)))],
        ['Net profit', ...yrs.map(y => n0(at('pat', y)))],
        ['Shares (cr, profit ÷ EPS, bonus-adjusted)', ...yrs.map(y => n2(at('shares', y)))],
        ['EPS (₹)', ...yrs.map(y => n2(at('eps', y)))],
        ['ROE', ...yrs.map(y => `${n1(at('roe', y))}%`)],
        ['ROCE (Screener)', ...RR('ROCE %').map(v => `${v}%`)],
      ], source: SRC.co + '. EPS restated for the 1:1 bonus of March 2026.' } },
      { callout: `**Our view:** a steady compounder with a margin that has already come down once. EPS grew ${n0(X.epsCagrHist)}% a year over FY23-26 (FY26 +32%, helped by forex gains and fewer shares); our forecasts give ${n0(X.epsCagrFwd)}% a year to FY29E, of which a growing part is interest on cash because we assume no buyback. ROE near 25-29% is high, but it is a services business with no factories: the question is growth, not returns.` },
    ],
  };
  const capital = {
    id: 'capital', nav: 'Cash & capital', kicker: 'Capital allocation', title: `Cash goes back to shareholders: ₹${n0(sum('fcf', 'FY21', 'FY26'))} cr of free cash in six years, mostly returned through buybacks`,
    blocks: [
      { p: `eClerx needs little capital: capex was ₹${n0(sum('capex', 'FY21', 'FY26'))} cr over FY21-26 against operating cash of ₹${n0(sum('cfo', 'FY21', 'FY26'))} cr, so free cash flow was ₹${n0(sum('fcf', 'FY21', 'FY26'))} cr (Screener; leases are paid on top, in financing). The money has gone back to shareholders, mainly through buybacks: in FY26 a ₹${Y26.buybackCr} cr tender for 6.25 lakh shares at ₹4,800 (₹2,400 after the bonus, ${n0((2400 / X.price - 1) * 100)}% above the ${X.ASOF_TXT} price), settled on 2-Jan-2026, plus ₹${n0(Y26.esopTrustPurchaseCr)} cr of shares bought in the market by the employee welfare trust for option exercises. The dividend is a token ₹1 a share. Cash from financing was ₹${n0(-at('cff', 'FY26'))} cr out in FY26 and ₹${n0(-at('cff', 'FY25'))} cr in FY25.` },
      { pair: [
        { type: 'column', title: 'Operating cash vs capex and free cash flow', unit: '₹ crore', x: yrs, series: [{ name: 'Cash from operations', values: yrs.map(y => at('cfo', y)), fmt: 'num' }, { name: 'Capex', values: yrs.map(y => at('capex', y)), fmt: 'num' }, { name: 'Free cash flow', values: yrs.map(y => at('fcf', y)), fmt: 'num' }], labels: 'none', source: SRC.co },
        { type: 'column', title: `Net cash (engine basis): ₹${n0(X.netCash26)} cr at Mar-26; ~₹${n0(F.treasury[2])} cr by Mar-29E with no buyback`, unit: '₹ crore; net cash (+)', x: [...yrs, ...F.years], series: [{ name: 'Net cash', values: [...yrs.slice(0, -1).map(y => -at('netDebt', y)), Math.round(X.netCash26), ...F.treasury.map(Math.round)], fmt: 'num' }], labels: 'all', source: SRC.co + '. FY21-25: Screener basis (leases as debt; deposits over 12 months in other assets not counted). Mar-26 and forecasts: those deposits added (₹249 cr).' },
      ] },
      { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...yrs, 'Six years'], rows: [
        ['Cash from operations', ...yrs.map(y => n0(at('cfo', y))), n0(sum('cfo', 'FY21', 'FY26'))],
        ['Capex', ...yrs.map(y => n0(at('capex', y))), n0(sum('capex', 'FY21', 'FY26'))],
        ['Free cash flow', ...yrs.map(y => n0(at('fcf', y))), n0(sum('fcf', 'FY21', 'FY26'))],
        ['Cash from financing (buybacks, trust purchases, leases, dividends)', ...yrs.map(y => n0(at('cff', y))), n0(sum('cff', 'FY21', 'FY26'))],
        ['Lease liabilities (year-end, Screener borrowings)', ...yrs.map(y => n0(at('borrowings', y))), ''],
        { hl: true, cells: ['**Net cash (+), Screener basis**', ...yrs.map(y => `**${n0(-at('netDebt', y))}**`), ''] },
      ], source: 'Screener.in cash flow and balance sheet (consolidated). Screener\'s cash leaves out bank deposits over 12 months held in other financial assets (₹249 cr at Mar-26, ₹25 cr at Mar-25).' } },
      { callout: `**The capital question:** on our numbers the business adds ₹${n0(F.fcf[0])}-${n0(F.fcf[2])} cr of free cash a year in FY27-29E. We assume no buyback because none had been announced by ${X.ASOF_TXT}; history says one is likely, which would cut interest income and the share count roughly equally, so EPS would change little. Two things to watch: the employee trust's market purchases (₹${n0(Y26.esopTrustPurchaseCr)} cr in FY26) are an ongoing cost of share-based pay that EPS does not show, and the ₹${n0(BM26.derivativeLiability)} cr mark-to-market loss on hedges at Mar-26 will flow through revenue as those contracts mature.` },
    ],
  };
  return { financials, capital, at, sum };
}
module.exports = { RD, RL, RR, SRC, partA };

if (require.main === module) {
  require('./ECLERX.val').syncMultiples();
  const pa = partA(), pb = require('./ECLERX.partA2')(pa);
  const B = fs.existsSync(path.join(__dirname, 'ECLERX.research.js')) ? require('./ECLERX.research') : null;
  const parts = { financials: pa.financials, capital: pa.capital, ...pb };
  const report = {
    symbol: 'ECLERX', listing: 'NSE: ECLERX · BSE: 532927', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — IT Services (Knowledge process outsourcing)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/(^|[^A-Za-z])Rs ?(?=[0-9~])/g, '$1₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
