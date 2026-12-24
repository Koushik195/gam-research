// Authoring source for the Inventurus Knowledge Solutions (IKS Health) initiating-coverage report (as of 30-Sep-2026; results
// basis Q1FY27 = Apr-Jun 2026). Part A (this file): chapters built on reported financials (Screener consolidated, patched by
// IKS.patch.js: the standalone FY15-FY16 columns dropped because FY17-FY19 are missing, so history is FY20-FY26; cover market
// value on 17.157 cr shares). Part B (IKS.research.js + part2-4b, shared IKS.ctx.js / IKS.mult.js) adds the research chapters.
// IKS.val.js first syncs the derived multiples. Usage: node tools/authoring/IKS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'IKS', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('IKS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keep = SCR.periods.map(p => /^Mar 20(2[0-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keep[i]).map(p => 'FY' + p.slice(-2)), RR = k => SCR.rows[k].filter((_, i) => keep[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; FY20-FY26 — Screener has no consolidated FY17-FY19), GAM Research' };

function partA() {
  const X = require('./IKS.ctx');
  const { A, F, n0, n1, b, ai, fin, Y26 } = X;
  const at = (k, y) => A[k][ai(y)], sum = (k, a, z) => A[k].slice(ai(a), ai(z) + 1).reduce((s, v) => s + (v || 0), 0);
  const S = fin('sales'), P = fin('pat'), E = fin('ebitdaMargin'), EPS = fin('eps');
  const cagr = (k, a, z) => (Math.pow(at(k, z) / at(k, a), 1 / (ai(z) - ai(a))) - 1) * 100;
  const yrs = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
  const financials = {
    id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Six years at ~35% a year, two acquisitions, and margins that dip with each deal and then recover',
    blocks: [
      { p: `Revenue grew from ₹${n0(at('sales', 'FY20'))} cr in FY20 to ₹${n0(at('sales', 'FY26'))} cr in FY26 (${n1(cagr('sales', 'FY20', 'FY26'))}% a year) and profit from ₹${n0(at('pat', 'FY20'))} cr to ₹${n0(at('pat', 'FY26'))} cr (${n1(cagr('pat', 'FY20', 'FY26'))}%). About half of the revenue growth since FY23 is the Aquity acquisition (consolidated from October 2023): revenue rose ${n1(A.salesGrowth[ai('FY24')])}% in FY24 and ${n1(A.salesGrowth[ai('FY25')])}% in FY25 as Aquity came in, then ${n1(A.salesGrowth[b])}% in FY26, all organic (US$ +15.4%; the rupee added the rest). The EBITDA margin (Screener basis) was 37-39% in FY21-23 on a smaller, richer book, fell to ${n1(at('ebitdaMargin', 'FY24'))}% when lower-margin Aquity arrived, and climbed back to ${n1(at('ebitdaMargin', 'FY26'))}% in FY26 helped by ₹${n0(Y26.fxGainCr)} cr of currency gains. TruBridge (from 10-Jul-2026) repeats the pattern on a bigger scale: revenue nearly doubles in FY27E while the margin drops to ~${n1(F.ebitdaMargin[0])}%.` },
      { pair: [
        { type: 'column', title: `Revenue: ₹${n0(at('sales', 'FY20'))} cr (FY20) to ₹${n0(F.sales[2])} cr (FY29E)`, unit: 'Revenue (₹ crore)', x: S.x, series: [{ name: 'Revenue', values: S.v, fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E (TruBridge from 10-Jul-2026)' },
        { type: 'column', title: 'Net profit: up every year; FY26 +48%', unit: 'Net profit (₹ crore)', x: P.x, series: [{ name: 'Net profit', values: P.v, fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
      ] },
      { pair: [
        { type: 'line', title: 'EBITDA margin: each acquisition dilutes it, then it recovers', unit: 'EBITDA margin (%), Screener basis', x: E.x, series: [{ name: 'EBITDA margin', values: E.v, fmt: 'pct' }], labels: 'all', min: 20, max: 45, source: SRC.co + '; GAM estimates FY27-29E' },
        { type: 'column', title: `EPS: ₹${n1(at('eps', 'FY20'))} (FY20) to ₹${n1(at('eps', 'FY26'))} (FY26)`, unit: 'EPS (₹)', x: EPS.x, series: [{ name: 'EPS', values: EPS.v, fmt: 'n1' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E (FY27E includes a D&A timing effect, see the forecasts chapter)' },
      ] },
      { exhibit: { type: 'table', title: 'Growth and returns (₹ crore)', head: ['', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], rows: [
        ['Revenue', ...['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => n0(at('sales', y)))],
        ['Revenue growth', ...['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => `${n1(A.salesGrowth[ai(y)])}%`)],
        ['EBITDA margin', ...['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => `${n1(at('ebitdaMargin', y))}%`)],
        ['Net profit', ...['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => n0(at('pat', y)))],
        ['ROE', ...['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => `${n1(at('roe', y))}%`)],
        ['ROCE (Screener)', ...RR('ROCE %').slice(1).map(v => `${v}%`)],
      ], source: SRC.co + '. ROE and ROCE fell after FY23 because Aquity added ~₹1,800 cr of goodwill and intangibles to capital.' } },
      { callout: `**Our view:** the record is genuinely strong — ${n1(cagr('pat', 'FY21', 'FY26'))}% a year profit growth over FY21-26 with ROE above 30% every year — and IKS has shown once (Aquity) that it can buy a lower-margin business and lift it to its own margins within about five quarters. But two things flattered FY26: currency gains of ₹${n0(Y26.fxGainCr)} cr (about ${n0(Y26.fxGainCr / at('pbt', 'FY26') * 100)}% of profit before tax) and a tax rate of ${n1(Y26.etrPct)}% that is already rising to 22-23%. And TruBridge is a much bigger bite than Aquity: almost four times the price (~₹5,300 cr vs ₹${n0(at('acquisitions', 'FY24'))} cr), about 80% more revenue on top of IKS's own, and leverage starting a little above 3x EBITDA against roughly 2x after Aquity.` },
    ],
  };
  const capital = {
    id: 'capital', nav: 'Cash & capital', kicker: 'Capital allocation', title: 'From cash machine to leveraged acquirer: two deals now take most of the cash',
    blocks: [
      { p: `IKS needs little capital: capex was ₹${n0(sum('capex', 'FY22', 'FY26'))} cr over FY22-26 (~2% of revenue; offices are leased) against operating cash of ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr. Cash went to Aquity (₹${n0(at('acquisitions', 'FY24'))} cr in FY24, mostly borrowed, plus ₹${n0(at('acquisitions', 'FY25'))} cr in FY25), to pre-IPO dividends (₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr, the last in FY24) and then to repaying the Aquity debt: net debt (company basis, before leases) fell from ₹563 cr at Mar-25 to ₹252 cr at Mar-26. FY26 free cash flow was ₹${n0(Y26.fcfCr)} cr (company), up from ₹${n0(Y26.fcfFy25Cr)} cr. TruBridge's ~₹5,300 cr enterprise value is about eight years of FY26 operating cash, financed with a five-year term loan; until FY30 free cash goes to the lenders, not to shareholders.` },
      { pair: [
        { type: 'column', title: 'Operating cash vs capex, acquisitions and dividends', unit: '₹ crore', x: yrs, series: [{ name: 'Cash from operations', values: yrs.map(y => at('cfo', y)), fmt: 'num' }, { name: 'Acquisitions', values: yrs.map(y => at('acquisitions', y)), fmt: 'num' }, { name: 'Dividends paid', values: yrs.map(y => at('dividendsPaid', y)), fmt: 'num' }, { name: 'Capex', values: yrs.map(y => at('capex', y)), fmt: 'num' }], labels: 'none', source: SRC.co },
        { type: 'line', title: 'ROCE: 70% (FY20) to ~30% after Aquity\'s goodwill', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 80, source: 'Screener.in' },
      ] },
      { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...yrs, 'Five years'], rows: [
        ['Cash from operations', ...yrs.map(y => n0(at('cfo', y))), n0(sum('cfo', 'FY22', 'FY26'))],
        ['Capex', ...yrs.map(y => n0(at('capex', y))), n0(sum('capex', 'FY22', 'FY26'))],
        ['Acquisitions', ...yrs.map(y => n0(at('acquisitions', y))), n0(sum('acquisitions', 'FY22', 'FY26'))],
        ['Dividends paid', ...yrs.map(y => n0(at('dividendsPaid', y))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
        { hl: true, cells: ['**Net debt (+) / net cash (−), Screener basis**', ...yrs.map(y => `**${n0(at('netDebt', y))}**`), ''] },
      ], source: 'Screener.in cash flow and balance sheet (consolidated). Screener\'s net debt counts lease liabilities as debt and the Abridge stake and the WWMG associate as investments, so it differs from the company\'s figure (₹252 cr at Mar-26, before leases). A FY23 buyback (38.7 lakh shares) sits in financing cash flow.' } },
      { callout: `**The capital question:** management's FY30 "True North" is EBITDA of ₹3,000 cr+ with net debt back to ~₹300 cr and no dilution beyond ESOPs. Our forecasts get EBITDA to ₹${n0(F.ebitda[2])} cr in FY29E but net debt (before leases) still at ~₹${n0(X.netDebtExLeases[2])} cr at Mar-29: plausible on the direction, ambitious on the speed. No dividend until the debt is down; we assume none through FY29E.` },
    ],
  };
  return { financials, capital, at, sum };
}
module.exports = { RD, RL, RR, SRC, partA };

if (require.main === module) {
  require('./IKS.val').syncMultiples();
  const pa = partA(), pb = require('./IKS.partA2')(pa);
  const B = fs.existsSync(path.join(__dirname, 'IKS.research.js')) ? require('./IKS.research') : null;
  const parts = { financials: pa.financials, capital: pa.capital, ...pb };
  const report = {
    symbol: 'IKS', listing: 'NSE: IKS · BSE: 544309', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — IT Services (Healthcare technology and outsourcing)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  // research JSONs write rupees as 'Rs'; show them as ₹ in the report
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/(^|[^A-Za-z])Rs ?(?=[0-9~])/g, '$1₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
