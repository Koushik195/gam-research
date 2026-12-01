// Authoring source for the NMDC initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no patch needed: minorities are
// negligible, so Net Profit = Profit for EPS and the engine's share count is the actual 879.18 crore). Part B
// (NMDC.research.js + part2-6, shared NMDC.ctx.js) adds the research chapters. NMDC.val.js first syncs the derived
// multiples into assumptions.json.
// Usage: node tools/authoring/NMDC.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'NMDC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'NMDC.json'), 'utf8'));
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(1[6-9]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const cfo = sum('cfo', 'FY21', 'FY26'), capex = sum('capex', 'FY21', 'FY26'), divs = sum('dividendsPaid', 'FY21', 'FY26');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Earnings track the ore price: EBITDA ₹12,626 cr in FY22, ₹6,054 cr in FY23, ₹9,260 cr in FY26',
  blocks: [
    { p: 'NMDC\'s revenue is mostly tonnes of ore sold times the price it sets each month. In FY22 iron ore boomed (realisation ₹6,302 a tonne) and EBITDA reached ₹12,626 cr; in May-2022 the Government put a 50% duty on ore exports, domestic prices fell, and FY23 realisation dropped to ₹4,565 and EBITDA to ₹6,054 cr. Since then volume has done the work: tonnes sold rose from 38.2 MT (FY23) to 50.2 MT (FY26) while realisation stayed at ₹4,700-5,100. FY26 revenue of ₹32,071 cr is flattered by ₹3,961 cr of HR-coil trading for NMDC Steel (a near-zero-margin, one-off arrangement) and ₹517 cr of gold from the Australian subsidiary; that is why the FY26 EBITDA margin (28.9%) looks lower than FY25\'s (34.1%). On ore alone EBITDA per tonne was flat at ~₹1,840. Net profit rose 14% to ₹7,450 cr (EPS ₹8.47).' },
    { pair: [
      { type: 'column', title: 'EBITDA: the FY22 boom, the FY23 slump, a volume-led recovery', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹7,450 cr in FY26, below the FY22 peak', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY23 includes a ₹928 cr exceptional gain after tax (Screener).' },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue: FY26 includes ₹3,961 cr of one-off HR-coil trading', unit: 'Revenue from operations (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: above 50% in the good years, 29% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct0' }], labels: 'all', min: 0, source: SRC.co + '. NMDC\'s own "EBITDA" includes other income and is higher.' },
    ] },
    { callout: '**Our view:** NMDC\'s profit is set by three things: how many tonnes it can mine and move (rail and approvals, not demand, have been the limit), the price it can charge against Odisha merchant miners and steelmakers\' captive mines, and levies that take ~45% of ore revenue (royalty, a 150% "additional amount" on its extended leases, DMF and NMET). Mining costs are small by comparison. FY27-29 is a volume story (50 → 64 MT in our numbers) at flat prices, paid for with a capex step-up.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `From cash cow to builder: ₹${n0(cfo)} cr of operating cash in FY21-26, capex now rising to ₹6,000-10,000 cr a year`,
  blocks: [
    { p: `Over FY21-26 NMDC generated ₹${n0(cfo)} cr of operating cash (Screener basis; FY23 and FY25 were weak as dues from NMDC Steel and RINL built up), spent ₹${n0(capex)} cr on fixed assets and paid ₹${n0(divs)} cr of dividends, about 61% of it to the Government. Company capex was ₹1,118 cr in FY22 and a record ₹3,384 cr in FY26. Management now plans ₹6,000-7,000 cr in FY27 and ₹7,000-10,000 cr a year after, ₹40,000-50,000 cr in total, to reach 100 MT by FY30 (rail doubling, slurry pipelines, crushing and screening plants, Deposit 13 and Deposit 4 with CMDC, a ₹3,000 cr blending yard at Vizag), plus ₹2,000-3,000 cr of overseas mineral acquisitions in FY27. Returns have been high (ROE 23-24% in FY24-26) on old, depreciated mines; they will dilute while the new capacity is built.` },
    { pair: [
      { type: 'column', title: 'Operating cash flow swings with customer dues; capex is rising', unit: '₹ crore', x: 'A.labels', from: 'FY16', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 50% in the FY22 boom, ~28-31% since', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, Screener cash-flow basis)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(sum('cfo', 'FY21', 'FY23')), n0(sum('cfo', 'FY24', 'FY26')), n0(cfo)],
      ['Capex (fixed assets purchased)', n0(sum('capex', 'FY21', 'FY23')), n0(sum('capex', 'FY24', 'FY26')), n0(capex)],
      ['Dividends paid', n0(sum('dividendsPaid', 'FY21', 'FY23')), n0(sum('dividendsPaid', 'FY24', 'FY26')), n0(divs)],
      { hl: true, cells: ['**Left over**', `**${n0(sum('cfo', 'FY21', 'FY23') - sum('capex', 'FY21', 'FY23') - sum('dividendsPaid', 'FY21', 'FY23'))}**`, `**${n0(sum('cfo', 'FY24', 'FY26') - sum('capex', 'FY24', 'FY26') - sum('dividendsPaid', 'FY24', 'FY26'))}**`, `**${n0(cfo - capex - divs)}**`] },
      ['Memo: company capex (AR FY26 five-year table)', '1,118 (FY22) / 2,049 (FY23)', '2,066 / 3,715 / 3,384', ''],
      ['Memo: guided capex', '', 'FY27 ₹6,000-7,000 cr; then ₹7,000-10,000 cr a year', ''],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 five-year highlights; Q4FY26 call (1-Jun-2026)' } },
    { callout: '**The capital question:** NMDC is moving from paying out most of its cash to spending it. Its core expansion (more ore from Bailadila, moved by rail and pipeline) should earn good returns if prices hold. The diversification (coal, rare earths and critical minerals abroad, a gold mine in Australia that only broke even, blending and pellet plants) is policy-led and unproven. We count the capex and value none of the new businesses beyond the coal and pellet volumes in our numbers.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash of ~₹6,350 cr, but ₹11,160 cr is owed by two state steelmakers',
  blocks: [
    { p: 'At Mar-2026 NMDC (consolidated) held ₹11,387 cr of cash and bank deposits and ₹1,372 cr of investments (mostly JVs and subsidiaries), against ₹6,407 cr of borrowings: a ₹2,200 cr working-capital loan, ₹3,674 cr of bills discounted (largely RINL\'s, which pays on discounted bills with a 45-day lag) and leases (the Vizag land). Net cash on that basis is ~₹6,350 cr (~₹7 a share). The bigger number is receivables: at Jun-2026 NMDC Steel (NSL) owed ₹6,448 cr (₹4,499 cr for ore, ₹1,601 cr from the demerger) and RINL ₹4,712 cr; NMDC has booked expected-credit-loss provisions of only ₹136 cr and ₹298 cr. Other customers largely pay in advance, so almost all trade receivables are these two. NSL turned profitable in Q4FY26 and pays ~₹100 cr a month; RINL has a ₹11,440 cr Government revival package.' },
    { pair: [
      { type: 'line', title: 'Receivable days jumped as NSL and RINL dues built up', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Trade receivables: ₹9,206 cr at Mar-26, from ₹2,954 cr at Mar-22', unit: 'Trade receivables (₹ crore)', x: 'A.labels', from: 'FY16', series: [{ name: 'Receivables', ref: 'A.receivables', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (WC loan, bills discounted, leases)', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.7|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (JVs, subsidiaries)', '{{A.investments.7|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.7|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.7|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.7|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Other liabilities (payables, provisions, levies due)', '{{A.otherLiab.7|num}}', '{{A.otherLiab.9|num}}', '{{A.otherLiab.10|num}}', '{{A.otherLiab.11|num}}'],
    ], source: SRC.co + '; AR FY26 notes 2.13-2.26; Q1FY27 filing (NSL and RINL dues at Jun-2026).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Government 60.79%; foreign funds up to 13.6%; LIC 4.5%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds rose from 9.9% to 13.6% in two and a half years', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government: 60.79%, unchanged since 2023', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter (Government)', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (FY26 incl. ₹3,961 cr HR-coil trading)', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income (FY23 incl. exceptional gain)', flag: { type: 'pct', th: 30 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹, bonus-adjusted)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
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
  require('./NMDC.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'NMDC.research.js')) ? require('./NMDC.research') : null;
  const report = {
    symbol: 'NMDC', listing: 'NSE: NMDC · BSE: 526371', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
