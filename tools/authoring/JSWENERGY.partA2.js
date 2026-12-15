// JSW Energy report, Part A continued: balance sheet, ownership base, annotated statements, and the writer (main).
const fs = require('fs');
const path = require('path');
const PA = require('./JSWENERGY');
const { RD, MODEL, FT, nd, nd26, at, n0, SRC, RL, RR } = PA;

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt ₹${n0(nd26)} cr at Mar-26 (Screener basis), ~6x FY26 EBITDA; ~₹1.05 lakh cr by FY29E in our model`,
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(at('borrowings', 'FY26'))} cr (incl. ₹1,100 cr of leases) against ₹${n0(at('cash', 'FY26'))} cr of cash and ₹${n0(at('investments', 'FY26'))} cr of investments, of which ₹7,862 cr was the 7.0 cr JSW Steel shares: net debt ₹${n0(nd26)} cr on Screener's basis. The company's own figure (₹65,834 cr; 5.96x FY26 EBITDA incl. other income, 5.23x on operating assets) excludes the JSW Steel shares and leases. By Jun-2026 the ₹10,150 cr capital raise had cut company net debt to ₹61,322 cr (5.53x trailing EBITDA; 4.95x operating). Average cost of debt was 8.36%; ratings ICRA AA / IND AA (Stable). Two claims rank ahead of shareholders: minorities (₹2,826 cr at Mar-26, mostly the lenders' 26% of JSW Mahanadi, which the company has called) and the promoter warrants (₹1,875 cr still to be paid for 4.76 cr shares). Receivables are modest: ₹3,240 cr (62 days) at Mar-26 and ₹4,151 cr (65 days) at Jun-26 (company); debtor days ${RR('Debtor Days').slice(-5).join(' / ')} in FY22-FY26 (Screener, on trade receivables only).` },
    { pair: [
      { type: 'column', title: `Net debt: ₹${n0(nd('FY22'))} cr (FY22, JSW Steel shares netted) → ₹${n0(nd26)} cr (FY26) → ~₹1.05 lakh cr (FY29E)`, unit: 'Net debt (₹ crore, Screener basis)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(nd), ...FT], fmt: 'num' }], labels: 'all', source: 'Screener.in basis (borrowings less cash and investments, incl. the JSW Steel shares); GAM model for FY27-29E incl. the ₹4,000 cr QIP of May-2026' },
      { type: 'line', title: 'Debtor days (Screener): low, as most buyers pay on time under the LPS rules', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Minorities', '105', '182', '1,724', '2,826'],
      ['Borrowings', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and equivalents', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (incl. JSW Steel shares)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
    ], source: SRC.co + '. Minorities from Screener\'s balance-sheet schedule. Net worth here excludes minorities.' } },
  ],
};

const SHR = MODEL.shareholding;
const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 66.53%, Indian institutions 16.2%, foreign funds 11.4%: a free float of about one-third',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions: from 9% to 16% of the shares since Dec-2023', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 5.6 lakh shareholders', unit: 'Number of shareholders', x: SHR.periods, series: [{ name: 'Shareholders', values: SHR.rows['No. of Shareholders'], fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated; profit and EPS to owners)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis, before other income)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 800 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'interest', name: 'Finance cost', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

function main() {
  require('./JSWENERGY.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'JSWENERGY.research.js')) ? require('./JSWENERGY.research') : null;
  const p = { financials: PA.financials, capital: PA.capital, balance, ownershipBase, statements };
  const report = {
    symbol: 'JSWENERGY', listing: 'NSE: JSWENERGY · BSE: 533148', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Power & Utilities',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(p) : Object.values(p),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}

module.exports = { balance, ownershipBase, statements, main };
