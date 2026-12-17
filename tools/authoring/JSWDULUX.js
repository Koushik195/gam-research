// Authoring source for the JSW Dulux (formerly Akzo Nobel India) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; per-share on the pre-split 4.554 cr shares
// via JSWDULUX.patch.js). Part B (JSWDULUX.research.js + part2-4, shared JSWDULUX.ctx.js) adds the research chapters.
// Usage: node tools/authoring/JSWDULUX.js
const fs = require('fs');
const path = require('path');
const { patchRaw } = require('./JSWDULUX.patch');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JSWDULUX', 'research');
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'JSWDULUX.json'), 'utf8'));
const SCR = patchRaw(JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'))).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const A = M.annual;
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
// Net profit before one-offs: Screener's profit before exceptional items to FY25; FY26 = GAM (before the slump-sale gain, other
// exceptional items and the ₹80.8 cr property gain; company "PAT excl. exceptionals" ₹382.3 cr less ₹68.4 cr after-tax property gain)
const patClean = A.patExExceptional.slice(0, -1).concat([314]);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A decade of slow growth, then a smaller company: FY26 revenue fell 12% after the powder-coatings sale',
  blocks: [
    { p: 'Under AkzoNobel, the company grew revenue from ₹2,640 cr in FY16 to ₹4,069 cr in FY25, about 5% a year, and net profit from ~₹184 cr to ₹429 cr (before exceptional items), helped by a margin that rose from 10% to 16%. FY26 is not comparable. AkzoNobel kept the powder-coatings business and the research centre, which were sold out of the listed company on 2-Jul-2025 for ₹2,143 cr; they had brought ₹451 cr of revenue in FY25. Reported revenue fell 11.6% to ₹3,599 cr; on the company\'s like-for-like basis (excluding the carved-out business) it fell 5.5%, from ₹3,618 cr to ₹3,418 cr, in a year of change of ownership, a long monsoon and heavy competition. Reported net profit was ₹1,974 cr because it includes the ₹1,892.5 cr gain on the sale; before that and other one-offs we estimate ₹314 cr (₹68.9 a share), 27% below FY25.' },
    { pair: [
      { type: 'column', title: 'Revenue: ~5% a year to FY25, then the carve-out', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit before one-offs: FY26 back to FY22 levels', unit: 'Net profit before exceptional items (₹ crore); FY26 also before the property gain', x: A.labels, series: [{ name: 'Net profit before one-offs', values: patClean, fmt: 'num' }], labels: 'all', source: 'Screener.in; FY26: annual report FY26 and GAM calculation (reported net profit ₹1,974 cr)' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 10% to 16%, then down to 14%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 5, max: 20, source: SRC.co },
      { type: 'column', title: 'Growth: a Covid dip, a price-led FY22-23, then flat', unit: 'Revenue growth, year on year (%)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue growth', ref: 'fin.salesGrowth', fmt: 'pct' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** the old Akzo Nobel India was a premium, low-growth, high-payout business: revenue grew ~5% a year, but margins rose and nearly all profit was paid out. The new owner wants the opposite: growth first. Volume rose 23% in Q4FY26 and 25% in Q1FY27, but the EBITDA margin fell to 11.9% in Q1FY27 as JSW spent on people, painters and dealers. FY26 like-for-like EBITDA was ₹474.5 cr (13.9% margin) against ₹546.1 cr (15.1%) in FY25.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'The carve-out paid for the brand and a special dividend; returns halved',
  blocks: [
    { p: 'For a decade the company spent little on plants (₹28-118 cr a year) and paid out most of its profit: ₹3,167 cr of dividends over FY16-26 against ₹2,883 cr of operating cash. FY26 reshaped the balance sheet. The company received ₹2,188 cr (net) for powder coatings and the research centre, paid ₹275 cr of tax on the gain, and paid AkzoNobel ₹1,152 cr for the Dulux and other decorative trademarks for India, Bangladesh, Bhutan and Nepal. Until then it had paid AkzoNobel a royalty (₹139.8 cr in FY25); the decorative royalty stopped from 1-Jul-2025, saving ₹60-65 cr a year (CFO); the industrial royalty continues. It also paid a special interim dividend of ₹156 a share (₹710 cr) in Sep-2025. The sale proceeds after tax covered the brand purchase and the special dividend almost exactly.' },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex (FY26 capex includes the ₹1,152 cr brand purchase)', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: from 42% to 23% as the brand came onto the balance sheet', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 50, source: 'Screener.in (FY26 includes the slump-sale gain)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', '890', '891', '1,781'],
      ['Capex (plant and equipment)', '−195', '−271', '−466'],
      ['Dividends paid (FY26 includes the ₹710 cr special)', '−747', '−1,690', '−2,437'],
      ['Sale of powder coatings and research centre, after tax (FY26)', '', '1,913', '1,913'],
      ['Purchase of the Dulux trademarks (FY26)', '', '−1,152', '−1,152'],
      ['Property sale, after tax (FY26)', '', '71', '71'],
      { hl: true, cells: ['**Left over**', '**−52**', '**−238**', '**−290**'] },
      ['Memo: cash and investments at the end', '{{A.cashAndInvestments.7|num}}', '{{A.cashAndInvestments.10|num}}', ''],
    ], source: 'Screener.in cash flow (consolidated); FY26 deal items from the annual report FY26 cash-flow statement' } },
    { callout: '**The capital question:** the ₹1,152 cr brand purchase replaced a ₹60-65 cr annual royalty, a pre-tax return of ~5.4% on the price paid, and it now sits in net worth. With it, ROE falls from ~32% (FY24-25) to {{F.roe.0|pct}} in FY27E and {{F.roe.2|pct}} in FY29E on our numbers, only just above our {{dcf.ke|pct}} cost of equity. JSW plans capex for capacity and localisation but has given no amount; we model {{F.capex.0|num}} / {{F.capex.1|num}} / {{F.capex.2|num}} cr (FY27-29E), all from cash. Utilisation is only 55-60% in decorative, so the first step is cross-manufacturing with JSW Paints, not new plants.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash of ~₹245 cr, no debt, and a brand on the balance sheet',
  blocks: [
    { p: 'At Mar-2026 the company had ₹324 cr of cash and bank balances, no borrowings and ₹79 cr of lease liabilities: net cash of ~₹245 cr, down from ₹600-700 cr in FY16-21 after years of high payouts and the FY26 transactions. ICRA assigned [ICRA]AA- (Stable) on 4-Sep-2026, citing the Dulux brand, the JSW parentage, no external debt and interest cover of 41x. Net worth rose to ₹2,452 cr, of which ₹1,152 cr is the decorative brand, carried as an intangible with an indefinite life (not amortised, tested for impairment each year). Working capital lengthened in FY26: trade payables fell ₹182 cr and the cash conversion cycle moved from −3 days to 29 days, so cash from operations was only ₹93 cr. Management says decorative inventory is only ~60 days against 110-120 days in the industry (Q1FY27 call).' },
    { pair: [
      { type: 'line', title: 'Working-capital days: payables shrank in FY26', unit: 'Days (of revenue)', x: RL, series: [{ name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Receivable days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Payable days', values: SCR.rows['Days Payable'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments: paid out over the years', unit: 'Cash and investments (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (Mar-26 includes the ₹1,152 cr brand)', '{{A.netWorth.6|num}}', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}'],
      ['Borrowings (leases only)', '{{A.borrowings.6|num}}', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}'],
      ['Cash and investments', '{{A.cashAndInvestments.6|num}}', '{{A.cashAndInvestments.8|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}'],
      ['Net fixed assets (incl. intangibles)', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}'],
      ['Capital work in progress', '{{A.cwip.6|num}}', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}'],
      ['Inventories', '{{A.inventories.6|num}}', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}'],
      ['Trade receivables', '{{A.receivables.6|num}}', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}'],
      ['Trade payables', '{{A.payables.6|num}}', '{{A.payables.8|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}'],
    ], source: SRC.co } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: JSW Paints 61.2%; Indian funds took most of AkzoNobel\'s 13.56% market sale',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions bought when AkzoNobel sold', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter: AkzoNobel 74.76%, then JSW Paints 61.2%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY16–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 12 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (FY26 incl. exceptional gain)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (reported)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹, pre-split shares)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (FY26 incl. brand purchase)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD, patClean };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'JSWDULUX.research.js')) ? require('./JSWDULUX.research') : null;
  const report = {
    symbol: 'JSWDULUX', listing: 'NSE: JSWDULUX · BSE: 500710', date: '30 September 2026', rating: B?.rating || 'SELL', analysts: 'GAM Research — Consumer & Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
