// Authoring source for the Sarda Energy & Minerals initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; SARDAEN.patch.js puts net profit on
// the after-minorities basis). Part B (SARDAEN.research.js + part2-6, shared SARDAEN.ctx.js) adds the research chapters.
// SARDAEN.val.js first writes the derived EV/EBITDA and P/E multiples into assumptions.json.
// Usage: node tools/authoring/SARDAEN.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SARDAEN', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/SARDAEN.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SARDAEN: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'SARDAEN.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const at = (k, fy) => MOD[k][ix(fy)];
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY24'), cfo2: sum('cfo', 'FY25', 'FY26'), cx1: sum('capex', 'FY21', 'FY24'), cx2: sum('capex', 'FY25', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY21', 'FY24')), dv2: Math.abs(sum('dividendsPaid', 'FY25', 'FY26')), cfi2: Math.abs(sum('cfi', 'FY25', 'FY26')) };
const roce = RR('ROCE %');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Two step-ups: the FY22 commodity boom, then SKS Power. EBITDA ₹${n0(at('ebitda', 'FY21'))} cr (FY21) → ₹${n0(at('ebitda', 'FY26'))} cr (FY26)`,
  blocks: [
    { p: `Revenue went from ₹${n0(at('sales', 'FY21'))} cr in FY21 to ₹${n0(at('sales', 'FY26'))} cr in FY26. The first jump (FY22: ₹${n0(at('sales', 'FY22'))} cr, EBITDA ₹${n0(at('ebitda', 'FY22'))} cr) came from record steel and ferro-alloy prices and the new Sikkim hydro plant; it faded as prices fell (EBITDA ₹${n0(at('ebitda', 'FY24'))} cr in FY24). The second came from buying SKS Power's 600 MW plant in Aug-2024: EBITDA ₹${n0(at('ebitda', 'FY25'))} cr in FY25 (seven months of the plant) and ₹${n0(at('ebitda', 'FY26'))} cr in FY26 (a full year), while steel and ferro-alloy profits were lower than in FY23. Net profit to owners: ₹${n0(at('pat', 'FY22'))} cr (FY22), ₹${n0(at('pat', 'FY24'))} cr (FY24), ₹${n0(at('pat', 'FY26'))} cr (FY26). All EBITDA here is on Screener's basis, before other income; the company's own figure (₹2,025 cr in FY26) includes ₹237 cr of other income.` },
    { pair: [
      { type: 'column', title: `EBITDA: ₹${n0(at('ebitda', 'FY22'))} cr at the FY22 peak, ₹${n0(at('ebitda', 'FY26'))} cr in FY26 with SKS; our FY27-29E ~₹2,000-2,100 cr`, unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit to owners: ₹1,106 cr in FY26; flat on our numbers once the one-off drops out', unit: 'Net profit after minorities (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 18-25% as a metals company outside FY22, 27-34% with power', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: SRC.co },
      { type: 'column', title: 'Revenue: ₹5,690 cr in FY26; we forecast 3% a year', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** FY26 is the first full year of the new company, and it had help: Q1FY26 power prices that management itself calls unusually good. FY27 has more help (₹163 cr of Sikkim arrears in Q1). Underneath, we see EBITDA of about ₹2,000-2,100 cr a year until the second 600 MW unit arrives in FY31: the existing plants are close to full use, and steel and alloy margins are at the low end of their range, not the bottom.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'One excellent deal behind it, ₹10,000 cr of projects ahead: ROCE 15-17%',
  blocks: [
    { p: `Over FY21-FY24 Sarda generated ₹${n0(cash.cfo1)} cr of operating cash, spent ₹${n0(cash.cx1)} cr on fixed assets and paid ₹${n0(cash.dv1)} cr of dividends, and so cut debt. In FY25-FY26 it generated ₹${n0(cash.cfo2)} cr and its investing outflow was ₹${n0(cash.cfi2)} cr, mainly the ₹1,784 cr paid for SKS Power (600 MW, about ₹3 cr a MW; the fair value of the assets was ₹1,732 cr above the price) and money placed in treasury investments. ROCE was ${roce.slice(-5).join('% / ')}% in FY22-FY26 (Screener): good in the boom, 15-17% since, on a capital base that the SKS fair-value gain enlarged. Next: ₹500-700 cr a year on hydro, mines, solar and pellets, plus a second 600 MW at Binjkot from FY28, with "₹10,000+ cr" of growth capex planned to FY30.` },
    { pair: [
      { type: 'column', title: 'Operating cash covers capex; FY26 operating cash ₹1,735 cr', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co + '. The SKS purchase sits in investing cash flow, outside capex.' },
      { type: 'line', title: 'ROCE: 29% in the FY22 boom, 15-17% in FY24-FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: roce, fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-24', 'FY25-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over (SKS purchase, investments, debt)**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: borrowings at the end', `${n0(at('borrowings', 'FY24'))} (Mar-24)`, `${n0(at('borrowings', 'FY26'))} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated); AR FY25 note 35 for the SKS price.' } },
    { callout: '**The capital question:** the SKS purchase was made at a fraction of replacement cost and paid back fast. The next 600 MW will be built at full cost, with no approved budget, clearance or power-sale contract on 30-Sep-2026, and commissioning in FY31. It can still be a good project (land, water, rail and coal are in place), but it will not earn what SKS earns on its purchase price. Dividends are 6-7% of profit; surplus cash is partly lent to the promoter holding company.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt-free at Jun-2026; ₹2,500 cr of liquidity, some of it in equities and promoter-group loans',
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(at('borrowings', 'FY26'))} cr including leases (company gross debt ₹2,595 cr; ₹2,486 cr at Jun-2026), against ₹${n0(at('cash', 'FY26'))} cr of cash and bank balances and ₹${n0(at('investments', 'FY26'))} cr of investments. On the company's definition net debt was ₹215 cr at Mar-2026 and the group was net debt-free (−₹22 cr) at Jun-2026, from about ₹1,460 cr at Mar-2025 on our measure (borrowings less cash and investments), after the SKS purchase. CRISIL rates it AA−/Positive. Three things to know: (1) of ₹1,515 cr of current investments, ₹297 cr is in listed shares and ₹928 cr in mutual funds, bonds and debentures; (2) ₹425 cr is lent, unsecured, to related parties (₹406 cr to the promoter holding company) and ₹83 cr to others: we do not count these loans as cash; (3) a deferred-tax liability of ₹391 cr has built up because tax is charged in the P&L but sheltered in cash by SKS's losses. Contingent liabilities are ₹323 cr (energy development cess ₹127 cr, income tax ₹70 cr).` },
    { pair: [
      { type: 'column', title: 'Net debt (after cash and investments): ₹1,461 cr after SKS, ₹123 cr a year later', unit: 'Net debt (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings incl. leases less cash and investments.' },
      { type: 'line', title: 'Inventory days ~100; payables are small', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (treasury and associates)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
    ], source: SRC.co + '; company debt from the Q1FY27 presentation (3-Aug-2026); AR FY26 notes 7, 11(a), 17, 39.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Sarda family 73%, institutions only 7%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters 73%; foreign and Indian funds ~3.5% each', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 91,000 shareholders, up from 42,000 at end-2023', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener nets exceptional items; forecasts add associates)' },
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
  require('./SARDAEN.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'SARDAEN.research.js')) ? require('./SARDAEN.research') : null;
  const report = {
    symbol: 'SARDAEN', listing: 'NSE: SARDAEN · BSE: 504614', date: '30 September 2026', rating: B?.rating || 'SELL', analysts: 'GAM Research — Metals & Mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
