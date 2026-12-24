// Authoring source for the Jammu & Kashmir Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js) with Screener's bank rows (no bank layout in the engine; see the note at the
// top of FEDERALBNK.ctx.js). Part A (this file): chapters built on reported financials (Screener consolidated).
// Part B (J&KBANK.research.js + part2-6, shared J&KBANK.ctx.js) adds the research chapters.
// Screener's annual Tax % and Dividend Payout % rows arrive one column late: J&KBANK.patch.js realigns them (run once
// after any fresh Screener fetch). Usage: node tools/authoring/J&KBANK.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'J&KBANK', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/J&KBANK.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('J&KBANK: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company earnings updates and annual reports (FY20-Q1FY27), Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From two losses in four years to ₹2,360 cr of profit: the FY23-FY26 recovery rode on near-zero provisions, which ECL ends',
  blocks: [
    { p: 'J&K Bank lost money in FY17 (consolidated −₹1,633 cr) and FY20 (−₹1,183 cr) on heavy bad-loan provisions (FY20: ₹2,523 cr of NPA provisions, standalone). FY19 was a small profit (₹464 cr), not a loss. Profit then climbed from ₹428 cr in FY21 to ₹2,360 cr in FY26 (consolidated) and ROE from ~7% to 15-16%. Three things drove it: net interest income up 56% from FY21 to FY26 on loan growth and better deposit pricing, a fall in provisions from ₹2,625 cr (FY20) to roughly zero in FY24-FY26 as recoveries and upgrades offset new bad loans, and cost-to-income down from ~77% (FY22) to ~56% (FY26, company basis). The second of these does not repeat: from 1-Apr-2027 the RBI\'s Expected Credit Loss rules make banks provide for expected, not incurred, losses.' },
    { pair: [
      { type: 'column', title: 'Net profit: losses in FY17 and FY20, then five years of growth; flat in FY27E', unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: ~7% to FY22, 15-16% in FY24-26, ~13% once provisions normalise', unit: 'Net profit ÷ average equity (%), Screener book (incl. revaluation reserves)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: -30, max: 20, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Provisions: ₹2,625 cr in FY20, about zero in FY24-26, back to normal from FY27E', unit: 'Provisions and contingencies excl. tax (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Provisions', ref: 'fin.provisions', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'NII grows with loans; the margin is falling', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { callout: '**Our view:** we forecast consolidated profit of ₹{{F.pat.0|num}} cr / ₹{{F.pat.1|num}} cr / ₹{{F.pat.2|num}} cr for FY27-29E (EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}) and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}: NII growth is offset by a credit cost back at 0.30-0.45% and a lower margin. Q1FY27 profit fell 12.5% to ₹424 cr. Management guides ROE of about 16% for FY27; we are below it.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹1.9 lakh crore balance sheet funded by J&K deposits; equity 8.7% of assets',
  blocks: [
    { p: 'At Mar-2026 J&K Bank had ₹1.89 lakh cr of assets (consolidated, Screener): ₹1,22,641 cr of net advances, ₹48,142 cr of investments and cash (mostly government bonds held for the statutory liquidity ratio) and the rest in balances with banks, fixed assets and other assets. It was funded by ₹1,65,354 cr of deposits (standalone; 83% from J&K and Ladakh at Jun-2026), a few thousand crore of borrowings, other liabilities and ₹16,500 cr of equity (8.7% of assets). Capital adequacy was 16.55% (CET1 13.54%) at Mar-2026 and 16.67% (13.91%) at Jun-2026, against a regulatory minimum of 11.5% including buffers.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26', 'Mar-27E'], rows: [
      ['Advances (AUM)', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}'],
      ['Shareholders\' equity', '{{fin.netWorth.7|num}}', '{{fin.netWorth.9|num}}', '{{fin.netWorth.10|num}}', '{{fin.netWorth.11|num}}', '{{F.netWorth.0|num}}'],
      ['Deposits + borrowings', '{{fin.borrowings.7|num}}', '{{fin.borrowings.9|num}}', '{{fin.borrowings.10|num}}', '{{fin.borrowings.11|num}}', '{{F.borrowings.0|num}}'],
      ['Investments + cash', '{{fin.liquidity.7|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}', '{{F.liquidity.0|num}}'],
      ['Total assets', '{{fin.totalAssets.7|num}}', '{{fin.totalAssets.9|num}}', '{{fin.totalAssets.10|num}}', '{{fin.totalAssets.11|num}}', '{{F.totalAssets.0|num}}'],
      ['Equity ÷ advances (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}', '{{F.equityToAum.0|pct}}'],
    ], source: 'Screener.in (consolidated); company advances; GAM estimates for Mar-27E. Investments + cash = Screener investments + cash equivalents.' } },
    { pair: [
      { type: 'stacked', title: 'Funding has grown ~9% a year since FY20; equity has doubled', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 15, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with loans and deposits', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a bank, operating cash flow is the net of loan growth and deposit growth, so it says little. What matters is capital. The engine does not model risk-weighted assets; we charge the expected ECL transition hit (~₹1,500 cr, management: "slightly lesser" than ₹1,600-1,700 cr) to reserves in FY28E, which takes equity ÷ advances to ~{{F.equityToAum.1|pct}} at Mar-28E. The Tier-I raise approved in March 2026 is not modelled (no size or date by 30-Sep-2026).' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the J&K and Ladakh administrations hold 59.4%; foreign investors are rising',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs up from 5.8% to 9.4% since Dec-2023', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government (promoter) stake steady at 59.4% since the Dec-2023 QIP', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format on Screener\'s bank rows)',
  blocks: [
    { p: 'Screener\'s bank layout rebuilt into a lender income statement. Total income = interest earned on advances, investments and balances (fees are in other income on Screener, so the fee line is empty); operating expenses include depreciation; provisions are the company\'s provisions and contingencies excluding tax (FY19-FY26). AUM = net advances. NIM here is NII ÷ average advances, higher than the bank\'s own NIM on interest-earning assets (3.60% FY26). Book value is Screener\'s (includes revaluation reserves), above the bank\'s own NAV (₹136.64 at Mar-26).' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Advances (year-end)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'otherIncome', name: 'Other income (fees, recoveries, treasury)' },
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
  const B = fs.existsSync(path.join(__dirname, 'J&KBANK.research.js')) ? require('./J&KBANK.research') : null;
  const report = {
    symbol: 'J&KBANK', listing: 'NSE: J&KBANK · BSE: 532209', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
