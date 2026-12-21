// Authoring source for the JSW Infrastructure initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit put on the attributable
// basis, FY26 EPS made pro forma on the 233.0 cr post-QIP shares, and the Tax % / payout rows re-aligned by JSWINFRA.patch.js).
// Part B (JSWINFRA.research.js + part2-6, shared JSWINFRA.ctx.js / ctx2.js) adds the research chapters. JSWINFRA.val.js first
// sets the FY27E payout and writes the derived EV/EBITDA and P/E multiples into assumptions.json.
// Usage: node tools/authoring/JSWINFRA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JSWINFRA', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MODEL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'JSWINFRA.json'), 'utf8'));
const MOD = MODEL.annual, FF = MODEL.forecast.F;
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
// finance cost has no fin.* series: actuals FY19-FY26 + our FY27E-FY29E
const finLab = [...MOD.labels.slice(ix('FY19')), ...FF.years];
const finInt = [...MOD.interest.slice(ix('FY19')), ...FF.interest].map(Math.round);
const finDep = [...MOD.dep.slice(ix('FY19')), ...FF.dep].map(Math.round);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue more than tripled in five years at a ~50% EBITDA margin; profit flattened in FY26 as interest, depreciation and new logistics assets came in',
  blocks: [
    { p: `Revenue went from ₹${n0(MOD.sales[ix('FY21')])} cr in FY21 to ₹${n0(MOD.sales[ix('FY26')])} cr in FY26 (consolidated), on cargo of 62 MMT (FY22) to 122 MMT (FY26), new terminals (Paradip coal exports, Mangalore container, Ennore bulk, JNPA liquid, Tuticorin) and, from FY25, logistics (Navkar). Operating EBITDA rose from ₹${n0(MOD.ebitda[ix('FY21')])} cr to ₹${n0(MOD.ebitda[ix('FY26')])} cr at a 49-52% margin. Profit to owners rose from ₹${n0(MOD.pat[ix('FY21')])} cr to ₹${n0(MOD.pat[ix('FY26')])} cr, but only 1% in FY26: other income fell (IPO cash spent), finance cost rose to ₹${n0(MOD.interest[ix('FY26')])} cr and FY26 carried ₹106 cr of one-off losses (the Fujairah fire, labour-code and forex items).` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹816 cr (FY21) to ₹2,604 cr (FY26); guidance ~₹3,000 cr and ~₹5,000 cr for FY27-28', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit to owners: flat in FY26, then up with the new capacity', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: ~50% for six years', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 70, source: SRC.co },
      { type: 'column', title: 'Depreciation and finance cost rise as the FY27 projects finish', unit: '₹ crore', x: finLab, series: [{ name: 'Depreciation', values: finDep, fmt: 'num' }, { name: 'Finance cost', values: finInt, fmt: 'num' }], labels: 'none', source: SRC.co + '; FY27-29E GAM' },
    ] },
    { callout: '**Our view:** the port business is a ~50% margin, capital-heavy annuity tied to JSW Steel\'s growth. The next leg is a step change, not a trend: three projects due by Mar-2027 (slurry pipeline, Jatadhar, the Jaigarh/Dharamtar expansion) take EBITDA from ~₹2,900 cr in FY27E to ~₹4,300 cr in FY28E on our numbers. EPS grows less, because the QIP added 11% more shares and the new assets bring depreciation and interest.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'From net cash to a ~₹16,500 cr build-out in two years: returns fall before they rise',
  blocks: [
    { p: `Over FY21-FY23 the company generated ₹${n0(cash.cfo1)} cr of operating cash and spent ₹${n0(cash.cx1)} cr on capex. Over FY24-FY26: ₹${n0(cash.cfo2)} cr of operating cash, ₹${n0(cash.cx2)} cr of capex, ₹${n0(cash.aq2)} cr on acquisitions paid in cash (incl. Navkar in FY25) and ₹${n0(cash.dv2)} cr of dividends, funded by the 2023 IPO. The Feb-2026 rake companies (₹1,210 cr enterprise value, MOSL) came from the promoter group. ROCE on Screener was ${RR('ROCE %').slice(-4).join('% / ')}% in FY23-FY26; the company's own ROCE fell to 13.4% (TTM Jun-2026) from 17.2% as capital work in progress built up. Capex now steps up: ~₹16,500 cr over FY27-28 (guidance) and ~₹28,000 cr over FY27-30 (CARE), funded by the ₹6,555 cr QIP, operating cash and new debt.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex ran ahead of cash in FY25-26', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 16-17% in FY23-24, 14% in FY25-26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Acquisitions paid in cash', n0(cash.aq1), n0(cash.aq2), n0(cash.aq1 + cash.aq2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over**', `**${n0(cash.cfo1 - cash.cx1 - cash.aq1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.aq2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.aq1 - cash.aq2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: borrowings incl. leases at the end', `${n0(MOD.borrowings[ix('FY23')])} (Mar-23)`, `${n0(MOD.borrowings[ix('FY26')])} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated). Finance costs come on top. The 2023 IPO and the Jun-2026 QIP (₹6,555 cr fresh issue) funded the gap.' } },
    { callout: '**The capital question:** the projects due in FY27 are mostly for JSW Steel (pipeline on take-or-pay, Jatadhar and the Maharashtra expansions for its plants), which lowers the volume risk; the greenfield ports after them (Keni, Murbe, Oman, ~53% of planned capex per CARE) need third-party cargo the group cannot supply. Our FY29E ROE is ' + (FF.roe[2]).toFixed(1) + '% on the model\'s book, which leaves out the ₹6,555 cr of QIP equity; counting it, ~' + (FF.pat[2] / ((FF.netWorth[2] + FF.netWorth[1]) / 2 + 6555) * 100).toFixed(0) + '%, about the ~12% cost of equity.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net cash of ₹2,769 cr after the QIP (Jun-2026); net debt returns as capex runs ahead of cash flow',
  blocks: [
    { p: `At Mar-2026 Screener shows borrowings of ₹${n0(MOD.borrowings[ix('FY26')])} cr (incl. ₹489 cr of leases), cash of ₹${n0(MOD.cash[ix('FY26')])} cr and investments of ₹${n0(MOD.investments[ix('FY26')])} cr; the company counts ₹3,309 cr of cash and bank (the extra ₹991 cr are deposits Screener files in other assets) against gross debt of ₹6,410 cr: net debt ₹3,101 cr, 1.2x EBITDA. The main debt is the US$400 mn 4.95% notes due 2029. After the QIP, cash and bank were ₹9,863 cr and gross debt ₹7,094 cr at 30-Jun-2026: net cash ₹2,769 cr. Ratings: CARE AA+ (reaffirmed 22-Sep-2026); Fitch and S&P BBB-; Moody's Baa3 (upgraded from Ba1 in Q1FY27). Minorities ₹815 cr at book.` },
    { pair: [
      { type: 'column', title: 'Net debt (Screener basis): down after the IPO, up with Navkar and capex', unit: 'Net debt (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings incl. leases less cash and investments (Screener; excludes deposits in other assets).' },
      { type: 'line', title: 'Receivable days: 66-72 since FY24', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (to owners)', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings incl. leases', ...bi.map(i => tk('borrowings', i))],
      ['Cash and bank (Screener)', ...bi.map(i => tk('cash', i))],
      ['Investments', ...bi.map(i => tk('investments', i))],
      ['Net fixed assets', ...bi.map(i => tk('fixedAssets', i))],
      ['Capital work in progress', ...bi.map(i => tk('cwip', i))],
    ], source: SRC.co + '. The QIP (Jun-2026) is after these dates: net worth was ₹17,375 cr at Jun-2026 (company, excl. minorities and capital reserve).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Jindal family trust at ~74% after the QIP; foreign and domestic funds doubled their stakes in Jun-2026',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter below 75% after the QIP; institutions up', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 4.3 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY17–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener nets exceptional items)' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹; FY26 pro forma on post-QIP shares)', fmt: 'n1' },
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
  const vr = require('./JSWINFRA.val').syncVal();
  if (vr.changed) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'JSWINFRA.research.js')) ? require('./JSWINFRA.research') : null;
  const report = {
    symbol: 'JSWINFRA', listing: 'NSE: JSWINFRA · BSE: 543994', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Infrastructure & Transport',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
