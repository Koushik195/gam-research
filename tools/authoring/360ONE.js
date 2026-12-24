// Authoring source for the 360 ONE WAM initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + 360ONE.partA2.js): chapters built on reported financials (Screener, consolidated, gross basis; 360ONE.patch.js
// fixes the shifted tax and payout rows). Part B (360ONE.research.js + part2-6, shared 360ONE.ctx.js / ctx1 / ctx2) adds the research
// chapters. Usage: node tools/authoring/360ONE.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', '360ONE', 'research');
// As-of guard (as in TCS.js): after a results update moves assumptions.asOf, the initiation text stays frozen.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('360ONE: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Screener.in (consolidated, gross basis: revenue includes the lending book\'s interest income); AR FY26; GAM Research', deck: 'Company investor presentations FY21-Q1FY27 (net revenue basis); GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit more than tripled in five years (₹369 cr FY21 to ₹1,216 cr FY26); EPS growth slows to ~15% a year as the share count rose 16%',
  blocks: [
    { p: '360 ONE reports in two ways, and this report uses both. **The company\'s own view** (its investor deck) shows revenue from operations *net* of the lending book\'s finance cost: ₹3,066 cr in FY26, of which ₹2,289 cr is annual recurring revenue (ARR: fees on ₹2.9 lakh crore of average ARR assets, plus ₹313 cr of carry and the lending spread) and ₹777 cr transactional and brokerage revenue (TBR). Costs were ₹1,568 cr (cost-to-income 49.9%). **The accounts** (and Screener) show revenue *gross*: ₹4,470 cr in FY26, with ₹1,090 cr of finance cost below EBITDA. The two give the same profit before tax (₹1,577 cr). Margins and EBITDA in the charts below are on the gross basis, so they mix a fee business with a lending book; the chapters on the business use the company\'s net basis.' },
    { pair: [
      { type: 'column', title: 'Revenue (gross) rose 2.7x in five years', unit: 'Revenue incl. lending interest, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: 3.3x since FY21', unit: 'Net profit, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin (gross basis): 56% to 63-65%', unit: 'EBITDA ÷ gross revenue (%), before finance cost', x: 'fin.labels', from: 'FY21', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 40, max: 75, source: SRC.co },
      { type: 'column', title: 'EPS: growth slowed as shares were issued', unit: 'EPS (₹, split- and bonus-adjusted)', x: 'fin.labels', from: 'FY21', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** profit has compounded at ~27% a year since FY21, but FY25-26 EPS grew only 15-16% because the company issued shares for a QIP (₹2,250 cr, Oct-2024), ET Money and B&K Securities, and goodwill and intangibles from those deals (₹3,113 cr at Mar-2026) now sit in the book. FY25 also carries an ₹88 cr exceptional charge. We expect EPS of ₹{{F.eps.0|n2}} in FY27E (+{{F.epsGrowth.0|pct}}), then +{{F.epsGrowth.1|pct}} and +{{F.epsGrowth.2|pct}}, with ARR assets growing ~19-22% and the fee rate drifting down.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'A fee business funding a growing loan book: cash from operations is negative and ROE fell to ~14% after the acquisitions',
  blocks: [
    { p: 'Read the cash flow with care. Screener\'s cash from operations was negative in FY23-26 (₹{{A.cfo.6|num}} cr in FY26) because loans to clients (mostly against their securities) count as operating assets: the book grew from ₹5,367 cr at Mar-2023 to ₹12,028 cr at Mar-2026 (deck) and is funded by debt securities and borrowings (₹{{A.borrowings.6|num}} cr at Mar-2026). The fee business itself needs little capital: of ₹{{A.fixedAssets.6|num}} cr of fixed assets on Screener, ₹3,113 cr is goodwill and intangibles from the B&K, ET Money and UBS-India deals. 360 ONE paid ₹12 a share for FY26 (40% of EPS; ₹6 for FY25 after the QIP, ~80-95% of EPS in FY21-24 before the lending book and acquisitions took more capital).' },
    { pair: [
      { type: 'column', title: 'Cash from operations: negative as the loan book grows', unit: '₹ crore (Screener; includes the change in client loans)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'ROE: 24% in FY24, 14% after the equity raises', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Two ROEs.** Screener\'s ROE for FY26 is 14.4% (net profit over the average of opening and closing net worth). The company quotes 13.6% (deck, on its own monthly average equity) and a return on *tangible* equity of 19.3%, which leaves out ₹3,113 cr of goodwill and intangibles from the acquisitions. We use Screener\'s 14.4% in our tables. Our forecasts keep the payout at 45-50% and fund the loan book with borrowings, so ROE recovers slowly ({{F.roe.0|pct}} in FY27E to {{F.roe.2|pct}} in FY29E); the warrants (₹1,878 cr still to be paid if exercised) would lower it again.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./360ONE.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, '360ONE.research.js')) ? require('./360ONE.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: '360ONE', listing: 'NSE: 360ONE · BSE: 542772', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
