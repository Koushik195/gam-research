// Authoring source for the Gallantt Ispat initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; GALLANTT.patch.js starts history in
// FY22, the first merged year, and puts FY22 EPS on the post-merger share count). Part B (GALLANTT.research.js + part2-6,
// shared GALLANTT.ctx.js) adds the research chapters. GALLANTT.val.js first writes the derived multiples into assumptions.json.
// Usage: node tools/authoring/GALLANTT.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GALLANTT', 'research');
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'GALLANTT.json'), 'utf8')).annual;
const SRC = { co: 'Company filings, Screener.in (consolidated; merged company from FY22)' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const at = (k, fy) => MOD[k][ix(fy)];
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo: sum('cfo', 'FY22', 'FY26'), cx: sum('capex', 'FY22', 'FY26'), dv: Math.abs(sum('dividendsPaid', 'FY22', 'FY26')) };
const pct = (k, fy) => MOD[k][ix(fy)].toFixed(1);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `EBITDA more than doubled in three years, from ₹${n0(at('ebitda', 'FY23'))} cr (FY23) to ₹${n0(at('ebitda', 'FY26'))} cr (FY26), on margin, not volume`,
  blocks: [
    { p: `Since the merger, revenue has moved from ₹${n0(at('sales', 'FY22'))} cr (FY22) to ₹${n0(at('sales', 'FY23'))} cr (FY23) and then barely at all: ₹${n0(at('sales', 'FY24'))} / ${n0(at('sales', 'FY25'))} / ${n0(at('sales', 'FY26'))} cr in FY24-26 (+1.6% to +4% a year). The profit story is margin. Operating EBITDA was ${pct('ebitdaMargin', 'FY22')}% of revenue in FY22 and ${pct('ebitdaMargin', 'FY23')}% in FY23; it rose to ${pct('ebitdaMargin', 'FY24')}% in FY24 and ${pct('ebitdaMargin', 'FY25')}% / ${pct('ebitdaMargin', 'FY26')}% in FY25-26 after the Gorakhpur pellet plant started in 2023 (commercial operation planned from Jul-2023) and the company began making its own pellets instead of buying them. EBITDA went from ₹${n0(at('ebitda', 'FY23'))} cr to ₹${n0(at('ebitda', 'FY26'))} cr and net profit from ₹${n0(at('pat', 'FY23'))} cr to ₹${n0(at('pat', 'FY26'))} cr (EPS ₹${at('eps', 'FY23')} → ₹${at('eps', 'FY26')}). FY26 profit also had help below EBITDA: other income rose to ₹${n0(at('otherIncome', 'FY26'))} cr (interest on deposits and loans) and the tax rate fell to ~20%. EBITDA here is operating EBITDA (before other income); the company's headline EBITDA adds other income (₹776 cr in FY26).` },
    { pair: [
      { type: 'column', title: `EBITDA: ₹${n0(at('ebitda', 'FY23'))} cr in FY23, ₹${n0(at('ebitda', 'FY26'))} cr in FY26; our FY27-29E ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr`, unit: 'Operating EBITDA (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: ~10% before the pellet plant, ~16% since; we assume 15-17%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue: flat for three years; the expansion lifts FY28E', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹484 cr in FY26; FY27E lower on the monsoon quarter and depreciation', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** the FY24-25 step-up was real and came from integration (own pellets, own power), not from a lucky price. But it was a one-time step: margins have been flat at ~16% for two years, volume has hardly grown, and FY26 profit growth (+21%) owed a lot to other income and a low tax rate. The next leg needs the H2FY27 expansion and, later, the mines.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `Five years of self-funded capex: ₹${n0(cash.cx)} cr spent from ₹${n0(cash.cfo)} cr of operating cash; ROCE ~18-19%`,
  blocks: [
    { p: `Over FY22-FY26 Gallantt generated ₹${n0(cash.cfo)} cr of operating cash, spent ₹${n0(cash.cx)} cr on fixed assets and paid ₹${n0(cash.dv)} cr of dividends (promoters waive most of theirs). Net debt fell from ₹${n0(at('netDebt', 'FY23'))} cr (Mar-23) to ₹${n0(at('netDebt', 'FY26'))} cr (Mar-26) on the balance sheet, or about ₹280 cr of net cash if the ₹297 cr of inter-corporate deposits are counted. ROCE (Screener) was ${MOD.roce.join('% / ')}% in FY22-FY26. The new programme is a step up in size: ₹3,000 cr (steel ₹1,200 cr, iron-ore mines ₹1,500 cr, solar ₹300 cr), of which ₹775 cr was spent by 30-Jun-2026. At ~₹600 cr of operating cash a year, the remaining ~₹2,225 cr takes about four years of cash flow, before the 'medium-term plan' management will present with Q2FY27 results.` },
    { pair: [
      { type: 'column', title: 'Operating cash has covered capex since FY24', unit: '₹ crore', x: 'A.labels', from: 'FY22', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: 'Capex: ₹900 / 900 / 500 cr in FY27-29E, two to three times the past rate', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: `${SRC.co}; GAM estimates` },
    ] },
    { callout: '**The capital question:** half the programme goes into three iron-ore blocks that are still being explored and need forest and environmental clearances. Management calls the FY28 start "aggressive". If they work, they are the one real cost advantage Gallantt does not yet have (management: ~₹2,000 a tonne of EBITDA). If they slip, the company carries ₹1,500 cr of capital earning nothing, and the balance sheet moves to net debt anyway.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Near-zero net debt at Mar-2026; part of the cash is lent out; capex turns it to net debt',
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(at('borrowings', 'FY26'))} cr (all working capital; no term loans), against ₹${n0(at('cash', 'FY26'))} cr of cash and bank balances and ₹${n0(at('investments', 'FY26'))} cr of investments: net debt ₹${n0(at('netDebt', 'FY26'))} cr. Three things to know. (1) ₹297 cr sat in inter-corporate deposits (₹260 cr to Shalimar Corp. Ltd at 11.5%), which management calls treasury, repayable on demand. We count them as treasury, at book. (2) The cash included the ₹234 cr UP SGST reimbursement received around 1-Apr-2026 and parked in fixed deposits. (3) Working capital is rising: inventory ₹${n0(at('inventories', 'FY26'))} cr and receivables ₹${n0(at('receivables', 'FY26'))} cr at Mar-26 (debtor days 8 → 15); cash fell ~20% in Q1FY27 as receivables and inventory built (Q1 call). India Ratings rates it IND AA-/Stable (upgraded in FY26).` },
    { pair: [
      { type: 'column', title: 'Net debt (after cash and investments): from ₹525 cr (Mar-23) to ~zero', unit: 'Net debt (₹ crore; negative = net cash)', x: 'A.labels', from: 'FY22', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: `${SRC.co}. Borrowings less cash and investments (ICDs not netted).` },
      { type: 'line', title: 'Working-capital days rising: 45 (FY22) to 66 (FY26)', unit: 'Days', x: 'A.labels', series: [{ name: 'Working-capital days', ref: 'A.wcDays', fmt: 'num' }, { name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.1|num}}', '{{A.netWorth.2|num}}', '{{A.netWorth.3|num}}', '{{A.netWorth.4|num}}'],
      ['Borrowings (working capital)', '{{A.borrowings.1|num}}', '{{A.borrowings.2|num}}', '{{A.borrowings.3|num}}', '{{A.borrowings.4|num}}'],
      ['Cash and bank balances', '{{A.cash.1|num}}', '{{A.cash.2|num}}', '{{A.cash.3|num}}', '{{A.cash.4|num}}'],
      ['Investments', '{{A.investments.1|num}}', '{{A.investments.2|num}}', '{{A.investments.3|num}}', '{{A.investments.4|num}}'],
      ['Inter-corporate deposits', '–', '–', '–', '297'],
      ['Net fixed assets', '{{A.fixedAssets.1|num}}', '{{A.fixedAssets.2|num}}', '{{A.fixedAssets.3|num}}', '{{A.fixedAssets.4|num}}'],
      ['Capital work in progress', '{{A.cwip.1|num}}', '{{A.cwip.2|num}}', '{{A.cwip.3|num}}', '{{A.cwip.4|num}}'],
      ['Inventories', '{{A.inventories.1|num}}', '{{A.inventories.2|num}}', '{{A.inventories.3|num}}', '{{A.inventories.4|num}}'],
    ], source: `${SRC.co}; AR FY25 and FY26 (loans note and Annexure D)` } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 70%, institutions almost nil',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters 69-70%; foreign and Indian institutions together ~0.1%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders up from ~18,000 to ~30,000 as the stock ran', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY22–FY29E (consolidated; merged company from FY22)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'Operating EBITDA', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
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

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./GALLANTT.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'GALLANTT.research.js')) ? require('./GALLANTT.research') : null;
  const report = {
    symbol: 'GALLANTT', listing: 'NSE: GALLANTT · BSE: 532726', date: '30 September 2026', rating: B?.rating || 'SELL', analysts: 'GAM Research — Metals & Mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
