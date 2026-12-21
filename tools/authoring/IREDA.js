// Authoring source for the IREDA initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js). Part A (this file): chapters built on reported financials (Screener
// consolidated FY24-FY26; standalone FY22-FY23 inserted by IREDA.patch.js, as IREDA had no subsidiary until May-2024).
// Part B (IREDA.research.js + part2-6, shared IREDA.ctx.js) adds the research chapters. Valuation inputs are synced
// first (IREDA.val.js); if they change, re-run node src/model.js IREDA and this file.
// Usage: node tools/authoring/IREDA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'IREDA', 'research');
const SRC = { co: 'Company presentations and annual reports (FY24-Q1FY27), Screener.in (consolidated; standalone FY22-FY23), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit tripled in four years as loans grew 29% a year; FY26 was the first year loan losses bit, and ROE fell to ~15.5%',
  blocks: [
    { p: 'IREDA\'s net profit went from ₹634 cr in FY22 to ₹1,874 cr in FY26 (31% a year) and its loans from ₹33,931 cr to ₹93,069 cr (29% a year). Three things drove it: a much bigger balance sheet after the government put in ₹1,500 cr of equity (FY22), the IPO (₹1,290 cr fresh, FY24) and the QIP (₹2,006 cr, FY26); a better spread as cheaper bank and bond money replaced older borrowing; and almost no loan losses in FY23-FY25 (0.16%, −0.13% and 0.35% of average loans), helped by recoveries from old bad loans. FY26 broke the pattern: the Gensol fraud and an Andhra Pradesh group of FY2019-20 vintage pushed impairment to ₹777 cr (0.92% of loans), profit grew only 10% and ROE fell from 18.0% to 15.6%. Q1FY27 added ₹418 cr more provisions.' },
    { pair: [
      { type: 'column', title: 'Net profit: ₹634 cr to ₹1,874 cr in four years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: 18% at the FY25 peak, ~14-15% in our forecast', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income: ₹1,126 cr to ₹3,274 cr', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'Loan losses: near zero for three years, then 0.9%', unit: 'Impairment ÷ average loans (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'n2' }], labels: 'all', min: -0.2, max: 1.2, source: SRC.est },
    ] },
    { callout: '**Our view:** IREDA is a thin-margin, low-cost lender: it earns ~9.5% on loans, pays ~6.9% for money, spends only ~0.37% of loans on running costs and so keeps a pre-provision return of ~3.3% of loans. Everything then depends on loan losses. At ~0.1% on average (FY23-FY25) ROE was 15-18%; at 0.9% (FY26-FY27) it is ~14%. With ~7x leverage, each 0.1pp of credit cost is ~4% of profit. We model 0.90% / 0.70% / 0.65% for FY27-29E, so ROE stays at {{F.roe.0|pct}}-{{F.roe.2|pct}}, below the FY23-FY25 level.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹93,800 cr balance sheet: 98% loans, funded ~5.6:1 by borrowing',
  blocks: [
    { p: 'At Mar-2026 IREDA had ₹93,808 cr of assets, almost all loans (₹91,854 cr net of ₹2,689 cr of provisions); cash and investments were only ₹1,634 cr, because IREDA relies on undrawn bank lines (₹4,327 cr) and steady bond access rather than a liquidity buffer. It was funded by ₹13,785 cr of equity and ₹77,846 cr of borrowings (5.65x equity), with ₹2,177 cr of other liabilities. Equity has grown faster than loans since FY24 because of the IPO and the QIP: equity was 14.8% of loans at Mar-26 against 12.6% at Mar-23.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Loans outstanding (gross)', '{{fin.aum.7|num}}', '{{fin.aum.8|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Shareholders\' equity (net worth)', '{{A.netWorth.7|num}}', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments', '{{fin.liquidity.7|num}}', '{{fin.liquidity.8|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.8|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.7|n2}}', '{{fin.debtEquity.8|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}'],
      ['Equity ÷ loans (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.8|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Borrowings carry the growth; equity stepped up with the IPO and the QIP', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], source: SRC.est },
      { type: 'line', title: 'Operating cash flow is negative by design: loans grow faster than profit', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone FY19-FY23, consolidated FY24-FY26)' },
    ] },
    { callout: '**Read this right:** a lender\'s operating cash flow is negative whenever loans grow, because new loans are an operating outflow; it is funded by new borrowing (financing inflows of ₹14,748 cr in FY26). What matters is whether equity keeps pace with loans. Paying out 20% of profit, IREDA retains ~80%, so equity grows ~11-12% a year from profit alone; above that, growth needs either more leverage (debt ÷ equity rises from 5.65x to ~6.0x by FY29E in our model) or new equity.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government 71.76%, retail 23%, institutions under 5%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Government stake: 100% before the IPO, 75% after, 71.76% after the QIP', unit: 'Promoter (Government of India) holding (%); 75% is the ceiling for a 25% public float', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', min: 60, max: 80, source: 'BSE shareholding pattern via Screener.in' },
      { type: 'line', title: 'Retail owns five times what institutions do', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Public (retail and others)', ref: 'SH.rows.Public', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in' },
    ] },
  ],
};

module.exports = { financials, balance, ownershipBase, RD, ...require('./IREDA.partA2') };

if (require.main === module) {
  require('./IREDA.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'IREDA.research.js')) ? require('./IREDA.research') : null;
  const { statements } = require('./IREDA.partA2');
  const report = {
    symbol: 'IREDA', listing: 'NSE: IREDA · BSE: 544026', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
