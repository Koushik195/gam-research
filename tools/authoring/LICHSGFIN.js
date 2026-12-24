// Authoring source for the LIC Housing Finance initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js), Screener consolidated (subsidiaries <0.2% of profit), no patch needed.
// Part A (this file): chapters built on reported financials. Part B (LICHSGFIN.research.js + part2-6, shared
// LICHSGFIN.ctx.js and LICHSGFIN.mult.js) adds the research chapters. Usage: node tools/authoring/LICHSGFIN.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'LICHSGFIN', 'research');
const SRC = { co: 'LICHFL investor updates, Annual Reports FY2021-22 to FY2025-26, Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit doubled in FY23-25 on a margin windfall and falling bad-loan costs; both tailwinds are now spent',
  blocks: [
    { p: 'LICHFL\'s profit has moved in steps, not a line. It rose from ₹1,396 cr in FY15 to ₹2,741 cr in FY21, fell to ₹2,286 cr in FY22 when Covid-era provisions on the developer book peaked (₹1,988 cr), then jumped 65% to ₹4,763 cr in FY24. That jump came from margin, not volume: the company raised its lending rate faster than its funding cost rose in the FY23-24 rate cycle (NIM on our basis 2.44% → 3.09%), while provisions began to fall. FY25 (+14%) and FY26 (+3%) were carried by lower provisions (₹261 cr and ₹554 cr against ₹1,644 cr in FY24) as the margin gave back half the gain. The loan book grew only 6.7% a year over FY21-26.' },
    { pair: [
      { type: 'column', title: 'Net profit: a step up in FY24, then flat', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', highlight: 'FY24', source: SRC.est },
      { type: 'line', title: 'ROE peaked at 16% in FY24-25 and is falling', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 22, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII jumped 35% in FY24 and has barely moved since', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'NIM: the FY24 windfall is mostly gone', unit: 'NII ÷ average loan book (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'NIM', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 1.5, max: 3.5, source: SRC.est },
    ] },
    { callout: '**Our view:** the two forces behind FY23-26 profit growth (a wider margin, then lower provisions) have both run their course. Credit cost is already low ({{fin.creditCost.11|pct}} of loans in FY26) and the margin keeps slipping as the book reprices to bank-competitive rates. From here profit grows roughly with the book, less margin erosion: we forecast EPS of ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}} for FY27-29E ({{F.epsGrowth.0|pct}} / {{F.epsGrowth.1|pct}} / {{F.epsGrowth.2|pct}}), and ROE falling from {{fin.roe.11|pct}} to {{F.roe.2|pct}} because leverage keeps falling too.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹3.25 lakh crore balance sheet: 98% loans, funded ~6.7:1 by debt, with leverage drifting down',
  blocks: [
    { p: 'At Mar-2026 LICHFL had ₹3,25,213 cr of assets: ₹3,19,664 cr of loans and other assets, ₹5,132 cr of investments and ₹416 cr of fixed assets. They were funded by ₹41,429 cr of equity, ₹2,77,539 cr of borrowings and ₹6,245 cr of other liabilities. Borrowings were 6.7x equity, down from 10.5x in FY20, because equity has grown faster than the loan book: profit is retained at ~90% (₹10 dividend on ~₹100 of EPS) while the book grows 4-7%. The capital ratio is 25.48% (Tier 1 24.20%) against a 15% minimum. The company is over-capitalised for its growth, which is one reason ROE is falling.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, at March)', head: ['', 'FY22', 'FY24', 'FY25', 'FY26'], rows: [
      ['Loan book (outstanding portfolio)', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Shareholders\' equity (net worth)', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.7|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}'],
      ['Equity ÷ loan book (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Borrowings grew 45% in six years; equity doubled', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 15, source: SRC.est },
      { type: 'line', title: 'Operating cash flow is negative whenever the book grows', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a lender, new loans are an operating outflow, so cash from operations is negative in every growth year; what matters is whether equity keeps pace with loans. At LICHFL it more than keeps pace: equity ÷ loans rose from {{fin.equityToAum.5|pct}} (FY20) to {{fin.equityToAum.11|pct}} (FY26) and reaches {{fin.equityToAum.14|pct}} by FY29E in our model. More capital per rupee of loans means lower risk and lower ROE. A higher payout or faster growth would use it; the board discussed a higher dividend in May-2026 and took no decision.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: LIC holds 45.24%, domestic and foreign funds ~21% each',
  blocks: [
    { pair: [
      { type: 'line', title: 'Funds: foreign and domestic institutions now hold about the same', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'LIC: 40.31% until the Sep-2021 allotment, 45.24% since', unit: 'Promoter (LIC) holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 35, max: 50, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout rebuilt into a lender income statement. Total income = interest income + fees and other operating income (consolidated revenue less interest income: fees and commission, fair-value gains, gains on derecognition, other operating income, which until FY26 included recoveries from written-off loans); operating expenses include depreciation; provisions = impairment on financial instruments (from Q1FY27 net of written-off recoveries). Loan book = outstanding portfolio. Ratios before FY21 are blank because we did not source FY20 provisions and fees.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Loan book (year-end)', flag: { type: 'pct', th: 12 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'feeIncome', name: 'Fees & other operating income' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Impairment (loan losses & provisions)', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average loan book) %', fmt: 'pct', flag: { type: 'bps', th: 30 } },
      { key: 'creditCost', name: 'Credit cost (impairment ÷ average loans) %', fmt: 'pct', flag: { type: 'bps', th: 30 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
    ], source: 'Company (loan book, impairment, fees), Screener.in (consolidated), GAM Research estimates FY27-29E' } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + impairment', yoy: true, flag: { type: 'pct', th: 40 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 15 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ], source: 'Screener.in (consolidated), company results' } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'LICHSGFIN.research.js')) ? require('./LICHSGFIN.research') : null;
  const report = {
    symbol: 'LICHSGFIN', listing: 'NSE: LICHSGFIN · BSE: 500253', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs and housing finance)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
