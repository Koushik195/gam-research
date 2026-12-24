// Authoring source for the Alok Industries initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; ALOKINDS.patch.js starts the
// history at FY21 and restates FY26 EPS on the exact share count). Part B (ALOKINDS.research.js + part2-6, shared
// ALOKINDS.ctx.js) adds the research chapters. ALOKINDS.val.js first writes the derived multiples into assumptions.json.
// Usage: node tools/authoring/ALOKINDS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ALOKINDS', 'research');
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'ALOKINDS.json'), 'utf8')).annual;
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8')), DB = C.debt;
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cum = { ebitda: sum('ebitda', 'FY21', 'FY26'), int: sum('interest', 'FY21', 'FY26'), dep: sum('dep', 'FY21', 'FY26'), pat: sum('pat', 'FY22', 'FY26'), cfo: sum('cfo', 'FY21', 'FY26'), cx: sum('capex', 'FY21', 'FY26') };
const INT_FN = "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]";

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Six years after the rescue: ₹${n0(cum.ebitda)} cr of EBITDA in total against ₹${n0(cum.int)} cr of finance cost`,
  blocks: [
    { p: `Revenue was ₹${n0(MOD.sales[ix('FY22')])} cr in FY22 and ₹${n0(MOD.sales[ix('FY26')])} cr in FY26. Most of the fall is accounting: from March 2024 the polyester business became job work for Reliance, so Alok books a conversion fee instead of the full selling price (FY24 ₹${n0(MOD.sales[ix('FY24')])} cr, FY25 ₹${n0(MOD.sales[ix('FY25')])} cr). The rest is weak exports. EBITDA (Screener basis: operating profit before other income) was positive in only four of the six years since the resolution plan closed and added up to ₹${n0(cum.ebitda)} cr over FY21-FY26. Depreciation over the same years was ₹${n0(cum.dep)} cr and finance cost ₹${n0(cum.int)} cr. The loss has been ₹740-880 cr in each of the last four years (₹${n0(cum.pat)} cr over FY22-FY26).` },
    { pair: [
      { type: 'column', title: 'Revenue: the FY25 drop is the move to job work; our FY29E ₹4,280 cr', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'EBITDA: between −₹89 cr and ₹564 cr; our FY29E ₹278 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net loss: ₹740-880 cr a year since FY23; we forecast ₹610-650 cr', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY21 (−₹5,673 cr, impairment) not shown.' },
      { type: 'line', title: 'EBITDA margin: 0.8% in FY26; we assume 6.5% by FY29E', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', source: SRC.co },
    ] },
    { callout: `**Our view:** the business does not cover its own depreciation, let alone its finance cost. FY26 finance cost was ₹${n0(MOD.interest[ix('FY26')])} cr, of which ₹${n0(DB.prefDividendUnpaid - DB.prefDividendUnpaidFy25)} cr was the 9% dividend accruing (unpaid) on Reliance's preference shares and about ₹268 cr was interest paid to banks. Even the cash interest alone is more than twice the best EBITDA we forecast before FY29E. And the largest claim, ₹${n0(DB.assignedTotal)} cr of assigned debt, carries no interest at all until 14-Sep-2028.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & cash', kicker: 'Capital allocation', title: 'Cash: working capital and Reliance have paid the bills, not the mills',
  blocks: [
    { p: `Over FY21-FY26 cash from operations was ₹${n0(cum.cfo)} cr (Screener) against EBITDA of ₹${n0(cum.ebitda)} cr: FY23 (+₹813 cr) and FY26 (+₹419 cr) came from squeezing working capital, and in FY24 (−₹1,161 cr) trade payables fell from ₹1,625 cr to ₹489 cr as polyester moved to job work, funded by Reliance's ₹3,300 cr of preference shares (2-Jan-2024). In FY26 the standalone company generated ₹63 cr before working-capital changes; a ₹362 cr reduction in working capital produced the rest (AR FY26 MD&A). That cannot be repeated every year. Capex has been small: ₹78 cr in FY25 and ₹239 cr in FY26 (standalone purchases of capital goods), against depreciation of ~₹265 cr.` },
    { pair: [
      { type: 'column', title: 'Operating cash swings with working capital, not profit', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'EBITDA', ref: 'A.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Capex: we assume ₹150-175 cr a year (no guidance)', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY26; GAM estimates' },
    ] },
    { callout: '**The capital question:** bank term loans (₹3,453 cr) are repayable in 28 quarterly instalments from March 2026, ₹1,048 cr of it within three years, and bank interest is ~₹270 cr a year. On our numbers EBITDA is ₹175-280 cr a year. The gap of roughly ₹500-600 cr a year after capex has to come from Reliance again (new loans, more preference shares or longer credit), from asset sales, or from refinancing under Reliance\'s guarantee. Every such rupee ranks ahead of the ordinary shares.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & claims', kicker: 'Balance sheet', title: `Who is owed what: ₹${n0(MOD.borrowings[ix('FY26')])} cr of borrowings, four-fifths of it owed to the two controlling shareholders`,
  blocks: [
    { p: `At 31-Mar-2026 consolidated borrowings were ₹${n0(MOD.borrowings[ix('FY26')])} cr against fixed assets of ₹${n0(MOD.fixedAssets[ix('FY26')])} cr and cash of ₹${n0(MOD.cash[ix('FY26')])} cr. Net worth was −₹${n0(-MOD.netWorth[ix('FY26')])} cr, or −₹43 a share. The table lists every claim that ranks ahead of the ordinary shares. Two things matter most. First, ₹${n0(DB.assignedTotal)} cr is the old bank debt that the resolution plan assigned to JM Financial ARC (₹${n0(DB.assignedArc)} cr) and Reliance (₹${n0(DB.assignedRil)} cr): it is interest-free only until 14-Sep-2028. Second, Reliance's preference shares earn a 9% cumulative dividend that is not being paid: ₹${n0(DB.prefDividendUnpaid)} cr had built up by March 2026 and it grows by ~₹320 cr a year.` },
    { exhibit: { type: 'table', title: 'What ranks ahead of the ordinary shares at 31-Mar-2026 (₹ crore)', head: ['Claim', 'Owed to', 'Amount', 'Terms'], wide: [3], rows: [
      ['Assigned debt (old bank loans)', 'JM Financial ARC trust', n0(DB.assignedArc), 'No interest for 8 years from 14-Sep-2020; after that terms "shall be mutually agreed". Carried at cost'],
      ['Assigned debt (old bank loans)', 'Reliance Industries', n0(DB.assignedRil), 'Same terms; second charge on assets'],
      ['9% non-convertible redeemable preference shares', 'Reliance Industries', n0(DB.ncrps), 'Issued 2-Jan-2024; redeemable at par at the company\'s option within 20 years; 9% cumulative'],
      ['9% optionally convertible preference shares', 'Reliance Industries', n0(DB.ocps), 'Face ₹250 cr; conversion right lapsed; redeemable 28-Feb-2030; 9% cumulative'],
      ['Preference dividend accrued, not paid', 'Reliance Industries', n0(DB.prefDividendUnpaid), '₹485 cr a year earlier; in other liabilities, not borrowings'],
      ['Demand loan, and interest accrued and due', 'JM Financial ARC (loan); parties with joint control (interest)', n0(DB.jmDemandLoan + DB.interestAccruedDue), 'Loan ₹105 cr repayable on demand; ₹100 cr of interest accrued and due (₹87 cr a year earlier)'],
      { hl: true, cells: ['**Owed to the two controlling shareholders**', '', `**${n0(DB.assignedTotal + DB.ncrps + DB.ocps + DB.prefDividendUnpaid + DB.jmDemandLoan + DB.interestAccruedDue)}**`, ''] },
      ['Rupee term loans', 'Banks', n0(DB.bankTermLoans), '7-9%; 28 quarterly instalments from March 2026; guaranteed by Reliance (CARE AA+)'],
      ['Working-capital loans', 'Banks', n0(DB.workingCapital), '7-9.5%; on demand'],
      ['Loans and convertible debentures', 'Triumphant Victory Holdings', n0(DB.triumphantLoan + DB.triumphantDebentures + DB.triumphantCurrent), 'Unsecured; lender not listed as a related party'],
      { hl: true, cells: ['**Total claims ahead of equity**', '', `**${n0(DB.totalNonCurrent + DB.totalCurrent + DB.prefDividendUnpaid + DB.interestAccruedDue)}**`, `Borrowings ₹${n0(DB.totalNonCurrent + DB.totalCurrent)} cr + ₹${n0(DB.prefDividendUnpaid + DB.interestAccruedDue)} cr of unpaid dividend and interest`] },
    ], source: 'AR FY26 (29-Jun-2026), consolidated notes 16, 18, 33 and 43; CARE Ratings (9-Jan-2026)' } },
    { pair: [
      { type: 'column', title: 'Borrowings: ₹24,000-26,000 cr every year since the rescue', unit: 'Borrowings (₹ crore)', x: 'A.labels', from: 'FY21', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net worth: more negative every year', unit: 'Net worth (₹ crore)', x: 'A.labels', from: 'FY21', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Why the auditor\'s note matters:** the assigned debt is carried at cost because the resolution plan says so. The auditor draws attention to this (an Emphasis of Matter; the opinion is not modified): under Ind AS the debt would be at fair value with an imputed interest cost each year. So reported losses are lower than they would be under normal accounting, and the ₹17,384 cr is a real claim at face value, not a number that shrinks.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Reliance 40.01%, JM Financial ARC 34.99% (selling since late August), 9.5 lakh small shareholders',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter group 75% to Jun-2026; funds own almost nothing', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoter group', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 9.5 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener adds exceptional items)' },
      { key: 'interest', name: 'Finance cost (incl. preference dividend)', fn: INT_FN },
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
      { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./ALOKINDS.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'ALOKINDS.research.js')) ? require('./ALOKINDS.research') : null;
  const report = {
    symbol: 'ALOKINDS', listing: 'NSE: ALOKINDS · BSE: 521070', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Textiles',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
