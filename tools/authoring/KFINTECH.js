// Authoring source for the KFin Technologies (KFINTECH) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + KFINTECH.partA2.js): chapters built on reported financials (Screener, consolidated; KFINTECH.patch.js drops
// the FY18 shell and FY19 stub years and re-aligns Screener's tax and payout rows). Part B (KFINTECH.research.js + part2-6, shared
// KFINTECH.ctx.js / ctx2.js) adds the research chapters. Usage: node tools/authoring/KFINTECH.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'KFINTECH', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/KFINTECH.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('KFINTECH: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings (AR FY26, quarterly decks), Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue nearly tripled in six years (₹450 cr FY20 to ₹1,301 cr FY26); FY26 profit grew only 3% as Ascent and a falling fee yield bit',
  blocks: [
    { p: 'KFin earned **₹1,301 cr of revenue in FY26 (+19%)**: domestic mutual-fund registry ₹853 cr (66%), issuer (company share-registry) solutions ₹154 cr (12%), international and other investor solutions ₹268 cr (21%, including Ascent Fund Services from 13-Oct-2025) and ₹27 cr of expense recoveries. **EBITDA was ₹530 cr (40.7%)** against 43.9% in FY25: excluding Ascent, the margin was 43.5%. Profit rose 3% to ₹344 cr after a ₹12.6 cr charge for the new labour codes (shown by Screener inside other income) and ₹6 cr of amortisation of intangibles acquired with Ascent. **Q1FY27 shows the same pattern more sharply**: revenue +30% (+10% without Ascent), EBITDA +7%, profit −2.6%.' },
    { pair: [
      { type: 'column', title: 'Revenue: +19% a year since FY20', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'FY20', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Profit: fast to FY25, flat in FY26-27E', unit: 'Net profit, consolidated (₹ crore)', x: 'fin.labels', from: 'FY22', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 41-45% until Ascent arrived', unit: 'EBITDA ÷ revenue (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 30, max: 50, source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'Segment results FY26 (before ₹156 cr of central costs)', unit: '₹ crore; segment result after segment depreciation', x: ['Domestic mutual funds', 'Issuer solutions', 'International & other', 'Central costs', 'Other income less finance cost', 'Profit before tax and exceptional'], series: [{ name: '₹ cr', values: [488.9, 84.3, 25.6, -156.2, 37.7, 480.4], fmt: 'num' }], labels: 'all', highlight: 'Profit before tax and exceptional', source: 'AR FY26 consolidated note 36; GAM arithmetic' },
    ] },
    { callout: '**Our view:** the domestic registry is the engine (57% segment margin before central costs) but its fee yield falls every year; the international business is growing fast at a 10% segment margin. FY26-27 are years in which the mix shift dilutes margins. We expect EPS of ₹{{F.eps.0|n2}} in FY27E (+{{F.epsGrowth.0|pct}}), then +{{F.epsGrowth.1|pct}} and +{{F.epsGrowth.2|pct}} as Ascent\'s margin and the cost programme catch up.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Cash-generative and debt-free: ~₹300 cr of free cash a year, a 60% payout and one large acquisition',
  blocks: [
    { p: 'KFin turns most of its profit into cash: cash from operations was ₹370 cr in FY26 (₹399 cr in FY25) against capex of ₹110 cr (8.5% of revenue). Management says about 51% of EBITDA becomes free cash flow (Q1FY27 call). Uses of cash: the **Ascent acquisition** (₹308 cr for 51% in Oct-2025, with ₹619 cr more owed for the other 49% in 2028-30, linked to Ascent\'s EBITDA) and **dividends**, raised to ₹12 a share for FY26 (60% of EPS; ₹7.50 for FY25). ROE fell to 22% in FY26 as goodwill from Ascent entered the balance sheet; return on tangible equity is far higher. We assume capex of ₹{{F.capex.0|num}} / {{F.capex.1|num}} / {{F.capex.2|num}} cr and a 60% payout in FY27-29E.' },
    { pair: [
      { type: 'column', title: 'Cash from operations and capex', unit: '₹ crore (Screener)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'ROE: 22-30%, diluted by goodwill', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'FY22', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**The capital question.** The next big call on cash is the remaining 49% of Ascent: three tranches after the twelve months to July 2028, 2029 and 2030, priced on Ascent\'s adjusted EBITDA (AR FY26). If Ascent does well, KFin pays more. At ₹619 cr today it is about 4% of the market value; KFin can fund it from two years of free cash flow.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./KFINTECH.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'KFINTECH.research.js')) ? require('./KFINTECH.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'KFINTECH', listing: 'NSE: KFINTECH · BSE: 543720', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
