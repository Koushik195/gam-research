// Authoring source for the Indegene Ltd initiating-coverage report (as of 30-Sep-2026; results basis Q1FY27 = Apr-Jun 2026).
// Part A (this file): chapters built on reported financials (Screener consolidated; INDGN.patch.js only sets the cover market value
// on the 24.09 cr shares issued at Mar-26). Part B (INDGN.research.js + part2-4b, shared INDGN.ctx.js / INDGN.mult.js) adds the
// research chapters. INDGN.val.js first syncs the derived multiples. Usage: node tools/authoring/INDGN.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'INDGN', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update is written by
// tools/authoring/INDGN.update-Q2FY27.js instead, and initiation.json (and the multiples) are left as published.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('INDGN: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen).'); process.exit(0); }
const RAWS = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = RAWS.tables.ratios, keep = SCR.periods.map(p => /^Mar 202[1-6]$/.test(p));
const RL = SCR.periods.filter((_, i) => keep[i]).map(p => 'FY' + p.slice(-2)), RR = k => SCR.rows[k].filter((_, i) => keep[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

function partA() {
  const X = require('./INDGN.ctx');
  const { A, F, n0, n1, b, ai, fin, Y26 } = X;
  const at = (k, y) => A[k][ai(y)], sum = (k, a, z) => A[k].slice(ai(a), ai(z) + 1).reduce((s, v) => s + (v || 0), 0);
  const S = fin('sales'), P = fin('pat'), E = fin('ebitdaMargin');
  const cagr = (k, a, z) => (Math.pow(at(k, z) / at(k, a), 1 / (ai(z) - ai(a))) - 1) * 100;
  const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
  const d = (k, sign = 1) => sign * (at(k, 'FY26') - at(k, 'FY23'));
  const bridge = [at('pbt', 'FY23'), d('ebitda'), d('dep', -1), d('interest', -1), d('otherIncome'), at('pbt', 'FY26')];
  const em = yrs.slice(1).map(y => at('ebitdaMargin', y));
  const financials = {
    id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue up ${n0(cagr('sales', 'FY21', 'FY26'))}% a year since FY21, but the margin has gone sideways at 17-20% and FY26 profit was flat`,
    blocks: [
      { p: `Revenue grew from ₹${n0(at('sales', 'FY21'))} cr in FY21 to ₹${n0(at('sales', 'FY26'))} cr in FY26 (${n1(cagr('sales', 'FY21', 'FY26'))}% a year). The fast years were the pandemic boom in digital pharma marketing (FY22 +${n0(A.salesGrowth[ai('FY22')])}%, FY23 +${n0(A.salesGrowth[ai('FY23')])}%); growth then slowed to ${n0(A.salesGrowth[ai('FY24')])}% and ${n0(A.salesGrowth[ai('FY25')])}% as clients cut discretionary spend, before acquisitions and a weaker rupee lifted FY26 to +${n1(A.salesGrowth[b])}% (organic constant currency ~${Y26.organicCcPct}%). EBITDA margin (Screener basis) has stayed in a ${n1(Math.min(...em))}-${n1(Math.max(...em))}% band since FY22. FY26 net profit (₹${n0(at('pat', 'FY26'))} cr) was below FY25 (₹${n0(at('pat', 'FY25'))} cr): the margin fell on go-to-market investments, D&A rose to ₹${n0(at('dep', 'FY26'))} cr with acquired intangibles, and other income was cut by a ₹20 cr provision for a US class action (TCPA) and FX mark-to-market losses.` },
      { pair: [
        { type: 'column', title: `Revenue: ₹${n0(at('sales', 'FY21'))} cr (FY21) to ₹${n0(F.sales[2])} cr (FY29E)`, unit: 'Revenue (₹ crore)', x: S.x, series: [{ name: 'Revenue', values: S.v, fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
        { type: 'column', title: 'Net profit: flat in FY26, then +30% a year on our numbers', unit: 'Net profit (₹ crore)', x: P.x, series: [{ name: 'Net profit', values: P.v, fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
      ] },
      { pair: [
        { type: 'line', title: 'EBITDA margin: 17-20% since FY22', unit: 'EBITDA margin (%), Screener basis', x: E.x, series: [{ name: 'EBITDA margin', values: E.v, fmt: 'pct' }], labels: 'all', min: 10, max: 30, source: SRC.co + '; GAM estimates FY27-29E' },
        { type: 'waterfall', title: `Profit before tax FY23 ₹${n0(bridge[0])} cr → FY26 ₹${n0(bridge[5])} cr`, unit: '₹ crore', x: ['PBT FY23', 'Higher EBITDA', 'Higher D&A', 'Lower interest', 'Other income', 'PBT FY26'], series: [{ name: '₹ cr', values: bridge.map(Math.round), fmt: 'num' }], fmt: 'num', totalFmt: 'num', source: 'Screener.in (consolidated); FY26 other income is after the ₹20 cr TCPA provision' },
      ] },
      { exhibit: { type: 'table', title: 'Growth and returns (₹ crore)', head: ['', ...yrs], rows: [
        ['Revenue', ...yrs.map(y => n0(at('sales', y)))],
        ['Revenue growth', ...yrs.map(y => `${n1(A.salesGrowth[ai(y)])}%`)],
        ['EBITDA margin', ...yrs.map(y => `${n1(at('ebitdaMargin', y))}%`)],
        ['Depreciation and amortisation', ...yrs.map(y => n0(at('dep', y)))],
        ['Other income (net, Screener)', ...yrs.map(y => n0(at('otherIncome', y)))],
        ['Net profit', ...yrs.map(y => n0(at('pat', y)))],
        ['ROE', ...yrs.map(y => `${n1(at('roe', y))}%`)],
        ['ROCE (Screener)', ...RR('ROCE %').map(v => `${v}%`)],
      ], source: SRC.co + '. FY21 ROE is on a small pre-IPO equity base (₹324 cr); FY25-26 ROE is diluted by the IPO cash (₹760 cr fresh issue, May-2024).' } },
      { callout: `**Our view:** a good business with an ordinary record since the pandemic boom: ${n0(cagr('sales', 'FY23', 'FY26'))}% revenue growth a year in FY23-26 (part of it acquired) and no margin progress. EPS grew ${n0(X.epsCagrHist)}% a year over FY23-26. Our forecasts (${n0(X.epsCagrFwd)}% EPS growth a year to FY29E) need two things the record does not yet show: organic growth back in the mid-teens and the margin back to 19%. Management guides to both; the Q3FY27 start of a large outcome-based deal is the first test.` },
    ],
  };
  const capital = {
    id: 'capital', nav: 'Cash & capital', kicker: 'Capital allocation', title: 'Cash-rich and debt-free: IPO money and free cash went into four acquisitions in a year',
    blocks: [
      { p: `Indegene needs little capital: capex was ₹${n0(sum('capex', 'FY21', 'FY26'))} cr over FY21-26 against operating cash of ₹${n0(sum('cfo', 'FY21', 'FY26'))} cr, so free cash flow was ₹${n0(sum('fcf', 'FY21', 'FY26'))} cr (Screener). The May-2024 IPO raised ₹760.5 cr of fresh money (₹1,081 cr more went to selling shareholders), used to repay the debt of a US subsidiary (Screener borrowings fell from ₹${n0(at('borrowings', 'FY24'))} cr at Mar-24 to ₹${n0(at('borrowings', 'FY25'))} cr, now essentially leases) and for acquisitions. In FY26 the company spent ₹725 cr on deals: MJL (UK, Mar-2025), BioPharm Communications (US, from 1-Oct-2025, up to US$104 m incl. earn-outs), Warn & Co (UK) and Cake (DACH, Jan-2026). Dividends started in FY26 (₹${Y26.dps} a share, ~13.5% payout). Earn-outs of ₹291 cr were still payable at Mar-26; we treat them as debt.` },
      { pair: [
        { type: 'column', title: 'Operating cash vs capex and free cash flow', unit: '₹ crore', x: yrs, series: [{ name: 'Cash from operations', values: yrs.map(y => at('cfo', y)), fmt: 'num' }, { name: 'Capex', values: yrs.map(y => at('capex', y)), fmt: 'num' }, { name: 'Free cash flow', values: yrs.map(y => at('fcf', y)), fmt: 'num' }], labels: 'none', source: SRC.co },
        { type: 'column', title: `Net cash (Screener basis, leases as debt): ₹${n0(-at('netDebt', 'FY26'))} cr at Mar-26; ~₹${n0(F.treasury[2])} cr by Mar-29E after earn-outs`, unit: '₹ crore; net debt (+) / net cash (−)', x: [...yrs, ...F.years], series: [{ name: 'Net debt', values: [...yrs.map(y => at('netDebt', y)), ...F.treasury.map(t => -Math.round(t))], fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E (net of ₹291 cr of earn-outs payable, which Screener does not count)' },
      ] },
      { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...yrs, 'Six years'], rows: [
        ['Cash from operations', ...yrs.map(y => n0(at('cfo', y))), n0(sum('cfo', 'FY21', 'FY26'))],
        ['Capex', ...yrs.map(y => n0(at('capex', y))), n0(sum('capex', 'FY21', 'FY26'))],
        ['Free cash flow', ...yrs.map(y => n0(at('fcf', y))), n0(sum('fcf', 'FY21', 'FY26'))],
        ['Dividends paid', ...yrs.map(y => n0(at('dividendsPaid', y))), n0(sum('dividendsPaid', 'FY21', 'FY26'))],
        ['Borrowings incl. leases (year-end)', ...yrs.map(y => n0(at('borrowings', y))), ''],
        { hl: true, cells: ['**Net debt (+) / net cash (−), Screener basis**', ...yrs.map(y => `**${n0(at('netDebt', y))}**`), ''] },
      ], source: 'Screener.in cash flow and balance sheet (consolidated). Acquisition payments sit in investing cash flow, not capex; Screener does not count earn-outs payable (₹291 cr at Mar-26) as debt.' } },
      { callout: `**The capital question:** the business throws off ₹${n0(F.fcf[0])}-${n0(F.fcf[2])} cr of free cash a year in FY27-29E on our numbers and already holds ~₹1,460 cr of cash and liquid funds (Jun-26). The FY26 pattern suggests the use: more acquisitions that add capabilities or markets (BioPharm in US medical communications, Warn and Cake in Europe). That is reasonable for a services business buying capabilities, but four deals in a year, all paid in cash, raise the bar for integration; FY26's margin fell while they were absorbed. We assume no further deals and a ${X.ASJ.payout[0]}% payout.` },
    ],
  };
  return { financials, capital, at, sum };
}
module.exports = { RD, RL, RR, SRC, partA };

if (require.main === module) {
  require('./INDGN.val').syncMultiples();
  const pa = partA(), pb = require('./INDGN.partA2')(pa);
  const B = fs.existsSync(path.join(__dirname, 'INDGN.research.js')) ? require('./INDGN.research') : null;
  const parts = { financials: pa.financials, capital: pa.capital, ...pb };
  const report = {
    symbol: 'INDGN', listing: 'NSE: INDGN · BSE: 544172', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — IT Services (Life-sciences services)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  // research JSONs write rupees as 'Rs'; show them as ₹ in the report
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/(^|[^A-Za-z])Rs ?(?=[0-9~])/g, '$1₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
