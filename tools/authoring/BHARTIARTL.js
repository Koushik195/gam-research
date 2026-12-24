// Authoring source for the Bharti Airtel (BHARTIARTL) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated, attributable profit and post-swap share
// count via BHARTIARTL.patch.js). Part B (BHARTIARTL.research.js + part2-7, shared BHARTIARTL.ctx.js) adds the research
// chapters. BHARTIARTL.sync.js first writes the derived SOTP inputs into assumptions.json. Usage: node tools/authoring/BHARTIARTL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BHARTIARTL', 'research');
const MF = path.join(__dirname, '..', '..', 'data', 'models', 'BHARTIARTL.json');
const EPS = fs.existsSync(MF) ? JSON.parse(fs.readFileSync(MF, 'utf8')).forecast.F.eps.map(e => (Math.round(e * 10) / 10).toFixed(1)) : ['–', '–', '–'];
const SRC = { co: 'Company filings, Screener.in (consolidated; profit attributable to Bharti shareholders), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 2.4x since FY20 and EBITDA 3.2x; profit only arrived after FY22',
  blocks: [
    { p: 'Revenue grew from ₹87,539 cr (FY20) to ₹2,10,973 cr (FY26) and EBITDA (Screener basis, after the Q4FY26 exceptional) from ₹36,610 cr to ₹1,16,514 cr: three tariff increases (Dec-2019, Nov-2021, Jul-2024), a shift to 4G/5G smartphones and postpaid, Africa\'s growth and, from Nov-2024, the consolidation of Indus Towers. Profit took longer: FY20-21 were loss years (AGR provisions), FY22-24 profit was held back by depreciation on 5G spectrum and network and by interest on spectrum dues. FY25 profit includes the one-off gain on consolidating Indus; FY26 attributable profit ₹26,695 cr after a ₹3,161 cr exceptional charge and ₹7,128 cr to minorities. EPS in FY26 is shown pro forma on the post-swap share count (reported ₹43.81).' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹2.1 lakh cr in FY26, ~₹2.9 lakh cr by FY29E', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin from 42% to ~58%: tariffs and operating leverage', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 30, max: 65, source: SRC.co + '. Screener basis; FY26 is after a ₹3,161 cr exceptional charge.' },
    ] },
    { pair: [
      { type: 'column', title: `EPS (attributable): ₹${EPS[0]} / ₹${EPS[1]} / ₹${EPS[2]} in FY27-29E`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.co + '. FY25 includes the Indus consolidation gain; FY26 pro forma on 624.1 cr shares.' },
      { type: 'column', title: 'ROE: from losses to the mid-20s', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** the growth is real and broad-based, but it is a capital-heavy business. Every year Bharti spends ~₹45,000-55,000 cr on networks, fibre, towers and now data centres, and pays ~₹10,000 cr a year to the government in spectrum and AGR instalments. Profit is finally catching up with EBITDA because depreciation and interest are growing more slowly than revenue.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capex ~₹47,500 cr a year; free cash now pays down government dues and a rising dividend',
  blocks: [
    { p: 'Company capex was ₹48,927 cr in FY24, ₹42,290 cr in FY25 and ₹47,522 cr in FY26 (company packs, FY24-25 restated for Indus), and ₹13,386 cr in Q1FY27 (India ex-passive ₹8,011 cr, Indus ₹1,714 cr, Africa ₹3,688 cr). 5G radio spending is largely done; the money now goes to fibre, homes, transport, Africa\'s networks and data centres (Nxtra: ~300 MW today, 1 GW planned). We model ₹54,500 / 56,500 / 58,000 cr for FY27-29E. Since FY22 Bharti has prepaid ₹65,808 cr of high-cost spectrum dues, and the dividend rose from ₹16 to ₹24 a share for FY26. Returns: ROE {{fin.roe.0|pct}} / {{fin.roe.1|pct}} / {{fin.roe.2|pct}} in FY27-29E.' },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex', unit: '₹ crore', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Cash from operations', ref: 'fin.cfo', fmt: 'num' }, { name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'none', source: SRC.co + '. Forecast cash flow from the engine includes a working-capital release we do not rely on (see Balance sheet).' },
      { type: 'column', title: 'Capex by segment, Q1FY27: India mobile and Homes lead, Africa stepping up', unit: '₹ crore', x: ['India mobile', 'Homes', 'Digital TV', 'Airtel Business', 'Indus', 'Africa'], series: [{ name: 'Q1FY27 capex', values: [4576, 1900, 588, 944, 1714, 3688], fmt: 'num' }], labels: 'all', source: 'Q1FY27 KPI workbook (Trends file-4)' },
    ] },
    { callout: '**The capital question:** management says it "will not hold back on capex" where growth needs it, and has let Nxtra raise outside equity. Bharti\'s free cash flow is strong at the India level (EBITDAaL less capex ~₹41,500 cr in FY26 for India ex-passive) but government dues, dividends and new bets absorb most of it.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt ₹1.57 lakh cr including leases; ₹88,713 cr of it is owed to the government',
  blocks: [
    { p: 'At Jun-2026 consolidated net debt was ₹81,852 cr before leases (0.69x annualised EBITDAaL) and ₹1,57,240 cr with ₹75,388 cr of lease obligations. Inside it: ₹88,713 cr of deferred payment liabilities for spectrum and AGR dues (AGR at 8%, paid in annual instalments from Mar-2026; the first, ₹8,612 cr, was paid on 31-Mar-2026), offset by ₹44,334 cr of cash, deposits and investments. Africa carries ₹53,762 cr (incl. leases) of it. Outside it: a ₹34,704 cr provision, mostly AGR of the merged Telenor and Tata Tele businesses, still sub judice and booked in payables. Minority interest on the balance sheet was ₹38,832 cr at Jun-26 (₹46,907 cr at Mar-26, before the Africa swap).' },
    { exhibit: { type: 'table', title: 'Net debt (₹ crore, company definition)', head: ['', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], rows: [
      ['Net debt ex-leases', '1,45,221', '1,38,509', '91,049', '81,852'], ['Net debt incl. leases', '1,94,380', '2,03,838', '1,64,789', '1,57,240'], ['of which India SA (incl. Indus)', '1,65,176', '1,57,942', '1,12,114', '1,03,477'], ['of which Africa', '29,204', '45,896', '52,675', '53,762'],
    ], source: 'Quarterly IR packs Q4FY26 and Q1FY27 (FY24-25 restated for Indus)' } },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, Screener basis)', head: ['', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases and spectrum/AGR dues', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      ['Net fixed assets + CWIP', '{{A.fixedAssets.9|num}} + {{A.cwip.9|num}}', '{{A.fixedAssets.10|num}} + {{A.cwip.10|num}}', '{{A.fixedAssets.11|num}} + {{A.cwip.11|num}}'],
      ['Trade payables', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Screener\'s borrowings include lease liabilities and deferred payment liabilities.' } },
    { callout: '**In the model:** the engine\'s forecast cash moves "other liabilities" with sales; for Bharti those include minority interest, the AGR provision and payables, so revenue growth would release cash that does not exist. Our SOTP takes India net debt from our own bridge (₹82,773 cr at Jun-26 ex Indus and Hexacom, falling to ~₹60,600 cr by Sep-27E after two dividends), and our DCF removes the release.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters (Mittal family and Singtel) 50.1%, foreign funds 26.5%, Indian institutions 20.6%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian institutions have been buying as foreign funds and Singtel sold', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group steady at ~50%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (attributable profit; FY27-29E tax line includes minorities)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items in actuals)' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  // As-of guard (as in TCS.js): after a results update moves assumptions.asOf, leave the 30-Sep initiation text and the
  // update's assumptions (stake marks, net debt) alone; tools/publish.js runs this script on every publish.
  if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('BHARTIARTL: model is past the initiation as-of; initiation.json and assumptions.json left unchanged (frozen text).'); process.exit(0); }
  require('./BHARTIARTL.sync').syncAll();
  const B = fs.existsSync(path.join(__dirname, 'BHARTIARTL.research.js')) ? require('./BHARTIARTL.research') : null;
  const report = {
    symbol: 'BHARTIARTL', listing: 'NSE: BHARTIARTL · BSE: 532454', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Telecommunication',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
