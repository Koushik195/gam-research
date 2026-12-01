// Authoring source for the Adani Total Gas initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated, after ATGL.patch.js: the IOAGPL
// CCD backstop obligation counted as debt at Mar-26). Part B (ATGL.research.js + part2-6, shared ATGL.ctx.js) adds the
// research chapters. ATGL.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/ATGL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ATGL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'ATGL.json'), 'utf8'));
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(1[89]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; revenue net of excise duty on CNG), GAM Research' };
const cfo = sum('cfo', 'FY21', 'FY26'), capex = sum('capex', 'FY21', 'FY26'), divs = sum('dividendsPaid', 'FY21', 'FY26');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Volumes up 63% since FY22; EBITDA up 55%; profit flat for three years at ~₹655 cr',
  blocks: [
    { p: `Revenue (net of excise on CNG) grew from ₹1,696 cr in FY21 to ₹5,894 cr in FY26, as gas volumes rose from 697 MMSCM (FY22) to 1,133 MMSCM (FY26) and gas prices rose after 2021. EBITDA rose more slowly, from ₹704 cr (FY21) to ₹1,104 cr (FY24) and ₹1,195 cr (FY26), because EBITDA per scm fell from ₹12.8 in FY24 to ₹10.5 in FY26 as cheap domestic (APM) gas was cut and replaced by costlier gas. Depreciation (₹63 cr to ₹243 cr) and interest (₹40 cr to ₹129 cr) rose with the network, so net profit has been stuck at ₹654-668 cr since FY24 (EPS ₹5.95-6.07). Q1FY27 was worse: EBITDA ₹270 cr (−8% y/y) and net profit ₹142 cr (−14%).` },
    { pair: [
      { type: 'column', title: 'EBITDA has grown, but slowly since FY24', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: flat at ~₹655 cr for three years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue more than tripled since FY21 (volume and gas prices)', unit: 'Revenue from operations, net of excise (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 42% in the FY21 gas-price trough, 20% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct0' }], labels: 'all', min: 0, source: SRC.co + '. Margins move with gas costs (a pass-through); EBITDA per scm is the better measure.' },
    ] },
    { callout: '**Our view:** ATGL is a volume story whose unit margin keeps slipping. Every scm of CNG it sells needs gas that is increasingly bought at market prices (new-well gas at 12% of crude, LNG, spot cargoes) rather than allocated cheap APM gas, and management has chosen to protect customers rather than margins. Volume growth of 12-14% a year has therefore turned into EBITDA growth of 3-5% and no EPS growth since FY24, as depreciation and interest on the new networks rise.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `Building networks: ₹${n0(capex)} cr of capex in FY21-26 against ₹${n0(cfo)} cr of operating cash`,
  blocks: [
    { p: `Over FY21-26 ATGL generated ₹${n0(cfo)} cr of operating cash and spent ₹${n0(capex)} cr on fixed assets (Screener cash-flow basis; the company's own figure for FY26 is ₹903 cr), paying only ₹${n0(divs)} cr of dividends (₹0.25 a share a year). It also put equity into its JV with Indian Oil (IOAGPL) and, in FY26, agreed to back ₹689 cr of IOAGPL's CCD repayments. Borrowings rose from ₹529 cr (Mar-21) to ₹2,255 cr including leases (Mar-26), or ₹2,835 cr with the CCD backstop. Return on equity has fallen from 34% (FY20) to 14% (FY26) and ROCE from 34% to 15%: new GAs take years to fill their pipes, and unit margins fell.` },
    { pair: [
      { type: 'column', title: 'Capex has run at ~₹800-1,200 cr a year since FY22', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 34% in FY20, 15% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, Screener cash-flow basis)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(sum('cfo', 'FY21', 'FY23')), n0(sum('cfo', 'FY24', 'FY26')), n0(cfo)],
      ['Capex (fixed assets purchased)', n0(sum('capex', 'FY21', 'FY23')), n0(sum('capex', 'FY24', 'FY26')), n0(capex)],
      ['Dividends paid', n0(sum('dividendsPaid', 'FY21', 'FY23')), n0(sum('dividendsPaid', 'FY24', 'FY26')), n0(divs)],
      { hl: true, cells: ['**Left over (before JV investments)**', `**${n0(sum('cfo', 'FY21', 'FY23') - sum('capex', 'FY21', 'FY23') - sum('dividendsPaid', 'FY21', 'FY23'))}**`, `**${n0(sum('cfo', 'FY24', 'FY26') - sum('capex', 'FY24', 'FY26') - sum('dividendsPaid', 'FY24', 'FY26'))}**`, `**${n0(cfo - capex - divs)}**`] },
      ['Memo: borrowings incl. leases, start → end', '529 → 1,422', '1,422 → 2,255', '+1,726'],
      ['Memo: IOAGPL CCD backstop (FY26, non-cash at signing)', '', '689 principal (book ₹580 cr)', ''],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 notes 9 and 23' } },
    { callout: '**The capital question:** ATGL\'s licences oblige it to build networks on a timetable (minimum work programmes), so capex will stay high whether or not demand arrives on time. The FY26 returns (ROE 14%, ROCE 15%) are near the 12-13% cost of equity; the investment case needs EBITDA per scm to recover and the new GAs to fill up. At ~84x FY28E EPS the price assumes both, and more.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net debt ~₹2,040 cr including the CCD backstop: small against the market value, rising with capex',
  blocks: [
    { p: 'At Mar-2026 ATGL had borrowings of ₹2,168 cr (₹1,597 cr long-term, ₹571 cr short-term) and ₹87 cr of leases, against ₹253 cr of cash, ₹252 cr of other bank balances and ₹292 cr of liquid mutual funds (₹797 cr in all). Add the ₹580 cr IOAGPL CCD backstop obligation and net debt is ~₹2,040 cr, about 3% of the market value and 1.7x EBITDA. Investments also include ₹790 cr of JV equity (IOAGPL and Smartmeters, equity method) and a ₹28 cr stake in Indian Gas Exchange. Credit ratings were raised to AA+ (stable) in FY26. The engine\'s "net treasury" counts the JV equity as an asset, so it shows net debt of ~₹640 cr: we label it accordingly.' },
    { pair: [
      { type: 'line', title: 'Receivable days 26, payable days 36 (FY26)', unit: 'Days', x: RL, series: [{ name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings: ₹2,835 cr at Mar-26 with the CCD backstop', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co + '. Mar-26 includes the ₹580 cr IOAGPL CCD backstop (ATGL.patch.js).' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.6|num}}', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}'],
      ['Borrowings incl. leases (Mar-26 incl. CCD backstop)', '{{A.borrowings.6|num}}', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}'],
      ['Cash and bank balances', '{{A.cash.6|num}}', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}'],
      ['Investments (JV equity, liquid funds; Mar-26 incl. ₹580 cr deemed investment)', '{{A.investments.6|num}}', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}'],
      ['Capital work in progress', '{{A.cwip.6|num}}', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}'],
      ['Other liabilities (deposits, capex creditors, deferred tax)', '{{A.otherLiab.6|num}}', '{{A.otherLiab.8|num}}', '{{A.otherLiab.9|num}}', '{{A.otherLiab.10|num}}'],
    ], source: SRC.co + '; AR FY26 consolidated balance sheet and notes.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: two promoters with 37.4% each; LIC 6.0%; free float ~25%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds steady at ~12.8%; domestic institutions ~6.3%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 74.8%, unchanged', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY16–FY29E', rows: [
      { key: 'sales', name: 'Revenue (net of excise on CNG)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. JV share)', flag: { type: 'pct', th: 40 } },
      { key: 'interest', name: 'Interest' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 15 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. JV share)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./ATGL.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'ATGL.research.js')) ? require('./ATGL.research') : null;
  const report = {
    symbol: 'ATGL', listing: 'NSE: ATGL · BSE: 542066', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Oil, gas & consumable fuels',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
