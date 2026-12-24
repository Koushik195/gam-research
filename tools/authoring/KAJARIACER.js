// Authoring source for the Kajaria Ceramics initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated, continuing operations). Part B
// (KAJARIACER.research.js + part2-6, shared KAJARIACER.ctx.js) adds the research chapters. KAJARIACER.val.js first syncs the
// revenue growth (business-line build), the FY27E payout (buyback + minority buyout) and the derived multiples into
// assumptions.json. KAJARIACER.patch.js puts profit on the attributable basis and EPS on the post-buyback share count.
// Usage: node tools/authoring/KAJARIACER.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'KAJARIACER', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/KAJARIACER.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('KAJARIACER: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'KAJARIACER.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2020 && +p.slice(4) <= 2026);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated, continuing operations), GAM Research' };
const ix = fy => MOD.labels.indexOf(fy);
const sumA = (k, from, to) => MOD[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cash = [['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => ({ cfo: sumA('cfo', a, z), capex: sumA('capex', a, z), div: Math.abs(sumA('dividendsPaid', a, z)) }));
const mi = (fy, k) => `{{A.${k}.${ix(fy)}|num}}`;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 12% a year since FY21; margins swung with gas from 13.5% to 18%',
  blocks: [
    { p: 'Kajaria\'s consolidated revenue rose from ₹2,781 cr in FY21 to ₹4,830 cr in FY26, about 12% a year, but almost all of it came in two years: FY22 (+33%, the post-Covid rebound) and FY23 (+18%, mostly price as gas costs were passed on). Since then revenue has grown 2-4% a year: tile volumes rose only 6% in FY25 and 3% in FY26 and realisations fell. Margins have followed the cost of gas more than anything the company did: the EBITDA margin was 18.5% in FY21, fell to 13.5% in FY23 when gas prices spiked, recovered to 15.8% in FY24, slipped to 13.7% in FY25 on soft demand and losses in bathware and the UK venture (plywood is shown separately as discontinued), and jumped to 18.0% in FY26 as fuel got cheaper, costs were cut and the three sales teams were merged. Q1FY27 was 19.6%. Reported profit rose from ₹308 cr to ₹485 cr; FY25 and FY26 carry one-offs (plywood exit, labour code, a fraud at Kerovit) that we strip out in the earnings-quality chapter.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹2,781 cr in FY21, ₹4,830 cr in FY26; flat-ish since FY23', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 13.5% in the FY23 gas spike, 18.0% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 20, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Profit attributable to owners: ₹294 cr in FY25, ₹485 cr in FY26', unit: 'Net profit (₹ crore), reported, after minorities', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROE: 19% in FY22, 11% in FY25, 17% in FY26', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.co },
    ] },
    { callout: '**Our view:** Kajaria is a good tile company in a slow market. The last five years show that its margin is set mainly by the gap between its own fuel cost and Morbi\'s, and its volume by housing and renovation demand. FY26-FY27 are favourable on both counts: Morbi\'s gas cost nearly doubled in 2026 while Kajaria\'s rose 10-30%. Our forecasts keep the margin at 18-18.5%, near guidance, but not above it.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Self-funded, cash-rich, and finally returning cash: a ₹297 cr buyback in July-2026',
  blocks: [
    { p: `Over FY21-FY26 Kajaria generated ₹${n0(cash[2].cfo)} cr of operating cash, spent ₹${n0(cash[2].capex)} cr on capex and paid ₹${n0(cash[2].div)} cr of dividends (Screener). Capex was ₹230-300 cr a year in FY22-FY24 (Srikalahasti second unit, Morbi subsidiaries, the Kerovit sanitaryware plant) and fell to ₹127 cr in FY26 as the company bought in more tiles from other makers instead of building. ROCE has stayed at 17-24% (Screener), well above the cost of capital, without debt. In FY27 capital allocation changed: a ₹296.7 cr buyback at ₹1,380 a share (settled 16-Jul-2026), ₹50 cr to buy WestBridge's 15% of the bathware subsidiary, and ~₹400 cr of capex for two new 10-11 MSM glazed vitrified tile (GVT) lines at Srikalahasti and Gailpur, the first big own-capacity addition since FY23.` },
    { pair: [
      { type: 'column', title: 'Capex well inside operating cash flow every year', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 24% in FY22, 17% in FY25, 23% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash[0].cfo), n0(cash[1].cfo), n0(cash[2].cfo)],
      ['Capex', n0(cash[0].capex), n0(cash[1].capex), n0(cash[2].capex)],
      ['Dividends paid', n0(cash[0].div), n0(cash[1].div), n0(cash[2].div)],
      { hl: true, cells: ['**Left over**', `**${n0(cash[0].cfo - cash[0].capex - cash[0].div)}**`, `**${n0(cash[1].cfo - cash[1].capex - cash[1].div)}**`, `**${n0(cash[2].cfo - cash[2].capex - cash[2].div)}**`] },
      ['Memo: FY27 buyback (Jul-2026)', '', '', '296.7'],
      ['Memo: FY27 purchase of 15% of Kajaria Bathware', '', '', '50'],
    ], source: 'Screener.in cash flow; post-buyback public announcement (17-Jul-2026); Q1FY27 investor update' } },
    { callout: '**The capital question:** cash built up for years (net cash ₹236 cr at Mar-2023, ₹793 cr at Mar-2026, ₹985 cr at Jun-2026 on the company\'s measure) because growth needed little capital. The buyback returns about a third of it, at ₹1,380, 12% above the 30-Sep-2026 price. New capacity now costs ~₹180-190 cr per 10 MSM and, by management\'s numbers, earns ₹400-450 cr of revenue a year at full use: about 2.3x asset turns, attractive if the volume comes.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash, lean working capital, nothing hidden',
  blocks: [
    { p: 'At Mar-2026 Kajaria held ₹755 cr of cash and bank balances, ₹169 cr of bank deposits maturing after a year (in other assets) and ₹39 cr of investments, against ₹130 cr of borrowings and ₹98 cr of lease liabilities: net cash of ₹793 cr on the company\'s measure, ₹734 cr after leases. Net cash reached ₹985 cr at Jun-2026, before ₹297 cr went out in the July buyback and ₹50 cr to WestBridge. Working capital improved through FY26: inventory days fell from 126 to 105 (Screener) and the company\'s working-capital cycle from 65 days at Jun-2025 to 46 days at Jun-2026, as unifying the sales channels let it carry less stock. Goodwill is small (₹32 cr, PL Capital).' },
    { pair: [
      { type: 'line', title: 'Inventory days 126 to 105 in FY26; receivables steady near 50', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Cash and bank: ₹443 cr at Mar-2021, ₹755 cr at Mar-2026', unit: 'Cash and bank balances (₹ crore; excludes ₹169 cr of long deposits at Mar-26)', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', mi('FY21', 'netWorth'), mi('FY24', 'netWorth'), mi('FY25', 'netWorth'), mi('FY26', 'netWorth')],
      ['Borrowings incl. leases', mi('FY21', 'borrowings'), mi('FY24', 'borrowings'), mi('FY25', 'borrowings'), mi('FY26', 'borrowings')],
      ['Cash and bank balances', mi('FY21', 'cash'), mi('FY24', 'cash'), mi('FY25', 'cash'), mi('FY26', 'cash')],
      ['Investments', mi('FY21', 'investments'), mi('FY24', 'investments'), mi('FY25', 'investments'), mi('FY26', 'investments')],
      ['Net fixed assets', mi('FY21', 'fixedAssets'), mi('FY24', 'fixedAssets'), mi('FY25', 'fixedAssets'), mi('FY26', 'fixedAssets')],
      ['Capital work in progress', mi('FY21', 'cwip'), mi('FY24', 'cwip'), mi('FY25', 'cwip'), mi('FY26', 'cwip')],
      ['Inventories', mi('FY21', 'inventories'), mi('FY24', 'inventories'), mi('FY25', 'inventories'), mi('FY26', 'inventories')],
      ['Trade receivables', mi('FY21', 'receivables'), mi('FY24', 'receivables'), mi('FY25', 'receivables'), mi('FY26', 'receivables')],
      ['Trade payables', mi('FY21', 'payables'), mi('FY24', 'payables'), mi('FY25', 'payables'), mi('FY26', 'payables')],
    ], source: SRC.co + '. Long-term bank deposits (₹168.6 cr at Mar-26) sit in other assets: AR FY26 consolidated note 9.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Kajaria family 48%; foreign funds have nearly halved their stake since 2024',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 19% to 12% since Mar-2024; DIIs steady at ~26-28%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 75,000 to 1.25 lakh (buyback record date in June)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const v = require('./KAJARIACER.val').sync();
  if (v.changed) console.log('assumptions changed: run node src/model.js KAJARIACER, then this script again');
  const B = fs.existsSync(path.join(__dirname, 'KAJARIACER.research.js')) ? require('./KAJARIACER.research') : null;
  const report = {
    symbol: 'KAJARIACER', listing: 'NSE: KAJARIACER · BSE: 500233', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
