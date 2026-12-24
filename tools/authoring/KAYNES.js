// Authoring source for the Kaynes Technology India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Q2FY26 and Q1FY27 restored to the
// figures reported by 30-Sep-2026 via KAYNES.patch.js). Part B (KAYNES.research.js + part2-6, shared KAYNES.ctx.js) adds the
// research chapters. KAYNES.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/KAYNES.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'KAYNES', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/KAYNES.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('KAYNES: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar 20(2[1-9])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue 8.6 times FY21 in five years at a steady ~15% margin; profit growth has stalled since FY25',
  blocks: [
    { p: 'Kaynes grew revenue from ₹420 cr in FY21 to ₹3,626 cr in FY26, about 54% a year, helped by the November-2022 IPO, two QIPs (₹1,400 cr in December 2023, ₹1,600 cr in June 2025) and the Iskraemeco smart-meter acquisition (September 2024). Unlike most Indian EMS firms, the margin held: EBITDA before other income was 14-16% from FY23 to FY26, because Kaynes builds low-volume, high-reliability boards for industrial, railway, defence and aerospace clients rather than consumer volume. But profit growth has slowed sharply: FY26 net profit rose only 24% on 33% revenue growth, and ~₹100 cr of it was interest on QIP cash that is now being spent. In Q1FY27 revenue grew 40% and profit fell 24%.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹420 cr in FY21, ₹3,626 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 14-16% since FY23', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 18, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'From EBITDA to profit: why FY26 profit grew slower than sales (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27', 'Comment'], wide: [5], rows: [
      ['Revenue from operations', '2,722', '3,626', '673', '946', '+33% in FY26; +40% in Q1FY27'],
      ['EBITDA (excl. other income)', '411', '574', '113', '148', 'Margin 15.1% → 15.8% → 15.6% (Q1FY27)'],
      ['Other income', '107', '157', '27', '14', 'FY26: ₹100 cr bank interest on QIP cash; falling as cash goes into OSAT/PCB'],
      ['Depreciation and amortisation', '45', '107', '16', '37', 'New plants; amortisation of acquired order books (₹32 cr catch-up in Q4FY26, quarterly from FY27)'],
      ['Finance cost', '101', '117', '28', '37', 'Working-capital debt plus bills discounting'],
      ['Tax rate', '21%', '28%', '22%', '36%', 'Losses at OSAT/PCB start-ups and amortisation are not tax-deductible at group level'],
      { hl: true, cells: ['**Net profit**', '**293**', '**364**', '**75**', '**56**', '**FY26 +24%; Q1FY27 −24%**'] },
    ], source: 'Q1FY27 presentation p22-23 (7-Aug-2026); FY26 audited and Q1FY27 results; AR FY26 note 22 (other income)' } },
    { callout: '**Our view:** Kaynes is a better-margin EMS business than most of its listed peers, and revenue keeps compounding. But the jump from EBITDA to EPS is getting harder: depreciation, interest and a high tax rate absorb the growth while OSAT and PCB are being built, and the QIP interest that padded FY26 is going. We forecast EPS falling to ₹{{F.eps.0|n1}} in FY27E before recovering to ₹{{F.eps.2|n1}} in FY29E.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Three equity raises (₹3,600 cr), four years of negative cash flow, and returns that have fallen to 10%',
  blocks: [
    { p: 'Kaynes has raised equity three times since listing: the IPO (November 2022, at ₹587), a ₹1,400 cr QIP at ₹2,424 (December 2023) and a ₹1,600 cr QIP at ₹5,569.50 (June 2025). The money went into plants, the OSAT unit at Sanand (~₹700 cr spent), the bare-PCB plant in Chennai (~₹500 cr), three acquisitions (Iskraemeco, Sensonic, August Electronics) and working capital. Operating cash flow was negative in FY23, FY25 and FY26 (−₹600 cr in FY26, against management\'s "near neutral"), and capex rose from ₹58 cr (FY23) to ₹1,240 cr (FY26). The OSAT plant gets 70% capital subsidy (50% central, 20% Gujarat) on ₹2,615 cr of eligible capex; ₹170 cr had been received by July 2026.' },
    { pair: [
      { type: 'column', title: 'Operating cash flow negative in FY25-26; capex ₹1,240 cr in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener basis): 25% in FY22, 13% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** ROE fell from 16% in FY23 to 10% in FY26 as equity tripled. We forecast {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E, below the ~13.4% cost of equity until OSAT and PCB fill. Kaynes has never paid a dividend. Every rupee of growth has needed fresh equity or debt so far; the test of the next two years is whether the core EMS business, which management says generated ₹250 cr of operating cash in FY26, can carry the new businesses without a fourth raise.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Receivables ₹1,528 cr, 89% of them from smart metering; working capital 163 days',
  blocks: [
    { p: 'At March 2026 Kaynes had ₹913 cr of borrowings (including leases) against ₹799 cr of cash and bank balances and ₹257 cr of investments: roughly net cash of ₹140 cr on Screener\'s basis, or small net debt if part of the investments are not liquid. The problem is working capital. Trade receivables jumped from ₹575 cr to ₹1,528 cr in a year, of which ~₹1,365 cr sat in the smart-meter subsidiary (Gridcrest), where discoms pay as meters are installed and go live; another ~₹237 cr of metering contract assets sit in non-current assets. Bills discounted with banks (off the balance sheet) rose from ₹115 cr to ₹455 cr. By June 2026 total receivables were ₹1,925 cr (metering ₹1,311 cr) and the MD put debt at "around ₹800 crores". Capital advances for OSAT and PCB equipment were ₹428 cr and capital commitments ₹810 cr.' },
    { pair: [
      { type: 'line', title: 'Receivable days (Screener): 72 in FY24, 154 in FY26', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Net worth: ₹139 cr in FY21, ₹4,748 cr in FY26 (IPO and two QIPs)', unit: 'Net worth (₹ crore)', x: 'A.labels', from: 'FY21', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}', '{{A.netWorth.7|num}}', '{{A.netWorth.8|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}', '{{A.borrowings.7|num}}', '{{A.borrowings.8|num}}'],
      ['Cash and bank', '{{A.cash.5|num}}', '{{A.cash.6|num}}', '{{A.cash.7|num}}', '{{A.cash.8|num}}'],
      ['Investments', '{{A.investments.5|num}}', '{{A.investments.6|num}}', '{{A.investments.7|num}}', '{{A.investments.8|num}}'],
      ['Net fixed assets (incl. intangibles)', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.8|num}}'],
      ['Inventories', '{{A.inventories.5|num}}', '{{A.inventories.6|num}}', '{{A.inventories.7|num}}', '{{A.inventories.8|num}}'],
      ['Trade receivables', '{{A.receivables.5|num}}', '{{A.receivables.6|num}}', '{{A.receivables.7|num}}', '{{A.receivables.8|num}}'],
      ['Trade payables', '{{A.payables.5|num}}', '{{A.payables.6|num}}', '{{A.payables.7|num}}', '{{A.payables.8|num}}'],
    ], source: SRC.co + '. Bills discounted, guarantees and commitments: AR FY26 consolidated note 29; capital advances and contract assets: note 6.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: founder 53.4%; institutions sold from 34% to 18% in a year, retail doubled',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions left after Sep-2025; the founder held', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 0.97 lakh (Mar-24) to 4.49 lakh (Jun-26)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 40 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 100 } },
      { key: 'dep', name: 'Depreciation and amortisation', flag: { type: 'pct', th: 80 } },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 50 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./KAYNES.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'KAYNES.research.js')) ? require('./KAYNES.research') : null;
  const report = {
    symbol: 'KAYNES', listing: 'NSE: KAYNES · BSE: 543664', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Durables',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
