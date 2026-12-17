// Authoring source for the Latent View Analytics Ltd initiating-coverage report (as of 30-Sep-2026; results basis Q1FY27 = Apr-Jun 2026).
// Part A (this file): chapters built on reported financials (Screener consolidated; LATENTVIEW.patch.js puts net profit on the
// owners' basis, realigns the tax row, drops two stray early years and sets the cover market value on 20.69 cr shares).
// Part B (LATENTVIEW.research.js + part2-4b, shared LATENTVIEW.ctx.js / LATENTVIEW.mult.js) adds the research chapters.
// LATENTVIEW.val.js first syncs the derived multiples. Usage: node tools/authoring/LATENTVIEW.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'LATENTVIEW', 'research');
const RAWS = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = RAWS.tables.ratios, keep = SCR.periods.map(p => /^Mar 202[1-6]$/.test(p));
const RL = SCR.periods.filter((_, i) => keep[i]).map(p => 'FY' + p.slice(-2)), RR = k => SCR.rows[k].filter((_, i) => keep[i]);
const EMP = RAWS.schedules['profit-loss'].Expenses['Employee Cost %'];
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

function partA() {
  const X = require('./LATENTVIEW.ctx');
  const { A, F, n0, n1, b, ai, fin, Y26, BM26, DP } = X;
  const at = (k, y) => A[k][ai(y)], sum = (k, a, z) => A[k].slice(ai(a), ai(z) + 1).reduce((s, v) => s + (v || 0), 0);
  const S = fin('sales'), P = fin('pat'), E = fin('ebitdaMargin');
  const cagr = (k, a, z) => (Math.pow(at(k, z) / at(k, a), 1 / (ai(z) - ai(a))) - 1) * 100;
  const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
  const d = (k, sign = 1) => sign * (at(k, 'FY26') - at(k, 'FY23'));
  const bridge = [at('pbt', 'FY23'), d('ebitda'), d('dep', -1), d('interest', -1), d('otherIncome'), at('pbt', 'FY26')];
  const emp = yrs.map(y => EMP['Mar 20' + y.slice(2)]);
  const financials = {
    id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue up ${n0(cagr('sales', 'FY21', 'FY26'))}% a year since FY21, but the margin fell from ${n0(at('ebitdaMargin', 'FY21'))}% to ${n0(at('ebitdaMargin', 'FY26'))}% and EPS grew only ${n0(cagr('eps', 'FY21', 'FY26'))}% a year`,
    blocks: [
      { p: `Revenue grew from ₹${n0(at('sales', 'FY21'))} cr in FY21 to ₹${n0(at('sales', 'FY26'))} cr in FY26 (${n1(cagr('sales', 'FY21', 'FY26'))}% a year), helped by Decision Point from July 2024 and a weaker rupee: in dollars it went from US$${Y26.usdRevenueFy24M} m in FY24 to US$${Y26.usdRevenueM} m in FY26. Profit did not keep pace. Employee cost rose from ${emp[0]}% of revenue in FY21 to ${emp.at(-1)}% in FY26 (Screener), so the EBITDA margin fell from ${n1(at('ebitdaMargin', 'FY21'))}% to ${n1(at('ebitdaMargin', 'FY26'))}%; FY21's margin was unusually high (a pandemic year), and the fall since then is mostly wages. D&A rose from ₹${n0(at('dep', 'FY24'))} cr in FY24 to ₹${n0(at('dep', 'FY26'))} cr with the acquired intangibles. Other income, the return on the IPO money and retained cash, went from ₹${n0(at('otherIncome', 'FY21'))} cr to ₹${n0(at('otherIncome', 'FY26'))} cr and is now ${n0(at('otherIncome', 'FY26') / at('pbt', 'FY26') * 100)}% of profit before tax.` },
      { pair: [
        { type: 'column', title: `Revenue: ₹${n0(at('sales', 'FY21'))} cr (FY21) to ₹${n0(F.sales[2])} cr (FY29E)`, unit: 'Revenue (₹ crore)', x: S.x, series: [{ name: 'Revenue', values: S.v, fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
        { type: 'column', title: `Net profit (owners' share): ₹${n0(at('pat', 'FY21'))} cr to ₹${n0(at('pat', 'FY26'))} cr in five years`, unit: 'Net profit attributable to owners (₹ crore)', x: P.x, series: [{ name: 'Net profit', values: P.v, fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
      ] },
      { pair: [
        { type: 'line', title: `EBITDA margin: ${n0(at('ebitdaMargin', 'FY21'))}% in FY21, 21-23% since FY24`, unit: 'EBITDA margin (%), Screener basis', x: E.x, series: [{ name: 'EBITDA margin', values: E.v, fmt: 'pct' }], labels: 'all', min: 10, max: 40, source: SRC.co + '; GAM estimates FY27-29E' },
        { type: 'waterfall', title: `Profit before tax FY23 ₹${n0(bridge[0])} cr → FY26 ₹${n0(bridge[5])} cr`, unit: '₹ crore', x: ['PBT FY23', 'Higher EBITDA', 'Higher D&A', 'Higher finance cost', 'Other income', 'PBT FY26'], series: [{ name: '₹ cr', values: bridge.map(Math.round), fmt: 'num' }], fmt: 'num', totalFmt: 'num', source: 'Screener.in (consolidated)' },
      ] },
      { exhibit: { type: 'table', title: 'Growth and returns (₹ crore)', head: ['', ...yrs], rows: [
        ['Revenue', ...yrs.map(y => n0(at('sales', y)))],
        ['Revenue growth', ...yrs.map(y => `${n1(A.salesGrowth[ai(y)])}%`)],
        ['Employee cost, % of revenue', ...emp.map(v => `${v}%`)],
        ['EBITDA margin', ...yrs.map(y => `${n1(at('ebitdaMargin', y))}%`)],
        ['Depreciation and amortisation', ...yrs.map(y => n0(at('dep', y)))],
        ['Other income', ...yrs.map(y => n0(at('otherIncome', y)))],
        ['Net profit (owners)', ...yrs.map(y => n0(at('pat', y)))],
        ['EPS (₹)', ...yrs.map(y => X.n2(at('eps', y)))],
        ['ROE', ...yrs.map(y => `${n1(at('roe', y))}%`)],
        ['ROCE (Screener)', ...RR('ROCE %').map(v => `${v}%`)],
      ], source: SRC.co + '. FY22 ROE falls because the IPO (Nov-2021) added ₹447 cr of equity; it has stayed near 12% since because the cash earns ~5%.' } },
      { callout: `**Our view:** a fast-growing top line and an ordinary bottom line. EPS grew ${n0(X.epsCagrHist)}% a year over FY23-26 while revenue grew ${n0(cagr('sales', 'FY23', 'FY26'))}%; part of the revenue was bought (Decision Point, ₹${n1(DP.paid70Cr)} cr for 70%) and the purchase replaced interest-earning cash with amortising intangibles. Our forecasts (${n0(X.epsCagrFwd)}% EPS growth a year to FY29E) need the margin to hold at 21-22% and growth to return after a weak Q1FY27. ROE of ~12% is low for an asset-light services company; that is the cash, not the business (see the balance-sheet chapter).` },
    ],
  };
  const capital = {
    id: 'capital', nav: 'Cash & capital', kicker: 'Capital allocation', title: 'Cash keeps piling up: one acquisition in five years, no dividend, no buyback',
    blocks: [
      { p: `Latent View needs very little capital: capex was ₹${n0(sum('capex', 'FY21', 'FY26'))} cr over FY21-26 against operating cash of ₹${n0(sum('cfo', 'FY21', 'FY26'))} cr, so free cash flow was ₹${n0(sum('fcf', 'FY21', 'FY26'))} cr (Screener). The November 2021 IPO added ₹446.7 cr net. The only large use so far is Decision Point: ₹${n1(DP.paid70Cr)} cr for 70% in July 2024, a further 10% in June 2025, and a liability of ₹${n1(DP.redemptionLiabilityMar26Cr)} cr for the last 20% that the sellers dispute (they claim ₹${n1(DP.dispute.claimCr)} cr). No dividend has been declared since listing and there has been no buyback, so treasury (cash, deposits, bonds and funds) reached ₹${n0(BM26.treasuryCr)} cr at Mar-26, ${n0(BM26.treasuryCr / X.mcap * 100)}% of the market value on 30-Sep-2026.` },
      { pair: [
        { type: 'column', title: 'Operating cash vs capex and free cash flow', unit: '₹ crore', x: yrs, series: [{ name: 'Cash from operations', values: yrs.map(y => at('cfo', y)), fmt: 'num' }, { name: 'Capex', values: yrs.map(y => at('capex', y)), fmt: 'num' }, { name: 'Free cash flow', values: yrs.map(y => at('fcf', y)), fmt: 'num' }], labels: 'none', source: SRC.co },
        { type: 'column', title: `Net cash (engine basis): ₹${n0(X.netCash26)} cr at Mar-26; ~₹${n0(F.treasury[2])} cr by Mar-29E`, unit: '₹ crore; net debt (+) / net cash (−)', x: [...yrs, ...F.years], series: [{ name: 'Net debt', values: [...yrs.slice(0, -1).map(y => at('netDebt', y)), -Math.round(X.netCash26), ...F.treasury.map(t => -Math.round(t))], fmt: 'num' }], labels: 'all', source: SRC.co + '. FY21-25: Screener basis (leases as debt; some deposits sit in other assets and are not counted). Mar-26 and forecasts: all treasury, less leases, the Decision Point liability and the Healtheon investment.' },
      ] },
      { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...yrs, 'Six years'], rows: [
        ['Cash from operations', ...yrs.map(y => n0(at('cfo', y))), n0(sum('cfo', 'FY21', 'FY26'))],
        ['Capex', ...yrs.map(y => n0(at('capex', y))), n0(sum('capex', 'FY21', 'FY26'))],
        ['Free cash flow', ...yrs.map(y => n0(at('fcf', y))), n0(sum('fcf', 'FY21', 'FY26'))],
        ['Cash from investing (incl. treasury purchases and Decision Point)', ...yrs.map(y => n0(at('cfi', y))), n0(sum('cfi', 'FY21', 'FY26'))],
        ['Dividends paid', ...yrs.map(() => '0'), '0'],
        ['Borrowings incl. leases (year-end)', ...yrs.map(y => n0(at('borrowings', y))), ''],
        { hl: true, cells: ['**Net debt (+) / net cash (−), Screener basis**', ...yrs.map(y => `**${n0(at('netDebt', y))}**`), ''] },
      ], source: 'Screener.in cash flow and balance sheet (consolidated). Screener\'s net cash leaves out bank deposits held in other assets (₹142 cr at Mar-26, ₹205 cr at Mar-25).' } },
      { callout: `**The capital question:** on our numbers the business adds ₹${n0(F.fcf[0])}-${n0(F.fcf[2])} cr of free cash a year in FY27-29E on top of ₹${n0(BM26.treasuryCr)} cr already held, with no stated plan to return any of it. Management says the money is for acquisitions (data engineering and life sciences; a letter of intent was signed by August 2026, per ICICI Direct), partnerships and senior hires. The one large deal so far has had a mixed start: Decision Point brought consumer-goods clients, but its project revenue is lumpy and the price of the last 20% is in dispute. Idle cash at ~5% drags ROE to ~12%; a dividend or buyback policy would be the simplest fix and none exists.` },
    ],
  };
  return { financials, capital, at, sum };
}
module.exports = { RD, RL, RR, SRC, partA };

if (require.main === module) {
  require('./LATENTVIEW.val').syncMultiples();
  const pa = partA(), pb = require('./LATENTVIEW.partA2')(pa);
  const B = fs.existsSync(path.join(__dirname, 'LATENTVIEW.research.js')) ? require('./LATENTVIEW.research') : null;
  const parts = { financials: pa.financials, capital: pa.capital, ...pb };
  const report = {
    symbol: 'LATENTVIEW', listing: 'NSE: LATENTVIEW · BSE: 543398', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — IT Services (Data analytics)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  // research JSONs write rupees as 'Rs'; show them as ₹ in the report
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/(^|[^A-Za-z])Rs ?(?=[0-9~])/g, '$1₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
