// Authoring source for the IndiGo (InterGlobe Aviation) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; INDIGO.patch.js realigns the yearly tax
// and payout rows and drops shareholding columns after the as-of date). Part B (INDIGO.research.js + part2-6, shared
// INDIGO.ctx.js / ctx2.js) adds the research chapters. INDIGO.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/INDIGO.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'INDIGO', 'research');
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research', ppt: 'Company results presentations (Q4FY23 to Q4FY26), AR FY26' };
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1).replace('-', '−');
const Y = CO.fy26, Q1 = CO.q1fy27, SA = SG.annual, yrs = SA.map(r => r.fy), mg = r => Math.round(r.exFxEbitda / r.revenue * 1000) / 10;
const f = fy => SA.find(r => r.fy === fy);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue ₹${n0(f('FY22').revenue)} cr (FY22) to ₹${n0(Y.revenue)} cr (FY26); EBITDA before forex ₹${n0(f('FY23').exFxEbitda)} cr to ₹${n0(f('FY26').exFxEbitda)} cr, but the rupee turned FY26 into a loss`,
  blocks: [
    { p: `Covid grounded the airline in FY21 and most of FY22 (EBITDA of ₹14 cr and ₹575 cr on Screener; net losses of ₹5,806 cr and ₹6,162 cr). FY23 was the first full year of flying (revenue ₹${n0(f('FY23').revenue)} cr), FY24 the first profit (₹8,172 cr). Since then capacity (ASK) has grown from ${n1(f('FY24').askBn)} bn to ${n1(f('FY26').askBn)} bn, and revenue from ₹${n0(f('FY24').revenue)} cr to ₹${n0(Y.revenue)} cr. EBITDA before the foreign-exchange line rose every year (₹${SA.slice(1).map(r => n0(r.exFxEbitda)).join(' cr, ₹')} cr), but the reported figure did not: in FY26 the rupee weakened to ₹${Y.usdInrClose} to the dollar at the year-end (average ₹${Y.usdInrAvg}), and the revaluation of dollar lease liabilities put ₹${n0(Y.forexInExpenses)} cr of forex loss into expenses. Net profit before forex and exceptional items was ₹${n0(Y.patExFxExExceptional)} cr; the reported result was a loss of ₹${n0(-Y.pat)} cr.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(f('FY22').revenue)} cr (FY22) to ₹${n0(Y.revenue)} cr (FY26)`, unit: 'Revenue from operations (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: `EBITDA: reported ₹${n0(f('FY26').ebitda)} cr in FY26; ₹${n0(f('FY26').exFxEbitda)} cr before forex`, unit: '₹ crore', x: yrs, series: [{ name: 'Reported EBITDA (Screener, forex in)', values: SA.map(r => Math.round(r.ebitda)), fmt: 'num' }, { name: 'EBITDA before forex', values: SA.map(r => Math.round(r.exFxEbitda)), fmt: 'num' }], labels: 'all', source: SRC.ppt + '; Screener.in. Forex = foreign exchange loss in expenses as the company reports it.' },
    ] },
    { pair: [
      { type: 'column', title: `Net profit: ₹8,172 cr (FY24), ₹7,258 cr (FY25), a ₹${n0(-Y.pat)} cr loss (FY26)`, unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: `Margin before forex: ${SA.map(mg).join('%, ')}%`, unit: 'EBITDA before forex, % of revenue', x: yrs, series: [{ name: 'Margin before forex', values: SA.map(mg), fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.ppt },
    ] },
    { callout: `**Our view:** two things set an airline's year, and IndiGo controls neither. Fuel was ${Y.fuelPctRevenue}% of revenue in FY26 and almost doubled per seat-km in Q1FY27 (₹${Q1.fuelCask} against ₹${Q1.fuelCaskPrior}). The rupee moves the forex line, which went from ₹${n0(f('FY24').forex)} cr in FY24 to ₹${n0(Y.forexInExpenses)} cr in FY26. What IndiGo does control, its cost per seat-km before fuel and forex, rose only from ₹2.89 to ₹${Y.caskExFuelExFx} in FY26.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `Aircraft come on leases, not as capex: cash from operations ₹${n0(Y.cfo)} cr in FY26 against ₹1,710 cr of cash capex on Screener`,
  blocks: [
    { p: `Most of IndiGo's aircraft are leased (${CO.business.fleetJun26.operatingLease} on operating leases and ${CO.business.fleetJun26.financeLease} on finance leases of ${CO.business.fleetJun26.total} at Jun-2026; ${CO.business.fleetJun26.owned} owned). Under Ind AS 116 a new leased aircraft adds a right-of-use asset and a lease liability; no cash moves at delivery, and the rent is then paid as principal and interest in financing cash flow. So Screener's cash capex (₹1,710 cr in FY26) understates investment: the gross block including right-of-use assets rose by ₹${n0(95331 - 79971)} cr in FY26 and ₹${n0(79971 - 57707)} cr in FY25. In our forecasts capex is that wider measure (₹{{F.capex.0|num}} cr, ₹{{F.capex.1|num}} cr and ₹{{F.capex.2|num}} cr), so free cash flow is after new leases.` },
    { pair: [
      { type: 'column', title: `Cash from operations: ₹12,728 cr (FY23) to ₹${n0(Y.cfo)} cr (FY26)`, unit: 'Cash from operations (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Cash from operations', ref: 'fin.cfo', fmt: 'num' }], labels: 'all', source: SRC.co + '. Before lease payments, which are financing cash flow.' },
      { type: 'column', title: 'Gross block incl. right-of-use assets: ₹43,236 cr (FY23) to ₹95,331 cr (FY26)', unit: 'Gross block (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Gross block', ref: 'A.grossBlock', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, Screener)', head: ['', 'FY24', 'FY25', 'FY26'], rows: [
      ['Cash from operations', '{{A.cfo.9|num}}', '{{A.cfo.10|num}}', '{{A.cfo.11|num}}'],
      ['Cash from investing (incl. deposits)', '{{A.cfi.9|num}}', '{{A.cfi.10|num}}', '{{A.cfi.11|num}}'],
      ['Cash from financing (incl. lease payments)', '{{A.cff.9|num}}', '{{A.cff.10|num}}', '{{A.cff.11|num}}'],
      ['Dividends paid', '{{A.dividendsPaid.9|num}}', '{{A.dividendsPaid.10|num}}', '{{A.dividendsPaid.11|num}}'],
      ['Increase in gross block incl. right-of-use assets', n0(57707 - 43236), n0(79971 - 57707), n0(95331 - 79971)],
    ], source: SRC.co + '. Dividend of ₹10 a share for FY25 (paid in FY26); none for FY26.' } },
    { callout: `**The capital question:** IndiGo is moving from leasing to owning. Owned aircraft rose from 8 (Jun-2025) to ${CO.business.fleetJun26.owned} (Jun-2026), bought through its GIFT City subsidiary, and in May-2026 the board approved prepaying up to USD 450 mn of finance-lease obligations to that subsidiary. Owning cuts rent and the dollar liability that drives the forex line, but it needs cash: free cash was ₹${n0(Q1.cash.free)} cr at Jun-2026. With ${CO.business.orderBook.yetToBeDelivered} aircraft on order, how they are paid for is the main capital-allocation choice of the next five years.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `The debt is aircraft: ₹${n0(Y.debt.leaseLiabilities)} cr of lease liabilities in ₹${n0(Y.debt.total)} cr of debt at Mar-2026, against ₹${n0(Y.cash.total)} cr of cash`,
  blocks: [
    { p: `At Mar-2026 total debt was ₹${n0(Y.debt.total)} cr: ₹${n0(Y.debt.leaseLiabilities)} cr of capitalised operating-lease liabilities and ₹${n0(Y.debt.otherDebt)} cr of finance-lease obligations and other borrowings. Almost all of it is in dollars. Cash was ₹${n0(Y.cash.total)} cr, of which ₹${n0(Y.cash.free)} cr free and ₹${n0(Y.cash.restricted)} cr restricted. The company deducts only free cash (net debt ₹${n0(Y.netDebtCompany)} cr, ${Y.netDebtToEbitdarX}x EBITDAR); we and Screener deduct all cash and investments (₹26,075 cr), because restricted cash is mostly deposits held against the same leases and letters of credit. By Jun-2026 debt was ₹${n0(Q1.debt.total)} cr and cash ₹${n0(Q1.cash.total)} cr (free ₹${n0(Q1.cash.free)} cr).` },
    { pair: [
      { type: 'column', title: 'Net debt incl. leases (Screener basis): ₹21,462 cr (FY23) to ₹26,075 cr (FY26)', unit: 'Borrowings incl. leases less cash and investments (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Net debt incl. leases', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net worth: negative in FY22-23, ₹9,368 cr (FY25), ₹6,971 cr (FY26)', unit: 'Net worth (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. lease liabilities (Screener)', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['of which capitalised operating-lease liabilities', 'not collected', 'not collected', 'not collected', n0(Y.debt.leaseLiabilities)],
      ['Cash and investments (Screener)', '{{A.cashAndInvestments.8|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      ['Net debt incl. leases (Screener; used in our EV)', '{{A.netDebt.8|num}}', '{{A.netDebt.9|num}}', '{{A.netDebt.10|num}}', '{{A.netDebt.11|num}}'],
      ['Net fixed assets incl. right-of-use', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
    ], source: SRC.co + '; Q4FY26 presentation (lease split). Screener\'s cash line plus investments (₹51,674 cr) differs slightly from the company\'s ₹51,651 cr.' } },
    { callout: `**Our read:** the balance sheet is strong in cash and weak in equity. ₹${n0(Q1.cash.free)} cr of free cash covers a long period of losses, and Moody's rates the company Baa3 (stable), CRISIL AA- (on watch, developing) and ICRA AA. But net worth (₹6,971 cr) is thin against ₹${n0(Y.debt.total)} cr of mostly dollar debt: a 10% fall in the rupee adds roughly ₹${n0(Y.debt.total * 0.1)} cr to debt, close to the whole net worth. That is why the rupee, not operations, drove FY26's reported loss.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoter group 63.1% (Dec-2023) to 41.6% (Jun-2026) as the Gangwal holdings fell; Indian institutions 14.7% to 31.9%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian institutions 14.7% → 31.9% since Dec-2023; foreign investors 18.7% → 20.3%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group: 63.1% (Dec-2023) to 41.6% (Jun-2026)', unit: 'Promoter group holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 0, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY22–FY29E', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (reported, after the forex line)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation (incl. right-of-use aircraft)' },
      { key: 'otherIncome', name: 'Other income (history: incl. exceptional items)', flag: { type: 'pct', th: 60 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 60 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations (before lease payments)', flag: { type: 'pct', th: 60 } },
      { key: 'capex', name: 'Capex (forecast: incl. new right-of-use aircraft)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (after the forex line)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};
module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./INDIGO.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'INDIGO.research.js')) ? require('./INDIGO.research') : null;
  const report = {
    symbol: 'INDIGO', listing: 'NSE: INDIGO · BSE: 539448', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Transport (airlines)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  // research JSONs write rupees as 'Rs'; show them as ₹ in the report
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/(^|[^A-Za-z])Rs ?(?=[0-9~])/g, '$1₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
