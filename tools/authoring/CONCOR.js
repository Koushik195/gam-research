// Authoring source for the Container Corporation of India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated). Part B (CONCOR.research.js + part2-6, shared
// CONCOR.ctx.js) adds the research chapters. CONCOR.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/CONCOR.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CONCOR', 'research');
const ROOT = path.join(__dirname, '..', '..');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CONCOR.json'), 'utf8'));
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
const BS = C.balanceMar26, CF = C.cashflow, LLF = C.llf;
const cfo = sum('cfo', 'FY22', 'FY26'), cap = sum('capex', 'FY22', 'FY26'), divs = sum('dividendsPaid', 'FY22', 'FY26');
const cashAll = BS.cash + BS.bankDeposits;
const fcfL = y => CF[y].cfo - CF[y].capex - CF[y].leasePrincipal - CF[y].leaseInterest;
const recDays = BS.receivables / C.fy26.revenue * 365;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue up ${n1(cagr('sales', 'FY22', 'FY26', 4))}% a year since FY22, EBITDA up ${n1(cagr('ebitda', 'FY22', 'FY26', 4))}%, EPS from ₹${n1(A.eps[ix('FY22')])} to ₹${n1(A.eps[ix('FY26')])}: a cash cow that stopped growing`,
  blocks: [
    { p: `Consolidated revenue was ₹${n0(A.sales[ix('FY19')])} cr in FY19, fell in the Covid years and then rose from ₹${n0(A.sales[ix('FY22')])} cr (FY22) to ₹${n0(A.sales[ix('FY26')])} cr (FY26), ${n1(cagr('sales', 'FY22', 'FY26', 4))}% a year. Handling volumes grew much faster (about 8% a year over FY22-26, see the segment chapter), so revenue per box fell. EBITDA (after the railway land licence fee, before other income) has been stuck at ₹${n0(A.ebitda[ix('FY23')])}-${n0(A.ebitda[ix('FY26')])} cr for four years and the margin slipped from ${n1(A.ebitdaMargin[ix('FY23')])}% (FY23) to ${n1(A.ebitdaMargin[ix('FY26')])}% (FY26). Before FY21 the margin was higher (${n1(A.ebitdaMargin[ix('FY19')])}% in FY19) because the land licence fee was then charged per box handled; since April 2020 Railways charges 6% of land value, rising 7% a year, which costs ~₹${n0(LLF.FY23)}-${n0(LLF.FY26)} cr a year. FY20-21 profit was hit by exceptional charges (Screener: ₹526 cr after tax in FY20 and ₹50 cr in FY21; FY21 also carried the Covid slump). EPS was ₹${n1(A.eps[ix('FY22')])} in FY22 and ₹${n1(A.eps[ix('FY26')])} in FY26 (bonus-adjusted).` },
    { pair: [
      { type: 'column', title: `Revenue: ${n1(cagr('sales', 'FY22', 'FY26', 4))}% a year since FY22`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: ~26% before the land-fee change, ~21.5% now', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 30, source: SRC.co + '. FY21 hit by Covid; land licence fee at 6% of land value from FY21.' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: flat at ₹15-17 since FY23`, unit: 'EPS (₹, bonus-adjusted)', x: ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'EPS (reported)', values: ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => Math.round(A.eps[ix(y)] * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in (consolidated). FY20 and FY21 include exceptional charges.' },
      { type: 'column', title: 'Other income is ~20% of pre-tax profit', unit: '₹ crore', x: 'fin.labels', from: 'FY22', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }, { name: 'Other income (incl. JV share)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Depreciation', ref: 'fin.dep', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** CONCOR is a profitable, cash-generating utility-like business whose earnings have gone sideways for four years. Volumes kept growing, but each box earns less (shorter leads, double-stacking passed on to customers, cheaper domestic bulk cargo, price competition), and the land licence fee took ~5 points of margin from FY21. The bull case needs the Western DFC to turn volume growth into revenue growth; Q1FY27 (revenue +0.3% on volumes +8.9%) has not shown that yet.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Cash generative and debt-free, but ~₹1,000 cr of capex a year and a 53-55% payout leave little to compound; ROE has drifted to ~10%',
  blocks: [
    { p: `CONCOR generated ₹${n0(cfo)} cr of operating cash in FY22-26 and spent ₹${n0(cap)} cr on capex (Screener; rakes, containers, terminals and multimodal parks) and ₹${n0(divs)} cr on dividends. In FY26 it paid ₹${n1(CF.FY26.leasePrincipal)} cr of lease principal and ₹${n1(CF.FY26.leaseInterest)} cr of lease interest and took on ₹${n0(CF.FY26.rouAdditions)} cr of new right-of-use assets. Free cash after capex and lease payments was ₹${n0(fcfL('FY26'))} cr in FY26 (FY25 ₹${n0(fcfL('FY25'))} cr): FY26 had the highest capex in years (₹${n0(CF.FY26.capex)} cr) and FY25 had tax refunds. As a CPSE, CONCOR follows DIPAM's dividend guideline (at least 30% of profit or 4% of net worth); it paid ${C.fy26.payoutStandalonePct}% of FY26 standalone profit.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex, lease payments and dividends', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Cash from operations', values: [CF.FY25.cfo, CF.FY26.cfo].map(Math.round), fmt: 'num' }, { name: 'Capex (cash)', values: [CF.FY25.capex, CF.FY26.capex].map(Math.round), fmt: 'num' }, { name: 'Lease principal + interest', values: [CF.FY25.leasePrincipal + CF.FY25.leaseInterest, CF.FY26.leasePrincipal + CF.FY26.leaseInterest].map(Math.round), fmt: 'num' }, { name: 'Dividends paid', values: [CF.FY25.dividends, CF.FY26.dividends].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated statement of cash flows' },
      { type: 'line', title: 'ROE has slid to ~10% on a cash-heavy balance sheet', unit: 'Return on equity and on capital employed (%)', x: RL, series: [{ name: 'ROE', values: RL.map(l => Math.round(A.roe[ix(l)] * 10) / 10), fmt: 'pct' }, { name: 'ROCE (Screener)', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'last', source: 'Screener.in; GAM calculation (ROE on average equity)' },
    ] },
    { exhibit: { type: 'table', title: 'Cash after capex and leases (₹ crore)', head: ['', 'FY25', 'FY26'], rows: [
      ['Cash from operations (after tax)', n1(CF.FY25.cfo), n1(CF.FY26.cfo)],
      ['Capex (property, plant and equipment)', n1(-CF.FY25.capex), n1(-CF.FY26.capex)],
      ['Lease principal + interest', n1(-(CF.FY25.leasePrincipal + CF.FY25.leaseInterest)), n1(-(CF.FY26.leasePrincipal + CF.FY26.leaseInterest))],
      { hl: true, cells: ['**Free cash after leases**', `**${n1(fcfL('FY25'))}**`, `**${n1(fcfL('FY26'))}**`] },
      ['Dividends paid', n1(-CF.FY25.dividends), n1(-CF.FY26.dividends)],
      ['Interest received (on deposits and bonds)', n1(CF.FY25.interestReceived), n1(CF.FY26.interestReceived)],
      ['Memo: income tax paid', n1(CF.FY25.taxPaid), n1(CF.FY26.taxPaid)],
      ['Memo: new right-of-use (lease) assets', n1(CF.FY25.rouAdditions), n1(CF.FY26.rouAdditions)],
    ], source: 'AR FY26 consolidated statement of cash flows' } },
    { callout: '**The capital question:** with ~₹3,500 cr in bank deposits, no financial debt and capex of ~₹1,000 cr a year, CONCOR\'s ROE is held down by idle cash and by assets (DFC-ready terminals, rakes, tank containers) that are ahead of volume. The interest on deposits is a fifth of pre-tax profit. We model ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E, still below the ~12% cost of equity.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `₹${n0(cashAll)} cr of cash and deposits plus ₹${n0(BS.investmentsNonCurrent)} cr of bonds and JV stakes against ₹${n0(BS.leaseLiabilities)} cr of leases: net cash ~₹${n0(cashAll + BS.investmentsNonCurrent - A.borrowings[ix('FY26')])} cr`,
  blocks: [
    { p: `At Mar-26 CONCOR (consolidated) held ₹${n0(BS.cash)} cr of cash and ₹${n0(BS.bankDeposits)} cr of other bank deposits (₹${n0(BS.cashMar25 + BS.bankDepositsMar25)} cr a year earlier, when it also held ₹${n0(BS.investmentsCurrentMar25)} cr of current investments), plus ₹${n0(BS.investmentsNonCurrent)} cr of non-current investments (tax-free bonds and joint ventures at equity value). Screener's borrowings of ₹${n0(A.borrowings[ix('FY26')])} cr are lease liabilities (₹${n0(BS.leaseLiabilities)} cr: non-railway land, wagons, containers, equipment) and ₹${n0(BS.preferenceAndLoans)} cr of preference shares in a subsidiary. Railway land is NOT on the balance sheet: the licence fee is booked as an operating cost on the company's own assessment. Trade receivables were ₹${n0(BS.receivables)} cr (${Math.round(recDays)} days of revenue). Net worth ₹${n0(BS.netWorth)} cr; minorities ₹${n0(BS.nci)} cr.` },
    { pair: [
      { type: 'line', title: 'Debtor days have doubled since FY23, but only to ~20', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in (debtor days on revenue)' },
      { type: 'column', title: 'Net cash (incl. bonds and JVs, after leases)', unit: 'Net debt (₹ crore; negative = net cash)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings include lease liabilities from FY21.' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (lease liabilities + subsidiary preference shares)', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash, deposits and investments', '{{A.cashAndInvestments.7|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      ['Net fixed assets (incl. right-of-use assets)', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Trade receivables', '{{A.receivables.7|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
    ], source: SRC.co + '. In forecasts the model\'s "treasury" line is cash and investments less borrowings (leases included); new leases enter through the capex line, so it falls with them.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government 54.8%; foreign investors down from 20% to 8% in two and a half years',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up, foreign investors down since 2023', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'The government has held 54.8% throughout', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 12 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
      { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 40 } },
      { key: 'otherIncome', name: 'Other income (incl. JV share; Screener nets exceptionals)', flag: { type: 'pct', th: 60 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (forecasts incl. new leases)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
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
  require('./CONCOR.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'CONCOR.research.js')) ? require('./CONCOR.research') : null;
  const report = {
    symbol: 'CONCOR', listing: 'NSE: CONCOR · BSE: 531344', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Logistics',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
