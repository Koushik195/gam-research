// Authoring source for the Vodafone Idea initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; IDEA.patch.js restates FY26 EPS on
// fully diluted shares). Part B (IDEA.research.js + part2-6, shared IDEA.ctx.js) adds the research chapters.
// IDEA.val.js first writes the derived EV/EBITDA multiple into assumptions.json.
// Usage: node tools/authoring/IDEA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'IDEA', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'IDEA.json'), 'utf8')).annual;
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const exc = SCR.schedules['profit-loss']['Net Profit']['Profit excl Excep'];
const lossEx = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => exc[`Mar 20${f.slice(2)}`]);
const cash = { cfo: sum('cfo', 'FY22', 'FY26'), cx: sum('capex', 'FY22', 'FY26') };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Five years of flat revenue and EBITDA, and a loss of ₹24,000-32,000 cr every year before one-offs',
  blocks: [
    { p: `Revenue went from ₹${n0(MOD.sales[ix('FY22')])} cr in FY22 to ₹${n0(MOD.sales[ix('FY26')])} cr in FY26 (3.8% a year) while subscribers fell (210 mn in Jun-2024 to 193 mn in Jun-2026): all the growth came from ARPU, helped by the Jul-2024 tariff increase. EBITDA (Screener basis, after Ind AS 116) moved from ₹${n0(MOD.ebitda[ix('FY22')])} cr to ₹${n0(MOD.ebitda[ix('FY26')])} cr, a 41-42% margin. But depreciation (~₹22,000 cr) and finance cost (₹21,000-26,000 cr, mostly interest accruing on government dues and leases) are larger than EBITDA, so profit before exceptional items was ₹${lossEx.map(v => n0(v)).join(' / ')} cr in FY22-FY26. FY26's reported profit of ₹${n0(MOD.pat[ix('FY26')])} cr is the ₹55,622 cr AGR remeasurement gain, not a turnaround.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹38,500 cr to ₹44,900 cr in four years; our FY29E ₹58,800 cr', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'EBITDA: ₹16,000-19,000 cr for five years; our FY29E ₹28,000 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: losses every year except FY26 (AGR write-back)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin 40-43%; we assume 47.5% by FY29E with a tariff increase', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 30, max: 50, source: SRC.co },
    ] },
    { callout: '**Our view:** Vi earns enough to run the network but not to service its past. Even with EBITDA up ~34% to FY29E on our numbers, depreciation and finance cost keep it loss-making through FY29E: our forecasts show losses of ₹17,000-20,000 cr a year. What matters for the equity is not profit but whether cash flow covers capex and the government instalments, and that depends on tariffs and bank funding.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & cash', kicker: 'Capital allocation', title: 'Five years of under-investment: capex ₹1,600-11,000 cr a year (Screener) against ₹9,000-21,000 cr of operating cash',
  blocks: [
    { p: `Over FY22-FY26 Vi generated ₹${n0(cash.cfo)} cr of operating cash (Screener) and spent ₹${n0(cash.cx)} cr on fixed assets; most of the rest went to lease payments, bank debt repayment and Indus Towers' dues. Company-reported capex was ₹9,566 cr in FY25 and ₹8,742 cr in FY26 (Screener's cash-flow line for fixed assets bought shows ₹10,335 cr and ₹10,979 cr; cash paid lags the capex booked), funded by the Apr-2024 FPO; FY24 was only ₹1,614 cr. That is far below what Jio and Airtel spend; the result was the lowest 4G coverage and the highest churn of the three. The new plan is ₹45,000 cr over FY27-FY29 (₹9,000-9,100 cr of orders placed by Aug-2026), funded by EBITDA, a ₹25,000 cr bank loan still being negotiated at 30-Sep-2026, ABG's ₹4,730 cr of warrants and Vodafone's CLAM settlement.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: the gap went to leases and debt', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: 'Capex steps up: ₹11,000-16,000 cr a year in FY27-29E', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; company guidance; GAM estimates' },
    ] },
    { callout: '**The capital question:** the government instalments rise from ~₹7,000 cr in FY27 to ~₹15,000 cr in FY28 and ~₹27,000 cr in FY29 (CFO, 18-May-2026) just as capex triples. Management\'s own bridge (₹60,000 cr of cash EBITDA over three years, ₹35,000 cr of bank debt and facilities, ~₹10,000 cr from CLAM and tax refunds) needs cash EBITDA to triple. On our numbers cash EBITDA reaches ~₹15,000 cr by FY29E (~1.6x), so either more debt, more equity or another conversion of dues into government shares will be needed by FY29-FY30.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & dues', kicker: 'Balance sheet', title: 'Debt of ₹1.93 lakh cr, almost all owed to the government or lessors; bank debt is nearly nil',
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹${n0(MOD.borrowings[ix('FY26')])} cr: deferred spectrum payment obligations of ₹1,20,200 cr, AGR dues of ₹25,254 cr (the present value of ₹64,655 cr payable mostly in FY36-FY41), lease liabilities of ₹43,073 cr (mostly tower rentals), NCDs of ₹3,275 cr and bank loans of only ₹726 cr (₹211 cr by Jun-2026). Cash and bank balances were ₹${n0(MOD.cash[ix('FY26')])} cr. Net worth is negative (₹${n0(MOD.netWorth[ix('FY26')])} cr at Mar-26) after years of losses, even after ₹53,083 cr of dues were converted into government equity in 2023 and 2025.` },
    { pair: [
      { type: 'column', title: 'Borrowings incl. government dues and leases: down from ₹2.44 lakh cr (Mar-24)', unit: 'Borrowings (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY20 AGR dues sat in other liabilities.' },
      { type: 'column', title: 'Net worth: negative since FY21', unit: 'Net worth (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'What Vi owes at 31-Mar-2026 (₹ crore)', head: ['Item', 'Book value', 'When it is paid'], wide: [2], rows: [
      ['Deferred spectrum payment obligations', '1,20,200', '~₹7,000 cr FY27, ~₹15,000 cr FY28, ~₹27,000 cr FY29 (company); 2014-15 auction balances in equal instalments from 2028'],
      ['AGR dues (present value of ₹64,655 cr)', '25,254', '₹124 cr a year to FY31, ₹100 cr a year FY32-35, ₹10,608 cr a year FY36-FY41'],
      ['Lease liabilities', '43,073', 'Tower and site rentals (Indus Towers and others); ~₹9,800 cr a year of lease rentals'],
      ['NCDs (Vodafone Idea Telecom Infrastructure, Dec-2025)', '3,275', 'Secured on the tower-infrastructure subsidiary'],
      ['Bank loans', '726', '₹211 cr at Jun-2026'],
      { hl: true, cells: ['**Total borrowings (Screener)**', `**${n0(MOD.borrowings[ix('FY26')])}**`, ''] },
      ['Less: cash and bank balances', n0(MOD.cash[ix('FY26')]), '₹6,558 cr at Jun-2026 after the warrant money and new facilities'],
    ], source: 'AR FY26 (4-Aug-2026) standalone notes 23(A)-(D); Q4FY26 call (18-May-2026); Q1FY27 call (11-Aug-2026); Screener.in' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Government of India 49%, Vodafone 16.1%, Aditya Birla 9.6%, ~58 lakh small shareholders',
  blocks: [
    { pair: [
      { type: 'line', title: 'The government became the largest holder through two conversions of dues', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Government', ref: 'SH.rows.Government', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 58 lakh shareholders after the 2024 FPO', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY19–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis, after Ind AS 116)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income (Screener adds exceptional items)' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./IDEA.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'IDEA.research.js')) ? require('./IDEA.research') : null;
  const report = {
    symbol: 'IDEA', listing: 'NSE: IDEA · BSE: 532822', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Telecom',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
