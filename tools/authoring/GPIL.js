// Authoring source for the Godawari Power & Ispat initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; minorities ~Rs1 cr a year, so no
// patch). Part B (GPIL.research.js + part2-6, shared GPIL.ctx.js) adds the research chapters.
// GPIL.val.js first writes the derived EV/EBITDA and P/E multiples into assumptions.json.
// Usage: node tools/authoring/GPIL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GPIL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/GPIL.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('GPIL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'GPIL.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const at = (k, fy) => MOD[k][ix(fy)];
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY21', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')) };
const BUYBACK = 305 + 372;
const roce = RR('ROCE %');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `A peak in FY22, a plateau since: EBITDA ₹${n0(at('ebitda', 'FY22'))} cr (FY22) and ₹${n0(at('ebitda', 'FY26'))} cr (FY26); our FY29E ~₹2,400 cr needs BESS and the CRM`,
  blocks: [
    { p: `Revenue went from ₹${n0(at('sales', 'FY21'))} cr in FY21 to ₹${n0(at('sales', 'FY22'))} cr in FY22 on record steel and pellet prices, and has sat at ₹5,370-5,750 cr since. EBITDA peaked at ₹${n0(at('ebitda', 'FY22'))} cr (35% margin) in FY22 and has been ₹1,130-1,330 cr a year since (20-24%). Net profit: ₹${n0(at('pat', 'FY22'))} cr (FY22), ₹${n0(at('pat', 'FY24'))} cr (FY24), ₹${n0(at('pat', 'FY26'))} cr (FY26). Volumes did grow (pellets sold 16.3 lakh t in FY25, 18.8 lakh t in FY26), but pellet and steel prices fell, so the four flat years are a volume gain eaten by price. EBITDA here is Screener's (before other income); the company's FY26 figure (₹1,253 cr) classifies a few items differently.` },
    { pair: [
      { type: 'column', title: `EBITDA: ₹${n0(at('ebitda', 'FY22'))} cr at the FY22 peak, ~₹1,200-1,300 cr since; our FY28-29E add BESS and the CRM`, unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹1,467 cr in FY22, ~₹800-940 cr a year since', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 35% in FY22, 20-24% since; BESS and CRM dilute it to ~15% by FY29E', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: SRC.co },
      { type: 'column', title: 'Revenue: flat at ~₹5,400 cr for four years; BESS triples it by FY29E on our numbers', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** the core business is a good, captive-ore pellet and long-steel chain that earns ~₹1,200-1,300 cr in an ordinary year and ~₹1,700 cr when its ore is fully captive and pellets run full (our FY28E). The step-up in revenue after that is battery-storage assembly at 7% margins: it adds a lot of revenue and a little EBITDA.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Six years of strong cash: debt repaid, two buybacks, then ₹2,000 cr+ a year into new businesses',
  blocks: [
    { p: `Over FY21-FY23 GPIL generated ₹${n0(cash.cfo1)} cr of operating cash, spent ₹${n0(cash.cx1)} cr on fixed assets and paid ₹${n0(cash.dv1)} cr of dividends; the rest repaid debt (borrowings ₹1,697 cr at Mar-20, ₹${n0(at('borrowings', 'FY23'))} cr at Mar-23). In FY24-FY26 it generated ₹${n0(cash.cfo2)} cr, spent ₹${n0(cash.cx2)} cr on capex (pellet line, mine, solar), paid ₹${n0(cash.dv2)} cr of dividends and ₹${n0(BUYBACK)} cr on two buybacks (Apr-2023 at ₹100 and Jul-2024 at ₹280 a share, split-adjusted), and put ~₹255 cr into 49% of Jammu Pigments. ROCE was ${roce.slice(-5).join('% / ')}% in FY22-FY26 (Screener). Next: ~₹2,300 cr in FY27E, mostly BESS (₹925 cr still to spend) and the CRM (₹1,015 cr).` },
    { pair: [
      { type: 'column', title: 'Operating cash ~₹900-1,300 cr a year; capex rising to ₹1,089 cr in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 54% in the FY22 boom, 21-29% since', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: roce, fmt: 'pct0' }], labels: 'all', min: 0, max: 60, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      ['Buybacks (incl. tax)', '0', n0(BUYBACK), n0(BUYBACK)],
      { hl: true, cells: ['**Left over (debt repaid, investments, cash)**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2 - BUYBACK)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2 - BUYBACK)}**`] },
      ['Memo: borrowings at the end', `${n0(at('borrowings', 'FY23'))} (Mar-23)`, `${n0(at('borrowings', 'FY26'))} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated); AR FY25 and FY26 for the buybacks.' } },
    { callout: '**The capital question:** the old capital allocation was excellent: debt repaid, ore secured, cash returned. The new one is a set of bets outside the core (battery storage, cold-rolled steel, a pigments stake bought and partly sold back, a steel plant approved and shelved). None has earned anything yet. We give them value only at our own, below-guidance numbers.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net cash ₹1,093 cr at Mar-2026; FY27 capex turns it to modest net debt on our numbers',
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(at('borrowings', 'FY26'))} cr including leases (long-term ₹238 cr, the first BESS and CRM loans; short-term ₹189 cr), against ₹${n0(at('cash', 'FY26'))} cr of cash and bank deposits and ₹${n0(at('investments', 'FY26'))} cr of investments (mainly the Jammu Pigments stake): net cash ₹${n0(-at('netDebt', 'FY26'))} cr on our measure (company: ₹837 cr). CRISIL rates GPIL AA−/Stable. We forecast ~₹${n0(-X_FY27())} cr of net debt at Mar-27E: ₹2,300 cr of capex against ~₹900 cr of operating cash. Three items to know: ₹206 cr of loans to parties outside the group (AR FY26, CARO annexure); ₹41 cr of minority interests; and 5.6 cr of GPIL's own shares held by an employee trust and two subsidiaries (8.3% of the equity).` },
    { pair: [
      { type: 'column', title: 'Net debt: ₹1,697 cr of debt (Mar-20) became ₹1,093 cr of net cash (Mar-26)', unit: 'Net debt (₹ crore; negative = net cash)', x: 'A.labels', from: 'FY19', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings incl. leases less cash and investments.' },
      { type: 'line', title: 'Inventory days 90-130; receivables under 10 days', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (associates and treasury)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
    ], source: SRC.co + '; Q1FY27 presentation p.15, p.26; AR FY26 notes 14, 17.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Agrawal family and group 63%, institutions 9%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters 63%; foreign funds 6%, Indian funds rising to 3%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 1.5 lakh shareholders, up from 87,000 at end-2023', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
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
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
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

function X_FY27() { const F = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'GPIL.json'), 'utf8')).forecast.F; return F.treasury[0]; }

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./GPIL.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'GPIL.research.js')) ? require('./GPIL.research') : null;
  const report = {
    symbol: 'GPIL', listing: 'NSE: GPIL · BSE: 532734', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & Mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
