// Authoring source for the PVR INOX initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; PVRINOX.patch.js puts Net Profit on the
// owners' basis and FY26 EPS on the post-buyback share count). Part B (PVRINOX.research.js + part2-6, shared PVRINOX.ctx.js /
// ctx2.js) adds the research chapters. PVRINOX.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/PVRINOX.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'PVRINOX', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/PVRINOX.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('PVRINOX: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings, Screener.in (consolidated; net profit attributable to owners), GAM Research', ppt: 'Company results presentations (Q4FY24 to Q4FY26)' };
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1).replace('-', '−');
const Y = CO.fy26, CF = Y.cash, BS = Y.balance, LM = Y.leaseMove, ND = Y.netDebtHistory, LH = Y.leaseHistory, RC = Y.roceCompanyPct;
const SA = SG.annual, yrs = SA.map(r => r.fy), mg = r => Math.round(r.preEbitda / r.revenue * 1000) / 10;
const afterAll = CF.fcfCompany, capexFy = ['FY25', 'FY26'], ndK = Object.keys(ND), ndV = ndK.map(k => ND[k]);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Three merged years: revenue ₹6,107 cr, ₹5,700 cr, ₹6,646 cr; EBITDA after rent ₹712 cr, ₹393 cr, ₹872 cr. The film slate sets the year',
  blocks: [
    { p: `The history before FY24 is a different company. PVR alone had revenue of ₹3,414 cr in FY20; Covid shut cinemas for most of FY21-22 (losses of ₹748 cr and ₹488 cr); INOX Leisure merged in from 1-Jan-2023, so FY23 (₹3,751 cr) is nine months of PVR and three of the merged company. FY24 was the first full merged year: revenue ₹6,107 cr. FY25 fell to ₹5,700 cr (restated for the sale of the 4700BC popcorn business) as admissions dropped 9.5% on a weak slate; FY26 recovered to ₹${n0(Y.revenue)} cr (+16.6%), a record. Reported EBITDA (Screener basis, before rent under Ind AS 116) was ₹1,810 cr, ₹1,558 cr and ₹2,095 cr. Rent of ₹1,100-1,220 cr a year is paid below that line, so the number the company and the street use is EBITDA before Ind AS 116 and other income: ₹${n0(SA[0].preEbitda)} cr, ₹${n0(SA[1].preEbitda)} cr and ₹${n0(SA[2].preEbitda)} cr (${SA.map(mg).join('%, ')}% of revenue). Net profit to owners was −₹32 cr, −₹280 cr and ₹${n1(Y.patOwners)} cr; FY26 includes a ₹${n0(Y.gainOn4700BC)} cr pre-tax gain on the sale of 4700BC and a ₹${n0(-Y.exceptional)} cr one-time Labour Code charge. From continuing operations FY26 profit was ₹${n1(Y.patContinuing)} cr.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹6,107 cr (FY24, first merged year) to ₹${n0(Y.revenue)} cr (FY26)`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co + '. PVR alone to FY22; FY23 has one merged quarter; FY25-26 exclude 4700BC.' },
      { type: 'column', title: `EBITDA after rent: ₹${n0(SA[0].preEbitda)} cr, ₹${n0(SA[1].preEbitda)} cr, ₹${n0(SA[2].preEbitda)} cr`, unit: '₹ crore', x: yrs, series: [{ name: 'Reported EBITDA (before rent, Screener)', values: SA.map(r => Math.round(r.ebitda)), fmt: 'num' }, { name: 'EBITDA before Ind AS 116 and other income', values: SA.map(r => Math.round(r.preEbitda)), fmt: 'num' }], labels: 'all', source: SRC.ppt + '; Screener.in. FY24 as first reported (incl. 4700BC).' },
    ] },
    { pair: [
      { type: 'column', title: `Net profit: losses to FY25, ₹${n0(Y.patOwners)} cr in FY26 (₹${n0(Y.patContinuing)} cr before the 4700BC gain)`, unit: 'Net profit attributable to owners (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + `. FY26 includes a ₹${n0(Y.gainOn4700BC)} cr pre-tax gain on the sale of 4700BC.` },
      { type: 'line', title: `Margin after rent: ${SA.map(mg).join('%, ')}%`, unit: 'EBITDA before Ind AS 116 and other income, % of revenue', x: yrs, series: [{ name: 'Margin after rent', values: SA.map(mg), fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.ppt },
    ] },
    { callout: `**Our view:** this is a fixed-cost business. Fixed costs excluding film distribution were ₹${n0(Y.fixedCosts.fy25ExDistribution)} cr in FY25 and ₹${n0(Y.fixedCosts.exDistribution)} cr in FY26 (+4.8%) while revenue moved −6.7% and +16.6%. About 71% of each extra rupee of revenue reaches EBITDA (variable costs are ${n1(Y.variable.variablePctOfRevenue)}% of revenue), which is why EBITDA after rent more than doubled in FY26 and nearly halved in FY25. The margin tells you about the films, not about management.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `Capex cut to ₹${n0(CF.capex)} cr and debt repaid: free cash flow of ₹${n0(afterAll)} cr in FY26, then a ₹300 cr buyback`,
  blocks: [
    { p: `Operating cash flow on Screener (₹2,160 cr in FY26) is before rent, because Ind AS 116 moves lease payments to financing. In FY26 the company paid ₹${n0(CF.leasePaid)} cr on leases (principal ₹${n0(CF.leasePrincipal)} cr, interest ₹${n0(CF.leaseInterestPaid)} cr), ₹${n0(CF.interestPaid)} cr of other interest and ₹${n0(CF.capex)} cr of capex (₹${n0(CF.capexFy25)} cr in FY25; ₹634 cr in FY24). On the company's definition free cash flow was ₹${n0(CF.fcfCompany)} cr (₹${n0(CF.fcfFy25)} cr in FY25); the sale of 4700BC brought a further ₹${n0(CF.proceeds4700BCNet)} cr. All of it went to debt: net debt before leases fell from ₹${n0(ND['Mar-25'])} cr to ₹${n0(ND['Mar-26'])} cr, and by Jun-2026 the company had net cash of ₹${n1(-ND['Jun-26'])} cr. On 31-Aug-2026 the board approved a buyback of ₹300 cr at ₹1,450 a share (2.1% of the equity), settled on 24-Sep-2026. No dividend has been paid since FY20: the parent company has a retained-earnings deficit of ₹${n0(-BS.retainedEarningsStandalone)} cr.` },
    { pair: [
      { type: 'column', title: `Net debt before leases: ₹${n0(ND['Mar-23'])} cr (Mar-23) to net cash of ₹${n0(-ND['Jun-26'])} cr (Jun-26)`, unit: 'Borrowings less cash and deposits (₹ crore); negative = net cash', x: ndK, series: [{ name: 'Net debt before leases', values: ndV.map(Math.round), fmt: 'num' }], labels: 'all', source: 'Company results presentations. Before the ₹300 cr buyback of September 2026.' },
      { type: 'line', title: 'Return on capital (company basis): 10.2% in FY26, −0.3% in FY25', unit: 'ROCE before Ind AS 116, excluding merger goodwill (%)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'ROCE', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(k => RC[k]), fmt: 'pct' }], labels: 'all', source: 'Q4FY26 presentation, annexure 4: EBIT before Ind AS 116 and exceptionals over debt plus adjusted net worth less merger goodwill of ₹4,634 cr. Screener ROCE (incl. goodwill and right-of-use assets): 7% in FY26.' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...capexFy], rows: [
      ['Capex (cash)', n0(CF.capexFy25), n0(CF.capex)],
      ['Lease payments (principal + interest)', 'not collected', n0(CF.leasePaid)],
      ['Other interest paid', 'not collected', n0(CF.interestPaid)],
      { hl: true, cells: ['**Free cash flow (company definition, after rent, interest and capex)**', `**${n0(CF.fcfFy25)}**`, `**${n0(CF.fcfCompany)}**`] },
      ['Net proceeds from the sale of 4700BC', '–', n0(CF.proceeds4700BCNet)],
      ['Net debt before leases at year-end', n0(ND['Mar-25']), n0(ND['Mar-26'])],
    ], source: 'Q4FY26 results presentation; AR FY26 consolidated cash flow statement' } },
    { callout: `**The capital question:** the company has stopped paying for most of its own growth. Of the ${CO.business.pipeline.total} screens signed, ${CO.business.pipeline.focoSigned} are franchise-owned (the developer pays all the capex) and ${CO.business.pipeline.assetLightSigned} asset-light (the developer pays 40-80%). FY27 capex is guided at about ₹350 cr, much of it renovation. That makes free cash flow dependable in a normal film year; it does not lift the return on the ₹4,634 cr of merger goodwill already paid, which is why return on equity was only 4.6% in a record year.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `The debt is rent: ₹${n0(BS.leaseLiabilities)} cr of lease liabilities against ₹${n0(BS.netDebt)} cr of net bank debt at Mar-2026 (net cash by June)`,
  blocks: [
    { p: `Screener shows borrowings of ₹6,779 cr at Mar-2026. Of that ₹${n0(BS.leaseLiabilities)} cr is lease liabilities (the present value of cinema rents; ₹${n0(LM.undiscountedTotal)} cr undiscounted, ₹${n0(LM.within1y)} cr due within a year) and ₹${n0(BS.grossDebt)} cr is borrowings, against ₹${n0(BS.cash)} cr of cash and deposits. Lease liabilities have fallen for two years (₹${n0(LH['Mar-24'])} cr at Mar-2024) because new screens are increasingly on revenue share or franchise terms and old cinemas are being closed. Net worth of ₹${n0(BS.netWorth)} cr is mostly goodwill: ₹${n0(BS.goodwill)} cr, of which ₹${n0(BS.mergerGoodwill)} cr arose on the INOX merger (shares issued at market value). Its impairment test is the auditors' key audit matter; no impairment was identified in FY25 or FY26. A deferred tax asset of ₹${n0(BS.deferredTaxAsset)} cr (₹${n0(BS.dtaOnLosses)} cr on past losses) means cash tax will stay below the book charge for some time; our model charges full tax, which is conservative.` },
    { pair: [
      { type: 'column', title: `Lease liabilities: ₹${n0(LH['Mar-24'])} cr (Mar-24) to ₹${n0(LH['Mar-26'])} cr (Mar-26)`, unit: 'Lease liabilities (₹ crore)', x: Object.keys(LH), series: [{ name: 'Lease liabilities', values: Object.values(LH).map(Math.round), fmt: 'num' }], labels: 'all', source: 'Company annual reports and results presentations' },
      { type: 'column', title: 'Net debt including leases (Screener basis): ₹7,884 cr (FY24) to ₹6,185 cr (FY26)', unit: 'Borrowings incl. leases less cash and investments (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt incl. leases', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. PVR alone to FY22.' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. lease liabilities (Screener)', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['of which lease liabilities', n0(LH['Mar-23']), n0(LH['Mar-24']), n0(LH['Mar-25']), n0(LH['Mar-26'])],
      ['Cash and investments (Screener)', '{{A.cashAndInvestments.8|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      ['Net debt before leases (company)', n0(ND['Mar-23']), n0(ND['Mar-24']), n0(ND['Mar-25']), n0(ND['Mar-26'])],
      ['Net fixed assets incl. goodwill and right-of-use', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Memo: goodwill', 'not collected', 'not collected', 'not collected', n0(BS.goodwill)],
    ], source: SRC.co + `; AR FY26. The company's cash figure (₹${n0(BS.cash)} cr at Mar-2026) includes deposits that Screener places in other assets (₹594 cr on Screener).` } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: two promoter groups 27.5%, Indian funds 35.7%, foreign funds 18.1%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian funds 40.2% → 35.7%, public 15.1% → 18.7% since Mar-2024', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
      { type: 'column', title: 'Promoter holding: 27.8% (Mar-2024), 27.5% (Jun-2026)', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY22–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (reported basis, before rent)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation (incl. right-of-use assets)' },
      { key: 'otherIncome', name: 'Other income (history: incl. exceptional items and disposal gains)', flag: { type: 'pct', th: 60 } },
      { key: 'interest', name: 'Finance cost (mostly lease interest)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹; FY26 onwards on post-buyback shares)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations (before lease payments)', flag: { type: 'pct', th: 60 } },
      { key: 'capex', name: 'Capex (forecast: incl. net new leases)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before rent)' },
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
  require('./PVRINOX.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'PVRINOX.research.js')) ? require('./PVRINOX.research') : null;
  const report = {
    symbol: 'PVRINOX', listing: 'NSE: PVRINOX · BSE: 532689', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Media & entertainment (cinema exhibition)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  // research JSONs write rupees as 'Rs'; show them as ₹ in the report
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/(^|[^A-Za-z])Rs ?(?=[0-9~])/g, '$1₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
