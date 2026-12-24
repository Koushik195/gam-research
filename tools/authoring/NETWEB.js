// Authoring source for the Netweb Technologies India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, standalone; Net Profit is attributable; FY26 EPS is
// restated to the post-QIP share count by NETWEB.patch.js). Part B (NETWEB.research.js + part2-4b, shared NETWEB.ctx.js /
// NETWEB.mult.js) adds the research chapters. NETWEB.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/NETWEB.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NETWEB', 'research');
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2020);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]).map(v => (v === '' ? null : +v));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NETWEB.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const gr = (l, p) => ((v('sales', l) / v('sales', p) - 1) * 100).toFixed(0);
const em = l => (v('ebitda', l) / v('sales', l) * 100).toFixed(1);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Seven years: revenue from ₹130 cr to ₹2,184 cr, a 13-16% EBITDA margin throughout, and a thinner gross margin as GPU servers took over',
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY19'))} cr in FY19 to ₹${n0(v('sales', 'FY26'))} cr in FY26, ${cagr(v('sales', 'FY19'), v('sales', 'FY26'), 7).toFixed(0)}% a year, and profit from ₹${n0(v('pat', 'FY19'))} cr to ₹${n0(v('pat', 'FY26'))} cr. Three phases. Until FY21 Netweb was a ₹130-160 cr server and cluster builder. FY22-23 (+${gr('FY22', 'FY21')}% and +${gr('FY23', 'FY22')}%) it scaled on supercomputers for research and government (National Supercomputing Mission) and on private-cloud systems for enterprises. FY24-26 (+${gr('FY24', 'FY23')}%, +${gr('FY25', 'FY24')}%, +${gr('FY26', 'FY25')}%) AI arrived: GPU servers went from 11% of revenue to 43%, and FY26 included ₹559 cr of the first two large "strategic" AI orders (IndiaAI Mission sovereign compute and a distributor order); without them FY26 grew ~41%. The EBITDA margin has stayed in a narrow band, ${em('FY22')}% (FY22), ${em('FY23')}% (FY23), then ${em('FY24')}%, ${em('FY25')}% and ${em('FY26')}%; underneath, the gross margin (revenue less materials) fell from ${v('grossMargin', 'FY23')}% to ${v('grossMargin', 'FY26')}% as more of each rupee became resold NVIDIA silicon, and staff and overheads shrank as a share of revenue to compensate.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹130 cr (FY19) to ₹2,184 cr (FY26); the strategic orders lift FY27E, then a flat year', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: 'Net profit: ₹3 cr to ₹206 cr in seven years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 13-16% since FY22; guided 13-14%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'line', title: 'Gross margin: 27% (FY23) to 21% (FY26) as GPU pass-through grew', unit: 'Revenue less materials (% of revenue)', x: 'A.labels', from: 'FY19', series: [{ name: 'Gross margin', ref: 'A.grossMargin', fmt: 'pct0' }], labels: 'all', min: 10, max: 30, source: 'Screener.in (material cost incl. purchases and inventory change)' },
    ] },
    { callout: '**Our view:** Netweb has compounded fast and profitably, but the shape of the business has changed. In FY23 it was a systems integrator earning ~27% gross margin on its own HPC and cloud designs; in FY26-27 most revenue is GPU servers where NVIDIA keeps most of the value. The EBITDA margin has held because revenue grew faster than costs, not because each order got richer. That is fine while revenue doubles; it is a risk in a flat year.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: little capex, a token dividend, and two equity raises (₹206 cr at the IPO, ₹1,200 cr in Aug-2026) to fund working capital',
  blocks: [
    { p: `Netweb assembles and tests systems in one Faridabad plant and spends little on fixed assets: capex was ₹${n0(sum('capex', 'FY22', 'FY26'))} cr over FY22-26 (${(sum('capex', 'FY22', 'FY26') / sum('sales', 'FY22', 'FY26') * 100).toFixed(1)}% of revenue), and management says capacity already supports ₹3,000 cr+ of revenue. Its capital goes into **working capital**: operating cash flow over FY22-26 was only ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr against cumulative profit of ₹${n0(sum('pat', 'FY22', 'FY26'))} cr, because inventory and receivables grew with revenue. The July-2023 IPO raised ₹206 cr of new money (the rest of the ₹631 cr was promoters' offer for sale); ₹128 cr went to working capital, ₹21 cr to an SMT line and ₹22.5 cr to repay debt. In August 2026 it raised ₹1,200 cr more through a QIP at ₹4,790 (4.4% dilution), again for working capital. Dividends are small: ₹2.50 a share for FY25 and ₹3 for FY26 (~8% of EPS). ROCE (Screener) was ${RR('ROCE %')[RL.indexOf('FY23')]}% in FY23, fell to ${RR('ROCE %')[RL.indexOf('FY25')]}% after the IPO cash arrived, and was ${RR('ROCE %').at(-1)}% in FY26.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex: profits are reinvested in inventory and receivables', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE: 64% in FY23, 32-38% since the IPO', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 70, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Net profit', ...Y5.map(l => n0(v('pat', l))), n0(sum('pat', 'FY22', 'FY26'))],
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      ['Equity raised (FY24: IPO fresh issue and pre-IPO placement, net)', '0', '0', '242', '0', '0', '242'],
      { hl: true, cells: ['**Cash from operations as % of profit**', ...Y5.map(l => `**${Math.round(v('cfo', l) / v('pat', l) * 100)}%**`), `**${Math.round(sum('cfo', 'FY22', 'FY26') / sum('pat', 'FY22', 'FY26') * 100)}%**`] },
      ['Cash and bank at year-end (Screener; incl. lien-marked deposits)', ...Y5.map(l => n0(v('cashAndInvestments', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet (standalone); AR FY26 note 49 (IPO Rs194.1 cr net, pre-IPO Rs47.9 cr net). The Aug-2026 QIP (Rs1,200 cr) falls in FY27.' } },
    { callout: '**The capital question:** a business that turned less than half of its profit (45%) into operating cash over five years, and has now sold equity twice to fund inventory and receivables, is not the cash compounder its ROE suggests. The test for FY27-28 is whether the ₹1,200 cr QIP is a one-time step-up for the AI orders or the first of several.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: customer advances made Mar-26 look cash-rich; three months later Netweb had net debt, then raised ₹1,200 cr',
  blocks: [
    { p: 'At Mar-2026 Netweb carried ₹805 cr of inventory (170 days of revenue on Screener\'s basis, up from 91), ₹670 cr of receivables and ₹761 cr of payables, plus ₹413 cr of advances from customers (₹2.5 cr a year earlier), almost all against the IndiaAI order. Borrowings rose from ₹1 cr to ₹272 cr of short-term working-capital loans (plus ₹11 cr of leases) "to fund the strategic orders". On the company\'s definition (free cash excludes deposits held as margin for guarantees and letters of credit) it still had ₹124 cr of net cash. By Jun-2026, as the advances were used up in deliveries, that had become **₹200 cr of net debt** (free cash ₹73 cr); the cash cycle was 96 days (receivables 78, inventory 110, payables 92), within the 90-110 days management guides. The ₹1,200 cr QIP followed in August. Interest cost tells the same story: ₹1 cr in Q1FY26, ₹11.5 cr in Q1FY27.' },
    { pair: [
      { type: 'line', title: 'Inventory days jumped to 170 in FY26 as GPUs were stocked for the strategic orders', unit: 'Days (Screener basis)', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Working capital (inventory + receivables − payables): ₹714 cr at Mar-26', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Inventory', ref: 'A.inventories', fmt: 'num' }, { name: 'Receivables', ref: 'A.receivables', fmt: 'num' }, { name: 'Payables', ref: 'A.payables', fmt: 'num' }], labels: 'none', source: 'Screener.in balance-sheet schedules' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Borrowings (incl. leases)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Cash and bank (incl. margin deposits)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cashAndInvestments.${ix(l)}|num}}`)],
      ['Inventories', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.inventories.${ix(l)}|num}}`)],
      ['Trade receivables', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
      ['Trade payables', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.payables.${ix(l)}|num}}`)],
      ['Advances from customers', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.customerAdvances.${ix(l)}|num}}`)],
    ], source: SRC.co + '. Company net cash (free cash less borrowings and leases): Rs162 cr Mar-25, Rs124 cr Mar-26; net debt Rs200 cr Jun-26 (Q1FY27 presentation).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Lodha family holds 67% after two block sales; retail has tripled, institutions are only ~15%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoters: 75.5% after listing, 67.0% by Mar-26 (block sales in Aug-2024 and Feb-2026)', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 80, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Institutions have not grown with the stock; the public share has nearly tripled', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./NETWEB.partA2').statements;

if (require.main === module) {
  // The initiation text and multiples are frozen at 30-Sep-2026. Once the model rolls to a results-update date the update is
  // written by tools/authoring/NETWEB.update-<Q>.js, and initiation.json / the derived multiples are left as published.
  if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('NETWEB: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen).'); process.exit(0); }
  require('./NETWEB.val').syncMultiples();
  const B = require('./NETWEB.research');
  const report = { symbol: 'NETWEB', listing: 'NSE: NETWEB · BSE: 543945', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — IT Hardware & AI Infrastructure',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
