// Authoring source for the FACT (The Fertilisers and Chemicals Travancore) initiating-coverage report
// (as of 30-Sep-2026, Q1FY27 basis). Part A (this file): chapters built on reported financials (Screener,
// STANDALONE: FACT stopped consolidating its only joint venture from FY26). Part B (FACT.research.js, merging
// FACT.part2-5.js on FACT.ctx.js) adds the research chapters. Usage: node tools/authoring/FACT.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'FACT', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'FACT.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8')), BS = C.balanceSheetMar26;
const A = M.annual, i = l => A.labels.indexOf(l), b = i('FY26');
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(i(a), i(z) + 1).reduce((s, v) => s + (v || 0), 0);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research' };

const cf = (a, z) => ({ cfo: sumR('cfo', a, z), capex: sumR('capex', a, z), div: sumR('dividendsPaid', a, z) });
const c1 = cf('FY17', 'FY21'), c2 = cf('FY22', 'FY26'), tot = { cfo: c1.cfo + c2.cfo, capex: c1.capex + c2.capex, div: c1.div + c2.div };
const roceMed = (a => a.sort((x, y) => x - y)[Math.floor(a.length / 2)])(SCR.rows['ROCE %'].slice(-6));
const accrued = BS.goiAccruedInterest, accruedPY = BS.goiAccruedInterestPY;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up, profit gone: the FY21-23 boom has fully reversed',
  blocks: [
    { p: `FACT's revenue was ₹${n0(A.sales[i('FY19')])} cr in FY19 and ₹${n0(A.sales[b])} cr in FY26. It peaked at ₹${n0(A.sales[i('FY23')])} cr in FY23 when fertiliser prices and subsidies spiked, fell to ₹${n0(A.sales[i('FY25')])} cr in FY25 (the caprolactam plant sold almost nothing: ₹17 cr of petrochemical revenue against ₹532 cr in FY24) and rose 41% in FY26 on record volumes and traded products. EBITDA (operating profit before other income) did the opposite: ₹${n0(A.ebitda[i('FY23')])} cr in FY23, ₹${n0(A.ebitda[i('FY24')])} cr, ₹${n0(A.ebitda[i('FY25')])} cr and ₹${n0(A.ebitda[b])} cr in FY26, a ${n1(A.ebitdaMargin[b])}% margin. Below EBITDA sits a fixed ~₹250 cr finance cost, almost all of it interest accruing on the Government loan. With EBITDA of ₹70 cr, that turns into a loss: ₹${n0(-A.pat[b])} cr in FY26 and ₹62 cr in Q1FY27 alone.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹5,724 cr in FY26, near the FY23 peak', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.co },
      { type: 'column', title: `EBITDA: ₹${n0(A.ebitda[i('FY23')])} cr in FY23, ₹${n0(A.ebitda[b])} cr in FY26`, unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: from 17% to 1%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: -5, max: 20, source: SRC.co },
      { type: 'column', title: 'Quarterly net profit: losses in three of the last six quarters', unit: 'Net profit (₹ crore)', x: 'Q.labels', series: [{ name: 'Net profit', ref: 'Q.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: `**So what:** FACT is a high-revenue, near-zero-margin business with a fixed interest bill. Every ₹100 cr of EBITDA is worth ~₹1.2 of EPS after tax, and the company needs ~₹${n0(A.interest[b] + A.dep[b] - 120)} cr of EBITDA just to break even after interest, depreciation and ~₹120 cr of other income. It earned that in FY21-24, when subsidies and margins were high; it has not earned it in FY25, FY26 or Q1FY27.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & capital allocation', kicker: 'Capital allocation', title: `Ten years of cash: ₹${n0(tot.cfo)} cr from operations, much of it from land sales and subsidy timing`,
  blocks: [
    { p: `Over FY17-26 FACT generated ₹${n0(tot.cfo)} cr of operating cash and spent ₹${n0(tot.capex)} cr on plant; dividends were ₹${n0(tot.div)} cr in total. The pattern is lumpy: ₹${n0(A.cfo[i('FY21')])} cr came in FY21 alone, while FY26 was ₹${n0(A.cfo[b])} cr as inventories and dealer-stock subsidy built up and payables fell. The largest cash event of the decade was not operating at all: about ₹1,200 cr of land sold to BPCL (net ₹245 cr) and the Government of Kerala (~₹970 cr) in FY19-20, which is why FY19-20 other income was ₹457 cr and ₹1,004 cr. Screener's ROCE has a six-year median of ${roceMed}%; it was ${SCR.rows['ROCE %'].slice(-1)[0]}% in FY26.` },
    { pair: [
      { type: 'column', title: 'Operating cash flow swings with subsidy and inventory', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: `ROCE: 40% in FY21, ${SCR.rows['ROCE %'].slice(-1)[0]}% in FY26`, unit: 'Return on capital employed (%)', x: RL, from: 'FY19', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY17-21', 'FY22-26', 'Ten years'], rows: [
      ['Cash from operations', n0(c1.cfo), n0(c2.cfo), n0(tot.cfo)],
      ['Capex', n0(c1.capex), n0(c2.capex), n0(tot.capex)],
      ['Free cash flow', n0(c1.cfo - c1.capex), n0(c2.cfo - c2.capex), n0(tot.cfo - tot.capex)],
      ['Dividends paid', n0(c1.div), n0(c2.div), n0(tot.div)],
      ['Memo: Government-loan interest accrued, not paid (Mar-25 → Mar-26)', '', '', n0(accrued - accruedPY)],
    ], source: `${SRC.co}; Annual Report FY26 Note 21 (accrued interest ₹${n0(accruedPY)} cr → ₹${n0(accrued)} cr)` } },
    { callout: `**Capital allocation from here:** the only funded project is the 1,650 t/day NP plant (₹202 cr of commitments left at March 2026). The ₹6,350 cr CAPEX 2.0 plan (phosphoric acid, sulphuric acid, an ammonia tank and a 1,500 t/day urea plant) is "under the consideration of Government of India". FACT cannot fund it: it has ₹${n0(BS.cash + BS.otherBank)} cr of cash and deposits against ₹${n0(BS.borrowings)} cr owed, almost all to the Government. Any large project would need Government equity or a restructuring first, and minority shareholders have no say in either.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & the Government loan', kicker: 'Balance sheet', title: `₹${n0(BS.goiTotal)} cr owed to the Government, growing by ~₹239 cr a year`,
  blocks: [
    { p: `At March 2026 FACT's borrowings were ₹${n0(BS.borrowings)} cr. ₹${n0(BS.goiTotal)} cr of that is one Government of India loan: ₹${n0(BS.goiPrincipal)} cr of principal (mostly the ₹1,000 cr plan loan of March 2016), ₹${n0(BS.goiInterestConverted)} cr of old interest converted into loan, and ₹${n0(accrued)} cr of interest accrued at 13.5% and not paid (₹${n0(accruedPY)} cr a year earlier). The loan is shown as current: it is overdue. Against it FACT held ₹${n0(BS.cash)} cr of cash and ₹${n0(BS.otherBank)} cr of bank deposits (₹${n0(BS.cashPY + BS.otherBankPY)} cr a year earlier) and equity of ₹${n0(BS.equity)} cr (₹${n1(BS.equity / 64.707)} a share).` },
    { exhibit: { type: 'table', title: 'Net debt and the items around it (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Government of India loan: principal and converted interest', n0(BS.goiLoan), n0(BS.goiLoan)],
      ['Government of India loan: interest accrued at 13.5%', n0(accruedPY), n0(accrued)],
      ['Working capital loan and overdraft', '0', n0(BS.wcdl)],
      { hl: true, cells: ['**Borrowings**', `**${n0(BS.borrowingsPY)}**`, `**${n0(BS.borrowings)}**`] },
      ['Less: cash and bank deposits', `(${n0(BS.cashPY + BS.otherBankPY)})`, `(${n0(BS.cash + BS.otherBank)})`],
      { hl: true, cells: ['**Net debt (company basis)**', `**${n0(BS.borrowingsPY - BS.cashPY - BS.otherBankPY)}**`, `**${n0(BS.borrowings - BS.cash - BS.otherBank)}**`] },
      ['Memo: net debt on the model basis (Screener borrowings incl. leases, less cash and investments)', n0(A.borrowings[b - 1] - A.cash[b - 1] - A.investments[b - 1]), n0(A.borrowings[b] - A.cash[b] - A.investments[b])],
      ['Memo: penal interest (16.25% vs 13.5%) from FY23, a contingent liability, not booked', n0(C.goiLoan.contingentPenalPY), n0(C.goiLoan.contingentPenal)],
      ['Memo: subsidy on dealer stock booked but not yet claimed (99% recoverability)', n0(BS.accruedSubsidyDealerStockPY), n0(BS.accruedSubsidyDealerStock)],
      ['Memo: inventories', n0(BS.inventoriesPY), n0(BS.inventories)],
    ], source: 'Audited FY26 results (balance sheet), Annual Report FY26 Notes 11, 21, 51 and 54; Screener.in' } },
    { pair: [
      { type: 'column', title: 'Borrowings: the FY25 jump is accrued interest moved into debt', unit: 'Borrowings (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: `${SRC.co}. From FY25 (restated) accrued interest on the Government loan is inside borrowings (Note 54)` },
      { type: 'line', title: 'Inventory days: 106-197 for a decade', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Receivable days', values: SCR.rows['Debtor Days'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { callout: `**The loan is the equity story.** Interest at 13.5% on ₹${n0(BS.goiLoan)} cr is ~₹239 cr a year, about ₹3.7 a share before tax, and it is the difference between FACT's thin operating profit and a loss. FACT has asked the Government to write off the interest, convert part of the loan into equity and make the rest interest-free; the proposal has been "under consideration" since at least January 2019 (minister's reply to Parliament) and Acuite (April 2025) said it was "yet to be approved". On 2-Sep-2026 a press report of FACT's disclosure put a separate penal-interest claim at about ₹438 cr; FACT is seeking a waiver. We do not assume restructuring in the base case and show what it would be worth in the valuation chapter.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Government holds 90%, and about 1% is in other hands',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoter (President of India): 90% throughout', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 80, max: 95, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'FIIs and DIIs: well under 1% combined', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY18–FY29E (standalone)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (deposit interest, rent; land gains in FY19-20)' },
      { key: 'interest', name: 'Finance cost (mostly Government-loan interest)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'FACT.research.js')) ? require('./FACT.research') : null;
  const report = {
    symbol: 'FACT', listing: 'NSE: FACT · BSE: 590024', date: '30 September 2026', rating: B?.rating || 'SELL', analysts: 'GAM Research — Chemicals & Fertilisers',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
