// Authoring source for the Aegis Logistics initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit attributable to Aegis
// shareholders via AEGISLOG.patch.js). Part B (AEGISLOG.research.js + part2-6, shared AEGISLOG.ctx.js) adds the research
// chapters. AEGISLOG.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/AEGISLOG.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'AEGISLOG', 'research');
// As-of guard (TCS pattern): after a results update moves assumptions.asOf, this script must not rewrite the 30-Sep-2026
// initiation text or re-derive the multiples (tools/publish.js runs it on every publish).
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('AEGISLOG: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'AEGISLOG.json'), 'utf8'));
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(1[89]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; net profit attributable to Aegis shareholders), GAM Research' };
const cfo = sum('cfo', 'FY21', 'FY26'), capex = sum('capex', 'FY21', 'FY26'), divs = sum('dividendsPaid', 'FY21', 'FY26');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'EBITDA up 3.7x and EPS up 4x since FY21, the last leg from a war',
  blocks: [
    { p: 'Revenue swings with LPG prices because Aegis sells LPG as well as storing it: ₹3,843 cr in FY21, ₹8,627 cr in FY23, ₹6,764 cr in FY25 and ₹8,333 cr in FY26. The better measure is EBITDA, which rose every year from ₹388 cr (FY21) to ₹1,452 cr (FY26) as new LPG and liquid terminals came on stream and LPG distribution grew. Attributable profit rose from ₹223 cr to ₹898 cr (EPS ₹6.36 to ₹25.59, ~32% a year). But the jump in the latest year is not all structural: Q4FY26 and Q1FY27 EBITDA (₹624 cr and ₹714 cr) were more than twice any earlier quarter because the Middle East war, which began in late February 2026, lifted LPG distribution margins about fourfold.' },
    { pair: [
      { type: 'column', title: 'EBITDA has grown every year since FY21', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Attributable profit: ₹223 cr (FY21) to ₹898 cr (FY26)', unit: 'Net profit after minorities (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue follows LPG prices, not the business', unit: 'Revenue from operations (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 4% in FY20, 17% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct0' }], labels: 'all', min: 0, source: SRC.co + '. The margin rises as high-margin terminals (liquids ~74%) grow faster than low-margin LPG sales.' },
    ] },
    { callout: '**Our view:** two businesses sit in one P&L. The terminals (liquid storage at ~74% EBITDA margins, LPG throughput at ~₹1,000 a tonne) are a steady, capital-heavy infrastructure business. LPG distribution is a trading-style business whose margin per tonne was ~₹3,500-4,500 for years and then ~₹17,000-18,000 in the two war quarters. Most of the FY26-27 earnings surge came from the second business.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `₹${n0(capex)} cr of capex in FY21-26 against ₹${n0(cfo)} cr of operating cash; a US$5 bn plan ahead`,
  blocks: [
    { p: `Over FY21-26 Aegis generated ₹${n0(cfo)} cr of operating cash and spent ₹${n0(capex)} cr on fixed assets (Screener cash-flow basis; the company's segment capex was ₹1,732 cr in FY25 and ₹964 cr in FY26), paying ₹${n0(divs)} cr of dividends. The gap was funded by debt and port leases (borrowings incl. leases ₹734 cr at Mar-21, ₹4,150 cr at Mar-26) and by equity raised in subsidiaries: Vopak's investment in AVTL and AVTL's ₹2,800 cr IPO in Jun-2025. Return on equity has stayed at 15-17% since FY22 and ROCE fell from 17% to 13%, because each new terminal takes two to three years to fill. Management now plans ~US$1.2 bn of cumulative capex by Mar-2027, up to ₹5,000 cr more by Mar-2028, and US$5 bn in all by 2030, most of it in FY29-31.` },
    { pair: [
      { type: 'column', title: 'Capex has run ahead of operating cash in most years', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 20% in FY19, 13% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, Screener cash-flow basis)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(sum('cfo', 'FY21', 'FY23')), n0(sum('cfo', 'FY24', 'FY26')), n0(cfo)],
      ['Capex (fixed assets purchased)', n0(sum('capex', 'FY21', 'FY23')), n0(sum('capex', 'FY24', 'FY26')), n0(capex)],
      ['Dividends paid', n0(sum('dividendsPaid', 'FY21', 'FY23')), n0(sum('dividendsPaid', 'FY24', 'FY26')), n0(divs)],
      { hl: true, cells: ['**Left over**', `**${n0(sum('cfo', 'FY21', 'FY23') - sum('capex', 'FY21', 'FY23') - sum('dividendsPaid', 'FY21', 'FY23'))}**`, `**${n0(sum('cfo', 'FY24', 'FY26') - sum('capex', 'FY24', 'FY26') - sum('dividendsPaid', 'FY24', 'FY26'))}**`, `**${n0(cfo - capex - divs)}**`] },
      ['Memo: borrowings incl. leases, start → end', '734 → 1,924', '1,924 → 4,150', '+3,416'],
      ['Memo: AVTL IPO (fresh issue, Jun-2025)', '', '2,800', ''],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 Note 35' } },
    { callout: '**The capital question:** the terminals are increasingly built and owned inside AVTL, of which Aegis owns 44.71%. AVTL raises its own equity, which keeps Aegis\'s balance sheet clean, but it also means more than half of each new terminal\'s profit belongs to other shareholders. Group restructurings in FY26 moved Aegis Terminal Pipavav (96%, at par), the Pipavav LPG business and 75% of Hindustan Aegis LPG into AVTL, and minorities rose from ₹124 cr (FY25) to ₹208 cr (FY26).' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash ~₹1,800 cr (Mar-26) after the AVTL IPO; ~₹5,940 cr of liquidity, but not all of it is Aegis\'s',
  blocks: [
    { p: 'At Mar-2026 the group had borrowings of ₹2,417 cr (₹347 cr long-term, ₹2,070 cr short-term) and ₹1,734 cr of port lease liabilities, against ₹2,511 cr of cash, ₹1,683 cr of other bank balances and ₹1,745 cr of investments (₹5,939 cr of "liquidity reserves"). Net cash was therefore ~₹1,790 cr. Equity attributable to Aegis was ₹6,055 cr and non-controlling interests ₹2,729 cr (₹1,091 cr a year earlier), mostly the IPO money AVTL raised from outside shareholders. Management targets gearing of ~0.6 and calls this a "fortress balance sheet". Ratings: CARE AA (Stable), India Ratings AA (outlook Positive).' },
    { pair: [
      { type: 'line', title: 'Receivable days 21, payable days 40 (FY26)', unit: 'Days', x: RL, series: [{ name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings incl. leases: ₹4,150 cr at Mar-26', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Equity attributable to Aegis', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. port leases', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.7|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (liquid funds and deposits)', '{{A.investments.7|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.7|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Other liabilities (incl. non-controlling interests from FY26)', '{{A.otherLiab.7|num}}', '{{A.otherLiab.9|num}}', '{{A.otherLiab.10|num}}', '{{A.otherLiab.11|num}}'],
    ], source: SRC.co + '; Q1FY27 presentation (consolidated balance sheet). Non-controlling interests ₹2,729 cr at Mar-26.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Chandaria family 58.1%; foreign funds 19.5%; Indian institutions only 3.6%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds up, domestic institutions down', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 58.1%, unchanged', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY16–FY29E', rows: [
      { key: 'sales', name: 'Revenue (incl. LPG sold)', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (mostly interest)', flag: { type: 'pct', th: 40 } },
      { key: 'interest', name: 'Interest (incl. leases)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (after minorities)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (after minorities)', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./AEGISLOG.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'AEGISLOG.research.js')) ? require('./AEGISLOG.research') : null;
  const report = {
    symbol: 'AEGISLOG', listing: 'NSE: AEGISLOG · BSE: 500003', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Oil, gas & consumable fuels',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
