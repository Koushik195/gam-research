// Authoring source for the Shyam Metalics and Energy initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; SHYAMMETL.patch.js puts net profit on
// the after-minorities basis). Part B (SHYAMMETL.research.js + part2-6, shared SHYAMMETL.ctx.js) adds the research chapters.
// SHYAMMETL.val.js first writes the derived EV/EBITDA and P/E multiples into assumptions.json.
// Usage: node tools/authoring/SHYAMMETL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SHYAMMETL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update is written by
// tools/authoring/SHYAMMETL.update-<Q>.js instead; initiation.json and the derived multiples are left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SHYAMMETL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'SHYAMMETL.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && p.slice(4, 8) >= '2018' && `${p.slice(4, 8)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated from FY18), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const at = (k, fy) => MOD[k][ix(fy)];
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY21', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')) };
const roce = RR('ROCE %');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue tripled since FY21; EBITDA fell after the FY22 peak and has climbed back slowly: ₹${n0(at('ebitda', 'FY22'))} cr (FY22) → ₹${n0(at('ebitda', 'FY26'))} cr (FY26)`,
  blocks: [
    { p: `Revenue went from ₹${n0(at('sales', 'FY21'))} cr in FY21 to ₹${n0(at('sales', 'FY26'))} cr in FY26, mostly on volume: the company sold 33.4 lakh tonnes in FY23 and 49.5 lakh tonnes in FY26. Profit did not follow. FY22 was a commodity boom: EBITDA ₹${n0(at('ebitda', 'FY22'))} cr at a ${MOD.ebitdaMargin[ix('FY22')].toFixed(0)}% margin. Margins then halved to ~12% and stayed there for three years (EBITDA ₹${n0(at('ebitda', 'FY23'))} / ${n0(at('ebitda', 'FY24'))} / ${n0(at('ebitda', 'FY25'))} cr in FY23-25) as steel and alloy prices fell. FY26 brought ₹${n0(at('ebitda', 'FY26'))} cr (12.6%) and Q1FY27 ₹765 cr (14.0%). Net profit to owners: ₹${n0(at('pat', 'FY22'))} cr (FY22), ₹${n0(at('pat', 'FY25'))} cr (FY25), ₹${n0(at('pat', 'FY26'))} cr (FY26): still below the FY22 peak, because depreciation and interest have grown with the asset base. EBITDA here is operating EBITDA (before other income); the company's headline EBITDA adds other income (₹204 cr in FY26).` },
    { pair: [
      { type: 'column', title: `EBITDA: ₹${n0(at('ebitda', 'FY22'))} cr at the FY22 peak, ₹${n0(at('ebitda', 'FY26'))} cr in FY26; our FY27-29E ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr`, unit: 'Operating EBITDA (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit to owners: FY26 still below FY22', unit: 'Net profit after minorities (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 25% in the FY22 boom, ~12% since; we assume 13-13.5%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
      { type: 'column', title: 'Revenue: ₹18,552 cr in FY26; volume-led growth', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** this is a volume compounder in a price-taking business. The new capacity is real and mostly funded, and FY27 will be a strong year (management: EBITDA growth of 20-30%). But margins depend on steel and alloy prices it does not set, and every rupee of growth so far has needed a rupee of capex.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capex has absorbed all the operating cash for five years; ROCE fell from 44% (FY22) to 11-13%',
  blocks: [
    { p: `Over FY21-FY23 Shyam generated ₹${n0(cash.cfo1)} cr of operating cash, spent ₹${n0(cash.cx1)} cr on fixed assets and paid ₹${n0(cash.dv1)} cr of dividends; the IPO (₹657 cr fresh issue, Jun-2021) repaid debt. Over FY24-FY26 it generated ₹${n0(cash.cfo2)} cr, spent ₹${n0(cash.cx2)} cr and paid ₹${n0(cash.dv2)} cr; the Jan-2024 QIP (₹1,385 cr) filled the gap. Free cash flow was negative in FY23-FY26 (Screener). Since listing the company has spent ₹9,205 cr of an ₹18,785 cr programme and capitalised ₹6,286 cr (Q1FY27 presentation). ROCE (Screener) was ${roce.slice(-5).join('% / ')}% in FY22-FY26: the new assets have not yet lifted returns. The plan says ROCE ~22% by FY31.` },
    { pair: [
      { type: 'column', title: 'Capex has matched or beaten operating cash since FY23', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 44% in the FY22 boom, 11-13% in FY24-FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: roce, fmt: 'pct0' }], labels: 'all', min: 0, max: 50, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over (before equity raised)**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Equity raised', '657 (IPO, Jun-2021)', '1,385 (QIP, Jan-2024)', '2,042'],
      ['Memo: borrowings at the end', `${n0(at('borrowings', 'FY23'))} (Mar-23)`, `${n0(at('borrowings', 'FY26'))} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated); IPO and QIP documents as cited in the history chapter.' } },
    { callout: '**The capital question:** ₹9,580 cr is still to be spent (₹2,900 cr in FY27, ₹3,000 cr in FY28). The biggest single item, a ₹5,400 cr hot strip mill, takes Shyam into flat carbon steel, where JSW, Tata and AM/NS dominate. The stainless flat project goes head to head with Jindal Stainless. These may well earn the planned returns, but the track record that justifies trust was built in long products and intermediates, not in these.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net cash at Mar-2026, funded partly by suppliers; capex turns it to modest net debt in FY28E',
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(at('borrowings', 'FY26'))} cr including leases (company gross debt ₹957 cr), against ₹${n0(at('cash', 'FY26'))} cr of cash and ₹${n0(at('investments', 'FY26'))} cr of investments: net cash ₹${n0(-at('netDebt', 'FY26'))} cr on the balance sheet, ₹378 cr on the company's narrower definition (liquid investments only). CRISIL rates it AA+/Stable. Three things to know: (1) inventory rose to ₹${n0(at('inventories', 'FY26'))} cr (123 days) while trade payables rose to ₹4,865 cr (~130 days, management: "most raw materials are on credit"), so suppliers fund the working capital; (2) investments include ₹303 cr of shares in two promoter-group companies and ₹152 cr of bonds and AIF units provisionally attached by the Enforcement Directorate; (3) minorities of ₹834 cr (Ramsarup's 40% outside holders) sit outside equity. Contingent liabilities include ₹323 cr of bills discounted with banks and ₹227 cr of bank guarantees.` },
    { pair: [
      { type: 'column', title: 'Net debt (after cash and investments): net cash since FY22', unit: 'Net debt (₹ crore; negative = net cash)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings incl. leases less cash and investments.' },
      { type: 'line', title: 'Inventory days 123 and payable days 133 at Mar-26: suppliers fund the stock', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (treasury, strategic, associates)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Minorities (book)', '386', '671', '725', '834'],
    ], source: SRC.co + '; company debt from the Q1FY27 presentation (20-Jul-2026); AR FY24-FY26.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Agarwal family 74.6%, institutions ~17%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters 74.6% since the QIP; Indian funds up to 13.75%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 100,000 shareholders, down from 124,000 at end-2023', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated from FY18; FY15-17 standalone)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'Operating EBITDA', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true, flag: { type: 'pct', th: 40 } },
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
  require('./SHYAMMETL.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'SHYAMMETL.research.js')) ? require('./SHYAMMETL.research') : null;
  const report = {
    symbol: 'SHYAMMETL', listing: 'NSE: SHYAMMETL · BSE: 543299', date: '30 September 2026', rating: B?.rating || 'SELL', analysts: 'GAM Research — Metals & Mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
