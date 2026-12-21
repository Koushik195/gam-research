// Authoring source for the Adani Ports and SEZ initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit put on the attributable
// basis and the Tax % / payout rows re-aligned by ADANIPORTS.patch.js). Part B (ADANIPORTS.research.js + part2-6, shared
// ADANIPORTS.ctx.js / ctx2.js) adds the research chapters. ADANIPORTS.val.js first sets the FY27E payout and writes the
// derived EV/EBITDA and P/E multiples into assumptions.json.
// Usage: node tools/authoring/ADANIPORTS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ADANIPORTS', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'ADANIPORTS.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY21', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')), aq1: sum('acquisitions', 'FY21', 'FY23'), aq2: sum('acquisitions', 'FY24', 'FY26') };
const bi = ['FY23', 'FY24', 'FY25', 'FY26'].map(ix);
const tk = (k, i) => `{{A.${k}.${i}|num}}`;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue tripled in six years and EBITDA margins held near 60%; profit grew more slowly as interest and depreciation rose',
  blocks: [
    { p: `Revenue went from ₹${n0(MOD.sales[ix('FY20')])} cr in FY20 to ₹${n0(MOD.sales[ix('FY26')])} cr in FY26 (consolidated), driven by cargo (domestic and overseas ports: 339 MMT in FY23, 501 MMT in FY26), acquisitions (Krishnapatnam, Gangavaram, Haifa, Karaikal, Gopalpur, Astro Offshore, NQXT) and new businesses (logistics and marine). EBITDA (Screener basis, before other income) rose from ₹${n0(MOD.ebitda[ix('FY20')])} cr to ₹${n0(MOD.ebitda[ix('FY26')])} cr at a 50-69% margin. Profit to owners rose from ₹${n0(MOD.pat[ix('FY20')])} cr to ₹${n0(MOD.pat[ix('FY26')])} cr: slower, because each acquisition brought depreciation and debt with it, and other income was low in FY23 (₹${n0(MOD.otherIncome[ix('FY23')])} cr).` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹5,900 cr (FY20) to ₹22,900 cr (FY26); our FY27-29E ₹26,400-34,000 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit to owners: steady growth after the FY22-23 plateau', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: high (50-69%) and drifting down as logistics and marine grow', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 80, source: SRC.co },
      { type: 'column', title: 'Depreciation and interest take ~45% of EBITDA', unit: '₹ crore', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Depreciation', ref: 'fin.dep', fmt: 'num' }, { name: 'Interest', ref: 'fin.interest', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** the domestic port network is a high-margin, slowly compounding asset (73% EBITDA margin in FY26). Growth in the group margin now comes with lower-margin businesses: international ports (29% in FY26, 42% in Q1FY27 with NQXT), marine (51%) and logistics (19%). We expect group EBITDA margin to stay near 59-60% and EPS to grow 12-15% a year, slower than EBITDA in FY27 because NQXT brought debt and depreciation.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Growth has been bought: about ₹1,00,000 cr of capex and acquisitions in six years, at a 10-15% return on capital',
  blocks: [
    { p: `Over FY21-FY23 APSEZ generated ₹${n0(cash.cfo1)} cr of operating cash, spent ₹${n0(cash.cx1)} cr on capex, ₹${n0(cash.aq1)} cr on acquisitions paid in cash (Krishnapatnam, Gangavaram's Warburg stake, Haifa) and ₹${n0(cash.dv1)} cr on dividends. Over FY24-FY26: ₹${n0(cash.cfo2)} cr, ₹${n0(cash.cx2)} cr, ₹${n0(cash.aq2)} cr and ₹${n0(cash.dv2)} cr, plus NQXT bought for 14.38 cr new shares (₹21,481 cr of equity) in Dec-2025. Returns have been steady, not high: ROCE ${RR('ROCE %').slice(-6).join('% / ')}% in FY21-FY26 (Screener). Ambition 2031 plans ₹90,000-1,00,000 cr more over FY27-31.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex now takes ~75% of cash flow', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 10-15% through the expansion', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Acquisitions paid in cash', n0(cash.aq1), n0(cash.aq2), n0(cash.aq1 + cash.aq2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over**', `**${n0(cash.cfo1 - cash.cx1 - cash.aq1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.aq2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.aq1 - cash.aq2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: borrowings incl. leases at the end', `${n0(MOD.borrowings[ix('FY23')])} (Mar-23)`, `${n0(MOD.borrowings[ix('FY26')])} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated; FY26 capex is the company figure). Finance costs (₹2,250-4,650 cr a year) come on top. NQXT (FY26) and Gangavaram\'s promoter stake (FY22-23) were paid in shares, not cash.' } },
    { callout: '**The capital question:** APSEZ earns 23% ROCE in domestic ports but 8% in international ports and 10% in logistics (FY26, company definition). Each new business and each acquisition starts below the group average. Management targets about one point of ROCE improvement a year; at 16% (FY26, company) the group earns only a little above its cost of capital (~12.5%).' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt about ₹47,000 cr (1.9x EBITDA) at Mar-26; NQXT added debt, and cash flow now covers capex`,
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹${n0(MOD.borrowings[ix('FY26')])} cr on Screener (the AR shows ₹55,103 cr of debt and ₹8,296 cr of leases), against ₹${n0(MOD.cash[ix('FY26')])} cr of cash and bank balances, ₹${n0(MOD.investments[ix('FY26')])} cr of investments (₹3,341 cr in equity-accounted JVs, ₹1,255 cr of liquid funds) and ₹2,455 cr of deposits over 12 months shown in other assets. The company quotes net debt of ₹42,910 cr (excluding leases), 1.9x EBITDA, average maturity 5.4 years; ratings are AAA in India and investment grade abroad (S&P BBB, upgraded in Jul-2026). Minorities were ₹2,856 cr at book. Goodwill was ₹9,736 cr after NQXT.` },
    { pair: [
      { type: 'column', title: 'Net debt: up with each acquisition, flat in between', unit: 'Net debt (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings incl. leases less cash and investments (Screener).' },
      { type: 'line', title: 'Receivable days: 50-70 since FY22', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (to owners)', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings incl. leases', ...bi.map(i => tk('borrowings', i))],
      ['Cash and bank balances', ...bi.map(i => tk('cash', i))],
      ['Investments (JVs, liquid funds, other)', ...bi.map(i => tk('investments', i))],
      ['Net fixed assets', ...bi.map(i => tk('fixedAssets', i))],
      ['Capital work in progress', ...bi.map(i => tk('cwip', i))],
    ], source: SRC.co + '. AR FY26 consolidated balance sheet.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Adani family 66%; LIC is the largest outside holder; foreign funds came back in Jun-2026',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors up in Jun-2026 as a promoter entity sold ~2%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 10.7 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener nets exceptional items)' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const vr = require('./ADANIPORTS.val').syncVal();
  if (vr.changed) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'ADANIPORTS.research.js')) ? require('./ADANIPORTS.research') : null;
  const report = {
    symbol: 'ADANIPORTS', listing: 'NSE: ADANIPORTS · BSE: 532921', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Infrastructure & Transport',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
