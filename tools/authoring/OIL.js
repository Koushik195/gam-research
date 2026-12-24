// Authoring source for the Oil India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported standalone financials (Screener standalone; Oil India ARs FY22/FY24/FY26).
// Part B (OIL.research.js, merging OIL.part2-6.js on the shared OIL.ctx.js) adds the research chapters. OIL.val.js first
// syncs the build-derived segment path, tax rate and the SOTP parts into assumptions.json. Usage: node tools/authoring/OIL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'OIL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update is written by
// tools/authoring/OIL.update-<Q>.js and initiation.json (and the valuation sync in OIL.val.js) are left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('OIL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SA = SG.annual, FYS = SA.map(a => a.fy), FY5 = CO.fiveYear, n0 = v => Math.round(v).toLocaleString('en-IN');
const sum = a => a.reduce((s, x) => s + x, 0);
const SRC = { scr: 'Screener.in (standalone), GAM estimates FY27-29E' };
const lev = a => a.royalty + a.cess + a.saed + a.gstRoyalty;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Standalone profit follows the oil price, the gas cap and the exploration bill; volumes are only now growing',
  blocks: [
    { p: `Oil India's standalone revenue moved from ₹8,605 cr (FY21, crude at US$44) to ₹21,372 cr (FY23, US$95) and has sat around ₹20,000-20,500 cr since. Crude output rose slowly (2.96 MMT in FY21, 3.45 MMT in FY26) and gas stalled at ~3.2 BCM because the North-East cannot take more. In FY26 profit fell 27% to ₹4,455 cr (EPS ₹27.39) as the realisation dropped to US$69 and exploration write-offs jumped to ₹2,400 cr. Then the Strait of Hormuz crisis lifted the realisation to US$98.73 in Q1FY27, crude output rose 11% and quarterly profit hit a record ₹2,870 cr. **The so-what: a year of Oil India profit is mostly a bet on Brent; volume growth is real now but small next to a US$20 swing in crude.**` },
    { pair: [
      { type: 'stacked', title: 'Revenue by product: crude is ~70%, gas ~27% since the 2023 gas-price reform', unit: 'Revenue (₹ crore, before the windfall tax and GST provision)', x: FYS, series: [{ name: 'Crude oil', values: SA.map(a => a.crudeRev), fmt: 'num' }, { name: 'Natural gas', values: SA.map(a => a.gasRev), fmt: 'num' }, { name: 'Pipelines, LPG, renewables', values: SA.map(a => a.otherRev), fmt: 'num' }], minLabel: 1500, source: 'Oil India AR FY22, FY24, FY26 (revenue notes)' },
      { type: 'column', title: 'Crude output up 17% since FY21; gas stuck behind pipelines', unit: 'Production: crude (MMT) and gas (BCM)', x: FYS, series: [{ name: 'Crude (MMT)', values: SA.map(a => a.crudeProd), fmt: 'n1' }, { name: 'Gas (BCM)', values: SA.map(a => a.gasProd), fmt: 'n1' }], labels: 'none', source: 'Oil India AR five-year tables; MOSL (FY21)' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: FY27E jumps on the Hormuz spike, then falls back with crude', unit: 'Standalone EPS (₹, bonus-adjusted)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.scr },
      { type: 'column', title: 'Royalty, cess, windfall tax and GST on royalty took 30-36% of crude and gas revenue', unit: 'Statutory levies (₹ crore)', x: FYS, series: [{ name: 'Royalty', values: SA.map(a => a.royalty), fmt: 'num' }, { name: 'OIDB cess', values: SA.map(a => a.cess), fmt: 'num' }, { name: 'Windfall tax and GST on royalty', values: SA.map(a => a.saed + a.gstRoyalty), fmt: 'num' }], labels: 'none', source: 'Oil India AR FY22, FY24, FY26' },
    ] },
    { exhibit: { type: 'table', title: 'What each tonne of crude earned, and what the government took (standalone)', head: ['', ...FYS], rows: [
      ['Crude realisation (US$/bbl)', ...SA.map(a => a.real.toFixed(2))],
      ['Crude sold (MMT)', ...SA.map(a => a.crudeSold.toFixed(2))],
      ['Crude revenue per tonne sold (₹)', ...SA.map(a => n0(a.crudeRev * 1e7 / (a.crudeSold * 1e6)))],
      ['Gas realisation (US$/mmBtu)', ...SA.map(a => (a.gasUsd ? a.gasUsd.toFixed(2) : 'n.d.'))],
      ['Statutory levies incl. windfall tax and GST on royalty (₹ cr)', ...SA.map(a => n0(lev(a)))],
      ['Levies as % of crude and gas revenue', ...SA.map(a => `${Math.round(lev(a) / (a.crudeRev + a.gasRev) * 100)}%`)],
      ['Exploration write-offs (₹ cr)', ...SA.map(a => n0(a.explWo))],
      { hl: true, cells: ['**Net profit (₹ cr)**', ...SA.map(a => `**${n0(a.pat)}**`)] },
    ], source: 'Oil India AR FY22, FY24, FY26; Screener.in' } },
    { callout: '**So what:** the state shares in Oil India\'s upside four ways: royalty and cess (~31% of crude revenue), the APM cap on most of its gas, GST on royalty (₹809-865 cr a year), and, when prices spike, a windfall tax (₹4,074 cr in FY23-25). It did not re-impose the windfall tax in the 2026 spike (to 30-Sep-2026) and it cut gas royalty in May-2026. That is the single biggest reason FY27E earnings are high, and the single biggest risk to them.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: from paying out to building out, with the state choosing many of the projects',
  blocks: [
    { p: `Oil India's spending ("plan expenditure", incl. equity in subsidiaries and JVs) tripled from ₹4,367 cr in FY22 to ₹13,026 cr in FY26: more wells (74 in FY26, 100 planned in FY27), offshore seismic in Andaman, Mahanadi and KG, the rights issue that funds NRL's expansion, and Mozambique. Dividends were ₹${n0(sum(FY5.dividendDeclaredCr))} cr over FY22-26 (DPS flat at ₹11.50 for two years). Standalone borrowings (mostly the US$1.4 bn Mozambique loan) rose to ₹13,278 cr.` },
    { exhibit: { type: 'table', title: 'Where the cash went, FY22-26 (₹ crore)', head: ['', ...FY5.years, 'Five years'], rows: [
      ['Cash from operations', ...FY5.cfoCr.map(n0), n0(sum(FY5.cfoCr))],
      ['Plan expenditure (capex + investments)', ...FY5.planExpenditureCr.map(n0), n0(sum(FY5.planExpenditureCr))],
      ['Dividend declared for the year', ...FY5.dividendDeclaredCr.map(n0), n0(sum(FY5.dividendDeclaredCr))],
      ['DPS (₹, bonus-adjusted)', ...FY5.dpsRs.map(v => v.toFixed(2)), ''],
      ['Cash and equivalents at year-end', ...FY5.cashCr.map(n0), ''],
      ['Borrowings', ...FY5.borrowingsCr.map(n0), ''],
    ], source: 'Oil India AR FY26 five-year table' } },
    { pair: [
      { type: 'column', title: 'Dividend per share: steady, not rising', unit: 'DPS (₹, bonus-adjusted)', x: FYS, series: [{ name: 'DPS', values: SA.map(a => a.dps), fmt: 'n1' }], labels: 'all', source: 'Oil India AR; Screener.in' },
      { type: 'column', title: 'Spending tripled in four years', unit: 'Plan expenditure (₹ crore)', x: FY5.years, series: [{ name: 'Plan expenditure', values: FY5.planExpenditureCr, fmt: 'num' }], labels: 'all', source: 'Oil India AR FY26' },
    ] },
    { callout: '**Capital allocation verdict:** the drilling push is paying (crude +11% in Q1FY27, a reserve replacement ratio of 1.02), and Oil India kept paying ~31-42% of profit. But much of the rest is state-directed: Mozambique (₹10,684 cr invested, financed by foreign debt, first LNG end-2028), Russia, the NRL expansion (₹42,000 cr incl. the polypropylene unit), deepwater missions and North-East gas and fertiliser ventures. Minority shareholders get the dividend; they do not choose the projects.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: modest debt, but the investments are where the money is',
  blocks: [
    { p: 'At March 2026 Oil India standalone had ₹3,257 cr of cash and equivalents (plus ~₹920 cr of tax-free bonds) against ₹13,278 cr of borrowings (mostly the US$1.4 bn Mozambique loan; foreign debt is ~55% of the total, BOB). Its investments were ₹35,937 cr at book: NRL at cost (₹9,676 cr), Mozambique (₹10,684 cr incl. preference shares), Oil India International (Russia, ₹3,580 cr), Indian Oil at fair value (₹9,862 cr) and the JVs. Group debt is ~₹37,233 cr incl. NRL\'s ~₹19,000 cr and a US$500 mn subsidiary bond due May-2027 (call).' },
    { exhibit: { type: 'table', title: 'Standalone balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank', '{{A.cash.7|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (book)', '{{A.investments.7|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.7|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
    ], source: 'Screener.in (standalone); Oil India AR FY26' } },
    { callout: '**So what:** solvency is not a question, but the foreign-currency loan makes reported profit swing with the rupee (exchange loss ₹915 cr in FY26). Contingent items: the Assam land-tax demand (to be withdrawn, per the state\'s undertaking in court) and the GST-on-royalty settlement (~₹2,500 cr, already provided). In the engine\'s forecast, "treasury" is cash plus investments at book less borrowings, so it is not all spendable cash.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government 56.66%, other state entities ~17%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoter (President of India) steady at 56.66%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 70, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Domestic institutions up to ~20%, foreign down to ~7%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: '*Standalone. Annual revenue is net of the windfall tax (SAED) in FY23-FY25 and of the GST-on-royalty provision in FY24-FY26, as Screener shows it (the quarters are gross); EBITDA is after statutory levies and exploration write-offs. Other income includes dividends from NRL, Indian Oil and Oil India International.*' },
    { statement: { title: 'Profit & loss, FY18–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true }, { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation, depletion and amortisation' }, { key: 'otherIncome', name: 'Other income (incl. dividends)', flag: { type: 'pct', th: 40 } }, { key: 'interest', name: 'Interest' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./OIL.val').syncParts();
  const B = fs.existsSync(path.join(__dirname, 'OIL.research.js')) ? require('./OIL.research') : null;
  const report = {
    symbol: 'OIL', listing: 'NSE: OIL · BSE: 533106', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Oil, gas & consumable fuels',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
