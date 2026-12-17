// Authoring source for the Blue Dart Express initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated). Part B (BLUEDART.research.js + part2-6,
// shared BLUEDART.ctx.js) adds the research chapters. BLUEDART.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/BLUEDART.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BLUEDART', 'research');
const ROOT = path.join(__dirname, '..', '..');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BLUEDART.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const keepR = SCR.periods.map(p => /^Mar 20(1[7-9]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cagr = (k, a, z, y) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / y) - 1) * 100;
const BS = C.balanceMar26, CF = C.cashflow, FY26 = C.fy26;
const cfo = sum('cfo', 'FY22', 'FY26'), cap = sum('capex', 'FY22', 'FY26');
const cashAll = BS.cash + BS.investments + BS.otherBank;
const leaseCash = y => CF[y].leasePrincipal + CF[y].leaseInterest;
const fcfL = y => CF[y].cfo - CF[y].capex - leaseCash(y) - CF[y].interestPaid;
const recDays = BS.receivables / FY26.revenue * 365;
const epsAdj26 = FY26.eps + FY26.exceptional * (1 - 0.2517) / 2.3727934;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue up ${n1(cagr('sales', 'FY22', 'FY26', 4))}% a year since FY22, but the EBITDA margin fell from ${n1(A.ebitdaMargin[ix('FY22')])}% to ${n1(A.ebitdaMargin[ix('FY26')])}% and EPS from ₹${n0(A.eps[ix('FY22')])} to ₹${n0(A.eps[ix('FY26')])}`,
  blocks: [
    { p: `Consolidated revenue (the express business plus the in-house airline) was ₹${n0(A.sales[ix('FY20')])} cr in FY20, jumped to ₹${n0(A.sales[ix('FY22')])} cr in FY22 as e-commerce and B2B express boomed after Covid, and reached ₹${n0(A.sales[ix('FY26')])} cr in FY26 (+${n1(cagr('sales', 'FY22', 'FY26', 4))}% a year). Profit did not follow. The EBITDA margin (after Ind AS 116, so before aircraft and hub lease costs, which sit in depreciation and interest) peaked at ${n1(A.ebitdaMargin[ix('FY22')])}% in FY22 and settled at ${n1(A.ebitdaMargin[ix('FY25')])}-${n1(A.ebitdaMargin[ix('FY26')])}% in FY25-26: two new Boeing 737 freighters and new hubs added cost before volume, fuel was expensive, and the mix moved to heavier, lower-yield ground loads. Depreciation rose from ₹${n0(A.dep[ix('FY22')])} cr to ₹${n0(A.dep[ix('FY26')])} cr. EPS fell from ₹${n1(A.eps[ix('FY22')])} (FY22) to ₹${n1(A.eps[ix('FY26')])} (FY26), or ₹${n1(epsAdj26)} before the ₹${n1(FY26.exceptional)} cr Labour Codes charge.` },
    { pair: [
      { type: 'column', title: `Revenue: ${n1(cagr('sales', 'FY22', 'FY26', 4))}% a year since FY22`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 22.7% in FY22, ~15.5% since FY25', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 5, max: 25, source: SRC.co + '. FY17-19 before Ind AS 116 (lease rents inside costs).' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹161 in FY22, ₹104 in FY26 (₹118 before the exceptional)', unit: 'EPS (₹)', x: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'EPS (reported)', values: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => Math.round(A.eps[ix(y)] * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in (consolidated). Exceptional charges: FY20 ₹64 cr, FY21 ₹26 cr, FY22 ₹36 cr (standalone), FY26 ₹44 cr.' },
      { type: 'column', title: 'Depreciation has grown faster than revenue since FY22', unit: '₹ crore', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }, { name: 'Depreciation', ref: 'fin.dep', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** Blue Dart grew the top line well through FY22-26 but gave back seven points of margin. Part of that was the post-Covid peak unwinding, part a deliberate build-out (aircraft, hubs) ahead of volume, and part a mix shift to ground and e-commerce, where revenue per kilo is a fraction of air. FY25-26 look like the bottom: margins have stopped falling, and Q1FY27 (15.7%, +210 bp) is the first clear step up.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Strong operating cash, but leases are the real capex: after lease payments free cash is only ~₹150-200 cr a year',
  blocks: [
    { p: `Blue Dart generated ₹${n0(cfo)} cr of operating cash in FY22-26 and spent ₹${n0(cap)} cr on capex (Screener). But under Ind AS 116 operating cash is before lease rents: in FY26 it paid ₹${n1(CF.FY26.leasePrincipal)} cr of lease principal and ₹${n1(CF.FY26.leaseInterest)} cr of lease interest (aircraft, hubs, offices), and took on ₹${n0(CF.FY26.rouAdditions)} cr of new right-of-use (leased) assets. Free cash after capex, lease payments and loan interest was ₹${n0(fcfL('FY26'))} cr in FY26 (FY25 ₹${n0(fcfL('FY25'))} cr). The dividend (₹25 a share, ₹${n1(CF.FY26.dividends)} cr, of which ₹${n1(C.relatedParties.FY26.dividendToParent)} cr went to DHL) took about a third of that.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex and lease payments', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Cash from operations', values: [CF.FY25.cfo, CF.FY26.cfo].map(Math.round), fmt: 'num' }, { name: 'Capex (cash)', values: [CF.FY25.capex, CF.FY26.capex].map(Math.round), fmt: 'num' }, { name: 'Lease principal + interest', values: [leaseCash('FY25'), leaseCash('FY26')].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated cash flow (₹ lakh ÷ 100)' },
      { type: 'line', title: 'ROE has halved from its FY22 peak', unit: 'Return on equity and on capital employed (%)', x: RL, series: [{ name: 'ROE', values: RL.map(l => Math.round(A.roe[ix(l)] * 10) / 10), fmt: 'pct' }, { name: 'ROCE (Screener)', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'last', source: 'Screener.in; GAM calculation (ROE on average equity)' },
    ] },
    { exhibit: { type: 'table', title: 'Cash after leases (₹ crore)', head: ['', 'FY25', 'FY26'], rows: [
      ['Cash from operations (before lease payments)', n1(CF.FY25.cfo), n1(CF.FY26.cfo)],
      ['Capex (cash, incl. aircraft engines and checks)', n1(-CF.FY25.capex), n1(-CF.FY26.capex)],
      ['Lease principal + interest', n1(-leaseCash('FY25')), n1(-leaseCash('FY26'))],
      ['Interest on the DHL loan', n1(-CF.FY25.interestPaid), n1(-CF.FY26.interestPaid)],
      { hl: true, cells: ['**Free cash after leases**', `**${n1(fcfL('FY25'))}**`, `**${n1(fcfL('FY26'))}**`] },
      ['Dividends paid', n1(-CF.FY25.dividends), n1(-CF.FY26.dividends)],
      ['Loan repaid', n1(-CF.FY25.loanRepaid), n1(-CF.FY26.loanRepaid)],
      ['Memo: new right-of-use (lease) assets', n1(CF.FY25.rouAdditions), n1(CF.FY26.rouAdditions)],
    ], source: 'AR FY26 consolidated statement of cash flows and note 4 (₹ lakh ÷ 100)' } },
    { callout: '**The capital question:** Blue Dart does not need equity or bank debt; its "debt" is leases on aircraft and hubs plus a ₹200 cr loan from a DHL company. The payout (~24% of FY26 EPS) is low for a business that spends little cash capex, but new hubs arrive through leases, so the cash left after leases is modest. We model ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `₹${n0(cashAll)} cr of cash and funds against ₹${n0(BS.leaseTotal)} cr of leases and a ₹${n0(BS.dhlLoan)} cr DHL loan: net debt incl. leases ₹${n0(BS.leaseTotal + BS.dhlLoan - cashAll)} cr`,
  blocks: [
    { p: `At Mar-26 Blue Dart held ₹${n0(BS.cash)} cr of cash (₹${n0(BS.codCashHeld)} cr of it cash-on-delivery collections held for customers) and ₹${n0(BS.investments)} cr in liquid mutual funds. It owed ₹${n1(BS.leaseTotal)} cr on leases (₹${n1(BS.leaseTotalMar25)} cr a year earlier) and ₹${n0(BS.dhlLoan)} cr to DHL Logistics (${BS.dhlLoanNote.split(';')[1].trim()}). The company calls itself "zero debt" in its presentation, which is true only of bank debt. Trade receivables were ₹${n0(BS.receivables)} cr, ${Math.round(recDays)} days of revenue (₹${n0(BS.receivablesMar25)} cr at Mar-25), against ₹${n0(BS.payables)} cr of payables; inventories are tiny (spares). Net worth ₹${n0(BS.netWorth)} cr.` },
    { pair: [
      { type: 'line', title: 'Debtor days ~50-55; working capital is light', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in (debtor days on revenue)' },
      { type: 'column', title: 'Net debt incl. leases: ₹490 cr at Mar-26', unit: 'Net debt incl. lease liabilities (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings include lease liabilities from FY20 (Ind AS 116).' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (lease liabilities + DHL loan)', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments', '{{A.cashAndInvestments.7|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      ['Net fixed assets (incl. aircraft and right-of-use assets)', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Trade receivables', '{{A.receivables.7|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
    ], source: SRC.co + '. In forecasts the model\'s "treasury" line is cash and investments less borrowings (leases included); new leases enter through the capex line, so it falls with them.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: DHL 75%; domestic funds up, foreign investors down',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up, foreign investors down since 2025', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'DHL has held exactly 75% since 2012', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 90, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
      { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 40 } },
      { key: 'otherIncome', name: 'Other income (Screener: net of exceptional items)', flag: { type: 'pct', th: 80 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (forecasts incl. new leases)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 12 }, hl: true },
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
  require('./BLUEDART.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'BLUEDART.research.js')) ? require('./BLUEDART.research') : null;
  const report = {
    symbol: 'BLUEDART', listing: 'NSE: BLUEDART · BSE: 526612', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Logistics',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
