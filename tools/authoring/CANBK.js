// Authoring source for the Canara Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js) with Screener's bank rows (STANDALONE), mapped as in the bank-set note at the
// top of FEDERALBNK.ctx.js; PSU-bank set and method per the note at the top of SBIN.ctx.js. Part A (this file):
// chapters built on reported financials. Part B (CANBK.research.js + part2-6, shared CANBK.ctx.js) adds the research.
// Usage: node tools/authoring/CANBK.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CANBK', 'research');
const SRC = { co: 'Company presentations (Q4FY22-Q1FY27), Screener.in (standalone), GAM Research', est: 'Company, Screener.in (standalone); GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit up 7.5x in five years as bad loans were cleaned up; now the easy gains are behind it',
  blocks: [
    { p: 'Canara earned ₹2,558 cr in FY21, its first year after absorbing Syndicate Bank, and ₹19,187 cr in FY26. Almost all of the increase came from lower bad-loan costs and a larger balance sheet, not from wider margins: provisions fell from ₹12,774 cr (1.8% of year-end advances) in FY22 to ₹8,112 cr (0.7%) in FY26 while advances grew 73%. NII ÷ average advances fell from 4.1% (FY23) to 3.3% (FY26), and FY26 profit included a one-off ₹1,930 cr gain from selling part of two subsidiaries in their IPOs. Q1FY27 profit was ₹4,856 cr (+2%).' },
    { pair: [
      { type: 'column', title: 'Net profit: up from ₹2,558 cr (FY21) to ₹19,187 cr (FY26), then flat', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: from losses to 18%, easing to the low teens', unit: 'Net profit ÷ average equity (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: -10, max: 25, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII grew only 0.4% in FY26 as rate cuts hit loan yields', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Credit cost: from 1.8% to 0.7%; ECL adds ~10bp from FY28E', unit: 'Provisions ÷ average net advances (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, source: SRC.est },
    ] },
    { callout: '**Our view:** the FY22-FY26 profit climb was a clean-up story: gross NPA from 7.5% to 1.8%, credit cost from 1.8% to 0.7%. That lever is almost used up. From here profit depends on margins and fees, and FY26-FY27 margins are the lowest in years. We forecast EPS of {{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} for FY27-29E (ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}): flat profit, because the one-off FY26 gain does not repeat, treasury income is lower and expected-credit-loss provisioning starts in FY28.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹18.8 lakh crore balance sheet, funded 83% by deposits, with a thin but adequate capital cushion',
  blocks: [
    { p: 'At Mar-2026 Canara had ₹18.8 lakh cr of assets: ₹12.2 lakh cr of net advances, ₹4.0 lakh cr of investments (85% government securities held for the statutory liquidity ratio), and ₹2.5 lakh cr of cash, RBI balances and other assets. It was funded by ₹15.7 lakh cr of deposits, ₹1.6 lakh cr of borrowings and ₹1.1 lakh cr of equity. CET1 (core equity ÷ risk-weighted assets) was 12.44% at Mar-26 and 12.91% at Jun-26, CRAR 17.17%; management says the ECL transition would take ~1.2-1.25 points off CRAR if taken in one year.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26', 'Mar-27E'], rows: [
      ['Net advances', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}'],
      ['Shareholders\' equity (net worth)', '{{fin.netWorth.7|num}}', '{{fin.netWorth.9|num}}', '{{fin.netWorth.10|num}}', '{{fin.netWorth.11|num}}', '{{F.netWorth.0|num}}'],
      ['Deposits + borrowings', '{{fin.borrowings.7|num}}', '{{fin.borrowings.9|num}}', '{{fin.borrowings.10|num}}', '{{fin.borrowings.11|num}}', '{{F.borrowings.0|num}}'],
      ['Investments + cash', '{{fin.liquidity.7|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}', '{{F.liquidity.0|num}}'],
      ['Total assets', '{{fin.totalAssets.7|num}}', '{{fin.totalAssets.9|num}}', '{{fin.totalAssets.10|num}}', '{{fin.totalAssets.11|num}}', '{{F.totalAssets.0|num}}'],
      ['Equity ÷ net advances (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}', '{{F.equityToAum.0|pct}}'],
    ], source: 'Screener.in (standalone), company advances; GAM estimates for Mar-27E. The engine has no deposit/CASA build: deposits and borrowings are one funding line.' } },
    { pair: [
      { type: 'stacked', title: 'Funding grows with the loan book; equity is ~6% of it', unit: '₹ lakh crore at March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.00001, fmt: 'n1' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.00001, fmt: 'n1' }], minLabel: 1, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone)' },
    ] },
    { callout: '**Read this right:** for a bank, deposits taken and loans made are operating cash flows, so the cash-flow line says little. What matters: the loan-to-deposit ratio rose from 75.9% (Jun-25) to 80.3% (Jun-26), so growth now needs deposits (guided at only 9-10%) or foreign-currency borrowing; CASA (current and savings deposits) is 29.7% of domestic deposits, down from 35.9% at Mar-22; and core capital is adequate rather than ample once ECL is absorbed.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government holds 62.93%; foreign funds rose to 14% and eased back to 12.7%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors up in FY26, domestic institutions steady', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government stake unchanged at 62.93%', unit: 'Government of India holding (%)', x: 'SH.periods', series: [{ name: 'Government (promoter)', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format, bank rows, standalone)',
  blocks: [
    { p: 'Screener\'s standalone bank layout rebuilt into the lender engine (bank-set note in FEDERALBNK.ctx.js). Total income = interest earned on loans, investments and inter-bank funds; interest expense = interest on deposits and borrowings; operating expenses include depreciation; provisions = P&L provisions and contingencies excluding tax; other income (fees, treasury, recoveries, PSLC fees) is shown below provisions, as the engine carries it outside operating income. Advances and provisions start in FY22 (earlier years not captured). NIM and credit cost here are on average net advances, not the bank\'s own bases. FY28E-FY29E net worth is after the ECL transition charge taken through reserves (our assumption).' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Net advances (year-end)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'provisions', name: 'Provisions and contingencies (excl. tax)', flag: { type: 'pct', th: 25 }, inverse: true },
      { key: 'otherIncome', name: 'Other income (fees, treasury, recoveries, PSLC)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Deposits + borrowings' },
      { key: 'nim', name: 'NII ÷ average net advances %', fmt: 'pct', flag: { type: 'bps', th: 50 } },
      { key: 'creditCost', name: 'Provisions ÷ average net advances %', fmt: 'pct', flag: { type: 'bps', th: 50 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener bank layout, standalone)', rows: [
      { key: 'sales', name: 'Interest earned', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'interest', name: 'Interest expended' },
      { key: 'expenses', name: 'Opex excl. depreciation + provisions', yoy: true, flag: { type: 'pct', th: 25 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'CANBK.research.js')) ? require('./CANBK.research') : null;
  const report = {
    symbol: 'CANBK', listing: 'NSE: CANBK · BSE: 532483', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
