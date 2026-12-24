// Authoring source for the MedPlus Health Services initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated). Part B (MEDPLUS.research.js + part2-6,
// shared MEDPLUS.ctx.js) adds the research chapters. MEDPLUS.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/MEDPLUS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'MEDPLUS', 'research');
const ROOT = path.join(__dirname, '..', '..');
// As-of guard (TCS.js pattern): once a results update moves assumptions.asOf past the initiation date, this script must not
// re-derive the multiples or rewrite the 30-Sep-2026 initiation text (tools/publish.js runs it on every publish).
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('MEDPLUS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MEDPLUS.json'), 'utf8'));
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
const BS = C.balanceMar26, CF = C.cashflow, H = C.history, FY26 = C.fy26;
const fcfL = y => CF[y].cfo - CF[y].capex - CF[y].leasePrincipal - CF[y].leaseInterest;
const netDebt = BS.leaseTotal - BS.cashCo;
const i22 = ix('FY22'), i24 = ix('FY24'), i25 = ix('FY25'), i26 = ix('FY26');
const HY = H.filter(h => h.opEbitdaPct != null);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue has grown ${n1(cagr('sales', 'FY22', 'FY26', 4))}% a year since listing; profit sank in FY23-24 as 1,650 stores were added, then tripled by FY26`,
  blocks: [
    { p: `Revenue rose from ₹${n0(A.sales[i22])} cr in FY22 (the IPO year) to ₹${n0(A.sales[i26])} cr in FY26, ${n1(cagr('sales', 'FY22', 'FY26', 4))}% a year, as the network grew from ${n0(H[0].stores)} to ${n0(H[4].stores)} stores. Profit did not follow in a straight line. MedPlus opened ${n0(H[1].netAdds)} net stores in FY23 and ${n0(H[2].netAdds)} in FY24; new stores lose money for about a year, so net profit fell from ₹${n0(A.pat[i22])} cr (FY22) to ₹${n0(A.pat[ix('FY23')])} cr (FY23) and ₹${n0(A.pat[i24])} cr (FY24). In FY25 the company slowed openings to ${n0(H[3].netAdds)} and pushed its own-label medicines hard: gross margin rose from ${H[2].grossMarginPct}% to ${H[3].grossMarginPct}% and then ${H[4].grossMarginPct}% in FY26, and net profit reached ₹${n0(A.pat[i25])} cr and ₹${n0(A.pat[i26])} cr (EPS ₹${n1(A.eps[i26])}). There were no exceptional items in these years.` },
    { p: `**Two EBITDA numbers.** Screener's EBITDA (₹${n0(A.ebitda[i26])} cr in FY26, ${n1(A.ebitdaMargin[i26])}% of revenue) is after Ind AS 116, the accounting rule that moves store rent out of operating costs into depreciation and interest. The company also reports "operating EBITDA" after paying rent: ₹${n1(FY26.opEbitda)} cr, ${FY26.opEbitdaPct}% of revenue. The ₹${n0(FY26.rent)} cr gap is rent. Brokers value the stock on the first number, so our model uses it, but the second is closer to cash profit.` },
    { pair: [
      { type: 'column', title: `Revenue: ${n1(cagr('sales', 'FY22', 'FY26', 4))}% a year since FY22`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin (after Ind AS 116): 5.8% in FY23, 8.8% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 3, max: 10, source: SRC.co + '. Rent is below EBITDA from FY20.' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹8.0 in FY22, ₹4.2 in FY23, ₹18.3 in FY26', unit: 'EPS (₹)', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'EPS', values: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => Math.round(A.eps[ix(y)] * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'line', title: 'Gross margin up 4.3 points in two years; operating margin after rent up from 2.8% to 5.3%', unit: '% of revenue', x: HY.map(h => h.fy), series: [{ name: 'Gross margin', values: HY.map(h => h.grossMarginPct), fmt: 'pct' }, { name: 'Operating EBITDA margin (after rent, company definition)', values: HY.map(h => h.opEbitdaPct), fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Company Q4 results presentations, FY23 to FY26' },
    ] },
    { callout: `**Our view:** FY25-26 profit growth came mostly from gross margin (own-label mix), not from selling more per store: revenue from stores older than 12 months grew ${H[3].matureRevGrowthPct}% in FY25 and ${H[4].matureRevGrowthPct}% in FY26. Q1FY27 shows what happens when that mix slips: gross margin fell to ${C.q1fy27.grossMarginPct}% and profit fell ${Math.round((1 - C.q1fy27.pat / C.q1fy27.patQ1FY26) * 100)}% on revenue up ${n1((C.q1fy27.revenue / C.q1fy27.revenueQ1FY26 - 1) * 100)}%. This is a business with a 5% operating margin after rent; small changes in gross margin move profit a lot.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: `Cash after rent is thin: ₹${n0(fcfL('FY26'))} cr in FY26 on ₹${n0(A.pat[i26])} cr of profit; no dividend has ever been paid`,
  blocks: [
    { p: `Under Ind AS 116 operating cash flow is before rent, so it flatters a store chain. In FY26 MedPlus reported ₹${n0(CF.FY26.cfo)} cr of operating cash flow, then paid ₹${n1(CF.FY26.leasePrincipal)} cr of lease principal and ₹${n1(CF.FY26.leaseInterest)} cr of lease interest (together, the rent) and spent ₹${n0(CF.FY26.capex)} cr on stores, warehouses and equipment. That left ₹${n0(fcfL('FY26'))} cr (FY25: ₹${n0(fcfL('FY25'))} cr, helped by a fall in inventory days). The company has never paid a dividend; cash and bank deposits grew from ₹${n0(C.cashByYear[2024])} cr (Mar-24) to ₹${n0(BS.cashCo)} cr (Mar-26) and ₹${n0(C.q1fy27.cash)} cr (Jun-26).` },
    { pair: [
      { type: 'column', title: 'Operating cash flow (before rent) against capex', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex (cash)', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co + '. Lease payments are financing cash flows and are not shown here.' },
      { type: 'line', title: 'ROE recovered to ~12%: about the cost of equity, no more', unit: 'Return on equity and on capital employed (%)', x: RL, series: [{ name: 'ROE', values: RL.map(l => Math.round(A.roe[ix(l)] * 10) / 10), fmt: 'pct' }, { name: 'ROCE (Screener)', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'last', source: 'Screener.in; GAM calculation (ROE on average equity)' },
    ] },
    { exhibit: { type: 'table', title: 'Cash after rent (₹ crore)', head: ['', 'FY25', 'FY26'], rows: [
      ['Cash from operations (before lease payments)', n1(CF.FY25.cfo), n1(CF.FY26.cfo)],
      ['Capex (cash)', n1(-CF.FY25.capex), n1(-CF.FY26.capex)],
      ['Lease principal + interest (store and warehouse rent)', n1(-CF.FY25.leasePrincipal - CF.FY25.leaseInterest), n1(-CF.FY26.leasePrincipal - CF.FY26.leaseInterest)],
      { hl: true, cells: ['**Free cash after rent**', `**${n1(fcfL('FY25'))}**`, `**${n1(fcfL('FY26'))}**`] },
      ['Dividends paid', '0.0', '0.0'],
      ['Memo: proceeds from employee stock options', n1(CF.FY25.esopProceeds), n1(CF.FY26.esopProceeds)],
      ['Memo: net profit', n1(C.fy26.fy25.pat), n1(C.fy26.pat)],
    ], source: 'AR FY26 consolidated statement of cash flows (₹ mn ÷ 10)' } },
    { callout: `**The capital question:** store-level returns are high (the company reports ${C.q1fy27.matureStoreRocePct}% operating ROCE for stores older than 12 months in Q1FY27, 80% in Q4FY26), yet company ROE is ~12% because warehouse inventory, central costs and loss-making new stores sit on top. In July 2026 the board approved ~₹155 cr of projects outside pharmacy (a food park with an oil-extraction unit, and a concierge wellness facility) and put them on hold a day later after the share price fell 18%. With ₹${n0(C.q1fy27.cash)} cr of cash and no stated use for it, what the board does next (dividend, buyback, or another diversification) matters for the valuation.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `No bank debt; ₹${n0(BS.cashCo)} cr of cash against ₹${n0(BS.leaseTotal)} cr of lease liabilities; inventory of ₹${n0(BS.inventories)} cr is the big asset`,
  blocks: [
    { p: `At Mar-26 MedPlus had no borrowings from banks. It held ₹${n0(BS.cashCo)} cr of cash, bank balances and bank deposits, and owed ₹${n0(BS.leaseTotal)} cr on leases (₹${n0(BS.leaseTotalMar25)} cr a year earlier; the present value of future rent on ~5,300 stores and its warehouses). We count leases as debt, so net debt was ₹${n0(netDebt)} cr. The largest asset is inventory: ₹${n0(BS.inventories)} cr, about ${Math.round(BS.inventories / FY26.revenue * 365)} days of revenue, against only ₹${n0(BS.payables)} cr of trade payables (${Math.round(BS.payables / FY26.revenue * 365)} days). A pharmacy must stock tens of thousands of items; a new store carries about ${C.q1fy27.inventoryNewStoresDays} days of inventory, an older one ${C.q1fy27.inventoryMatureDays} days, and the warehouses another ${C.q1fy27.warehouseInventoryDays} days. Customers pay at the counter, so receivables are tiny (₹${n0(BS.receivables)} cr).` },
    { pair: [
      { type: 'line', title: 'Inventory days are falling as stores age; suppliers fund little', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in (on cost of goods)' },
      { type: 'column', title: `Net debt including leases: ₹${n0(netDebt)} cr at Mar-26`, unit: 'Lease liabilities and bank debt less cash and bank deposits (₹ crore)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Net debt incl. leases', values: [2022, 2023, 2024, 2025, 2026].map(y => Math.round(A.borrowings[ix('FY' + (y - 2000))] - C.cashByYear[y])), fmt: 'num' }], labels: 'all', source: 'Screener.in (borrowings = lease liabilities; FY22 also ₹143 cr of bank debt); cash and bank deposits from company presentations and AR FY23' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', `{{A.netWorth.${i22}|num}}`, `{{A.netWorth.${i24}|num}}`, `{{A.netWorth.${i25}|num}}`, `{{A.netWorth.${i26}|num}}`],
      ['Lease liabilities (and bank debt in Mar-22)', `{{A.borrowings.${i22}|num}}`, `{{A.borrowings.${i24}|num}}`, `{{A.borrowings.${i25}|num}}`, `{{A.borrowings.${i26}|num}}`],
      ['Cash, bank balances and bank deposits (company)', n0(C.cashByYear[2022]), n0(C.cashByYear[2024]), n0(C.cashByYear[2025]), n0(C.cashByYear[2026])],
      ['Net fixed assets (incl. right-of-use assets and goodwill)', `{{A.fixedAssets.${i22}|num}}`, `{{A.fixedAssets.${i24}|num}}`, `{{A.fixedAssets.${i25}|num}}`, `{{A.fixedAssets.${i26}|num}}`],
      ['Inventories', `{{A.inventories.${i22}|num}}`, `{{A.inventories.${i24}|num}}`, `{{A.inventories.${i25}|num}}`, `{{A.inventories.${i26}|num}}`],
    ], source: SRC.co + '. Screener\'s own cash line (₹462 cr at Mar-26) leaves out bank deposits of more than a year; we use the company\'s figure. In forecasts the model\'s "treasury" line is cash less lease liabilities, so it is negative.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founder group 40.2%, with a large loan against it; domestic funds buying, foreign investors selling',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up to 30%; foreign investors down to 14%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter holding steady at ~40%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 30, max: 50, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (after Ind AS 116 from FY20)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 100 } },
      { key: 'dep', name: 'Depreciation (incl. right-of-use assets)' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 40 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations (before rent)' },
      { key: 'capex', name: 'Capex (forecasts include new leases)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance cost (leases)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./MEDPLUS.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'MEDPLUS.research.js')) ? require('./MEDPLUS.research') : null;
  const report = {
    symbol: 'MEDPLUS', listing: 'NSE: MEDPLUS · BSE: 543427', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer services (retail)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
