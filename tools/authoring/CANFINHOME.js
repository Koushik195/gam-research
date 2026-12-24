// Authoring source for the Can Fin Homes initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js). Part A (this file): chapters built on reported financials (Screener standalone
// + company history). Part B (CANFINHOME.research.js + part2-6, shared CANFINHOME.ctx.js) adds the research chapters.
// Usage: node tools/authoring/CANFINHOME.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CANFINHOME', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/CANFINHOME.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CANFINHOME: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company presentations and annual reports (FY24-Q1FY27), Screener.in (standalone), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit doubled in five years; growth now rests on a book growing 10-14% a year',
  blocks: [
    { p: 'Can Fin Homes grew net profit from ₹456 cr in FY21 to ₹1,086 cr in FY26 (19% a year) and its loan book from ₹22,105 cr to ₹42,209 cr (14% a year). Profit outgrew the book because margins widened (NIM 3.4% in FY22-23, 3.8% in FY26 on the company\'s basis) and FY26 carried ₹59.5 cr of one-time tax gains; without them FY26 profit was ₹1,027 cr (+20%). Return on equity has stayed in a narrow 15-18% band for seven years (company basis): this is a steady compounder, not a growth story. For FY27-29E we forecast profit of ₹{{F.pat.0|num}} cr, ₹{{F.pat.1|num}} cr and ₹{{F.pat.2|num}} cr: flat in FY27 on reported numbers (+5% on core profit) as IT costs rise and margins slip, then ~13-15% a year with the book.' },
    { pair: [
      { type: 'column', title: 'Net profit: ₹456 cr to ₹1,086 cr in five years, then flat in FY27E', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE has stayed between 16% and 20% since FY19', unit: 'Return on average equity (%), Screener basis', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 24, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income +59% in three years (FY23-FY26)', unit: 'Net interest income (₹ crore); before FY23 fees are not split out', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'Cost-to-income rose from 15% to 19%; IT spending lifts it to ~21% in FY27E', unit: 'Operating expenses ÷ net total income (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Cost-to-income', ref: 'fin.costToIncome', fmt: 'pct' }], labels: 'all', min: 10, max: 25, source: SRC.est },
    ] },
    { callout: '**Our view:** Can Fin earns its returns by borrowing cheaply (AAA, ~7% cost of funds) and running one of the leanest cost bases among Indian lenders, not by charging high rates. Both edges are intact but neither is widening: the IT overhaul adds ~₹40 cr of cost in FY27, and the loan yield has already fallen 28bp in a year. We forecast EPS of {{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} for FY27-29E and ROE of {{F.roe.0|pct}} → {{F.roe.2|pct}}, below management\'s ~18% ambition.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹44,000 crore balance sheet: 95% loans, funded 6.4:1 by debt',
  blocks: [
    { p: 'At Mar-2026 Can Fin had ₹44,381 cr of assets: ₹42,209 cr of loans (it neither sells nor securitises loans, so the loan book is its AUM), ₹2,143 cr of investments (mostly government securities held for liquidity) and ₹110 cr of fixed assets and work in progress (the IT programme). They were funded by ₹5,981 cr of equity, ₹38,258 cr of borrowings and ₹143 cr of other liabilities. Borrowings were 6.4x equity (6.2x in Jun-2026), high for an NBFC but normal for a prime mortgage lender with 0.85% gross bad loans. Capital adequacy was 23.15% against a 15% minimum.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Loan book (AUM)', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Shareholders\' equity (net worth)', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.7|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}'],
      ['Equity ÷ AUM (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Borrowings carry the growth; equity keeps pace through retained profit', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 5, source: SRC.est },
      { type: 'line', title: 'Operating cash flow is negative by design: new loans are an outflow', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone)' },
    ] },
    { callout: '**Read this right:** a lender\'s operating cash flow is negative whenever the loan book grows. What matters is whether equity keeps pace with loans. Can Fin retains ~82% of profit, so book value grows ~15% a year, about the pace of AUM: leverage stays near {{fin.assetsToEquity.11|n2}}x assets to equity in FY26 and {{fin.assetsToEquity.14|n2}}x by FY29E in our model. It needs no new equity, and has raised none since its 2015 rights issue.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Canara Bank holds 30%; mutual funds and foreign funds most of the rest',
  blocks: [
    { pair: [
      { type: 'column', title: 'Canara Bank\'s stake has been 29.99% throughout', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Domestic institutions trimmed; foreign funds added', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Public (retail and others)', ref: 'SH.rows.Public', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout rebuilt into a lender income statement. Total income = interest income (on loans and on the investment book) + fees and commission; operating expenses include depreciation and DSA/fee expenses; provisions = impairment on financial instruments. Ratios are on the loan book (= AUM). Fee and yield ratios start in FY23, the first year we have on the P&L basis.' },
    { statement: { title: 'Lender P&L and balance sheet, FY20–FY29E', rows: [
      { key: 'aum', name: 'Loan book (AUM, year-end)', flag: { type: 'pct', th: 18 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'feeIncome', name: 'Fees & commission' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Loan losses & provisions', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average AUM) %', fmt: 'pct', flag: { type: 'bps', th: 25 } },
      { key: 'creditCost', name: 'Credit cost (provisions ÷ average AUM) %', fmt: 'n2', flag: { type: 'bps', th: 10 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
    ], source: 'Company (AUM, fees, provisions), Screener.in (standalone), GAM Research estimates FY27-29E' } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + provisions', yoy: true, flag: { type: 'pct', th: 30 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ], source: 'Screener.in (standalone), company results' } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'CANFINHOME.research.js')) ? require('./CANFINHOME.research') : null;
  const report = {
    symbol: 'CANFINHOME', listing: 'NSE: CANFINHOME · BSE: 511196', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs and housing finance)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
