// Authoring source for the ICICI Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis), on the `lender`
// engine (src/forecast-lender.js) with Screener's STANDALONE bank rows mapped as in the FEDERALBNK note ('AUM' = net
// advances; fees, dividends from subsidiaries and treasury in other income; deposits + borrowings = funding). The
// subsidiaries are valued in the sum of the parts (ICICIBANK.ctx.js). Part A (this file): chapters on reported
// financials. Part B: ICICIBANK.research.js + part2-6. Usage: node tools/authoring/ICICIBANK.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ICICIBANK', 'research');
const SRC = { co: 'ICICI Bank performance reviews FY22-Q1FY27 (standalone), Screener.in (standalone), GAM Research', est: 'Company (standalone), GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit tripled from FY21 to FY26; ROE has eased from 18-19% to 16% and we hold it there',
  blocks: [
    { p: 'Standalone profit rose from ₹16,193 cr in FY21 to ₹50,147 cr in FY26 as advances doubled (₹7.34 to ₹15.54 lakh crore), net interest income grew 2.3x and provisions fell from ₹16,214 cr (FY21, incl. COVID contingencies) to ₹3,643-5,380 cr a year. The peak was FY24 (ROE {{fin.roe.9|pct}}): margins benefited from the 2022-23 rate rises before deposit costs caught up. Since then NIM drifted from ~4.5% to 4.3% (company basis) and ROE to {{fin.roe.11|pct}} in FY26. Q1FY27 was the first quarter of re-acceleration: advances +19.6%, profit +15.9%, ROE 17.1%.' },
    { pair: [
      { type: 'column', title: 'Profit: compounding at ~25% a year FY21-26, ~14% in our forecast', unit: 'Standalone profit after tax (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE peaked in FY24; we hold it near 15.5-16%', unit: 'Return on average equity, standalone (%)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 22, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income and other income both compound', unit: '₹ crore', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net interest income', ref: 'fin.nii', fmt: 'num' }, { name: 'Other income (fees, dividends, treasury)', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'none', source: SRC.est },
      { type: 'line', title: 'Credit cost: from 2.2% (FY21) to under 0.4%; we assume 0.4-0.5%', unit: 'Provisions ÷ average advances (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 1.2, source: SRC.est },
    ] },
    { callout: '**Our view:** we forecast EPS of ₹{{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} for FY27-29E and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}. Growth comes from 15-17% loan growth and operating leverage (opex +10-11%); it is held back by normal credit costs (50bp from FY28E, when expected-credit-loss provisioning starts) and flat margins. A bank earning ~16% on equity against a ~12% cost of equity deserves a premium to book; the question is how much of it is already in the price.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹24 lakh crore balance sheet funded 75% by deposits, at ~7x assets to equity',
  blocks: [
    { p: 'At Jun-2026 the standalone bank had ₹24,32,426 cr of assets: ₹16,31,260 cr of advances, ₹5,38,534 cr of investments (mostly government securities held for the statutory liquidity ratio, plus ₹22,029 cr of equity in subsidiaries at cost) and ₹1,63,047 cr of cash and bank balances. It was funded by ₹18,33,586 cr of deposits (39.5% current and savings accounts), ₹1,26,292 cr of borrowings, ₹1,19,057 cr of other liabilities and ₹3,53,491 cr of equity. In the engine, deposits and borrowings are one funding line that balances the sheet.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot, standalone (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net advances', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Deposits', '{{A.deposits.7|num}}', '{{A.deposits.9|num}}', '{{A.deposits.10|num}}', '{{A.deposits.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Investments + cash (liquidity)', '{{fin.liquidity.7|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}'],
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Assets ÷ equity (x)', '{{fin.assetsToEquity.7|n1}}', '{{fin.assetsToEquity.9|n1}}', '{{fin.assetsToEquity.10|n1}}', '{{fin.assetsToEquity.11|n1}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Funding grows with the book; equity compounds from retained profit', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 50, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans: not a guide for a bank', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone)' },
    ] },
    { callout: '**Read this right:** for a bank, deposits taken and loans made both run through operating cash flow, so its sign says nothing about quality. What matters is capital: CET1 16.19% and total capital 16.84% at Jun-2026 (minimum 8.20% and 11.70%), on ₹19.49 lakh crore of risk-weighted assets, built from retained profit. Equity capital rose only from ₹1,383 cr (Mar-2021) to ₹1,435 cr (Jun-2026): employee stock options and the 5.6 cr shares (0.8%) issued to ICICI Securities\' public holders on its delisting in Mar-2025.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no promoter; institutions own three-quarters',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign and domestic institutions', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: '"Public" jumped in Mar-2026 as FIIs fell: a reclassification, in our reading', unit: 'Public (non-institutional) holding (%)', x: 'SH.periods', series: [{ name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'ends', min: 0, max: 30, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (standalone bank rows in the lender format)',
  blocks: [
    { p: 'Screener\'s standalone bank layout, rebuilt into a lender income statement. "Interest income" is all interest earned (loans, investments, inter-bank), so yield and NIM here are per rupee of advances and run higher than the company\'s figures (NIM 4.32% in FY26 on interest-earning assets vs ~6.1% here). Other income (fees, dividends from subsidiaries, treasury) is shown below "NII less operating expenses" as the engine does; add the two for the bank\'s operating profit. Provisions exclude tax.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15-FY29E', rows: [
      { key: 'aum', name: 'Net advances (year-end)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'NII less operating expenses' },
      { key: 'otherIncome', name: 'Other income (fees, dividends, treasury)', flag: { type: 'pct', th: 25 } },
      { key: 'provisions', name: 'Provisions and contingencies (excl. tax)', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Deposits + borrowings' },
      { key: 'nim', name: 'NII ÷ average advances (%)', fmt: 'pct', flag: { type: 'bps', th: 40 } },
      { key: 'creditCost', name: 'Credit cost (% of average advances)', fmt: 'pct', flag: { type: 'bps', th: 40 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 250 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener bank layout, standalone)', rows: [
      { key: 'sales', name: 'Interest earned', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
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
  const B = fs.existsSync(path.join(__dirname, 'ICICIBANK.research.js')) ? require('./ICICIBANK.research') : null;
  const report = {
    symbol: 'ICICIBANK', listing: 'NSE: ICICIBANK · BSE: 532174 · NYSE: IBN', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
