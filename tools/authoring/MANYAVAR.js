// Authoring source for the Vedant Fashions (Manyavar) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, standalone = whole company). Part B (MANYAVAR.research.js +
// part2-6, shared MANYAVAR.ctx.js) adds the research chapters. MANYAVAR.val.js first syncs the derived multiples into
// assumptions.json. Usage: node tools/authoring/MANYAVAR.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'MANYAVAR', 'research');
const ROOT = path.join(__dirname, '..', '..');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/MANYAVAR.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('MANYAVAR: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR =JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MANYAVAR.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const keepR = SCR.periods.map(p => /^Mar 20(1[7-9]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (standalone = whole company), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cagr = (k, a, z, y) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / y) - 1) * 100;
const BS = C.balanceMar26, CF = C.cashflow, H5 = C.history5y;
const cfo = sum('cfo', 'FY22', 'FY26'), cap = sum('capex', 'FY22', 'FY26'), div = sum('dividendsPaid', 'FY22', 'FY26');
const cashAll = BS.cash + BS.investmentsNonCurrent + BS.investmentsCurrent;
const fcfL = y => CF[y].cfo - CF[y].capex - CF[y].leasePrincipal - CF[y].leaseInterest;
const recDays = BS.receivables / A.sales[ix('FY26')] * 365;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Fast growth to FY23, then three flat years: revenue ₹${n0(A.sales[ix('FY23')])} cr in FY23 and ₹${n0(A.sales[ix('FY26')])} cr in FY26; profit down every year since`,
  blocks: [
    { p: `Revenue (standalone, which is now the whole company) was ₹${n0(A.sales[ix('FY20')])} cr in FY20, collapsed to ₹${n0(A.sales[ix('FY21')])} cr in the Covid year, rebounded to ₹${n0(A.sales[ix('FY23')])} cr in FY23, and has since grown only ${n1(cagr('sales', 'FY23', 'FY26', 3))}% a year to ₹${n0(A.sales[ix('FY26')])} cr. The EBITDA margin (Screener basis, after store rent moved below EBITDA under Ind AS 116 from FY20) peaked at ${n1(A.ebitdaMargin[ix('FY23')])}% in FY23 and fell to ${n1(A.ebitdaMargin[ix('FY26')])}% in FY26: gross margin slipped from ${H5.grossMarginPct[1]}% to ${H5.grossMarginPct[4]}% (the Sep-2025 GST rise was absorbed in part) and advertising and staff costs grew faster than sales. Net profit fell from ₹${n0(A.pat[ix('FY23')])} cr (FY23) to ₹${n0(A.pat[ix('FY26')])} cr (FY26); EPS from ₹${n1(A.eps[ix('FY23')])} to ₹${n1(A.eps[ix('FY26')])}. There were no exceptional items in any of these years.` },
    { pair: [
      { type: 'column', title: `Revenue: ${n1(cagr('sales', 'FY23', 'FY26', 3))}% a year since FY23 after the post-Covid jump`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: ~50% in FY23, 44% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 20, max: 55, source: SRC.co + '. FY17-19 before Ind AS 116 (rent inside costs).' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹17.4 in FY23, ₹15.5 in FY26', unit: 'EPS (₹)', x: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'EPS', values: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => Math.round(A.eps[ix(y)] * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in (standalone)' },
      { type: 'line', title: 'Gross margin and company EBITDA margin: both down since FY23', unit: '% of revenue', x: H5.fy, series: [{ name: 'Gross margin', values: H5.grossMarginPct, fmt: 'pct' }, { name: 'EBITDA margin (company definition)', values: H5.ebitdaCoMarginPct, fmt: 'pct' }], labels: 'all', min: 30, max: 75, source: 'Q1FY27 presentation slide 25 (company EBITDA excludes treasury income but includes ~₹7 cr of other operating income)' },
    ] },
    { callout: '**Our view:** Vedant is still one of the most profitable consumer businesses listed in India (a 44% EBITDA margin and a pre-tax return on capital excluding cash above 60%), but for three years the profits have shrunk while the store network grew ~22% (FY22-26 area 1.30 to 1.79 mn sq ft). Revenue per square foot fell from ~₹9,800 to ~₹8,000. The question for the valuation is whether that is the wedding calendar and weak demand, or share lost to the many new ethnic-wear brands.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Asset-light and cash-rich: almost no capex, ~50% paid out, the rest piles up in bonds and funds',
  blocks: [
    { p: `Franchisees fund the stores, so Vedant's own cash capex was only ₹${n0(cap)} cr over FY22-26 against ₹${n0(cfo)} cr of operating cash (Screener). Operating cash under Ind AS 116 is before rent of the stores Vedant leases itself: in FY26 it paid ₹${n1(CF.FY26.leasePrincipal)} cr of lease principal and ₹${n1(CF.FY26.leaseInterest)} cr of lease interest, leaving ~₹${n0(fcfL('FY26'))} cr of free cash after rent (FY25 ₹${n0(fcfL('FY25'))} cr). Dividends took ₹${n0(div)} cr over FY22-26 (₹${n1(CF.FY26.dividends)} cr in FY26, ₹8 a share); the FY26 dividend is ₹7.75 a share (~50% payout). What is left is invested: cash and investments rose from ₹${n0(A.cashAndInvestments[ix('FY22')])} cr (Mar-22) to ₹${n0(cashAll)} cr (Mar-26).` },
    { pair: [
      { type: 'column', title: 'Operating cash dwarfs capex; leases are the real "capex"', unit: '₹ crore', x: 'A.labels', from: 'FY18', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex (cash)', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co + '. Ind AS 116 from FY20: lease payments are financing cash flows.' },
      { type: 'line', title: 'ROE has fallen from 34% to 20% as profit shrank and cash built up', unit: 'Return on equity and on capital employed (%)', x: RL, series: [{ name: 'ROE', values: RL.map(l => Math.round(A.roe[ix(l)] * 10) / 10), fmt: 'pct' }, { name: 'ROCE (Screener)', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'last', source: 'Screener.in; GAM calculation (ROE on average equity)' },
    ] },
    { exhibit: { type: 'table', title: 'Cash after rent (₹ crore)', head: ['', 'FY25', 'FY26'], rows: [
      ['Cash from operations (before lease payments)', n1(CF.FY25.cfo), n1(CF.FY26.cfo)],
      ['Capex (cash)', n1(-CF.FY25.capex), n1(-CF.FY26.capex)],
      ['Lease principal + interest (company-leased stores)', n1(-CF.FY25.leasePrincipal - CF.FY25.leaseInterest), n1(-CF.FY26.leasePrincipal - CF.FY26.leaseInterest)],
      { hl: true, cells: ['**Free cash after rent**', `**${n1(fcfL('FY25'))}**`, `**${n1(fcfL('FY26'))}**`] },
      ['Dividends paid', n1(-CF.FY25.dividends), n1(-CF.FY26.dividends)],
      ['Memo: new right-of-use (lease) assets', n1(CF.FY25.rouAdditions), n1(CF.FY26.rouAdditions)],
      ['Memo: increase in trade receivables', n1(CF.FY25.receivablesIncrease), n1(CF.FY26.receivablesIncrease)],
    ], source: 'AR FY26 statement of cash flows (₹ mn ÷ 10)' } },
    { callout: '**The capital question:** with no debt, ~₹1,225 cr of cash and investments (about ₹50 a share, ~9% of the market value) and ~₹300 cr a year of free cash after rent, Vedant could pay out much more. It has kept the payout at ~50% and holds the rest in bonds and debt funds yielding ~7%. That keeps ROE falling (we model {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E) unless growth returns or the payout rises.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `No bank debt; ₹${n0(cashAll)} cr of cash and investments vs ₹${n0(BS.leaseLiabilities)} cr of leases; receivables of ${Math.round(recDays)} days are the item to watch`,
  blocks: [
    { p: `At Mar-26 Vedant held ₹${n0(cashAll)} cr of cash (₹${n1(BS.cash)} cr) and investments (₹${n0(BS.investmentsCurrent)} cr current, mostly debt funds; ₹${n0(BS.investmentsNonCurrent)} cr non-current, mostly bonds and debentures) and owed ₹${n0(BS.leaseLiabilities)} cr on leases and ₹${n0(BS.franchiseeDeposits)} cr of interest-free security deposits from franchisees. The working-capital profile is unusual: inventory is small (₹${n0(BS.inventories)} cr, down from ₹${n0(BS.inventoriesMar25)} cr; 34 days on management's TTM measure), because stock in franchisee stores belongs to the franchisee once delivered, but **trade receivables are ₹${n0(BS.receivables)} cr, ${Math.round(recDays)} days of revenue** (₹${n0(BS.receivablesMar25)} cr at Mar-25). Vedant books revenue on delivery to franchisees and collects as they sell, with a refund liability (₹${n0(BS.refundLiabilities)} cr) for goods expected to come back and a matching right-of-return asset (₹${n1(BS.rightOfReturnAsset)} cr).` },
    { pair: [
      { type: 'line', title: 'Debtor days high and rising again; inventory days falling', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in (debtor days on revenue; inventory and payable days on cost of materials)' },
      { type: 'column', title: 'Net cash after leases: ₹767 cr at Mar-26', unit: 'Net debt incl. lease liabilities (₹ crore; negative = net cash)', x: 'A.labels', from: 'FY18', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.6|num}}', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}'],
      ['Borrowings (all lease liabilities)', '{{A.borrowings.6|num}}', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}'],
      ['Cash and investments', '{{A.cashAndInvestments.6|num}}', '{{A.cashAndInvestments.8|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}'],
      ['Net fixed assets (incl. right-of-use, brand and goodwill)', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}'],
      ['Inventories', '{{A.inventories.6|num}}', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}'],
      ['Trade receivables', '{{A.receivables.6|num}}', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}'],
    ], source: SRC.co + '. In forecasts the model\'s "treasury" line is cash and investments less lease liabilities; it does not deduct new leases (~₹140 cr a year), so it overstates net cash (engine limit, see valuation).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Modi family 74.9%; domestic funds buying, foreign investors selling',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up, foreign investors down since 2024', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter holding ~75% since the May-2023 offer for sale', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 90, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY16–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 60 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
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
  require('./MANYAVAR.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'MANYAVAR.research.js')) ? require('./MANYAVAR.research') : null;
  const report = {
    symbol: 'MANYAVAR', listing: 'NSE: MANYAVAR · BSE: 543463', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer services (retail)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
