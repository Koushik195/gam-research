// Authoring source for the HUDCO (Housing & Urban Development Corporation) initiating-coverage report
// (as of 30-Sep-2026, Q1FY27 basis). Lender engine (src/forecast-lender.js), consolidated ≈ standalone.
// Screener data patched in memory by HUDCO.patch.js (perpetual bonds as borrowings; FY26 FX loss out of opex).
// Part A (this file): chapters built on reported financials. Part B (HUDCO.research.js + part2-6, shared
// HUDCO.ctx.js) adds the research chapters. Usage: node tools/authoring/HUDCO.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'HUDCO', 'research');
const SRC = { co: 'HUDCO presentations (Q4FY21-Q1FY27), Annual Report FY2025-26, Screener.in (consolidated, patched), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Five flat years, then a growth spurt: profit doubled between FY23 and FY26',
  blocks: [
    { p: 'HUDCO\'s net profit went nowhere for five years: ₹1,708 cr in FY20, ₹1,701 cr in FY23, because the loan book was stuck at ₹73,000-81,000 cr while old private-sector loans were cleaned up. Then the company changed gear. From FY24 it lent hard to state agencies for urban infrastructure; the book grew 15%, 35% and 29% in FY24-26 to ₹1.61 lakh cr, and profit rose to ₹2,117 cr, ₹2,709 cr and a reported ₹4,034 cr. FY26\'s figure flatters: it includes a ₹1,533 cr deferred-tax write-back and absorbs a ₹955 cr loss on currency hedges. Before both, FY26 profit was ~₹3,200 cr (+18%).' },
    { pair: [
      { type: 'column', title: 'Profit: flat in FY20-23, up 2x by FY26', unit: 'Net profit (₹ crore); FY26 includes the ₹1,533 cr DTL write-back', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: from 11% to ~16-17%', unit: 'Return on average common equity (%)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 24, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII grew 1.7x in three years', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'NIM falls as leverage rises', unit: 'NII ÷ average loan book (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'NIM', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 2, max: 3.6, source: SRC.est },
    ] },
    { callout: '**Our view:** HUDCO is a thin-margin, very-low-cost, high-leverage lender to Indian states. Each ₹100 of loans earns ~₹2.7 of net interest, costs ~₹0.26 to run and has lost almost nothing on government borrowers; the private-sector book that caused all the losses is now ~1% of loans. Profit therefore tracks the size of the book. We forecast EPS of {{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} for FY27-29E: {{F.epsGrowth.0|pct}} in FY27E against a reported FY26 that included the tax write-back, but +10% on FY26\'s ₹16.0 before one-offs, as growth outruns a thinner margin.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹1.67 lakh crore balance sheet funded ~7:1 by debt, lent almost entirely to state governments',
  blocks: [
    { p: 'At Mar-2026 HUDCO had ₹1.67 lakh cr of assets: ₹1.61 lakh cr of loans (98.9% to state governments and their agencies, including ₹20,000 cr lent to the central government\'s BMTPC for PMAY-Urban and serviced by the Centre), ₹2,227 cr of investments and little else. It was funded by ₹20,534 cr of common equity, ₹1.43 lakh cr of borrowings (bank loans, bonds, foreign loans and the ₹1,442 cr of perpetual bonds we treat as debt) and ₹3,186 cr of other liabilities. Borrowings were 7.0x equity, up from 4.1x in FY23: the growth since FY24 was funded with debt, not new equity.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, at March)', head: ['', 'FY22', 'FY24', 'FY25', 'FY26'], rows: [
      ['Loan book (gross principal)', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Common equity (net worth)', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (FY26 incl. perpetual bonds)', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.7|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}'],
      ['Equity ÷ loan book (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Borrowings doubled in two years; equity rose a quarter', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 15, source: SRC.est },
      { type: 'line', title: 'Operating cash flow is negative whenever the book grows', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** leverage of 7x sounds high, and for a private lender it would be. HUDCO\'s capital ratio is still 39.9% (minimum 15%) because loans to states guaranteed by them carry a 20% risk weight: ₹1.6 lakh cr of loans needed only ₹52,900 cr of risk-weighted assets. The constraint on growth is not capital but funding cost and the states\' appetite. At a 30% payout and ~16% ROE, book grows ~11% a year while we forecast the loan book +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}}, so leverage keeps rising to ~8x in FY28E.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government owns 75%, the most the listing rules allow; LIC holds 7%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions hold four times what foreigners do', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government: at the 75% ceiling since the Oct-2023 OFS', unit: 'Promoter (Government of India) holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 70, max: 80, source: 'BSE shareholding pattern, Screener.in. 89.8% before the Jul-2021 OFS; 81.8% before Oct-2023' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout rebuilt into a lender income statement. Revenue = interest income + fees and other operating income; operating expenses include depreciation; provisions = impairment of financial instruments (write-backs negative). Patched: from Mar-2026 the ₹1,442 cr perpetual bonds sit in borrowings, not equity; FY26\'s ₹937 cr FX/derivative loss sits in other income (non-operating), not operating expenses. The loan book is gross principal incl. the ₹20,000 cr GoI-serviced loan to BMTPC.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Loan book (year-end)', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Impairment (write-backs negative)' },
      { key: 'otherIncome', name: 'Other income (FY26 net of FX loss)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth (common equity)' },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average loan book) %', fmt: 'pct', flag: { type: 'bps', th: 30 } },
      { key: 'creditCost', name: 'Credit cost (impairment ÷ average loans) %', fmt: 'pct', flag: { type: 'bps', th: 20 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 40 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + impairment (FY26 quarters incl. FX loss)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'HUDCO.research.js')) ? require('./HUDCO.research') : null;
  const report = {
    symbol: 'HUDCO', listing: 'NSE: HUDCO · BSE: 540530', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
