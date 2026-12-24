// Authoring source for the PG Electroplast initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no minorities, all subsidiaries 100%).
// Part B (PGEL.research.js + part2-6, shared PGEL.ctx.js) adds the research chapters.
// PGEL.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/PGEL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'PGEL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/PGEL.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('PGEL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar 20(2[2-9])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 7.5 times since FY21; FY26 showed how much one bad summer costs',
  blocks: [
    { p: 'PG Electroplast\'s revenue grew from ₹703 cr in FY21 to ₹5,288 cr in FY26, about 50% a year, as it moved from plastic parts into making complete air conditioners and washing machines for brands. FY25 alone added 77% (room ACs +128%). Operating margin (EBITDA before other income) rose from 7.1% in FY21 to 9.9% in FY25, then fell to 7.3% in FY26 when the AC season collapsed, commodities and the rupee moved against it and a March LPG shortage stopped production. Net profit went from ₹12 cr (FY21) to ₹291 cr (FY25) and back to ₹194 cr (FY26). FY26 would have been weaker still without ₹135 cr of government incentives booked in revenue, ₹91 cr of them a Maharashtra state grant that covers investment made in FY22-FY25.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹703 cr in FY21, ₹5,288 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Operating margin: 9.9% in FY25, 7.3% in FY26', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 4, max: 11, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Incentives inside operating profit (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26'], rows: [
      ['Operating EBITDA (excl. other income)', '262', '484', '387'],
      ['Government incentives in revenue', '15+', '36', '135'],
      ['  of which white-goods PLI', '15', '30', '37.5'],
      ['  of which Maharashtra PSI-2019 (state SGST refund)', '–', '–', '91'],
      { hl: true, cells: ['**Operating EBITDA excluding incentives**', '~247', '~448', '~252'] },
      ['  margin', '~9.0%', '~9.2%', '~4.8%'],
    ], source: 'AR FY26 consolidated note 21 (incentives ₹134.9 cr FY26, ₹36.2 cr FY25; PLI ₹15 / 30 / 37.5 cr in FY24-26); Screener.in. FY24 incentives other than PLI not split in our sources.' } },
    { callout: '**Our view:** PG Electroplast is a volume business with thin, negotiated per-unit margins. Revenue follows AC seasons, outsourcing and commodity prices (passed through with a lag); profit follows utilisation, commodity timing and incentives. On FY26 reported EPS of ₹6.89 the stock traded at ~72x on 30-Sep-2026; even on our FY27E EPS it is ~51x.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capacity first, returns later: ₹2,000 cr of equity raised, ROE down to 7%',
  blocks: [
    { p: 'Growth has been funded by shareholders, not by cash flow. Over FY22-FY26 cash from operations was ₹148 cr in total while capex was ₹1,812 cr (Screener), so free cash flow was negative every year (−₹1,653 cr in total). The gap was closed by two QIPs (₹500 cr at ₹156 a share in Sep-2023, ₹1,500 cr at ₹699 in Dec-2024), ESOPs and borrowing. FY26 capex of ₹785 cr went mostly into land and buildings (₹~500 cr: a washing-machine campus in Greater Noida, a 50-acre refrigerator campus at Sri City, the compressor building at Supa, 72 acres at Kamargaon, a moulding campus at Salarpur). Management now wants to "sweat" these assets: FY27 capex ~₹400 cr and fixed-asset turns above 4x on gross block by FY29.' },
    { pair: [
      { type: 'column', title: 'Capex far above operating cash in every year since FY22', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener basis): 19% in FY24-25, 10% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** ROE was 15% in FY25 and 6.6% in FY26 on a net worth inflated by QIP cash; we forecast {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E, still below a ~13% cost of equity. The new plants (compressors, refrigerators, washing machines) must fill up for returns to recover. Dividends are token: ₹0.25 a share.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'From ₹678 cr net cash to ₹110 cr net debt in a year; inventory is the swing factor',
  blocks: [
    { p: 'At Mar-2025, after the QIP, PG Electroplast had ₹980 cr of cash and ₹302 cr of debt. A year later cash was ₹389 cr and debt ₹500 cr (net debt ₹110 cr): ₹785 cr went into capex and working capital ballooned as the AC season failed. Inventory rose to ₹1,601 cr (122 days of material cost; ~₹1,300 cr of it AC stock) and receivables to ₹1,184 cr as brands sat on unsold units. By Jun-2026 inventory was ₹1,278 cr, cash ₹491 cr and debt ₹417 cr (net cash ₹74 cr). Management says part of the stock is now strategic (compressors and copper tube ahead of import curbs). Contingent liabilities are small (₹17 cr), but capital commitments at PG Technoplast were ₹213 cr at Mar-2026.' },
    { pair: [
      { type: 'line', title: 'Working-capital days: inventory up to 134 days (Screener basis)', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Net worth: ₹193 cr in FY21, ₹3,049 cr in FY26 (two QIPs)', unit: 'Net worth (₹ crore)', x: 'A.labels', from: 'FY21', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}', '{{A.netWorth.7|num}}', '{{A.netWorth.8|num}}'],
      ['Borrowings incl. leases (Screener)', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}', '{{A.borrowings.7|num}}', '{{A.borrowings.8|num}}'],
      ['Cash and bank', '{{A.cash.5|num}}', '{{A.cash.6|num}}', '{{A.cash.7|num}}', '{{A.cash.8|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.8|num}}'],
      ['Capital work in progress', '{{A.cwip.5|num}}', '{{A.cwip.6|num}}', '{{A.cwip.7|num}}', '{{A.cwip.8|num}}'],
      ['Inventories', '{{A.inventories.5|num}}', '{{A.inventories.6|num}}', '{{A.inventories.7|num}}', '{{A.inventories.8|num}}'],
      ['Trade receivables', '{{A.receivables.5|num}}', '{{A.receivables.6|num}}', '{{A.receivables.7|num}}', '{{A.receivables.8|num}}'],
    ], source: SRC.co + '. Contingent liabilities: AR FY26 consolidated note 40.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 43.4%, Indian funds 23.9%, foreign funds under 10%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters sold and were diluted; Indian funds bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 18,000 (Dec-23) to 2.2 lakh (Jun-26)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 100 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 100 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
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
  require('./PGEL.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'PGEL.research.js')) ? require('./PGEL.research') : null;
  const report = {
    symbol: 'PGEL', listing: 'NSE: PGEL · BSE: 533581', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Durables',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
