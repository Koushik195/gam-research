// Authoring source for the Aadhar Housing Finance initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js). Part A (this file): chapters built on reported financials
// (Screener consolidated + company history). Part B (AADHARHFC.research.js + part2-6, shared AADHARHFC.ctx.js)
// adds the research chapters. Usage: node tools/authoring/AADHARHFC.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'AADHARHFC', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/AADHARHFC.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('AADHARHFC: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company presentations and annual report (FY24-Q1FY27), Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };
// fin.labels: FY19 = 0 ... FY26 = 7, FY27E = 8, FY28E = 9, FY29E = 10 (A.labels FY19-FY26 share the same indices)

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit up ~25% a year since FY22 with ROE steady at 15-18%: a compounder, not a turnaround',
  blocks: [
    { p: 'Aadhar grew net profit from ₹445 cr in FY22 to ₹1,096 cr in FY26 (25% a year; ₹1,108 cr before a one-off Labour Code charge) and AUM from ~₹14,800 cr to ₹30,571 cr (20% a year). Profit outgrew the book because the margin held (spread 5.7-6.0% throughout), operating costs fell from 38.1% of net income in FY23 to 35.9% in FY26, and loan losses stayed at 0.2-0.3% of AUM. Return on equity was 15-18% from FY22, and would have been higher without the ₹1,000 cr of IPO money (May-2024) that still sits largely unused: equity is ~25% of AUM. FY26 profit grew 20%; we forecast {{F.patGrowth.0|pct}} / {{F.patGrowth.1|pct}} / {{F.patGrowth.2|pct}} for FY27-29E.' },
    { pair: [
      { type: 'column', title: 'Net profit: ₹340 cr in FY21, ₹1,096 cr in FY26', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE held at 15-18% even after the IPO added equity', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 22, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income: ~23% a year since FY23', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'Cost-to-income: 38% to 36%, falling slowly', unit: 'Operating expenses ÷ net total income (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Cost-to-income', ref: 'fin.costToIncome', fmt: 'pct' }], labels: 'all', min: 25, max: 45, source: SRC.est },
    ] },
    { callout: '**Our view:** this is a steady machine. Growth of ~20%, a stable spread and low losses compound book value at 17-18% a year. There is little operating leverage left to harvest (management guides cost-to-income down only 30-40bp a year), so profit grows roughly with AUM. We forecast EPS of ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}} and ROE of {{F.roe.0|pct}} → {{F.roe.2|pct}}: in line with the street.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹27,400 cr balance sheet funded 2.5:1 by debt, with a quarter of AUM in equity',
  blocks: [
    { p: 'At Mar-2026 Aadhar had ₹27,399 cr of assets: ₹24,840 cr of loans (company basis), ₹1,852 cr of cash and investments and ₹194 cr of fixed and other non-financial assets. They were funded by ₹7,541 cr of equity, ₹18,744 cr of borrowings and ₹1,114 cr of other liabilities. Borrowings were only 2.5x equity, low for a lender. A further ~₹5,700 cr of loans (19% of AUM) had been sold to banks through direct assignment and is still serviced by Aadhar: it counts in AUM but not on the balance sheet, and the upfront gain on each sale is part of fee income. Liquidity was ₹2,371 cr in Jun-2026 and the asset-liability profile shows a surplus in every bucket.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, March)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['AUM (incl. assigned loans)', '{{fin.aum.4|num}}', '{{fin.aum.5|num}}', '{{fin.aum.6|num}}', '{{fin.aum.7|num}}'],
      ['Shareholders\' equity (net worth)', '{{A.netWorth.4|num}}', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}', '{{A.netWorth.7|num}}'],
      ['Borrowings', '{{A.borrowings.4|num}}', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}', '{{A.borrowings.7|num}}'],
      ['Total assets', '{{A.totalAssets.4|num}}', '{{A.totalAssets.5|num}}', '{{A.totalAssets.6|num}}', '{{A.totalAssets.7|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.4|n2}}', '{{fin.debtEquity.5|n2}}', '{{fin.debtEquity.6|n2}}', '{{fin.debtEquity.7|n2}}'],
      ['Equity ÷ AUM (%)', '{{fin.equityToAum.4|pct}}', '{{fin.equityToAum.5|pct}}', '{{fin.equityToAum.6|pct}}', '{{fin.equityToAum.7|pct}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Equity jumped with the IPO (FY25); borrowings carry the growth', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'n1' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'n1' }], minLabel: 2, source: SRC.est },
      { type: 'line', title: 'Cash flow is negative by design: loans grow faster than profit', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** a lender\'s operating cash flow is negative whenever its book grows, because new loans are an operating outflow. What matters is whether equity keeps pace. Aadhar retains all its profit and grows equity ~17% a year against AUM growth of ~20%, so leverage rises only slowly: from {{fin.assetsToEquity.7|n2}}x assets to equity in FY26 to {{fin.assetsToEquity.10|n2}}x by FY29E in our model. It needs no new equity for many years.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: a younger Blackstone fund holds 64.7%, an Abu Dhabi investor ~10%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoter stake: 76.5% at listing, 64.7% after the Feb-2026 inter-fund transfer', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 50, max: 80, lines: [{ v: 75, text: 'Maximum for a listed company: 75%', color: '#b4232a' }], source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Domestic funds have been buying; foreign funds trimmed in Jun-2026', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Public (incl. AXDI ~10%)', ref: 'SH.rows.Public', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout rebuilt into a lender income statement. Total income = interest income + fees (non-interest income such as processing fees and insurance commission, plus the upfront gain on loans assigned to banks); operating expenses include depreciation; provisions = credit costs. Ratios are on AUM, which includes assigned loans (19% of AUM), so yields and margins read lower than the company\'s ratios on its own loans. AUM, fees and provisions are from company presentations from FY23 (FY21-22 AUM rounded to ₹100 cr), so the fee, opex and credit-cost ratios start in FY24. Book value per share starts in FY21 (earlier years reflect a different share count before the 2020 bonus and 2024 IPO).' },
    { statement: { title: 'Lender P&L and balance sheet, FY21–FY29E', from: 'FY21', rows: [
      { key: 'aum', name: 'AUM (year-end)', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'feeIncome', name: 'Fees & assignment income' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Credit costs', flag: { type: 'pct', th: 40 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹, Screener basis)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1', fn: "i < 2 ? null : g('fin.bvps')[i]" },
      { key: 'netWorth', name: 'Net worth', flag: { type: 'pct', th: 30 } },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average AUM) %', fmt: 'pct', flag: { type: 'bps', th: 30 } },
      { key: 'creditCost', name: 'Credit cost (provisions ÷ average AUM) %', fmt: 'n2', flag: { type: 'bps', th: 10 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
    ], source: 'Company (AUM, fees, provisions), Screener.in (consolidated), GAM Research estimates FY27-29E' } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + provisions', yoy: true, flag: { type: 'pct', th: 30 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ], source: 'Screener.in (consolidated), company results' } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'AADHARHFC.research.js')) ? require('./AADHARHFC.research') : null;
  const report = {
    symbol: 'AADHARHFC', listing: 'NSE: AADHARHFC · BSE: 544176', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs and housing finance)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
