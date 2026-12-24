// Authoring source for the IFCI Ltd initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Lender engine
// (src/forecast-lender.js) on the consolidated accounts, with "AUM" = consolidated earning assets (cash, bank balances,
// loans, investments). Part A (this file): chapters built on reported financials. Part B (IFCI.research.js + part2-6,
// shared IFCI.ctx.js / IFCI.mult.js) adds the research chapters. Usage: node tools/authoring/IFCI.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'IFCI', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/IFCI.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('IFCI: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'IFCI Annual Reports FY2024-25 and FY2025-26 (consolidated), Q1FY27 results, Screener.in, GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Seven loss years, then three small profits that come from the subsidiary, not the lender',
  blocks: [
    { p: 'IFCI lost money in FY17 and in every year from FY19 to FY23: owners\' losses of ₹1,942 cr in FY21 and ₹1,831 cr in FY22 alone, as old corporate loans went bad. Since FY24 the group has been profitable again: owners\' profit ₹104 cr (FY24), ₹171 cr (FY25) and ₹181 cr (FY26), EPS ₹0.42, ₹0.65 and ₹0.69. That profit does not come from lending. IFCI itself earned ₹51.7 cr in FY26 (after a ₹279 cr impairment charge) and ₹8.6 cr in Q1FY27 (after a ₹48 cr write-back; before it, a pre-provision loss). The rest is IFCI\'s 52.86% share of StockHolding (SHCIL), whose FY26 profit was ~₹526 cr, much of it NSE dividends. Consolidated profit of ₹435 cr in FY26 was 58% owned by SHCIL\'s other shareholders.' },
    { pair: [
      { type: 'column', title: 'Owners\' profit: losses to FY23, ~₹100-240 cr since', unit: 'Profit attributable to IFCI shareholders (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Owners\' profit', ref: 'fin.patAttrib', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: ~2% even in the good years', unit: 'Return on average owners\' equity (%)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 5, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Income: fees and dividends, not interest', unit: 'Interest income vs fees, dividends and other operating income (₹ crore)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'Interest income', ref: 'fin.interestIncome', fmt: 'num' }, { name: 'Fees, dividends, other', ref: 'fin.feeIncome', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Impairment swings decide the year', unit: 'Impairment on financial instruments (₹ crore; write-backs negative)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'Impairment', ref: 'fin.provisions', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { callout: '**Our view:** IFCI is a holding company with a dead loan book attached. We forecast owners\' profit of ₹{{F.patAttrib.0|num}} / ₹{{F.patAttrib.1|num}} / ₹{{F.patAttrib.2|num}} cr (EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}) for FY27-29E: SHCIL\'s fees and NSE dividends, IFCI\'s ~₹410-450 cr of interest on high-coupon legacy bonds, no more large write-backs. ROE stays ~2% because book jumps in FY27E when the NSE stake is marked to its new listed price.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹26,570 cr balance sheet that is mostly an NSE stake and cash; ₹3,500 cr of expensive debt',
  blocks: [
    { p: 'At Mar-2026 the group had ₹26,570 cr of assets: ₹15,081 cr of investments (₹14,184 cr of them unlisted equity at fair value, almost all SHCIL\'s ~4.44% of NSE), ₹7,102 cr of cash and bank deposits (mostly at SHCIL, which holds client money as a custodian), ₹1,194 cr of net loans and ₹680 cr of property. It owed ₹2,772 cr of bonds, ₹745 cr of subordinated debt and ₹5,190 cr of other financial liabilities (client balances at SHCIL). Owners\' equity was ₹8,944 cr and SHCIL\'s other shareholders ₹6,560 cr. IFCI alone had a net worth of just ₹1,786 cr, other equity of −₹909 cr and a capital ratio of −18.8%.' },
    { exhibit: { type: 'table', title: 'Consolidated balance sheet snapshot (₹ crore, at March)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E'], rows: [
      ['Earning assets (cash, deposits, loans, investments)', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}'],
      ['Owners\' equity', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}', '{{F.netWorth.0|num}}'],
      ['Borrowings (bonds, sub-debt, loans)', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}', '{{F.borrowings.0|num}}'],
      ['Total assets', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}', '{{F.totalAssets.0|num}}'],
      ['Book value per share (₹)', '{{fin.bvps.9|n1}}', '{{fin.bvps.10|n1}}', '{{fin.bvps.11|n1}}', '{{F.bvps.0|n1}}'],
    ], source: `${SRC.co}. FY25 book doubled through OCI (₹7,157 cr fair-value gain, mostly NSE); FY27E adds the NSE re-mark at the 30-Sep-2026 close.` } },
    { pair: [
      { type: 'column', title: 'Borrowings cut from ₹28,600 cr to ₹3,500 cr', unit: 'Borrowings at March (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Book per share: ₹11 in FY22, ₹43 in FY27E, mostly NSE', unit: 'Owners\' book value per share (₹)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'n1' }], labels: 'all', source: SRC.est },
    ] },
    { callout: '**Read this right:** consolidated book is not money IFCI can use. About three-quarters of it is SHCIL\'s NSE stake, held one level down; IFCI owns 52.86% of SHCIL and gets cash only through SHCIL\'s dividends (₹149 cr paid in FY26, most to other shareholders). The parent has negative regulatory capital and cannot lend.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government owns 72.6% after a decade of rescues; institutions have left',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions sold out; foreigners hold ~3%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government stake up with every capital infusion', unit: 'Promoter (President of India) holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in; allotments of Apr-2024 and Feb-2025 (AR FY25)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format, consolidated)',
  blocks: [
    { p: 'Screener\'s NBFC layout rebuilt into a lender income statement. Revenue = interest income + fees, dividends, rent, fair-value gains and sales; operating expenses include depreciation; impairment = impairment of financial instruments (write-backs negative). "Earning assets" = cash + bank balances + loans + investments. Net profit is before non-controlling interest; EPS and book are owners\' figures.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Earning assets (year-end)', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Impairment (write-backs negative)' },
      { key: 'pbt', name: 'Profit before tax', flag: { type: 'pct', th: 50 } },
      { key: 'pat', name: 'Net profit (incl. minorities)', hl: true },
      { key: 'patAttrib', name: 'Owners\' profit' },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Owners\' equity' },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout, consolidated)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 40 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + impairment' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (incl. minorities)', hl: true, yoy: true, flag: { type: 'pct', th: 60 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'IFCI.research.js')) ? require('./IFCI.research') : null;
  const report = {
    symbol: 'IFCI', listing: 'NSE: IFCI · BSE: 500106', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
