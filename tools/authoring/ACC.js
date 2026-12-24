// Authoring source for the ACC initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; ACC.patch.js aligns the 15-month FY23
// labels). Part B (ACC.research.js + part2-6, shared ACC.ctx.js) adds the research chapters. ACC.val.js first syncs the cement
// build into the segment drivers and writes the derived EV/EBITDA and P/E multiples into assumptions.json.
// Note: ACC changed its year-end from December to March in 2022 (FY23 = 15 months, Jan-2022 to Mar-2023). The engine labels
// years Dec14...Dec21, FY23, FY24...; the cash and balance-sheet tables here read Screener directly.
// Usage: node tools/authoring/ACC.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ACC', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/ACC.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ACC: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR =JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'ACC.json'), 'utf8')).annual;
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const RT = SCR.tables.ratios, CF = SCR.tables['cash-flow'], BS = SCR.tables['balance-sheet'], CFS = SCR.schedules['cash-flow'], BSS = SCR.schedules['balance-sheet'];
const keepR = RT.periods.map(p => p >= 'Dec 2018' || /^Mar/.test(p)).map((k, i) => k && !/^Dec 201[4-7]/.test(RT.periods[i]));
const RL = RT.periods.filter((_, i) => keepR[i]).map(p => (/^Mar/.test(p) ? 'FY' + p.slice(6, 8) : 'CY' + p.slice(6, 8)));
const RR = k => RT.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research. FY23 is the 15 months to Mar-2023 (year-end changed from December).' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const L = l => MOD.labels.indexOf(l);
const cfv = (row, p) => CF.rows[row][CF.periods.indexOf(p)];
const sch = (grp, row, p) => CFS[grp][row][p] || 0;
const ADANI = ['Mar 2023', 'Mar 2024', 'Mar 2025', 'Mar 2026'], HOLCIM = ['Dec 2019', 'Dec 2020', 'Dec 2021'];
const sumP = (ps, f) => ps.reduce((s, p) => s + f(p), 0);
const cash = {
  cfoH: sumP(HOLCIM, p => cfv('Cash from Operating Activity', p)), cxH: sumP(HOLCIM, p => -sch('Cash from Investing Activity', 'Fixed assets purchased', p)), dvH: sumP(HOLCIM, p => -sch('Cash from Financing Activity', 'Dividends paid', p)),
  cfoA: sumP(ADANI, p => cfv('Cash from Operating Activity', p)), cxA: sumP(ADANI, p => -sch('Cash from Investing Activity', 'Fixed assets purchased', p)), dvA: sumP(ADANI, p => -sch('Cash from Financing Activity', 'Dividends paid', p)),
  acqA: sumP(ADANI, p => -sch('Cash from Investing Activity', 'Acquisition of companies', p)),
  wcA: sumP(ADANI, p => sch('Cash from Operating Activity', 'Working capital changes', p)),
};
const bsv = (row, p) => BS.rows[row][BS.periods.indexOf(p)];
const BSP = ['Mar 2023', 'Mar 2024', 'Mar 2025', 'Mar 2026'];
const COCASH = CO.balanceSheet.coCash;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 88% since CY2020, EBITDA up 26%: ACC sells more cement than ever and earns less on each tonne',
  blocks: [
    { p: `ACC (consolidated) had revenue of ₹${n0(MOD.sales[L('Dec20')])} cr in CY2020 and ₹${n0(MOD.sales[L('FY26')])} cr in FY26, as volume rose from 25.5 MT to 43.9 MT: new grinding units, the Ametha plant, Asian Concretes (2.8 MTPA) and, increasingly, cement bought from Ambuja under the master supply agreement (MSA) and resold. EBITDA (Screener basis, before other income) went from ₹${n0(MOD.ebitda[L('Dec20')])} cr to ₹${n0(MOD.ebitda[L('FY26')])} cr, with a dip in the 15-month FY23 (fuel spike; ₹1,925 cr, ~₹1,540 cr a year) and a reported FY25 of ₹${n0(MOD.ebitda[L('FY25')])} cr that includes the ₹637 cr one-time Gagal excise refund (₹2,412 cr without it). Net profit rose from ₹${n0(MOD.pat[L('Dec20')])} cr to ₹${n0(MOD.pat[L('FY26')])} cr, but FY25-26 profit is flattered by interest on tax refunds, reversed interest liabilities (₹642 cr in FY25) and a ₹594 cr tax write-back (FY26): MOFSL's adjusted profit was ₹1,339 cr in FY25 and ₹1,292 cr in FY26 (standalone), against ₹1,867 cr in FY24.` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹2,400-3,100 cr a year except the FY23 fuel shock; our FY27-29E ₹2,290-3,380 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'Dec19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: FY24-26 lifted by interest, tax refunds and write-backs', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'Dec19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 17-19% under Holcim (CY20-21), 11% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'Dec19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.co },
      { type: 'column', title: 'Revenue follows volume, a growing part of it bought from Ambuja', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'Dec19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** on Screener\'s basis ACC earned ₹1,038 a tonne of EBITDA in CY2021, ₹868 in FY24, ₹618 in FY25 (without the refund), ₹674 in FY26 and ₹458 in Q1FY27. Part of the fall is the industry (fuel, flat prices), part is ACC\'s old plants, and part is the MSA: purchases of traded goods rose to ₹6,777 cr in FY26 (₹4,080 cr in FY25) and the group decides the transfer prices. We assume ₹540 / 680 / 720 a tonne for FY27-29E.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Since the takeover: ₹2,100 cr of operating cash in four years; the ₹7,500 cr cash pile went into plants, dividends and the parent\'s working capital',
  blocks: [
    { p: `Under Holcim (CY2019-CY2021) ACC generated ₹${n0(cash.cfoH)} cr of operating cash, spent ₹${n0(cash.cxH)} cr on capex and paid ₹${n0(cash.dvH)} cr of dividends, and built cash to ₹7,522 cr (Dec-2021). Under Adani (the 15-month FY23 to FY26) it generated only ₹${n0(cash.cfoA)} cr of operating cash, because working capital absorbed ₹${n0(-cash.wcA)} cr (₹4,659 cr in FY26 alone, mostly receivables and MSA advances to Ambuja); it spent ₹${n0(cash.cxA)} cr on capex and ₹${n0(cash.acqA)} cr on acquisitions (Asian Concretes) and paid ₹${n0(cash.dvA)} cr of dividends (incl. a ₹58 special-year payout for CY2021). Cash and deposits fell to ₹558 cr (Mar-26). Returns have fallen: ROCE ${RR('ROCE %').slice(-4).join('% / ')}% in FY23-FY26 (Screener), against 16-19% in CY2019-21.` },
    { pair: [
      { type: 'column', title: 'Operating cash: ₹2,200-2,800 cr a year under Holcim, negative in two of four Adani years', unit: '₹ crore', x: ['CY19', 'CY20', 'CY21', 'FY23 (15m)', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Cash from operations', values: [...HOLCIM, ...ADANI].map(p => cfv('Cash from Operating Activity', p)), fmt: 'num' }, { name: 'Capex', values: [...HOLCIM, ...ADANI].map(p => -sch('Cash from Investing Activity', 'Fixed assets purchased', p)), fmt: 'num' }], labels: 'none', source: 'Screener.in cash flow (consolidated)' },
      { type: 'line', title: 'ROCE: from 16-19% to 11% (FY26)', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'Holcim: CY19-21 (3 yrs)', 'Adani: FY23-FY26 (4¼ yrs)'], rows: [
      ['Cash from operations', n0(cash.cfoH), n0(cash.cfoA)],
      ['of which working-capital change', n0(sumP(HOLCIM, p => sch('Cash from Operating Activity', 'Working capital changes', p))), n0(cash.wcA)],
      ['Capex (fixed assets purchased)', n0(cash.cxH), n0(cash.cxA)],
      ['Acquisitions paid in cash', '–', n0(cash.acqA)],
      ['Dividends paid', n0(cash.dvH), n0(cash.dvA)],
      { hl: true, cells: ['**Left over**', `**${n0(cash.cfoH - cash.cxH - cash.dvH)}**`, `**${n0(cash.cfoA - cash.cxA - cash.acqA - cash.dvA)}**`] },
      ['Memo: receivable from Ambuja at year-end', '–', '₹269 cr (Mar-25) → ₹4,015 cr (Mar-26)'],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 note 48 (standalone related-party balances). The 15-month FY23 covers Jan-2022 to Mar-2023 (Holcim until mid-Sep-2022).' } },
    { callout: '**The capital question:** ACC used to be a cash machine that paid out half its profit. Since 2022 its capex has run at ₹1,400-2,100 cr a year, dividends at ₹7.50 a share (6-7% of profit), and its spare cash has moved to the parent: first through receivables and MSA advances (₹4,015 cr owed by Ambuja at Mar-26), then through 8% inter-corporate deposits approved by shareholders. For a minority holder that money is safe only as long as Ambuja is; after the merger the question disappears.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt, little cash, and ₹4,000 cr owed by the parent',
  blocks: [
    { p: `At Mar-2026 ACC (consolidated) had borrowings of ₹${n0(bsv('Borrowings', 'Mar 2026'))} cr (all leases), cash and bank balances of ₹558 cr and investments of ₹${n0(bsv('Investments', 'Mar 2026'))} cr: net cash of ~₹180 cr, down from ₹3,000-4,000 cr in FY23-25 (company figures incl. deposits and liquid funds). Cash was ₹375 cr at Jun-26 (Q1FY27 release). Trade receivables jumped to ₹3,842 cr (₹1,163 cr) and advances to suppliers incl. MSA advances to ₹3,020 cr (₹1,265 cr): the parent owed ACC ₹4,015 cr at Mar-26 (AR FY26 notes 13, 18, 48). Off the balance sheet: CCI matters of ₹2,440 cr (the 2016 cartel penalty of ₹1,148 cr plus ₹1,258 cr of interest if the appeal fails, stayed by NCLAT against a 10% deposit) and GST matters of ₹591 cr (AR FY26 note 43). Ratings: CRISIL and CARE AAA.` },
    { pair: [
      { type: 'column', title: 'Cash, deposits and liquid funds: ₹3,000-4,000 cr (FY23-25) to ₹558 cr (Mar-26)', unit: '₹ crore (company figure)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Cash and deposits', values: BSP.map(p => COCASH[p]), fmt: 'num' }], labels: 'all', source: 'AR FY24 and AR FY26 (cash, other bank balances, bank deposits in other financial assets, current investments)' },
      { type: 'line', title: 'Debtor days: 10-20 for years, 54 in FY26 (receivables from Ambuja)', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...BSP.map(p => n0(bsv('Equity Capital', p) + bsv('Reserves', p)))],
      ['Borrowings (leases)', ...BSP.map(p => n0(bsv('Borrowings', p)))],
      ['Cash, deposits and liquid funds (company)', ...BSP.map(p => n0(COCASH[p]))],
      ['Trade receivables', ...BSP.map(p => n0(BSS['Other Assets']['Trade receivables'][p]))],
      ['Fixed assets (net)', ...BSP.map(p => n0(bsv('Fixed Assets', p)))],
      ['Capital work in progress', ...BSP.map(p => n0(bsv('CWIP', p)))],
      ['Minorities (book)', ...BSP.map(p => n0(BSS['Other Liabilities']['Non controlling int'][p]))],
    ], source: SRC.co + ' AR FY24 note 16 and AR FY26 notes 13-18, 43, 48.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Ambuja 50.05%, the Adani family 6.64% directly, LIC 10.5%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions ~21%, foreign investors ~6%; promoter 56.69% throughout', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 2.4 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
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
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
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
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD, cash };

if (require.main === module) {
  const vr = require('./ACC.val').syncVal();
  if (vr.changed) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'ACC.research.js')) ? require('./ACC.research') : null;
  const report = {
    symbol: 'ACC', listing: 'NSE: ACC · BSE: 500410', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Cement & Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
