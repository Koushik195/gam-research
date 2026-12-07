// Authoring source for the Ambuja Cements initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit put on the attributable basis
// and FY26 EPS on the post-Sanghi share count by AMBUJACEM.patch.js). Part B (AMBUJACEM.research.js + part2-6, shared
// AMBUJACEM.ctx.js) adds the research chapters. AMBUJACEM.val.js first syncs the cement build into the segment drivers and writes
// the derived EV/EBITDA and P/E multiples and the working-capital correction into assumptions.json.
// Note: Ambuja changed its year-end from December to March in 2022 (FY23 = 15 months, Jan-2022 to Mar-2023). The engine labels
// years Dec14...Dec21, FY23, FY24...; Screener files the FY23 balance sheet and cash flow under 'Mar 2023' while the P&L period is
// 'Mar 2023 15m' (AMBUJACEM.patch.js aligns the labels for the engine); the cash and balance-sheet tables here read Screener directly.
// Usage: node tools/authoring/AMBUJACEM.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'AMBUJACEM', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'AMBUJACEM.json'), 'utf8')).annual;
const RT = SCR.tables.ratios, CF = SCR.tables['cash-flow'], BS = SCR.tables['balance-sheet'], CFS = SCR.schedules['cash-flow'], BSS = SCR.schedules['balance-sheet'];
const keepR = RT.periods.map(p => p >= 'Dec 2018' || /^Mar/.test(p)).map((k, i) => k && !/^Dec 201[4-7]/.test(RT.periods[i]));
const RL = RT.periods.filter((_, i) => keepR[i]).map(p => (/^Mar/.test(p) ? 'FY' + p.slice(6, 8) : 'CY' + p.slice(6, 8)));
const RR = k => RT.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research. FY23 is the 15 months to Mar-2023 (year-end changed from December).' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cfv = (row, p) => CF.rows[row][CF.periods.indexOf(p)];
const sch = (grp, row, p) => CFS[grp][row][p] || 0;
const ADANI = ['Mar 2023', 'Mar 2024', 'Mar 2025', 'Mar 2026'], HOLCIM = ['Dec 2019', 'Dec 2020', 'Dec 2021'];
const sumP = (ps, f) => ps.reduce((s, p) => s + f(p), 0);
const cash = {
  cfoH: sumP(HOLCIM, p => cfv('Cash from Operating Activity', p)), cxH: sumP(HOLCIM, p => -sch('Cash from Investing Activity', 'Fixed assets purchased', p)), dvH: sumP(HOLCIM, p => -sch('Cash from Financing Activity', 'Dividends paid', p)),
  cfoA: sumP(ADANI, p => cfv('Cash from Operating Activity', p)), cxA: sumP(ADANI, p => -sch('Cash from Investing Activity', 'Fixed assets purchased', p)), dvA: sumP(ADANI, p => -sch('Cash from Financing Activity', 'Dividends paid', p)),
  acqA: sumP(ADANI, p => -sch('Cash from Investing Activity', 'Acquisition of companies', p)),
  eqA: sumP(ADANI, p => sch('Cash from Financing Activity', 'Share application money', p) + sch('Cash from Financing Activity', 'Other financing items', p)),
};
const bsv = (row, p) => BS.rows[row][BS.periods.indexOf(p)];
const BSP = ['Mar 2023', 'Mar 2024', 'Mar 2025', 'Mar 2026'];
const COCASH = { 'Mar 2023': 11530, 'Mar 2024': 15999, 'Mar 2025': 10125, 'Mar 2026': 1770 };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 66% since CY2020, EBITDA up only 31%: the takeover bought volume, not margin',
  blocks: [
    { p: `Ambuja (consolidated, with ACC) had revenue of ₹${n0(MOD.sales[MOD.labels.indexOf('Dec20')])} cr in CY2020 and ₹${n0(MOD.sales[MOD.labels.indexOf('FY26')])} cr in FY26, as volume grew with acquisitions (Sanghi from Dec-2023, Penna from Aug-2024, Orient from Apr-2025) and new grinding units. EBITDA (Screener basis, before other income) went from ₹${n0(MOD.ebitda[MOD.labels.indexOf('Dec20')])} cr to ₹${n0(MOD.ebitda[MOD.labels.indexOf('FY26')])} cr, with a dip in the 15-month FY23 (fuel spike; ₹5,122 cr, ~₹4,100 cr a year) and a reported FY25 of ₹5,971 cr that includes ₹964 cr of one-time grants (normalised ₹5,006 cr). Profit to owners rose from ₹${n0(MOD.pat[MOD.labels.indexOf('Dec20')])} cr to ₹${n0(MOD.pat[MOD.labels.indexOf('FY26')])} cr, but FY25-26 profit is flattered by interest on the warrant cash, tax refunds and FY26 tax-provision reversals: the company's own normalised PAT (before minorities) was ₹2,255 cr in FY25 and ₹2,647 cr in FY26, against ₹4,735 cr in FY24.` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹5,000-6,600 cr a year since CY2020; our FY27-29E ₹6,500-9,400 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'Dec19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Profit to owners: FY25-26 lifted by interest, tax refunds and tax reversals', unit: 'Net profit to owners (₹ crore)', x: 'fin.labels', from: 'Dec19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 20-21% under Holcim (CY20-21), 16% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'Dec19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
      { type: 'column', title: 'Revenue follows volume and acquisitions', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'Dec19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** on Screener\'s basis Ambuja earned ₹1,081 a tonne of EBITDA in FY24 (clinker-plus-cement volume), ₹788 in FY25 (normalised), ₹892 in FY26 and ₹929 in Q1FY27. The promise since 2022 has been cost: ~₹5,000 a tonne at the takeover, ₹4,241 in Q1FY27, a target of ≤ ₹4,000 by end-FY28. We assume ₹850 / 1,000 / 1,060 a tonne for FY27-29E: part of the saving reaches the margin, part goes in price.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Since the takeover: ₹14,000 cr of operating cash, ₹37,000 cr spent on plants and companies; the promoters\' ₹20,000 cr filled the gap',
  blocks: [
    { p: `Under Holcim (CY2019-CY2021) Ambuja generated ₹${n0(cash.cfoH)} cr of operating cash, spent ₹${n0(cash.cxH)} cr on capex and paid ₹${n0(cash.dvH)} cr of dividends (₹3,796 cr in CY2020 alone), and kept ₹8,900-11,700 cr of cash. Under Adani (the 15-month FY23 to FY26) it generated ₹${n0(cash.cfoA)} cr, spent ₹${n0(cash.cxA)} cr on capex and ₹${n0(cash.acqA)} cr on acquisitions in cash (Sanghi, Penna, Orient and smaller units; Screener), and paid ₹${n0(cash.dvA)} cr of dividends. The gap was filled by ₹${n0(cash.eqA)} cr of promoter warrant money and the inherited cash, which fell from ₹15,999 cr (Mar-24) to ₹1,770 cr (Mar-26). Returns have fallen: ROCE ${RR('ROCE %').slice(-4).join('% / ')}% in FY23-FY26 (Screener), against 14-17% in CY2019-21, as the capital base grew faster than profit.` },
    { pair: [
      { type: 'column', title: 'Capex: ₹1,700-2,300 cr a year under Holcim, ₹4,500-8,700 cr under Adani', unit: '₹ crore', x: ['CY19', 'CY20', 'CY21', 'FY23 (15m)', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Cash from operations', values: [...HOLCIM, ...ADANI].map(p => cfv('Cash from Operating Activity', p)), fmt: 'num' }, { name: 'Capex', values: [...HOLCIM, ...ADANI].map(p => -sch('Cash from Investing Activity', 'Fixed assets purchased', p)), fmt: 'num' }], labels: 'none', source: 'Screener.in cash flow (consolidated)' },
      { type: 'line', title: 'ROCE: from 14-17% to 6% (FY26)', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'Holcim: CY19-21 (3 yrs)', 'Adani: FY23-FY26 (4¼ yrs)'], rows: [
      ['Cash from operations', n0(cash.cfoH), n0(cash.cfoA)],
      ['Capex (fixed assets purchased)', n0(cash.cxH), n0(cash.cxA)],
      ['Acquisitions paid in cash', '–', n0(cash.acqA)],
      ['Dividends paid (incl. to ACC minorities)', n0(cash.dvH), n0(cash.dvA)],
      { hl: true, cells: ['**Left over**', `**${n0(cash.cfoH - cash.cxH - cash.dvH)}**`, `**${n0(cash.cfoA - cash.cxA - cash.acqA - cash.dvA)}**`] },
      ['Memo: promoter warrant money received', '–', n0(cash.eqA)],
      ['Memo: shares issued for acquisitions', '–', 'Sanghi 1.30 cr (Apr-2026); Adani Cementation 0.87 cr (FY26)'],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 notes 15, 61, 68. The 15-month FY23 covers Jan-2022 to Mar-2023 (Holcim until mid-Sep-2022).' } },
    { callout: '**The capital question:** the Adani group bought ~68 MTPA in 2022 and has taken it to 109 MTPA, much of it by acquisition (Sanghi; Penna, 14 MTPA; Orient, 8.5 MTPA), with ₹20,000 cr of promoter money and Ambuja\'s own cash. Goodwill and acquired intangibles are now ₹23,015 cr of a ₹71,846 cr net worth (Mar-26). At ₹900-1,000 of EBITDA a tonne the return on that capital is low: our FY27-29E ROE is 4-6%. The cash pile is gone; from here capex (₹6,000-7,000 cr a year) has to come from operating cash.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'From ₹16,000 cr of cash to ₹1,770 cr in two years; still no bank debt',
  blocks: [
    { p: `At Mar-2026 Ambuja (consolidated) had borrowings of ₹${n0(bsv('Borrowings', 'Mar 2026'))} cr (₹813 cr of leases; no bank debt), cash and bank deposits of ₹1,770 cr (company figure; Screener shows ₹959 cr as cash and the rest inside other assets) and ₹${n0(bsv('Investments', 'Mar 2026'))} cr of investments: net cash of ~₹1,000 cr. Minorities (mainly ACC's 49.95%) were ₹12,499 cr at book. Off the balance sheet: contingent claims of ₹6,263 cr, of which ₹4,910 cr relate to Competition Commission penalties on Ambuja (₹1,164 cr) and ACC (₹1,148 cr) from the 2012/2016 cement-cartel case, with interest, under appeal (AR FY26 note 53). Ratings: CRISIL and CARE AAA (Stable). With capex of ₹6,500 cr against operating cash of ₹5,362 cr in FY26, we expect small net debt to appear in FY27 before cash rebuilds.` },
    { pair: [
      { type: 'column', title: 'Cash and bank deposits: ₹16,000 cr (Mar-24) to ₹1,770 cr (Mar-26)', unit: '₹ crore (company figure)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Cash and deposits', values: BSP.map(p => COCASH[p]), fmt: 'num' }], labels: 'all', source: 'Q4FY24 and Q4FY26 presentations (cash and cash equivalents incl. bank deposits)' },
      { type: 'line', title: 'Working capital: inventory up, payables flat (Screener basis)', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', ...BSP.map(p => n0(bsv('Equity Capital', p) + bsv('Reserves', p)))],
      ['Minorities (book)', ...BSP.map(p => n0(BSS['Other Liabilities']['Non controlling int'][p]))],
      ['Borrowings incl. leases', ...BSP.map(p => n0(bsv('Borrowings', p)))],
      ['Cash and bank deposits (company)', ...BSP.map(p => n0(COCASH[p]))],
      ['Investments', ...BSP.map(p => n0(bsv('Investments', p)))],
      ['Fixed assets incl. goodwill (net)', ...BSP.map(p => n0(bsv('Fixed Assets', p)))],
      ['Capital work in progress', ...BSP.map(p => n0(bsv('CWIP', p)))],
    ], source: SRC.co + ' AR FY26 consolidated balance sheet and note 53; Q4FY24 and Q4FY26 presentations.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Adani family 67%, LIC 7%; foreign investors have halved their stake',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up, foreign investors down; promoter ~67%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 6.7 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, CY2014–FY29E (consolidated; FY23 = 15 months)', rows: [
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

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD, cash };

if (require.main === module) {
  const vr = require('./AMBUJACEM.val').syncVal();
  if (vr.changed) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'AMBUJACEM.research.js')) ? require('./AMBUJACEM.research') : null;
  const report = {
    symbol: 'AMBUJACEM', listing: 'NSE: AMBUJACEM · BSE: 500425', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Cement & Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
