// Authoring source for the C.E. Info Systems (MapmyIndia) initiating-coverage report (as of 30-Sep-2026; results basis Q1FY27).
// Part A (this file): chapters built on reported financials (Screener consolidated; MAPMYINDIA.patch.js sets the cover market
// value on the 5.476 cr shares issued at Mar-26 and re-aligns Screener's Tax % / payout rows). Part B (MAPMYINDIA.research.js +
// part2-4b, shared MAPMYINDIA.ctx.js / MAPMYINDIA.mult.js) adds the research chapters. MAPMYINDIA.val.js first syncs the derived
// multiples. Usage: node tools/authoring/MAPMYINDIA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'MAPMYINDIA', 'research');
const RAWS = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = RAWS.tables.ratios, keep = SCR.periods.map(p => /^Mar 202[1-6]$/.test(p));
const RL = SCR.periods.filter((_, i) => keep[i]).map(p => 'FY' + p.slice(-2)), RR = k => SCR.rows[k].filter((_, i) => keep[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

function partA() {
  const X = require('./MAPMYINDIA.ctx');
  const { A, F, n0, n1, n2, b, ai, fin, Y26, SG } = X;
  const at = (k, y) => A[k][ai(y)], sum = (k, a, z) => A[k].slice(ai(a), ai(z) + 1).reduce((s, v) => s + (v || 0), 0);
  const S = fin('sales'), P = fin('pat'), E = fin('ebitdaMargin');
  const cagr = (k, a, z) => (Math.pow(at(k, z) / at(k, a), 1 / (ai(z) - ai(a))) - 1) * 100;
  const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
  const d = (k, sign = 1) => sign * (at(k, 'FY26') - at(k, 'FY23'));
  const bridge = [at('pbt', 'FY23'), d('ebitda'), d('dep', -1), d('interest', -1), d('otherIncome'), at('pbt', 'FY26')];
  const financials = {
    id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue grew ${n0(cagr('sales', 'FY21', 'FY25'))}% a year to FY25, then ${n0(A.salesGrowth[b])}% in FY26; the margin has slipped every year since FY22`,
    blocks: [
      { p: `Revenue rose from ₹${n0(at('sales', 'FY21'))} cr in FY21 to ₹${n0(at('sales', 'FY25'))} cr in FY25 (${n1(cagr('sales', 'FY21', 'FY25'))}% a year), helped by the Gtropy acquisition and more cars shipping with built-in navigation. FY26 broke the run: revenue ₹${n0(at('sales', 'FY26'))} cr (+${n1(Y26.revenueGrowthPct)}%), because government orders were deferred and one large car maker put the technology into fewer vehicles from the second half. EBITDA margin (Screener basis, after the share of joint-venture losses) fell from ${n1(at('ebitdaMargin', 'FY22'))}% in FY22 to ${n1(at('ebitdaMargin', 'FY26'))}% in FY26 as IoT hardware, which earns far less than map licences, became a third of revenue. Net profit fell to ₹${n0(at('pat', 'FY26'))} cr from ₹${n0(at('pat', 'FY25'))} cr: EBITDA down, depreciation up ₹${n0(at('dep', 'FY26') - at('dep', 'FY25'))} cr, tax rate 29%.` },
      { pair: [
        { type: 'column', title: `Revenue: ₹${n0(at('sales', 'FY21'))} cr (FY21) to ₹${n0(F.sales[2])} cr (FY29E)`, unit: 'Revenue (₹ crore)', x: S.x, series: [{ name: 'Revenue', values: S.v, fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
        { type: 'column', title: 'Net profit: down in FY26; we forecast ~16% growth a year', unit: 'Net profit (₹ crore)', x: P.x, series: [{ name: 'Net profit', values: P.v, fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
      ] },
      { pair: [
        { type: 'line', title: `EBITDA margin: ${n0(at('ebitdaMargin', 'FY22'))}% (FY22) to ${n0(at('ebitdaMargin', 'FY26'))}% (FY26); we hold it near 36%`, unit: 'EBITDA margin (%), Screener basis', x: E.x, series: [{ name: 'EBITDA margin', values: E.v, fmt: 'pct' }], labels: 'all', min: 25, max: 50, source: SRC.co + '; GAM estimates FY27-29E. Company-basis margin is ~1 point higher (before joint-venture losses).' },
        { type: 'waterfall', title: `Profit before tax FY23 ₹${n0(bridge[0])} cr → FY26 ₹${n0(bridge[5])} cr`, unit: '₹ crore', x: ['PBT FY23', 'Higher EBITDA', 'Higher D&A', 'Lower interest', 'Other income', 'PBT FY26'], series: [{ name: '₹ cr', values: bridge.map(Math.round), fmt: 'num' }], fmt: 'num', totalFmt: 'num', source: 'Screener.in (consolidated)' },
      ] },
      { exhibit: { type: 'table', title: 'Growth and returns (₹ crore)', head: ['', ...yrs], rows: [
        ['Revenue', ...yrs.map(y => n0(at('sales', y)))],
        ['Revenue growth', ...yrs.map(y => `${n1(A.salesGrowth[ai(y)])}%`)],
        ['EBITDA margin (Screener basis)', ...yrs.map(y => `${n1(at('ebitdaMargin', y))}%`)],
        ['Depreciation and amortisation', ...yrs.map(y => n0(at('dep', y)))],
        ['Other income (mostly treasury)', ...yrs.map(y => n0(at('otherIncome', y)))],
        ['Other income as % of profit before tax', ...yrs.map(y => `${n0(at('otherIncome', y) / at('pbt', y) * 100)}%`)],
        ['Net profit', ...yrs.map(y => n0(at('pat', y)))],
        ['EPS (₹)', ...yrs.map(y => n2(at('eps', y)))],
        ['ROE', ...yrs.map(y => `${n1(at('roe', y))}%`)],
        ['ROCE (Screener)', ...RR('ROCE %').map(v => `${v}%`)],
      ], source: SRC.co + '. ROE is diluted by the cash pile: about three-quarters of net worth is cash, bonds and funds.' } },
      { callout: `**Our view:** the five-year record is good (EPS ₹${n2(at('eps', 'FY21'))} to ₹${n2(at('eps', 'FY26'))}), but its quality is falling. Between FY23 and FY26 revenue grew ${n0(cagr('sales', 'FY23', 'FY26'))}% a year and EPS only ${n0(X.epsCagrHist)}% a year, because growth came from lower-margin IoT and depreciation tripled. Other income is ${n0(at('otherIncome', 'FY26') / at('pbt', 'FY26') * 100)}% of pre-tax profit. Map-led revenue, the part the market pays a premium for, fell ${n1((1 - SG.annual.mapLed[3] / SG.annual.mapLed[2]) * 100)}% in FY26. We forecast ${n0(X.epsCagrFwd)}% EPS growth a year to FY29E, which needs the map business to grow again.` },
    ],
  };
  const capital = {
    id: 'capital', nav: 'Cash & capital', kicker: 'Capital allocation', title: 'Self-funded and debt-free, but most of the cash is kept: payout 14%, ROE falling as the pile grows',
    blocks: [
      { p: `The business funds itself: operating cash was ₹${n0(sum('cfo', 'FY21', 'FY26'))} cr over FY21-26 and capex (mostly map and software development that is capitalised, plus tracking devices given on rent) ₹${n0(sum('capex', 'FY21', 'FY26'))} cr, so free cash flow was ₹${n0(sum('fcf', 'FY21', 'FY26'))} cr (Screener). The IPO in Dec-2021 was an offer for sale; the company raised nothing. Dividends took ₹${n0(sum('dividendsPaid', 'FY21', 'FY26'))} cr (₹${Y26.dps} a share for FY26, ~14% of EPS). The rest went into the treasury (₹${n0(Y26.cashCr.total)} cr at Mar-26, of which ₹${n0(Y26.cashCr.strategic)} cr is start-up and strategic stakes), into raising the Gtropy stake to ~96% (₹25 cr in FY26) and into small investments (an Indonesian joint venture, indoor navigation, drones, survey).` },
      { pair: [
        { type: 'column', title: 'Operating cash vs capex and free cash flow', unit: '₹ crore', x: yrs, series: [{ name: 'Cash from operations', values: yrs.map(y => at('cfo', y)), fmt: 'num' }, { name: 'Capex', values: yrs.map(y => at('capex', y)), fmt: 'num' }, { name: 'Free cash flow', values: yrs.map(y => at('fcf', y)), fmt: 'num' }], labels: 'none', source: SRC.co },
        { type: 'column', title: `Net cash: ₹${n0(X.netCash26)} cr at Mar-26; ~₹${n0(F.treasury[2])} cr by Mar-29E`, unit: '₹ crore (company basis, incl. deposits in other financial assets and strategic stakes)', x: ['Mar-26', ...F.years.map(y => 'Mar-' + y.slice(2))], series: [{ name: 'Net cash', values: [Math.round(X.netCash26), ...F.treasury.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company (Mar-26: ₹685 cr less ₹7 cr of leases); GAM estimates' },
      ] },
      { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...yrs, 'Six years'], rows: [
        ['Cash from operations', ...yrs.map(y => n0(at('cfo', y))), n0(sum('cfo', 'FY21', 'FY26'))],
        ['Capex (incl. capitalised development)', ...yrs.map(y => n0(at('capex', y))), n0(sum('capex', 'FY21', 'FY26'))],
        ['Free cash flow', ...yrs.map(y => n0(at('fcf', y))), n0(sum('fcf', 'FY21', 'FY26'))],
        ['Dividends paid', ...yrs.map(y => n0(at('dividendsPaid', y))), n0(sum('dividendsPaid', 'FY21', 'FY26'))],
        ['Borrowings incl. leases (year-end)', ...yrs.map(y => n0(at('borrowings', y))), ''],
        { hl: true, cells: ['**Net debt (+) / net cash (−), Screener basis**', ...yrs.map(y => `**${n0(at('netDebt', y))}**`), ''] },
      ], source: 'Screener.in cash flow and balance sheet (consolidated). Borrowings fell from ₹149 cr at Mar-21 to ₹19 cr at Mar-22; the cause is not in our as-of sources. Screener\'s net cash leaves out ~₹84 cr of longer deposits held in other financial assets.' } },
      { callout: `**The capital question:** the company earns ~₹${n0(F.fcf[0])}-${n0(F.fcf[2])} cr of free cash a year on our FY27-29E numbers, pays out about a seventh, and already holds more cash than a year and a half of revenue. Management has not said what the pile is for. The late-2024 plan to put ₹35 cr of it into the then-CEO's own consumer venture (dropped after investors objected; see governance) is why this matters. A higher payout or a buyback would lift ROE (${n1(at('roe', 'FY26'))}% in FY26, ${n1(at('roe', 'FY22'))}% in FY22) and would be a real sign of alignment; we assume neither.` },
    ],
  };
  return { financials, capital, at, sum };
}
module.exports = { RD, RL, RR, SRC, partA };

if (require.main === module) {
  require('./MAPMYINDIA.val').syncMultiples();
  const pa = partA(), pb = require('./MAPMYINDIA.partA2')(pa);
  const B = fs.existsSync(path.join(__dirname, 'MAPMYINDIA.research.js')) ? require('./MAPMYINDIA.research') : null;
  const parts = { financials: pa.financials, capital: pa.capital, ...pb };
  const report = {
    symbol: 'MAPMYINDIA', listing: 'NSE: MAPMYINDIA · BSE: 543425', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — IT (Software products and platforms)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  // research JSONs write rupees as 'Rs'; show them as ₹ in the report
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/(^|[^A-Za-z])Rs ?(?=[0-9~])/g, '$1₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
