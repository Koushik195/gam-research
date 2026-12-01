// Authoring source for the NALCO (National Aluminium) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no patch needed: there are no
// minorities, so Net Profit = profit for EPS and the engine's share count is the actual 183.66 crore). Part B
// (NATIONALUM.research.js + part2-6, shared NATIONALUM.ctx.js) adds the research chapters. NATIONALUM.val.js first syncs the
// build-implied revenue and margin paths and the derived multiples into assumptions.json.
// Usage: node tools/authoring/NATIONALUM.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'NATIONALUM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'NATIONALUM.json'), 'utf8'));
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(1[6-9]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const cfo = sum('cfo', 'FY21', 'FY26'), capex = sum('capex', 'FY21', 'FY26'), divs = sum('dividendsPaid', 'FY21', 'FY26');
const tre = i => (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Earnings follow two prices: EBITDA ₹4,516 cr in FY22, ₹2,340 cr in FY23, ₹7,928 cr in FY26',
  blocks: [
    { p: 'NALCO sells two things whose prices it does not set: aluminium (priced off the LME) and alumina (sold in spot tenders, mostly for export). Volumes barely move: metal sales have been 0.42-0.47 Mt and alumina sales 1.1-1.45 Mt a year since FY21. So profit is a function of price. FY22 (LME $2,769) gave EBITDA of ₹4,516 cr; FY23-24 (LME $2,490 then $2,202, costs up after the energy shock) only ₹2,340 cr and ₹2,801 cr; FY25 brought an alumina spike ($595/t FOB) and ₹7,508 cr; FY26 a higher LME ($2,767) that more than offset the alumina fall ($376) and record volumes: ₹7,928 cr, a 44% margin, net profit ₹5,797 cr (EPS ₹31.6). Q1FY27, at an LME of ~$3,577 after the Gulf war, was the best quarter ever: EBITDA ₹2,708 cr, margin 51%.' },
    { pair: [
      { type: 'column', title: 'EBITDA: three times the FY21-24 level in FY25-26', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹5,797 cr in FY26, a record', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY24 includes a ₹427 cr exceptional gain (AR FY24).' },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue: ₹17,843 cr in FY26, up only 6% despite record volumes', unit: 'Revenue from operations (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 6% in FY20, 44-45% in FY25-26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct0' }], labels: 'all', min: 0, source: SRC.co + '. NALCO\'s own "EBITDA" includes other income and is higher (₹8,613 cr in FY26).' },
    ] },
    { callout: '**Our view:** NALCO\'s volumes are fixed by capacity (0.46 Mtpa smelter, 2.1 Mtpa refinery, both run above rating) until the 5th alumina stream (FY27-28) and the new smelter (end-2030). Its costs are among the lowest in the world for bauxite and alumina, so it stays profitable at the bottom of the cycle. But FY25-Q1FY27 earnings were made by prices (alumina in FY25, the LME in FY26-27), not by the business changing. The question for the valuation is what a normal year looks like.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `A cash machine about to become a builder: ₹${n0(cfo)} cr of operating cash in FY21-26; ~₹24,000 cr of expansion ahead`,
  blocks: [
    { p: `Over FY21-26 NALCO generated ₹${n0(cfo)} cr of operating cash (Screener basis), spent ₹${n0(capex)} cr on fixed assets (mostly the ₹5,600 cr 5th alumina stream and mine development) and paid ₹${n0(divs)} cr of dividends, about half to the Government; it also bought back shares in FY21. Cash and bank balances rose to ₹8,408 cr at Mar-2026 and "₹10,500+ cr" at Jun-2026, with no debt. The next five years are different: management plans ~₹24,000 cr for a 0.5 Mtpa smelter (₹17,000-18,000 cr) and its share of a 1,080 MW power plant with NLC India (~₹6,000 cr, mostly JV debt it guarantees), with capex rising from ₹1,500-1,800 cr in FY27 to ₹2,500 cr in FY28 and ₹4,000-7,000 cr a year in FY29-31.` },
    { pair: [
      { type: 'column', title: 'Operating cash flow vs capex: cash piled up in FY25-26', unit: '₹ crore', x: 'A.labels', from: 'FY16', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: from 2% (FY20) to 40-44% (FY25-26)', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, Screener cash-flow basis)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(sum('cfo', 'FY21', 'FY23')), n0(sum('cfo', 'FY24', 'FY26')), n0(cfo)],
      ['Capex (fixed assets purchased)', n0(sum('capex', 'FY21', 'FY23')), n0(sum('capex', 'FY24', 'FY26')), n0(capex)],
      ['Dividends paid', n0(sum('dividendsPaid', 'FY21', 'FY23')), n0(sum('dividendsPaid', 'FY24', 'FY26')), n0(divs)],
      { hl: true, cells: ['**Left over**', `**${n0(sum('cfo', 'FY21', 'FY23') - sum('capex', 'FY21', 'FY23') - sum('dividendsPaid', 'FY21', 'FY23'))}**`, `**${n0(sum('cfo', 'FY24', 'FY26') - sum('capex', 'FY24', 'FY26') - sum('dividendsPaid', 'FY24', 'FY26'))}**`, `**${n0(cfo - capex - divs)}**`] },
      ['Memo: company capex', '', 'FY25 ₹1,397 cr; FY26 ₹2,068 cr', ''],
      ['Memo: guided capex', '', 'FY27 ₹1,500-1,800 cr; FY28 ~₹2,500 cr; FY29-31 ₹4,000-7,000 cr a year', ''],
    ], source: 'Screener.in cash flow (consolidated); Sep-2026 investor deck p10; Q1FY27 call (3-Aug-2026)' } },
    { callout: '**The capital question:** the 5th stream is a sensible, low-cost addition to the part of the chain where NALCO is world-class. The smelter is a ₹24,000 cr bet, decided near a price peak, that will absorb most of the cash pile by FY31 and earn nothing before then. We count the capex and value none of the smelter\'s future profit; the DCF shows what it is worth at our assumptions.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `No debt and ₹${n0(tre(ix('FY26')))} cr of net cash at Mar-2026 (~₹${Math.round(tre(ix('FY26')) / M.forecast.F.shares)} a share)`,
  blocks: [
    { p: 'At Mar-2026 NALCO (consolidated) held ₹8,408 cr of cash and bank deposits (₹8,254 cr of term deposits) and ₹533 cr of investments (mainly its JV stakes: GNAL caustic soda 40%, KABIL 40%, Angul Aluminium Park 49%), against ₹60 cr of lease liabilities. Capital work in progress was ₹6,395 cr, most of it the 5th alumina stream that starts up in H2FY27. Receivables are tiny (exports are paid against letters of credit or in advance) and inventories (₹1,835 cr) are about five weeks of sales. The balance sheet is a strength; the question is only how fast the expansion spends it.' },
    { pair: [
      { type: 'column', title: 'Net cash: ₹2,200-4,000 cr in FY21-24, ₹8,881 cr at Mar-26', unit: 'Cash + investments − borrowings (₹ crore)', x: 'A.labels', from: 'FY16', series: [{ name: 'Net cash', values: A.labels.map((_, i) => Math.round(tre(i))), fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Capital work in progress: ₹6,395 cr, mostly the 5th stream', unit: 'CWIP (₹ crore)', x: 'A.labels', from: 'FY16', series: [{ name: 'CWIP', ref: 'A.cwip', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (leases)', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.7|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (JVs, other)', '{{A.investments.7|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.7|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.7|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Other liabilities (payables, provisions)', '{{A.otherLiab.7|num}}', '{{A.otherLiab.9|num}}', '{{A.otherLiab.10|num}}', '{{A.otherLiab.11|num}}'],
    ], source: SRC.co + '; AR FY26 note 16 (cash and bank balances).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Government 51.28%; foreign funds up from 9% to 22% in two years',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds bought the rally; domestic institutions sold', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government: 51.28%, close to the 51% floor for a PSU', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter (Government)', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 40 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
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
  const VAL = require('./NATIONALUM.val'); if (VAL.syncPaths()) console.log('paths changed: rebuild the model first'); VAL.syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'NATIONALUM.research.js')) ? require('./NATIONALUM.research') : null;
  const report = {
    symbol: 'NATIONALUM', listing: 'NSE: NATIONALUM · BSE: 532234', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
