// Authoring source for the Sapphire Foods India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; SAPPHIRE.patch.js puts Net Profit on
// the owners' basis). Part B (SAPPHIRE.research.js + part2-6, shared SAPPHIRE.ctx.js/ctx2.js) adds the research chapters.
// SAPPHIRE.val.js first syncs the derived multiple and the P/E cross-check multiple into assumptions.json.
// Usage: node tools/authoring/SAPPHIRE.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SAPPHIRE', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(19|2[0-9])$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; net profit attributable to owners), GAM Research', ar: 'AR FY26 consolidated cash flow statement' };
const MA = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'SAPPHIRE.json'), 'utf8')).annual;
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−');
const sumR = (k, a, z) => MA[k].slice(MA.labels.indexOf(a), MA.labels.indexOf(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash5 = { cfo: sumR('cfo', 'FY22', 'FY26'), capex: sumR('capex', 'FY22', 'FY26') };
// FY25-FY26 cash uses from the AR FY26 consolidated cash flow statement (Rs crore), recorded in company.json
const CF = CO.fy26.cashFlow, BS = CO.fy26.balance;
const leftAfter = y => CF[y].cfo - CF[y].capex - CF[y].leaseP - CF[y].leaseI - CF[y].int;
const liquid = BS.cash + BS.mutualFunds + BS.termDeposits;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 16% a year since FY22 on 473 more stores; EBITDA has been flat for three years and FY26 was a loss',
  blocks: [
    { p: 'Revenue went from ₹1,722 cr in FY22 to ₹3,125 cr in FY26 (16% a year) as the store count rose from 579 to 1,052. EBITDA after Ind AS 116 (i.e. before rent) rose from ₹305 cr to ₹462 cr by FY24 and then stopped: ₹477 cr in FY25, ₹474 cr in FY26 (Screener basis; the company reports ₹480 cr because it adds interest on security deposits). The margin fell from 19.0% (FY23) to 15.2%, as KFC same-store sales fell from FY24 to the first half of FY26 and Pizza Hut India went from a small restaurant profit to a loss. After rent ("adjusted EBITDA") the margin went from 11.7% in FY23 to 7.6% in FY26. Depreciation of stores and right-of-use assets (₹392 cr) and finance cost (₹123 cr, nearly all lease interest) take all of it: net profit was ₹53 cr in FY24, ₹19 cr in FY25 and a loss of ₹32 cr in FY26, after ₹24 cr of one-off charges (merger costs ₹9.7 cr, Labour Code ₹14.3 cr). FY23\'s ₹233 cr includes a deferred tax asset recognised on past losses (profit before tax was ₹108 cr).' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹1,722 cr (FY22) to ₹3,125 cr (FY26)', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹53 cr in FY24, a ₹32 cr loss in FY26', unit: 'Net profit attributable to owners (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY23 includes a deferred tax asset on past losses; FY20 a ₹94 cr exceptional charge (Screener schedule).' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 19% in FY23, 15% in FY26 (Screener basis)', unit: 'EBITDA margin, after Ind AS 116 (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.co + '. FY20 onwards after Ind AS 116 (rent excluded). Company basis FY26: 15.4%.' },
      { type: 'line', title: 'Materials 31-33% of revenue; staff costs 13-14%', unit: '% of revenue', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Materials', ref: 'A.materialPct', fmt: 'pct0' }, { name: 'Employees', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'all', source: 'Screener.in cost split' },
    ] },
    { callout: '**Our view:** Sapphire added stores faster than it added profit. Between FY23 and FY26 revenue rose 38% and EBITDA 10%, because sales per KFC store fell (₹125k a day in FY24, ₹110k in FY26) and Pizza Hut\'s restaurant margin went from +4.9% to −3.3%. The turn in KFC same-store sales since Q3FY26 (+1%, +4%, +5%) is the first evidence of operating leverage in three years; EPS only becomes meaningful if it lasts.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `After capex, rent and interest nothing was left: ₹${n0(leftAfter('FY25'))} cr in FY25, ₹${n0(leftAfter('FY26'))} cr in FY26`,
  blocks: [
    { p: `Over FY22-26 Sapphire generated ₹${n0(cash5.cfo)} cr of operating cash and spent ₹${n0(cash5.capex)} cr on capex (Screener). Operating cash is flattered by Ind AS 116: rent is paid in the financing section. In FY26 ₹${n0(CF.FY26.cfo)} cr of operating cash paid for ₹${n0(CF.FY26.capex)} cr of capex (89 net new stores), ₹${n0(CF.FY26.leaseP + CF.FY26.leaseI)} cr of lease payments (principal ₹${n0(CF.FY26.leaseP)} cr, interest ₹${n0(CF.FY26.leaseI)} cr) and ₹${n0(CF.FY26.int)} cr of other interest: a shortfall of ₹${n0(-leftAfter('FY26'))} cr, met from cash. Sapphire has never paid a dividend and the IPO raised nothing for the company (it was an offer for sale). Return on capital is low: Screener ROCE (incl. right-of-use assets and goodwill) peaked at 10% in FY23 and was 4% in FY26.` },
    { pair: [
      { type: 'column', title: 'Operating cash covers capex; rent takes the rest', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Cash from operations', values: [CF.FY25.cfo, CF.FY26.cfo].map(Math.round), fmt: 'num' }, { name: 'Capex', values: [CF.FY25.capex, CF.FY26.capex].map(Math.round), fmt: 'num' }, { name: 'Lease payments (principal + interest)', values: [CF.FY25.leaseP + CF.FY25.leaseI, CF.FY26.leaseP + CF.FY26.leaseI].map(Math.round), fmt: 'num' }], labels: 'all', source: SRC.ar },
      { type: 'line', title: 'ROCE: 10% at the FY23 peak, 4% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: -10, max: 15, source: 'Screener.in (capital employed includes right-of-use assets and goodwill)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY25', 'FY26'], rows: [
      ['Cash from operations', n0(CF.FY25.cfo), n0(CF.FY26.cfo)], ['Capex (PPE and intangibles)', n0(CF.FY25.capex), n0(CF.FY26.capex)],
      ['Lease principal', n0(CF.FY25.leaseP), n0(CF.FY26.leaseP)], ['Lease interest', n0(CF.FY25.leaseI), n0(CF.FY26.leaseI)], ['Other interest paid', n0(CF.FY25.int), n0(CF.FY26.int)],
      { hl: true, cells: ['**Left after capex, rent and interest**', `**${n0(leftAfter('FY25'))}**`, `**${n0(leftAfter('FY26'))}**`] },
    ], source: SRC.ar } },
    { callout: '**The capital question:** a KFC store costs ₹2.1-2.2 cr and a Pizza Hut ₹1.35-1.4 cr before franchise fees (Q4FY26 call). They pay back only if same-store sales grow; on FY24-FY26 trends the estate as a whole did not cover rent, depreciation and capex. Management has all but stopped opening Pizza Huts (about seven in calendar 2026) and puts its capex into KFC, which is the right call.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Almost no bank debt: net debt of ₹${n0(BS.leaseLiabilitiesTotal + BS.borrowings - liquid)} cr at Mar-2026 is store leases (₹${n0(BS.leaseLiabilitiesTotal)} cr) less ₹${n0(liquid)} cr of cash and deposits`,
  blocks: [
    { p: `At Mar-2026 Sapphire had ₹${n0(BS.leaseLiabilitiesTotal)} cr of lease liabilities and only ₹${n1(BS.borrowings)} cr of bank borrowings, against ₹${n0(liquid)} cr of liquid funds: cash and bank balances ₹${n1(BS.cash)} cr, mutual funds ₹${n1(BS.mutualFunds)} cr and term deposits of ₹${n1(BS.termDeposits)} cr that sit inside other financial assets (AR FY26 note 6). Screener counts leases as borrowings but leaves those term deposits out of cash, so its net debt (₹1,346 cr) is ₹100 cr higher than ours (₹${n0(BS.leaseLiabilitiesTotal + BS.borrowings - liquid)} cr); the model adds the deposits back. Before leases the company has net cash of ₹${n0(liquid - BS.borrowings)} cr. Owners' equity was ₹${n0(BS.netWorthOwners)} cr, of which goodwill is ₹${n0(BS.goodwill)} cr (its impairment test is the auditors' key audit matter) and a deferred tax asset ₹${n0(BS.deferredTaxAsset)} cr. Working capital is negative: suppliers fund inventory and customers pay at the counter.` },
    { pair: [
      { type: 'line', title: 'Negative working capital: payables far exceed inventory', unit: 'Days (Screener basis)', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Net debt incl. leases: ₹381 cr (FY22) to ₹1,346 cr (FY26, Screener basis)', unit: 'Borrowings incl. leases less cash and investments (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt incl. leases', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Screener basis: excludes term deposits held in other financial assets (₹100 cr at Mar-2026, ₹16 cr at Mar-2025).' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.6|num}}', '{{A.netWorth.7|num}}', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}'],
      ['Borrowings incl. lease liabilities', '{{A.borrowings.6|num}}', '{{A.borrowings.7|num}}', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}'],
      ['Cash, bank balances and investments (Screener)', '{{A.cashAndInvestments.6|num}}', '{{A.cashAndInvestments.7|num}}', '{{A.cashAndInvestments.8|num}}', '{{A.cashAndInvestments.9|num}}'],
      ['Net fixed assets incl. goodwill and right-of-use', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}'],
      ['Memo: lease liabilities (in borrowings)', 'not collected', 'not collected', '1,272', n0(BS.leaseLiabilitiesTotal)], ['Memo: term deposits in other financial assets', 'not collected', 'not collected', '16', n0(BS.termDeposits)],
    ], source: SRC.co + '; AR FY26 consolidated balance sheet and note 6' } },
  ],
};
function n1(v) { return (Math.round(v * 10) / 10).toFixed(1); }

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: private-equity promoters 26.1%, Indian funds 41.9%, foreign funds 25.3%; no controlling family',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian funds 31.7% → 41.9%, foreign funds 30.0% → 25.3% since Dec-2023', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
      { type: 'column', title: 'Promoter holding 31.3% (Dec-2023) → 26.1% (since Mar-2025)', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY22–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (after Ind AS 116)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
      { key: 'dep', name: 'Depreciation (incl. right-of-use and impairment)' },
      { key: 'otherIncome', name: 'Other income (history: incl. exceptional items)', flag: { type: 'pct', th: 60 } },
      { key: 'interest', name: 'Finance cost (nearly all lease interest)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹, on ₹2 shares)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations (before lease payments)', flag: { type: 'pct', th: 60 } },
      { key: 'capex', name: 'Capex (forecast: incl. lease principal)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./SAPPHIRE.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'SAPPHIRE.research.js')) ? require('./SAPPHIRE.research') : null;
  const report = {
    symbol: 'SAPPHIRE', listing: 'NSE: SAPPHIRE · BSE: 543397', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer services (QSR)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  // research JSONs write rupees as 'Rs'; show them as ₹ in the report
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/(^|[^A-Za-z])Rs ?(?=[0-9~])/g, '$1₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
