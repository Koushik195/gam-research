// Authoring source for the Tata Steel initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; TATASTEEL.patch.js puts profit on
// the owners' basis). Part B (TATASTEEL.research.js + part2-6, shared TATASTEEL.ctx.js) adds the research chapters.
// TATASTEEL.val.js first writes the derived SOTP inputs into assumptions.json.
// Usage: node tools/authoring/TATASTEEL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'TATASTEEL', 'research');
// As-of guard (as in TCS.js): once the model moves past the initiation date (results updates), the initiation text stays frozen.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('TATASTEEL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'TATASTEEL.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY21', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')) };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue flat at ₹2.2-2.4 lakh cr for five years; EBITDA swung from ₹63,000 cr to ₹22,000 cr and back to ₹34,000 cr',
  blocks: [
    { p: `Consolidated revenue has barely moved since FY22 (₹${n0(MOD.sales[ix('FY22')])} cr then, ₹${n0(MOD.sales[ix('FY26')])} cr in FY26): India's volume growth (18.3 Mt delivered in FY22, 22.5 Mt in FY26) was offset by lower steel prices and a shrinking UK. EBITDA (Screener basis) went ₹${n0(MOD.ebitda[ix('FY22')])} cr at the FY22 peak → ₹${n0(MOD.ebitda[ix('FY23')])} cr → ₹${n0(MOD.ebitda[ix('FY24')])} cr → ₹${n0(MOD.ebitda[ix('FY25')])} cr → ₹${n0(MOD.ebitda[ix('FY26')])} cr. The swing came mostly from Europe: its EBITDA went from +₹12,164 cr (FY22) to −₹7,612 cr (FY24), while India stayed between ₹28,700 cr and ₹35,000 cr after FY22. Profit to owners was a loss of ₹${n0(-MOD.pat[ix('FY24')])} cr in FY24 (UK restructuring and impairment of ₹5,093 cr) and ₹${n0(MOD.pat[ix('FY26')])} cr in FY26.` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹63,500 cr at the FY22 peak, ₹22,000 cr in FY24; our FY27-29E ~₹41,000-42,000 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Profit to owners: a loss in FY24 on the UK restructuring', unit: 'Net profit, owners (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 26% at the peak, 10% in FY24, 15% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
      { type: 'column', title: 'Revenue: flat for five years', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** Tata Steel is two businesses in one set of accounts. India earns ₹14,000-15,700 a tonne in normal years (₹28,900 at the FY22 peak; ₹19,162 in Q1FY27) on ~22-25 Mt; Europe earns little or loses money on ~8-9 Mt. We forecast India at ₹17,000 / 15,500 / 15,000 a tonne in FY27-29E on 24.0 / 25.0 / 25.6 Mt, the Netherlands at ₹2,000-3,000 cr of EBITDA and the UK moving from −₹650 cr to breakeven.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Operating cash of ₹21,000-44,000 cr a year paid for capex, dividends and ₹40,000 cr of deleveraging after FY21',
  blocks: [
    { p: `Over FY24-FY26 Tata Steel generated ₹${n0(cash.cfo2)} cr of operating cash and spent ₹${n0(cash.cx2)} cr on capex and ₹${n0(cash.dv2)} cr on dividends; over FY21-FY23 ₹${n0(cash.cfo1)} cr, ₹${n0(cash.cx1)} cr and ₹${n0(cash.dv1)} cr (plus ₹12,100 cr for NINL in Jul-2022, outside these numbers). The next phase is bigger: ~₹20,000 cr in FY27 (guidance) and, on our numbers, ₹22,000 cr a year after that for NINL's 4.8 MTPA expansion (₹33,873 cr over 48 months from Aug-2026), the UK EAF (£1.25bn less the £500m grant), downstream lines and mines. A Netherlands decarbonisation project (with up to €2bn of Dutch state support under a non-binding letter of intent) and a Maharashtra greenfield plant would come on top. Returns follow the cycle: ROCE ${RR('ROCE %').slice(-5).join('% / ')}% in FY22-FY26 (Screener).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 31% at the FY22 peak, 7-9% in FY24-25', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: borrowings incl. leases at the end', `${n0(MOD.borrowings[ix('FY23')])} (Mar-23)`, `${n0(MOD.borrowings[ix('FY26')])} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated). Interest paid (₹6,000-7,500 cr a year), the NINL acquisition (₹12,100 cr) and UK restructuring cash come on top.' } },
    { callout: '**The capital question:** management promises to keep net debt within 2.5-3.0x EBITDA through the cycle while spending ₹20,000 cr+ a year. India projects (NINL, downstream) earn good returns on our numbers; the question is Europe, where the group keeps investing (UK EAF; possibly Dutch decarbonisation) in businesses that have earned little over the cycle.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt ~₹80,000-84,000 cr: 2.3x EBITDA, investment grade, but no longer falling',
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹${n0(MOD.borrowings[ix('FY26')])} cr including leases, against ₹${n0(MOD.cash[ix('FY26')])} cr of cash and bank balances and ₹${n0(MOD.investments[ix('FY26')])} cr of investments (equity-accounted ₹2,943 cr, quoted shares at market ₹1,899 cr, current investments, other). The company's net debt (borrowings less cash, current investments and hedge gains) was ₹80,144 cr (2.3x EBITDA), down from ₹82,430 cr a year earlier; it rose to ₹84,173 cr at Jun-2026 as working capital built up. Overseas debt is down to 18% of the total (50% in FY21) after onshoring; the remaining US$ bonds are due by FY28. Tata Steel is rated investment grade (Baa3 / BBB, stable, on the Q4FY26 presentation) and TSN is "effectively net debt free".` },
    { pair: [
      { type: 'column', title: `Net debt (after investments at book): ₹${n0(MOD.netDebt[ix('FY26')])} cr at Mar-26`, unit: 'Net debt (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings incl. leases less cash and all investments.' },
      { type: 'line', title: 'Inventory days ~171-215 (Screener basis); payables fund most of it', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
    ], source: SRC.co + '. Company net debt and ratings from the Q4FY26 and Q1FY27 presentations (15-May and 30-Jul-2026).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Tata Sons 31.8%, Indian institutions 26%, foreign funds 19%, ~52 lakh individuals',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions hold more than foreign funds', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 52 lakh shareholders, down from 58 lakh a year earlier', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY19–FY29E (consolidated; profit and EPS to owners)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener adds exceptional items)' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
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
      { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./TATASTEEL.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'TATASTEEL.research.js')) ? require('./TATASTEEL.research') : null;
  const report = {
    symbol: 'TATASTEEL', listing: 'NSE: TATASTEEL · BSE: 500470', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & Mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
