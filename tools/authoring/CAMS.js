// Authoring source for the CAMS (Computer Age Management Services) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + CAMS.partA2.js): chapters built on reported financials (Screener, consolidated; CAMS.patch.js puts profit to
// owners and basic EPS in place of Screener's total profit). Part B (CAMS.research.js + part2-6, shared CAMS.ctx.js / ctx1 / ctx2)
// adds the research chapters. Usage: node tools/authoring/CAMS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CAMS', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/CAMS.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CAMS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings (AR FY26, quarterly decks), Screener.in (consolidated; profit to owners), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit nearly trebled in six years (₹172 cr FY20 to ₹476 cr FY26); FY26 stalled on price resets, FY27 resumes at ~13%',
  blocks: [
    { p: 'CAMS is a processor, so read its numbers as **volume × price**. About three-quarters of revenue is paid by mutual funds as a fee on the assets CAMS services (asset-based), charged on a sliding scale that falls as each fund house grows; the rest is per-transaction fees from the same funds (non-asset MF) and fees from non-mutual-fund businesses (KYC registration, insurance repository, payments, alternatives). Costs are mostly people (33% of revenue in FY26) and technology. Revenue grew 13.7% a year from FY20 to FY26 while the AUM it services grew ~19%: the difference is the falling fee per rupee. FY26 is the visible break: average AUM +19.5% but revenue only +6.6% as contract renewals with large fund houses reset prices (asset-based yield 2.36 to 2.12 bps). Other income (₹51 cr in FY26) is interest and fund gains on ~₹850 cr of cash and treasury.' },
    { pair: [
      { type: 'column', title: 'Revenue: +14% a year since FY20, +7% in FY26', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'FY20', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Profit to owners: flat in FY26 after two strong years', unit: 'Net profit attributable to owners (₹ crore)', x: 'fin.labels', from: 'FY20', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 41% to 46-48%', unit: 'EBITDA ÷ revenue from operations (%)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 35, max: 52, source: SRC.co },
      { type: 'column', title: 'Other income: interest and fund gains on the cash pile', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY20', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** a toll road on India\'s mutual-fund savings with a toll that keeps being cut. The FY25-26 price resets are now in the base, and the cost programme (costs to grow under 10% a year) should let margins widen ~1 point a year. We expect EPS of ₹{{F.eps.0|n2}} in FY27E (+{{F.epsGrowth.0|pct}}), then +{{F.epsGrowth.1|pct}} and +{{F.epsGrowth.2|pct}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Pays out ~65% of profit, invests in a re-architecture, and still earns ~39% on equity',
  blocks: [
    { p: 'CAMS needs little capital: fixed assets are ₹405 cr plus ₹89 cr of work in progress, mostly technology, and there is no bank debt (the ₹64 cr of borrowings Screener shows are office leases). Cash from operations was ₹584 cr in FY26 against profit of ₹476 cr. Capex rose to ₹149 cr in FY26 (9.8% of revenue, from 2-4% before FY23) as the company rebuilds its core platforms for the cloud: a ₹500 cr programme over several years, of which ~₹290 cr is capitalised and ₹123 cr had been spent by Jun-2026 (Q1FY27 call). It pays out most of the rest: ₹12.50 a share for FY26 (65% of EPS; 76% in FY25). ROE was 39% in FY26 with ~₹850 cr of cash and treasury (about a third of net worth) earning ~7%. We assume a 65% payout, so cash builds to ₹{{F.treasury.2|num}} cr by Mar-29E.' },
    { pair: [
      { type: 'column', title: 'Cash from operations and capex', unit: '₹ crore (Screener)', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'ROE: 39% even with a third of equity in cash', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'FY20', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**The capital question.** The re-architecture is the largest investment in CAMS\'s history (₹500 cr in all, about three-quarters of FY26 EBITDA, spread over several years). Management\'s case is lower running costs and faster product launches; the cost is depreciation rising from ₹99 cr (FY26) to ~₹{{F.dep.2|num}} cr in FY29E. The payout stays at ~65%; no buyback has been proposed.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./CAMS.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'CAMS.research.js')) ? require('./CAMS.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'CAMS', listing: 'NSE: CAMS · BSE: 543232', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
