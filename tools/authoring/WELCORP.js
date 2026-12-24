// Authoring source for the Welspun Corp initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit to owners via WELCORP.patch.js).
// Part B (WELCORP.research.js + part2-6, shared WELCORP.ctx.js / ctx2.js) adds the research chapters.
// WELCORP.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/WELCORP.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'WELCORP', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(19|2[0-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A cyclical that has had four good years: operating EBITDA from ₹473 cr (FY22) to ₹2,236 cr (FY26)',
  blocks: [
    { p: 'Revenue swings with project timing and steel prices (steel is passed through): ₹6,505 cr in FY22, ₹17,340 cr in FY24, ₹13,978 cr in FY25 and ₹16,770 cr in FY26. Operating EBITDA (before other income) tells the cleaner story: ₹473 cr (7.3%) in FY22 and ₹494 cr (5.1%) in FY23, the trough, then ₹1,561 cr, ₹1,684 cr and ₹2,236 cr (13.3%) as US line-pipe demand and pricing turned. Q1FY27 added ₹692 cr at 17.0%. Profit to owners was ₹207 cr in FY23 and ₹1,613 cr in FY26; FY25\'s ₹1,908 cr included ₹843 cr of pre-tax gains on selling stakes in Nauyaan Shipyard and EPIC, and Q1FY27\'s ₹1,046 cr includes a ₹548 cr gain on another EPIC sale.' },
    { pair: [
      { type: 'column', title: 'Revenue: lumpy, because projects and steel prices are lumpy', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Operating margin: 5.1% in FY23, 13.3% in FY26 (17.0% in Q1FY27)', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 16, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Where FY26 profit came from: the legal entities (₹ crore, before inter-company eliminations)', head: ['Entity (business)', 'Revenue', 'Profit before tax', 'PBT margin'], rows: [
      ['Welspun Pipes Inc, USA (Little Rock line pipes)', '6,364', '1,059', '16.6%'],
      ['Welspun Corp standalone (India line pipes, exports; incl. dividends from subsidiaries)', '8,299', '1,282', '15.4%'],
      ['Welspun DI Pipes (ductile-iron pipes, pig iron)', '2,034', '54', '2.6%'],
      ['Welspun Specialty Solutions (stainless bars and pipes; 55.17%)', '886', '22', '2.5%'],
      ['Anjar TMT Steel (TMT rebars)', '899', '24', '2.7%'],
      ['Sintex-BAPL (water tanks, plastic pipes)', '632', '−81', 'loss'],
      ['Share of associates and JVs (mainly EPIC, 26.5% in FY26)', '–', '342', '–'],
      { hl: true, cells: ['**Consolidated (after eliminations)**', '**16,770**', '**2,147**', '**12.8%**'] },
    ], source: 'Annual Report FY26: Form AOC-1 (subsidiaries) and consolidated statement of profit and loss. Entity PBT includes inter-company items (the standalone figure includes ₹89 cr of dividend from Welspun Mauritius), so the column does not add to the consolidated total.' } },
    { callout: '**Our view:** almost all of Welspun\'s profit is line pipe, and most of the growth is the US plant: US revenue went from ₹3,732 cr (FY25) to ₹6,365 cr (FY26) and earned a ~17% pre-tax margin. The diversification businesses (DI pipes, TMT, stainless, Sintex) had ₹4,451 cr of revenue in FY26 and made almost nothing. The question for the valuation is how long the US cycle lasts.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns: ROCE from 6% (FY23) to 23% (FY26), through a ₹5,482 cr capex programme funded mostly by cash',
  blocks: [
    { p: 'Welspun spent ₹1,194 cr on fixed assets in FY23 (DI pipes, TMT, stainless), ₹299 cr in FY24, ₹853 cr in FY25 and ₹2,532 cr in FY26, and ₹834 cr in Q1FY27. The current programme (₹5,482 cr: a new LSAW mill and an HFIW mill at Little Rock, an LSAW plant and a DI plant in Saudi Arabia, Indian upgrades) was ₹3,500-3,700 cr spent by Mar-2026 (CARE). Operating cash flow was ₹1,306 cr (FY24), ₹1,504 cr (FY25) and ₹3,204 cr (FY26, helped by customer advances), so the company stayed net cash. Management\'s guardrails: ROCE above 20%, net debt below 1x EBITDA, and no new growth capex beyond what is announced (27-Jul-2026).' },
    { pair: [
      { type: 'column', title: 'Operating cash flow covered capex in three of the last five years', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener basis): 6% in FY23, 23% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** we forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E. Cash piles up (net cash and investments rise to ₹{{F.treasury.2|num}} cr by FY29E in our model) because capex falls after FY27 and the company pays out only ~10%. Management lists dividends, buybacks and investment as options but has decided nothing; unless it returns cash, returns on equity will drift down from the cycle peak even if margins hold.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash of ₹1,627 cr at Mar-2026 (₹2,336 cr at Jun-2026), with customer advances doing much of the funding',
  blocks: [
    { p: 'At Mar-2026 Welspun had ₹2,163 cr of borrowings (₹2,355 cr with ₹193 cr of leases) against ₹3,790 cr of cash, bank balances and current investments: net cash ₹1,627 cr (company). Most of the debt is letter-of-credit acceptances (~₹1,200 cr) and working-capital lines; term debt has been repaid except at Welspun DI Pipes (CARE, 12-Aug-2026). Working capital is negative (−5 days, company) because US customers pay advances: "other liabilities" rose from ₹3,144 cr to ₹5,316 cr in FY26. Inventory is large (₹4,656 cr, 166 days on Screener) because steel for booked orders is bought ahead. Net cash depends on the order book: if orders slow, advances unwind.' },
    { pair: [
      { type: 'line', title: 'Working-capital days (Screener): −23 in FY26, after 8 in FY25', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Working-capital days', values: RR('Working Capital Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings: ₹3,381 cr (FY23) to ₹1,122 cr (FY25), ₹2,355 cr (FY26)', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank (Screener)', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (incl. EPIC at equity-method book value)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade payables', '{{A.payables.8|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Contingent items (AR FY26 notes 45-46): letters of credit ₹1,367 cr; EPCG export obligations ₹901 cr; capital commitments ₹969 cr.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 49.7%, institutions 34.6% at Jun-2026; the promoter group and the CEO sold 2.4% in August',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters steady near 50%; foreign funds up to 14.6% in Jun-2026', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 0.99 lakh (Dec-23) to 1.39 lakh (Jun-26)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. associates, stake-sale gains)', flag: { type: 'pct', th: 60 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (to owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct' },
      { key: 'otherIncome', name: 'Other income (incl. associates)', flag: { type: 'pct', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (to owners)', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  // As-of guard: after the initiation, publish.js must not re-derive the multiples or rewrite the 30-Sep-2026 text.
  if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('WELCORP: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen).'); process.exit(0); }
  require('./WELCORP.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'WELCORP.research.js')) ? require('./WELCORP.research') : null;
  const report = {
    symbol: 'WELCORP', listing: 'NSE: WELCORP · BSE: 532144', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Steel Pipes',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
