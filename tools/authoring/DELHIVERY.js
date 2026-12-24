// Authoring source for the Delhivery initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated). Part B (DELHIVERY.research.js + part2-6,
// shared DELHIVERY.ctx.js) adds the research chapters. DELHIVERY.val.js first syncs the derived EV/EBITDA multiples into assumptions.json.
// Usage: node tools/authoring/DELHIVERY.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DELHIVERY', 'research');
// As-of guard (as in TCS.js): after a results update the initiation text stays frozen and the multiples are not re-derived.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('DELHIVERY: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DELHIVERY.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const keepR = SCR.periods.map(p => /^Mar 20(19|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cagr = (k, a, z, y) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / y) - 1) * 100;
const BS = C.balanceMar26, CF = C.cashflow, FY26 = C.fy26;
const cfo = sum('cfo', 'FY23', 'FY26'), cap = sum('capex', 'FY23', 'FY26');
const netCashCo = BS.companyCash - BS.leaseTotal - BS.borrowings;
const FYS = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue +${n1(cagr('sales', 'FY22', 'FY26', 4))}% a year since FY22 and EBITDA from −₹${n0(-A.ebitda[ix('FY22')])} cr to +₹${n0(A.ebitda[ix('FY26')])} cr; net profit is still thin`,
  blocks: [
    { p: `Delhivery's revenue more than doubled from ₹${n0(A.sales[ix('FY21')])} cr in FY21 to ₹${n0(A.sales[ix('FY26')])} cr in FY26, helped by the Spoton (FY22) and Ecom Express (from Jul-2025) acquisitions. For most of that time it lost money at the operating level: EBITDA was −₹${n0(-A.ebitda[ix('FY22')])} cr in FY22 and −₹${n0(-A.ebitda[ix('FY23')])} cr in FY23 as the network was built ahead of volume. It turned positive in FY24 (₹${n0(A.ebitda[ix('FY24')])} cr, ${n1(A.ebitdaMargin[ix('FY24')])}%) and reached ₹${n0(A.ebitda[ix('FY26')])} cr (${n1(A.ebitdaMargin[ix('FY26')])}%) in FY26 after ₹${n0(FY26.integrationCost)} cr of one-time Ecom integration costs. EBITDA here is after Ind AS 116 (rent sits in depreciation and interest) and after a non-cash ESOP charge (₹${n0(FY26.esop)} cr in FY26). Net profit first turned positive in FY25 (₹${n0(A.pat[ix('FY25')])} cr) and was ₹${n0(A.pat[ix('FY26')])} cr in FY26, less than the ₹${n0(A.otherIncome[ix('FY26')])} cr of other income, which is mostly interest and gains on the IPO cash.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY20')])} cr (FY20) to ₹${n0(A.sales[ix('FY26')])} cr (FY26)`, unit: 'Revenue (₹ crore)', x: FYS, series: [{ name: 'Revenue', values: FYS.map(y => A.sales[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'EBITDA turned positive in FY24 and reached ₹640 cr in FY26', unit: 'EBITDA (₹ crore, after Ind AS 116)', x: FYS, series: [{ name: 'EBITDA', values: FYS.map(y => A.ebitda[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co + '. FY26 after ₹148 cr of Ecom Express integration costs.' },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: a decade of losses, then ₹162 cr (FY25) and ₹153 cr (FY26)', unit: 'Net profit (₹ crore)', x: FYS, series: [{ name: 'Net profit', values: FYS.map(y => A.pat[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Other income has been larger than pre-tax profit every year', unit: '₹ crore', x: ['FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Other income', values: ['FY23', 'FY24', 'FY25', 'FY26'].map(y => A.otherIncome[ix(y)]), fmt: 'num' }, { name: 'Profit before tax', values: ['FY23', 'FY24', 'FY25', 'FY26'].map(y => A.pbt[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: `**Our view:** the operating turnaround is real (EBITDA margin from ${n1(A.ebitdaMargin[ix('FY23')])}% to ${n1(A.ebitdaMargin[ix('FY26')])}% in three years) but young. The business still earns less from logistics than from its cash pile: FY26 EBIT (EBITDA less depreciation) was −₹${n0(A.dep[ix('FY26')] - A.ebitda[ix('FY26')])} cr. The investment case is that volume growth and the end of integration costs lift EBITDA to {{F.ebitda.2|num}} cr by FY29E ({{F.ebitdaMargin.2|pct}}).` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: `Free cash flow after leases turned positive only in FY26 (₹${n0(CF.FY26.fcfMgmt)} cr); the IPO cash paid for Ecom Express`,
  blocks: [
    { p: `Operating cash flow was ₹${n0(cfo)} cr over FY23-26 against ₹${n0(cap)} cr of capex (Screener). Because rent sits below EBITDA under Ind AS 116, operating cash flow is before lease payments: ₹${n0(CF.FY26.leaseCash)} cr in FY26 (principal ₹${n1(CF.FY26.leasePrincipal)} cr, interest ₹${n1(CF.FY26.leaseInterest)} cr). The company's free cash flow (operating cash less capex less lease payments) was −₹${n0(-CF.FY24.fcfMgmt)} cr in FY24, −₹${n0(-CF.FY25.fcfMgmt)} cr in FY25 and +₹${n0(CF.FY26.fcfMgmt)} cr in FY26. It also took on ₹${n0(CF.FY26.rouAdditions)} cr of new leased facilities in FY26 (₹${n0(CF.FY25.rouAdditions)} cr in FY25). The biggest use of cash was the Ecom Express purchase: ₹${n0(C.ecom.consideration)} cr (₹${n0(CF.FY26.acquisitionCash)} cr net of Ecom's cash in the company's cash-flow summary). No dividend has ever been paid.` },
    { pair: [
      { type: 'column', title: 'Free cash flow after leases: −₹273 cr, −₹252 cr, +₹89 cr', unit: '₹ crore', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Cash from operations', values: ['FY24', 'FY25', 'FY26'].map(y => CF[y].cfo), fmt: 'num' }, { name: 'Capex (cash)', values: ['FY24', 'FY25', 'FY26'].map(y => CF[y].capexCash), fmt: 'num' }, { name: 'Lease payments', values: ['FY24', 'FY25', 'FY26'].map(y => CF[y].leaseCash), fmt: 'num' }], labels: 'all', source: 'Q4FY26 earnings presentation slide 12' },
      { type: 'line', title: 'Return on equity: about 1.6-1.7% in FY25-26', unit: 'Return on equity and on capital employed (%)', x: RL, series: [{ name: 'ROE', values: RL.map(l => Math.round(A.roe[ix(l)] * 10) / 10), fmt: 'pct' }, { name: 'ROCE (Screener)', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'last', source: 'Screener.in; GAM calculation (ROE on average equity)' },
    ] },
    { callout: `**The capital question:** Delhivery raised ~₹5,235 cr in its 2022 IPO and still holds ₹${n0(BS.companyCash)} cr of cash and deposits. Its transport business earned a 16% pre-tax return on tangible capital in FY26 (company's ROIC, which leaves out leased assets and goodwill), but group ROE is below 2% because ₹${n0(BS.goodwill)} cr of goodwill and the cash pile sit in equity. We model ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E with no tax charge (carried-forward losses).` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `₹${n0(BS.companyCash)} cr of cash and deposits against ₹${n0(BS.leaseTotal)} cr of leases: net cash ₹${n0(netCashCo)} cr after leases`,
  blocks: [
    { p: `At Mar-26 Delhivery held ₹${n0(BS.companyCash)} cr of cash, deposits and investments on the company's definition (₹${n0(BS.companyCashMar25)} cr a year earlier, before it paid for Ecom Express): ₹${n0(BS.cash + BS.otherBank)} cr of cash and bank balances, ₹${n0(BS.investmentsCurrent + BS.investmentsNonCurrent)} cr of investments and ₹${n0(BS.depositsInOtherAssets)} cr of longer deposits and margin money that Screener carries in "other assets". Borrowings are almost all lease liabilities (₹${n1(BS.leaseTotal)} cr; bank loans ₹${n1(BS.borrowings)} cr). Goodwill is ₹${n0(BS.goodwill)} cr, of which ₹${n0(C.ecom.goodwill)} cr is from Ecom. Receivables were ₹${n0(BS.receivables)} cr (${Math.round(BS.receivables / FY26.revenue * 365)} days of revenue) and payables ₹${n0(BS.payables)} cr. The ₹${n0(BS.associate)} cr stake in Falcon Autotech (automation equipment, also a supplier) is an associate.` },
    { pair: [
      { type: 'line', title: 'Debtor days down from 77 (FY23) to 48 (FY26)', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in (debtor days on revenue)' },
      { type: 'column', title: 'Company cash: ₹5,444 cr → ₹5,493 cr → ₹4,555 cr', unit: '₹ crore (cash, deposits and investments)', x: ['Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Cash and investments (company)', values: [BS.companyCashMar24, BS.companyCashMar25, BS.companyCash], fmt: 'num' }, { name: 'Lease liabilities', values: [null, BS.leaseTotalMar25, BS.leaseTotal].map(v => (v == null ? null : Math.round(v))), fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation slide 12; AR FY26 note 34' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}'],
      ['Borrowings (almost all lease liabilities)', '{{A.borrowings.7|num}}', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}'],
      ['Cash and investments (Screener; excludes deposits in other assets)', '{{A.cashAndInvestments.7|num}}', '{{A.cashAndInvestments.8|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}'],
      ['Net fixed assets (incl. goodwill and right-of-use assets)', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}'],
      ['Trade receivables', '{{A.receivables.7|num}}', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}'],
    ], source: SRC.co + '. In forecasts the model\'s "treasury" line is company cash plus the associate less borrowings (leases included); new leases enter through the capex line, so it falls with them.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no promoter; domestic funds now own as much as foreign investors',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up from 17% to 43% since Dec-2023', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'SoftBank and Nexus have been selling', unit: '% of shares (31 March)', x: ['Mar-25', 'Mar-26'], series: [{ name: 'SVF Doorbell (SoftBank)', values: [9.53, 8.15], fmt: 'pct' }, { name: 'Nexus Ventures III', values: [5.88, 4.48], fmt: 'pct' }, { name: 'Mirae Asset MF', values: [6.35, 7.52], fmt: 'pct' }], labels: 'all', source: 'AR FY26 standalone note 14(c)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY16–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 30 } },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 50 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (forecasts incl. new leases)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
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
  require('./DELHIVERY.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'DELHIVERY.research.js')) ? require('./DELHIVERY.research') : null;
  const report = {
    symbol: 'DELHIVERY', listing: 'NSE: DELHIVERY · BSE: 543529', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Logistics',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
