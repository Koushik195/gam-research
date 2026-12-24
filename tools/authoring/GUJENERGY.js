// Authoring source for the Gujarat Energy (GUJENERGY, formerly Gujarat Gas) initiating-coverage report (as of
// 30-Sep-2026, Q1FY27 basis). Part A (this file): chapters on the reported standalone accounts. Part B
// (GUJENERGY.research.js, merging GUJENERGY.part2-6.js on GUJENERGY.ctx.js) adds the research chapters.
// Usage: node src/model.js GUJENERGY -> node tools/authoring/GUJENERGY.js -> node src/model.js GUJENERGY
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GUJENERGY', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/GUJENERGY.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('GUJENERGY: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SG =JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const a25 = SG.annual.find(a => a.fy === 'FY25'), a26 = SG.annual.find(a => a.fy === 'FY26'), n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Only FY25 and FY26 describe today\'s company; everything before is the old city gas business',
  blocks: [
    { p: `**Read the history in two parts.** Up to FY24 it is the old Gujarat Gas: a city gas company and nothing else. FY25 and FY26 are the merged company, as restated in the audited accounts, without the gas pipelines that were later separated. On that basis revenue fell from ₹27,020 cr to ₹23,388 cr in FY26, because Morbi's tile makers switched to cheaper propane and gas prices eased. EBITDA still rose slightly, from ₹3,116 cr to ₹3,186 cr. Net profit was ₹3,482 cr in FY25 and ₹2,299 cr in FY26, but FY25 includes a ₹1,250 cr tax credit. Before tax, profit rose from ₹2,232 cr to ₹3,089 cr, mostly because one-off costs fell from ₹862 cr to ₹66 cr.` },
    { pair: [
      { type: 'stacked', title: 'Trading made 40% of segment EBITDA in FY26', unit: 'Segment EBITDA (₹ crore)', x: ['FY25', 'FY26'], series: [{ name: 'City gas', values: [a25.cgdEbitda, a26.cgdEbitda].map(Math.round), fmt: 'num' }, { name: 'Gas trading', values: [a25.trdEbitda, a26.trdEbitda].map(Math.round), fmt: 'num' }, { name: 'E&P and wind', values: [a25.epEbitda + a25.windEbitda, a26.epEbitda + a26.windEbitda].map(Math.round), fmt: 'num' }], minLabel: 60, source: 'Annual report FY26, note 57. Before unallocated costs.' },
      { type: 'column', title: 'EPS: about ₹25 a year once the tax credit drops out', unit: 'EPS (₹); FY25-26 on 93.82 crore shares', x: 'fin.labels', from: 'FY21', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in, annual report FY26, GAM estimates. FY21-24: old Gujarat Gas, 68.84 crore shares.' },
    ] },
    { exhibit: { type: 'table', title: 'Segments and the bridge to EBITDA (₹ crore, merged company without pipelines)', head: ['', 'FY25 (restated)', 'FY26', 'Change'], rows: [
      ...[['City gas revenue (after excise)', 'cgdRev'], ['Gas trading revenue (outside customers)', 'trdRev'], ['City gas EBITDA', 'cgdEbitda'], ['Gas trading EBITDA', 'trdEbitda'], ['Oil & gas production EBITDA', 'epEbitda'], ['Wind power EBITDA', 'windEbitda'], ['Costs not allocated (FY25 by difference)', 'unalloc']].map(([nm, k]) => [nm, n0(a25[k]), n0(a26[k]), n0(a26[k] - a25[k])]),
      { hl: true, cells: ['**EBITDA (annual report lines)**', `**${n0(a25.ebitda)}**`, `**${n0(a26.ebitda)}**`, `**${n0(a26.ebitda - a25.ebitda)}**`] },
      ['EBITDA shown by Screener (before bank charges and asset losses)', '3,116', '3,186', '70'],
    ], source: 'Annual report FY26, note 57 and P&L; Screener.in (standalone). Our forecasts use the Screener line.' } },
    { callout: '**So what:** the merger added about ₹1,300 cr of EBITDA from gas trading to a city gas business that earns about ₹2,000 cr. Trading profit is less steady, and part of it comes from selling gas to the company\'s own city gas arm.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Plenty of cash, no plan for it yet',
  blocks: [
    { p: `City gas needs about ₹1,000 cr of capex a year and production about ₹100 cr. The business generates more than twice that. The result is a cash pile: about ₹5,900 cr after lease debt in March 2026, and "₹7,000+ cr" in August 2026, before the ₹835 cr dividend was paid. Management says a plan for the cash will come by the December quarter. Ideas include a propane import terminal, more pipes and CNG stations, and new energy businesses. None is approved, and we give them no value.` },
    { exhibit: { type: 'rows', title: 'Cash generation and use (₹ crore, standalone)', from: 'FY21', rowsRef: [
      { name: 'Cash from operations', ref: 'fin.cfo', hl: true }, { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf', hl: true },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1', hl: true }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Screener.in (standalone), annual reports; GAM estimates. FY21-FY24: old Gujarat Gas. The FY25 cash flow includes the pipelines. Forecast cash from operations leaves out interest income. The FY26 dividend of ₹8.90 was put to shareholders at the AGM on 29-Sep-2026.' } },
    { callout: '**Our view on capital allocation: unproven.** The old Gujarat Gas spent sensibly on pipes and CNG stations. GSPC, the group parent that has now been merged in, has a weaker record: it sold 80% of its Krishna-Godavari gas block to ONGC in FY18 and brought about ₹7,200 cr of old tax losses into the merger. The same state owner now controls a ₹7,000 cr cash pile. The December-quarter plan is the most important event for the shares.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No bank debt; most of the cash sits with a state-owned finance company',
  blocks: [
    { p: `The standalone company owes only lease liabilities of ₹170 cr. It held ₹1,070 cr of cash and bank balances and ₹5,019 cr of deposits that the accounts show under other assets. Of this, ₹5,704 cr was with **Gujarat State Financial Services (GSFS)**, a finance company owned by the state. The subsidiaries add debt: GSPC LNG owes ₹2,984 cr, so consolidated net cash is smaller. CARE rates the company AAA (reaffirmed 19-Aug-2026).` },
    { exhibit: { type: 'table', title: 'Standalone balance sheet (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ...[['Net worth', 'netWorth'], ['Borrowings (leases since FY24)', 'borrowings'], ['Cash and bank', 'cash'], ['Investments (book)', 'investments'], ['Net fixed assets', 'fixedAssets'], ['Capital work in progress', 'cwip']].map(([nm, k]) => [nm, ...[1, 3, 4, 5].map(i => `{{A.${k}.${i}|num}}`)]),
      ['Deposits inside other assets (mainly GSFS)', '–', '–', 'not split here', '5,019'],
    ], source: 'Screener.in (standalone); annual report FY26, notes 13-16. Mar-22 and Mar-24: old Gujarat Gas. Mar-25 still includes the gas pipelines (net assets ₹6,818 cr).' } },
    { exhibit: { type: 'table', title: 'What the net cash is made of, 31-Mar-2026', head: ['Item', '₹ crore'], rows: [
      ['Cash and bank balances (including ₹686 cr of GSFS liquid deposits)', '1,070'], ['GSFS deposits', '5,018'], ['Bank deposit over 12 months', '1'], ['Less lease liabilities', '−170'],
      { hl: true, cells: ['**Net cash**', '**5,918**'] }, ['Of which set aside for specific uses', '~94'],
    ], source: 'Annual report FY26, notes 13, 14, 16 and 22' } },
    { callout: '**So what:** solvency is not a worry. The questions are what the cash earns (about 7% at GSFS) and who decides how it is spent. Cash, deposits and investments make up about a third of our target.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Gujarat government controls 56%, directly and through its companies',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoter line: 60.9% to 38.9% when the new shares came', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 80, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Domestic funds 24%, foreign investors 11%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const PL = [{ key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true }, { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
  { key: 'dep', name: 'Depreciation' }, { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 60 } }, { key: 'pbt', name: 'Profit before tax' },
  { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' }];
const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Standalone. FY21 to FY24: old Gujarat Gas, 68.84 crore shares. FY25 and FY26: merged company without the gas pipelines, 93.82 crore shares. GAM restated FY25 profit to continuing operations and recalculated EPS for FY25 and FY26; both match the annual report. The December 2025 quarter is the full year less the other three quarters. Other income is after one-off costs. Finance cost (₹54-82 cr a year) is not shown.' },
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: PL, source: 'Screener.in (standalone), annual report FY26, GAM Research' } },
    { statement: { quarterly: true, title: 'Quarterly P&L, merged company', source: 'Screener.in (standalone), annual report FY26, GAM Research', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD, CO };

if (require.main === module) {
  require('./GUJENERGY.val').syncVal();
  const B = require('./GUJENERGY.research');
  const report = { symbol: 'GUJENERGY', listing: 'NSE: GUJENERGY · BSE: 539336', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Oil, gas & consumable fuels', cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
