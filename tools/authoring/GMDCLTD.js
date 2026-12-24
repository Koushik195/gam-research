// Authoring source for the GMDC (GMDCLTD) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no patch needed: no minorities, and
// the engine's share count is the actual 31.8 crore). Part B (GMDCLTD.research.js + part2-6, shared GMDCLTD.ctx.js) adds
// the research chapters. GMDCLTD.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/GMDCLTD.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GMDCLTD', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/GMDCLTD.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('GMDCLTD: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'GMDCLTD.json'), 'utf8'));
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
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Earnings follow imported coal: EBITDA ₹1,337 cr in FY23, ₹443 cr in FY26',
  blocks: [
    { p: 'GMDC\'s revenue is tonnes of lignite sold times a price it resets every fortnight against imported coal. In FY23 coal spiked after the Ukraine war and EBITDA reached ₹1,337 cr (38% margin). Coal then fell: EBITDA was ₹609 cr in FY24, ₹638 cr in FY25 and ₹443 cr in FY26, a third of the peak, on 7.9 MT of lignite (target 8.14 MT), a 9% lower price, ₹145 cr of mine-closure charges (₹48 cr in FY25) and an ₹80 cr loss in the power segment. Reported FY26 net profit of ₹957 cr (EPS ₹30.1) is flattered by a one-off ₹523 cr GST credit (₹374 cr after tax); before it profit fell 14% to ₹583 cr (EPS ₹18.3). Revenue in this report is net of the GST compensation cess (₹131 cr in FY26, ₹317 cr in FY25), which GMDC collected and passed on until September 2025.' },
    { pair: [
      { type: 'column', title: 'EBITDA: the FY23 coal spike, then three weak years', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: FY26 includes a ₹374 cr one-off after tax', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY21 includes a ₹419 cr exceptional loss after tax, FY26 a ₹374 cr gain (Screener).' },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue (net of cess): flat at ~₹2,500 cr for three years', unit: 'Revenue from operations (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 38% at the peak, 18% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct0' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** three things set GMDC\'s profit: tonnes mined and sold (land and approvals are the limit), the lignite price (which follows landed imported coal up and down) and the cost of moving overburden (which follows diesel). Royalty and employee costs are small by comparison. FY27 is a price year: lignite prices rose ~50-60% between April and mid-September 2026. The question for valuation is how much of that lasts.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `From cash pile to builder: ₹${n0(cfo)} cr of operating cash in FY21-26; ₹8,750 cr of capex planned in four years`,
  blocks: [
    { p: `Over FY21-26 GMDC generated ₹${n0(cfo)} cr of operating cash (Screener basis), spent ₹${n0(capex)} cr on fixed assets (almost all of it in FY24-26: the power-plant revamp, land and new mines) and paid ₹${n0(divs)} cr of dividends, 74% of it to the Government of Gujarat. Capex was ₹10-40 cr a year in FY20-23 and ₹1,034 cr in FY26. CARE (September 2026) reports a plan of over ₹8,750 cr in four years: ~₹4,000 cr on new lignite mines, ~₹3,500 cr on Odisha coal and the rest on rare earths, copper, limestone, bauxite and power; about 45% is land and 15% rehabilitation. Returns on the old, depreciated mines look ordinary once the cash pile is counted (ROCE 11-14% in FY24-26); the new capital has to earn more than that to add value.` },
    { pair: [
      { type: 'column', title: 'Capex has risen from almost nothing to ₹1,034 cr', unit: '₹ crore', x: 'A.labels', from: 'FY16', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 31% in FY23, 11% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, Screener cash-flow basis)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(sum('cfo', 'FY21', 'FY23')), n0(sum('cfo', 'FY24', 'FY26')), n0(cfo)],
      ['Capex (fixed assets purchased)', n0(sum('capex', 'FY21', 'FY23')), n0(sum('capex', 'FY24', 'FY26')), n0(capex)],
      ['Dividends paid', n0(sum('dividendsPaid', 'FY21', 'FY23')), n0(sum('dividendsPaid', 'FY24', 'FY26')), n0(divs)],
      { hl: true, cells: ['**Left over**', `**${n0(sum('cfo', 'FY21', 'FY23') - sum('capex', 'FY21', 'FY23') - sum('dividendsPaid', 'FY21', 'FY23'))}**`, `**${n0(sum('cfo', 'FY24', 'FY26') - sum('capex', 'FY24', 'FY26') - sum('dividendsPaid', 'FY24', 'FY26'))}**`, `**${n0(cfo - capex - divs)}**`] },
      ['Memo: planned capex', '', 'Over ₹8,750 cr in four years (CARE, Sep-2026)', ''],
    ], source: 'Screener.in cash flow (consolidated); CARE press release (28-Sep-2026)' } },
    { callout: '**The capital question:** the plan is about three times GMDC\'s net cash and more than four times the operating cash of FY24-26 (₹1,920 cr). The lignite part replaces mines that are running out (Mata no Madh in two to three years), so much of it protects today\'s profit and does not add to it. Coal in Odisha and rare earths are new ground. GMDC has also spent far less than budgeted before (₹644 cr in FY25 against a ₹3,041 cr board budget), so we phase ₹5,000 cr over FY27-29E.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash of ~₹2,800 cr (₹89 a share), most of it lent to a state finance company',
  blocks: [
    { p: 'At Mar-2026 GMDC held ₹540 cr of cash and bank deposits (₹431 cr of it pledged against guarantees given to the Coal Ministry for the Odisha blocks), ₹1,599 cr deposited with Gujarat State Financial Services (GSFS, a state-owned finance company, at ~7.25%), ₹24 cr of longer bank deposits and ₹464 cr of investments (mostly shares in other Gujarat state companies), against ₹317 cr of borrowings (a GSFS term loan for the power-plant revamp). It also booked a ₹523 cr GST credit in FY26 that will be used against GST payments over 1.5-2 years; we count it as cash. That gives net cash of ~₹2,833 cr. A further ₹1,167 cr sits in mine-closure escrow accounts; it is restricted and matched by closure provisions, so we leave it out. Customers pay in advance: receivables were ₹72 cr.' },
    { pair: [
      { type: 'line', title: 'Receivable days: 10. Customers pay before they load', unit: 'Days', x: RL, series: [{ name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Capital work in progress: ₹1,248 cr at Mar-26', unit: 'CWIP (₹ crore)', x: 'A.labels', from: 'FY16', series: [{ name: 'CWIP', ref: 'A.cwip', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (GSFS term loan, leases)', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.7|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (state-company shares, JVs)', '{{A.investments.7|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Other assets (incl. GSFS deposits, escrow, GST credit)', '{{A.otherAssets.7|num}}', '{{A.otherAssets.9|num}}', '{{A.otherAssets.10|num}}', '{{A.otherAssets.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.7|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Other liabilities (payables, closure provisions)', '{{A.otherLiab.7|num}}', '{{A.otherLiab.9|num}}', '{{A.otherLiab.10|num}}', '{{A.otherLiab.11|num}}'],
    ], source: SRC.co + '; AR FY26 consolidated notes 2.05-2.18. Other assets at Mar-26 include ₹1,599 cr with GSFS, ₹1,167 cr of mine-closure escrow and ₹844 cr of balances with government authorities.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Government of Gujarat 74%; institutions under 5%; individuals the rest',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions own little: foreign funds 3.7%, domestic 0.8%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government of Gujarat: 74%, unchanged', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter (Government of Gujarat)', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (net of GST cess)', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)', flag: { type: 'pct', th: 30 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026; revenue includes the GST cess until Sep-2025)', rows: [
      { key: 'sales', name: 'Revenue (gross of cess)', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./GMDCLTD.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'GMDCLTD.research.js')) ? require('./GMDCLTD.research') : null;
  const report = {
    symbol: 'GMDCLTD', listing: 'NSE: GMDCLTD · BSE: 532181', date: '30 September 2026', rating: B?.rating || 'SELL', analysts: 'GAM Research — Metals & mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
