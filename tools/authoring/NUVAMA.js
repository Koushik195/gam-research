// Authoring source for the Nuvama Wealth Management initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + NUVAMA.partA2.js): chapters built on reported financials (Screener, consolidated, gross basis; NUVAMA.patch.js
// realigns the tax and payout rows and keeps FY24 onward, the first full year after the Sep-2023 demerger). Part B
// (NUVAMA.research.js + part2-6, shared NUVAMA.ctx.js / ctx1 / ctx2) adds the research chapters. Usage: node tools/authoring/NUVAMA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'NUVAMA', 'research');
// As-of guard (added with the Q2FY27 update, as in TCS.js): after the initiation the frozen 30-Sep-2026 text must not be rewritten.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('NUVAMA: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Screener.in (consolidated, gross basis: revenue includes interest on the loan book and on clients\' margin money); AR FY26; GAM Research', deck: 'Company investor presentations FY24-Q1FY27 (net revenue basis); GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit rose 58% in FY25 and 6% in FY26 as asset services lost a very large client; EPS ₹57.19 in FY26',
  blocks: [
    { p: 'Nuvama reports in two ways, and this report uses both. **The company\'s own view** (its investor deck) shows revenue *net* of finance cost and of variable costs such as fees and commissions paid: ₹3,122 cr in FY26, of which wealth management ₹1,718 cr, asset services ₹734 cr, capital markets ₹613 cr and asset management ₹57 cr. Costs were ₹1,740 cr (cost-to-income 55.7%) and operating profit before tax ₹1,382 cr. **The accounts** (and Screener) show revenue *gross*: ₹4,638 cr in FY26 on Screener (₹4,631 cr of revenue from operations in the AR, of which ₹1,968 cr interest income), with ₹977 cr of finance cost below EBITDA. The two give the same profit before tax (₹1,385 cr including associates). Screener has usable annual figures only from FY24: before the Sep-2023 demerger the listed entity was a different business. Margins and EBITDA in the charts below are on the gross basis; the chapters on the business use the company\'s net basis.' },
    { pair: [
      { type: 'column', title: 'Revenue (gross): +47% in two years', unit: 'Revenue incl. interest income, consolidated (₹ crore)', x: 'fin.labels', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹625 cr to ₹1,040 cr', unit: 'Net profit, consolidated (₹ crore)', x: 'fin.labels', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin (gross basis): ~50-53%', unit: 'EBITDA ÷ gross revenue (%), before finance cost', x: 'fin.labels', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 40, max: 65, source: SRC.co },
      { type: 'column', title: 'EPS (post-split)', unit: 'EPS (₹, adjusted for the Dec-2025 1:5 split)', x: 'fin.labels', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** FY25 was a boom year for asset services (clearing and custody for foreign portfolio investors and derivatives traders: revenue ₹655 cr, double FY24) and capital markets (₹759 cr). FY26 profit rose only 6% because asset services lost a very large client in Q2FY26 and equity deals slowed (capital markets −19%), while wealth grew 20%. Q1FY27 profit rose 16% with asset services back above its pre-exit level. We expect EPS of ₹{{F.eps.0|n2}} in FY27E (+{{F.epsGrowth.0|pct}}), then +{{F.epsGrowth.1|pct}} and +{{F.epsGrowth.2|pct}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'A high-return fee business with a growing loan book: cash from operations is negative, ROE ~28%, half the profit paid out',
  blocks: [
    { p: 'Read the cash flow with care. Screener\'s cash from operations was negative in FY24-26 (₹{{A.cfo.2|num}} cr in FY26) because loans to clients count as operating assets: gross loans (against securities, margin trade funding and ESOP funding) grew from ₹4,614 cr at Mar-2025 to ₹7,682 cr at Mar-2026 (AR note 14), funded by debt securities (₹10,542 cr) and other borrowings. Movements in clients\' margin money and exchange deposits also pass through operating cash. The fee business itself needs little capital: fixed assets were ₹{{A.fixedAssets.2|num}} cr at Mar-2026, mostly leased offices. Nuvama paid ₹28 a share for FY26 (₹14 interim and ₹14 final; ~49% of EPS) and about the same share of profit for FY25.' },
    { pair: [
      { type: 'column', title: 'Cash from operations: negative as the loan book grows', unit: '₹ crore (Screener; includes loans and client balances)', x: 'A.labels', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'ROE: 31% in FY25, 27% in FY26', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Two ROEs.** The company quotes 28.1% for FY26 and 29.5% for Q1FY27 (deck, on its own average equity); Screener\'s FY26 figure, on the average of opening and closing net worth, is shown in the chart. Our forecasts keep the payout at 50% and fund the loan book with borrowings, so ROE stays near {{F.roe.0|pct}}-{{F.roe.2|pct}} (FY27-29E). The new ESAR scheme (governance chapter) is not in our forecasts.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./NUVAMA.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'NUVAMA.research.js')) ? require('./NUVAMA.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'NUVAMA', listing: 'NSE: NUVAMA · BSE: 543988', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
