// Authoring source for the Escorts Kubota (ESCORTS) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; continuing operations from FY24 as
// restated, railway equipment sold 1-Jun-2025). Part B (ESCORTS.research.js + part2-6, shared ESCORTS.ctx.js) adds the
// research chapters. ESCORTS.mult.js first writes the derived multiples into assumptions.json.
// Usage: node tools/authoring/ESCORTS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ESCORTS', 'research');
// As-of guard (TCS.js precedent): once a results update moves assumptions.asOf past the initiation, initiation.json stays as published.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ESCORTS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'ESCORTS.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo: sum('cfo', 'FY21', 'FY26'), cx: sum('capex', 'FY21', 'FY26'), dv: Math.abs(sum('dividendsPaid', 'FY21', 'FY26')) };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A cyclical: margin 16% (FY21), 9% (FY23), 13% (FY26); FY26 profit doubled only on the railway sale',
  blocks: [
    { p: 'Escorts Kubota\'s numbers move with the tractor cycle and with commodity costs. Consolidated revenue rose from ₹7,014 cr in FY21 to ₹11,540 cr in FY26 (10% a year; FY24 onward is restated for the Kubota joint ventures merged in from Apr-2023 and excludes the railway business). The EBITDA margin was 16.1% in FY21 (a Covid-year rural boom with cheap steel), fell to 9.1% in FY23 as steel prices rose and volumes stalled, and recovered to 11.4% in FY24-25 and 13.0% in FY26 on record volumes (1,33,670 tractors, +15.7%). Reported FY26 profit of ₹2,394 cr is not the run-rate: ₹1,004 cr was the after-tax gain on selling the railway division to Sona Comstar and ₹65 cr a land gain, less a ₹39 cr Labour Code charge. Before them, profit was ~₹1,364 cr (EPS ~₹124 on the company\'s share count) against ₹1,175 cr in FY25 (also before one-offs). Q1FY27: revenue +28%, margin 11.1% (commodity costs), profit +27% before one-offs.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹7.0K cr (FY21) to ₹11.5K cr (FY26); we model +9%, +9%, +10%', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 16.1% → 9.1% → 13.0%; we model 12.0-13.0%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 18, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Six years of the cycle (consolidated)', head: ['', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], rows: [
      ['Tractors sold', 'n.a.', '94,228', '1,03,290', '1,14,396*', '1,15,554', '1,33,670'],
      ['Revenue (₹ cr)', '{{A.sales.6|num}}', '{{A.sales.7|num}}', '{{A.sales.8|num}}', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}'],
      ['EBITDA margin', '{{A.ebitdaMargin.6|pct}}', '{{A.ebitdaMargin.7|pct}}', '{{A.ebitdaMargin.8|pct}}', '{{A.ebitdaMargin.9|pct}}', '{{A.ebitdaMargin.10|pct}}', '{{A.ebitdaMargin.11|pct}}'],
      ['Reported net profit (₹ cr)', '{{A.pat.6|num}}', '{{A.pat.7|num}}', '{{A.pat.8|num}}', '{{A.pat.9|num}}', '{{A.pat.10|num}}', '{{A.pat.11|num}}'],
      ['One-offs after tax (₹ cr)', '–', '–', '−53', '–', '+90', '+1,030'],
      ['EPS before one-offs (₹, company share count)', '92.2', '74.1', '63.7', '98.1', '106.9', '124.0'],
    ], source: 'Screener.in (consolidated); AR FY22-FY26 (EPS notes, exceptional items, discontinued operations). *FY24 restated incl. the Kubota-brand tractors of the merged JVs (95,858 before). One-offs: FY23 Tadano JV loss; FY25 tax one-offs; FY26 railway-sale and land gains less the Labour Code charge.' } },
    { callout: '**Our view:** FY26 was a top-of-cycle year (industry +23.5% to a record 11.6 lakh tractors, helped by a GST cut in Sep-2025). Escorts grew slower than the industry (+14.9% domestic) and lost share. We forecast from FY26 profit before one-offs, not from the reported ₹2,394 cr, and we do not assume FY26 margins are exceeded: {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Kubota\'s ₹1,873 cr is still mostly unspent; group ROE ~11-12% because a third of the market value is cash',
  blocks: [
    { p: `The tractor business needs little capital: capex was ₹126-317 cr a year in FY21-FY26 (2-3% of revenue) and the agri segment earns a 46% return on its own capital employed (FY26). Over FY21-FY26 cash from operations was ₹${n0(cash.cfo)} cr, capex ₹${n0(cash.cx)} cr and dividends ₹${n0(cash.dv)} cr. Kubota's preferential money (₹1,872.7 cr, Feb-2022) was raised "for expansion of the agri-machinery business"; ₹545 cr had been used by Mar-2026. The railway sale added ₹1,600 cr. Cash and investments therefore dominate the balance sheet, and group ROE was ~11-12% before one-offs in FY25-FY26 (Screener's 21% for FY26 includes the gains). Capex now rises: ₹850-900 cr in FY27 (₹450-500 cr for 154 acres at YEIDA, Uttar Pradesh), and ~₹2,000 cr in total for the greenfield plant over the next few years.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex', unit: '₹ crore', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Cash from operations', ref: 'fin.cfo', fmt: 'num' }, { name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener basis): 12-17% in FY22-FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** ~₹9,800 cr of net cash (~32% of the market value) earns ~6.5% before tax. The CFO says a buyback is "very limited" because the promoters already hold 68% and both Kubota and the Nanda family would have to agree; the FY26 special dividend (₹18) used part of the railway proceeds. Unless the greenfield plant or a larger payout absorbs it, cash keeps diluting ROE: we model {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash ~₹9,800 cr (~₹880 a share) and no real debt',
  blocks: [
    { p: 'At Mar-2026 the consolidated balance sheet held ₹8,281 cr of investments (target-maturity debt funds ₹1,617 cr, bonds ₹552 cr and current investments ₹6,113 cr), ₹178 cr of cash, ₹661 cr of bank balances and ₹740 cr of fixed deposits over 12 months; borrowings were ₹36 cr plus ₹126 cr of lease liabilities. Net cash was ~₹9,824 cr (~₹880 a share on 11.19 cr shares). Working capital is modest: inventories ₹1,472 cr and receivables ₹1,203 cr against trade payables ₹2,193 cr. Contingent liabilities: indirect-tax demands ₹486 cr, sales tax ₹84 cr, income tax ₹48 cr, other litigation ₹70 cr; guarantees ₹39 cr. The captive finance arm (EKFL) is small (loans ~₹96 cr at Mar-2026) but growing.' },
    { pair: [
      { type: 'line', title: 'Working-capital days (Screener)', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments: ₹3.3K cr (FY21) to ₹9.1K cr (FY26)', unit: '₹ crore (Screener: cash + investments)', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.7|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments', '{{A.investments.7|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Fixed deposits over 12 months (in other assets)', '–', '–', '201', '740'],
      ['Net fixed assets + CWIP', '{{A.fixedAssets.7|num}} + {{A.cwip.7|num}}', '{{A.fixedAssets.9|num}} + {{A.cwip.9|num}}', '{{A.fixedAssets.10|num}} + {{A.cwip.10|num}}', '{{A.fixedAssets.11|num}} + {{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.7|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade payables', '{{A.payables.7|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Fixed deposits: AR FY26 consolidated note 8(i) (Mar-22 and Mar-24 not read: –). Contingencies: note 33.' } },
    { callout: '**In the model:** the engine carries Screener cash and investments less borrowings (incl. leases) plus the ₹740 cr of long-dated deposits (₹9,698 cr at Mar-26) and adds free cash flow after dividends; other income is 6.4% on opening treasury plus ~₹5 cr of rent and sundry income.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Kubota 54.1%, the Nanda family 14.0%, Indian institutions 10.7%, foreign funds 6.4%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds up, Indian institutions down in 2026', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters (Kubota + Nanda family) steady at 68.04%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY19–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener: incl. exceptional items and discontinued operations)' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } }, { key: 'eps', name: 'EPS (₹, Screener basis)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional, discontinued)' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./ESCORTS.mult').syncMult();
  const B = fs.existsSync(path.join(__dirname, 'ESCORTS.research.js')) ? require('./ESCORTS.research') : null;
  const report = {
    symbol: 'ESCORTS', listing: 'NSE: ESCORTS · BSE: 500495', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Automobiles',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
