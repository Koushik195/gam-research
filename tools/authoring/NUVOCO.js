// Authoring source for the Nuvoco Vistas initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated). Part B (NUVOCO.research.js +
// part2-6, shared NUVOCO.ctx.js) adds the research chapters. NUVOCO.val.js first syncs the business-line build into the
// segment drivers and writes the derived EV/EBITDA and P/E multiples into assumptions.json.
// Usage: node tools/authoring/NUVOCO.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'NUVOCO', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/NUVOCO.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('NUVOCO: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'NUVOCO.json'), 'utf8')).annual;
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p) && p >= 'Mar 2017');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY22', 'FY24'), cfo2: sum('cfo', 'FY25', 'FY26'), cx1: sum('capex', 'FY22', 'FY24'), cx2: sum('capex', 'FY25', 'FY26') };
const bi = ['FY23', 'FY24', 'FY25', 'FY26'].map(ix);
const tk = (k, i) => `{{A.${k}.${i}|num}}`;
const ND = MOD.netDebt, NDY = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Five flat years: revenue +52% since FY21, EBITDA +27%, and profit near zero until FY26',
  blocks: [
    { p: `Nuvoco's consolidated revenue went from ₹${n0(MOD.sales[ix('FY21')])} cr in FY21 to ₹${n0(MOD.sales[ix('FY26')])} cr in FY26, mostly in FY22-23 as the Emami (NU Vista) plants came in for full years and prices rose; volume grew only ~3% a year after FY22 (17.8 MT to 20.4 MT) because the plants were nearly full. EBITDA (Screener basis, before other income) went ₹${n0(MOD.ebitda[ix('FY21')])} cr (FY21), ₹${n0(MOD.ebitda[ix('FY22')])} cr, down to ₹${n0(MOD.ebitda[ix('FY23')])} cr in FY23 (fuel spike), ₹${n0(MOD.ebitda[ix('FY24')])} cr, ₹${n0(MOD.ebitda[ix('FY25')])} cr (weak East prices) and a record ₹${n0(MOD.ebitda[ix('FY26')])} cr in FY26. Depreciation (~₹900 cr) and interest (₹400-660 cr) on the acquisitions swallowed almost all of it: profit to owners was a loss of ₹${n0(-MOD.pat[ix('FY21')])} cr in FY21, ₹16-147 cr in FY22-25 and ₹${n0(MOD.pat[ix('FY26')])} cr in FY26.` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹1,200-1,860 cr for six years; our FY27-29E ₹1,960-2,470 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: losses or near zero until FY26', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 11-20%, with no trend', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.co },
      { type: 'column', title: 'Revenue: flat from FY23 to FY25, then Vadraj and price', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** Nuvoco earns a mid-cycle EBITDA of ~₹850-900 a tonne (Screener basis: FY22 ₹845, FY24 ₹864, FY26 ₹910; troughs ₹644 in FY23 and ₹708 in FY25). Two acquisitions (Lafarge India, Emami) left it with ~₹900 cr of depreciation and ₹3,300 cr of goodwill, so EPS is small and swings hard: a ₹100/t change in EBITDA moves EPS by ~₹4. We assume ₹900 / 930 / 960 a tonne for FY27-29E, below the Q1FY27 high of ₹1,072.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Growth by buying: three acquisitions in ten years; returns have stayed below the cost of capital',
  blocks: [
    { p: `Over FY22-FY24 Nuvoco generated ₹${n0(cash.cfo1)} cr of operating cash and spent ₹${n0(cash.cx1)} cr on capex; the rest, with the ₹1,500 cr IPO fresh issue, cut borrowings from ₹7,792 cr (Mar-21) to ₹4,404 cr (Mar-24). In FY25-FY26: ₹${n0(cash.cfo2)} cr of operating cash, ₹${n0(cash.cx2)} cr of capex, plus ₹1,800 cr for Vadraj and ₹200 cr for its Kutch power plant, funded with debt and ₹900 cr of CCDs. No dividend has been paid since listing. Returns are poor: ROCE ${RR('ROCE %').slice(-5).join('% / ')}% in FY22-FY26 (Screener), against a ~10.7% cost of capital. The acquisitions bought capacity at a fair price (Vadraj at ~₹3,350 cr all-in for 6 MTPA of cement and 3.5 MTPA of clinker capacity, with power), but at ~₹900 a tonne of EBITDA the group has not earned its cost of capital on what it paid.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex has been modest; acquisitions are the big spend', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 2-7% since FY22, below the cost of capital every year', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 15, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-24', 'FY25-26', 'Five years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Acquisitions (Vadraj; Kutch power plant inside capex)', '0', '1,800', '1,800'],
      ['IPO fresh issue (FY22) / Vadraj CCDs (FY26)', '1,500', '900', '2,400'],
      { hl: true, cells: ['**Left for interest and debt repayment**', `**${n0(cash.cfo1 - cash.cx1 + 1500)}**`, `**${n0(cash.cfo2 - cash.cx2 - 1800 + 900)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - 1800 + 2400)}**`] },
    ], source: 'Screener.in cash flow (consolidated); AR FY26 notes 60-62. Interest paid (₹450-530 cr a year) comes out of what is left.' } },
    { callout: '**The capital question:** Vadraj is the right kind of deal for Nuvoco: idle but modern-ish assets in a new region, bought out of insolvency for ₹1,800 cr plus ~₹1,350 cr of refurbishment (FY27-28) and ₹200 cr for power. That is ~₹560 cr per tonne of annual cement capacity with its own clinker, limestone and power. But it extends the pattern: growth comes from buying, the balance sheet carries it, and the payback depends on EBITDA per tonne that Nuvoco has rarely sustained above ₹900.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt ₹${n0(ND[ix('FY26')])} cr at Mar-26 (Screener basis), ~2.6x EBITDA, plus ₹886 cr of promoter-backed CCDs`,
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹4,541 cr plus ₹375 cr of leases, against ₹96 cr of cash: net debt ₹4,445 cr on the company's definition (no leases), ₹${n0(ND[ix('FY26')])} cr on Screener's (with leases), 2.6x FY26 EBITDA; ₹4,595 cr at Jun-26 (company). The debt includes listed NCDs (CRISIL AA/Stable) and ₹300 cr of perpetual NCDs (AA-; treated as debt). On top sit Vadraj's ₹900 cr of compulsorily convertible debentures, booked as minority interest (₹886 cr): they accrue a 10.25-14.75% IRR, Nuvoco can call them from year three and, if it does not, the holders can put them to Nirma Ltd and Niyogi Enterprise. CRISIL treats them as equity; we treat them as debt in our EV. Off the balance sheet: the ₹490 cr Competition Commission penalty (2016), under appeal at the Supreme Court since 2018 and indemnified by the erstwhile promoter only up to ₹490 cr (it disputes interest); and ₹339 cr of other contingent liabilities (standalone, mainly income tax).` },
    { pair: [
      { type: 'column', title: 'Net debt (Screener basis): ₹6,900 cr (Mar-21) → ₹3,900 cr (Mar-25) → ₹4,800 cr (Mar-26)', unit: 'Net debt (₹ crore; borrowings incl. leases − cash − investments)', x: NDY.map(f => 'Mar-' + f.slice(2)), series: [{ name: 'Net debt', values: NDY.map(f => Math.round(ND[ix(f)])), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated balance sheets). CCDs (₹886 cr at Mar-26) not included.' },
      { type: 'line', title: 'Working capital: payables fund inventory and more', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, Screener)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings incl. leases', ...bi.map(i => tk('borrowings', i))],
      ['Cash and bank balances', ...bi.map(i => tk('cash', i))],
      ['Net fixed assets (incl. ~₹3,300 cr goodwill and intangibles)', ...bi.map(i => tk('fixedAssets', i))],
      ['Capital work in progress (Vadraj from FY26)', ...bi.map(i => tk('cwip', i))],
      ['Inventories', ...bi.map(i => tk('inventories', i))],
      ['Minority interest (Vadraj CCDs)', '0', '0', '0', '886'],
    ], source: SRC.co + '. AR FY26 consolidated balance sheet, capital-management note, notes 48, 60-62.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Nirma group holds 72%; Indian mutual funds hold most of the rest',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter steady at 72%; DIIs ~18%, FIIs ~5%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Retail holders down from ~2.3 lakh to ~1.8 lakh since 2023', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY17–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener nets exceptional items)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const vr = require('./NUVOCO.val').syncVal();
  if (vr.changed && !fs.existsSync(path.join(RD, 'initiation.json'))) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'NUVOCO.research.js')) ? require('./NUVOCO.research') : null;
  const report = {
    symbol: 'NUVOCO', listing: 'NSE: NUVOCO · BSE: 543334', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Cement & Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
