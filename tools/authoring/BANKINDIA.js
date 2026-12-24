// Authoring source for the Bank of India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js) with Screener's bank rows (no bank layout in the engine; see the note at the top
// of FEDERALBNK.ctx.js). Part A (this file): chapters built on reported financials (Screener consolidated).
// Part B (BANKINDIA.research.js + part2-6, shared BANKINDIA.ctx.js) adds the research chapters.
// Usage: node tools/authoring/BANKINDIA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BANKINDIA', 'research');
const SRC = { co: 'Company results presentations (FY21-Q1FY27), Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Five loss years to FY20, five profit years since: profit up five-fold, ROE now ~12-13%',
  blocks: [
    { p: 'Bank of India lost money in every year from FY16 to FY20 (consolidated losses of ₹1,492-6,276 cr a year) as corporate loans went bad; gross NPA was still 13.8% in FY21, and the bank raised ₹32,000 cr of equity in FY16-FY20, mostly from the government (Screener cash flow). Since FY21 profit has climbed every year: ₹2,081 cr (FY21), ₹3,487 cr, ₹3,839 cr, ₹6,567 cr, ₹9,552 cr and ₹10,309 cr in FY26 (consolidated). Most of the gain came from lower provisions (from ₹7,636 cr in FY21 to ₹3,103 cr in FY26, standalone) and from recoveries on loans written off years ago; net interest income grew more slowly (+77% over five years against +108% for advances).' },
    { pair: [
      { type: 'column', title: 'Net profit: from losses to ₹10,309 cr in FY26; ~₹12,000-14,000 cr in FY27-29E', unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: from negative to ~12-13%, and flat from here', unit: 'Net profit ÷ average equity, consolidated (%)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: -20, max: 16, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII grows with the book but margins drift down', unit: 'Net interest income, consolidated (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Provisions fell by 60% in five years: the main profit driver', unit: 'Provisions and contingencies (₹ crore; FY21-FY26 standalone, FY27-29E GAM)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Provisions', ref: 'fin.provisions', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { callout: '**Our view:** FY27E profit of {{F.pat.0|num}} cr (+{{F.patGrowth.0|pct0}}) tracks the Q1 run-rate (₹3,304 cr consolidated), but growth then slows to single digits: credit cost normalises from ~0.45% toward 0.6% of advances and recoveries from written-off loans fade. We forecast EPS of ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}} for FY27-29E and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}, below our 13.7% cost of equity.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'An ₹11.8 lakh crore balance sheet: 65% loans, 24% investments, funded 79% by deposits',
  blocks: [
    { p: 'At Mar-2026 Bank of India had ₹11.80 lakh crore of assets (consolidated): ~₹7.6 lakh crore of net advances, ₹2.79 lakh crore of investments (mostly government bonds held for the statutory liquidity ratio) and ₹47,660 cr of cash. It was funded by ₹9.31 lakh crore of deposits, ₹1.19 lakh crore of borrowings, ₹39,980 cr of other liabilities and ₹89,958 cr of equity (7.6% of assets). The credit-deposit ratio was 83.2% (standalone), up from 77% three years earlier: the bank has been lending faster than it gathers deposits.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26', 'Mar-27E'], rows: [
      ['Net advances (AUM)', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}'],
      ['Shareholders\' equity', '{{fin.netWorth.7|num}}', '{{fin.netWorth.9|num}}', '{{fin.netWorth.10|num}}', '{{fin.netWorth.11|num}}', '{{F.netWorth.0|num}}'],
      ['Deposits + borrowings', '{{fin.borrowings.7|num}}', '{{fin.borrowings.9|num}}', '{{fin.borrowings.10|num}}', '{{fin.borrowings.11|num}}', '{{F.borrowings.0|num}}'],
      ['Investments + cash', '{{fin.liquidity.7|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}', '{{F.liquidity.0|num}}'],
      ['Total assets', '{{fin.totalAssets.7|num}}', '{{fin.totalAssets.9|num}}', '{{fin.totalAssets.10|num}}', '{{fin.totalAssets.11|num}}', '{{F.totalAssets.0|num}}'],
      ['Equity ÷ advances (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}', '{{F.equityToAum.0|pct}}'],
    ], source: 'Screener.in (consolidated); net advances = standalone gross advances less NPA provisions (Q4 presentations); GAM estimates for Mar-27E.' } },
    { pair: [
      { type: 'stacked', title: 'Funding grows with the book; equity stays ~8% of it', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 60, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with loans and deposits', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a bank, operating cash flow is the net of loan growth and deposit growth, so it says little. What matters is capital: CET1 was 15.97% and CRAR 18.69% at Jun-2026 (minimum 8.0% and 11.5% incl. buffers), up from 14.52% and 17.39% a year earlier. The engine does not model risk-weighted assets; on its proxy (equity ÷ advances) capital drifts from ~11.8% to ~{{F.equityToAum.2|pct}} by FY29E as the book outgrows retained profit.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government holds 73.38%, LIC 7.83%; the free float is ~19%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors doubled their stake in a year; domestic funds trimmed', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government stake: 73.38% since the Dec-2023 QIP', unit: 'Promoter (Government of India) holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 100, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format on Screener\'s bank rows)',
  blocks: [
    { p: 'Screener\'s bank layout rebuilt into a lender income statement. Total income = interest earned on advances, investments and money-market placements (fees are in other income on Screener, so the fee line is empty); operating expenses include depreciation; provisions are the bank\'s standalone provisions and contingencies (excluding tax) from its results presentations, so subsidiaries\' small provisions sit in opex. AUM = standalone net advances (gross advances less NPA provisions). NIM here is NII ÷ average advances, higher than the bank\'s own NIM on interest-earning assets (2.52% FY26).' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Net advances (year-end)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'otherIncome', name: 'Other income (fees, treasury, recoveries)' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'provisions', name: 'Provisions and contingencies', flag: { type: 'pct', th: 25 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Deposits + borrowings' },
      { key: 'nim', name: 'NII ÷ average advances %', fmt: 'pct', flag: { type: 'bps', th: 50 } },
      { key: 'creditCost', name: 'Credit cost (provisions ÷ average advances) %', fmt: 'pct', flag: { type: 'bps', th: 50 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener bank layout, consolidated)', rows: [
      { key: 'sales', name: 'Interest earned', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'interest', name: 'Interest expended' },
      { key: 'expenses', name: 'Opex excl. depreciation + provisions', yoy: true, flag: { type: 'pct', th: 25 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'BANKINDIA.research.js')) ? require('./BANKINDIA.research') : null;
  const report = {
    symbol: 'BANKINDIA', listing: 'NSE: BANKINDIA · BSE: 532149', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
