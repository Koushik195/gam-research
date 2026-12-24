// Authoring source for the JSW Cement initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit put on the attributable
// basis and FY26 EPS on 136.34 cr issued shares by JSWCEMENT.patch.js, because Shiva Cement's minorities absorb part of its
// losses). Part B (JSWCEMENT.research.js + part2-6, shared JSWCEMENT.ctx.js) adds the research chapters. JSWCEMENT.val.js
// first syncs the business-line build into the segment drivers and writes the derived EV/EBITDA and P/E multiples into
// assumptions.json. Usage: node tools/authoring/JSWCEMENT.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JSWCEMENT', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/JSWCEMENT.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('JSWCEMENT: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'JSWCEMENT.json'), 'utf8')).annual;
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SEG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26') };
const bi = ['FY23', 'FY24', 'FY25', 'FY26'].map(ix);
const tk = (k, i) => `{{A.${k}.${i}|num}}`;
const sg = fy => SEG.find(a => a.fy === fy);
const ND = CO.netDebtHistory, NDQ = ['Mar-25', 'Jun-25', 'Sep-25', 'Dec-25', 'Mar-26', 'Jun-26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 14% a year since FY20; operating EBITDA finally broke out in FY26, while reported profit was buried by a ₹1,466 cr CCPS charge',
  blocks: [
    { p: `Consolidated revenue went from ₹${n0(MOD.sales[ix('FY20')])} cr in FY20 to ₹${n0(MOD.sales[ix('FY26')])} cr in FY26 as grinding capacity grew from ~14 MTPA to 24.1 MTPA. The company's operating EBITDA (before other income, the JV share and the CCPS fair-value charge) was ₹${n0(sg('FY23').opEbitda)} cr in FY23, ₹${n0(sg('FY24').opEbitda)} cr in FY24, ₹${n0(sg('FY25').opEbitda)} cr in FY25 (weak cement prices) and ₹${n0(sg('FY26').opEbitda)} cr in FY26 (+44%). Screener's EBITDA line is lower for FY23-FY25 (₹${n0(MOD.ebitda[ix('FY23')])} / ${n0(MOD.ebitda[ix('FY24')])} / ${n0(MOD.ebitda[ix('FY25')])} cr) because it books the CCPS fair-value loss and the JV loss in expenses; from FY26 the two agree. Reported profit to owners was ₹${n0(MOD.pat[ix('FY24')])} cr in FY24, −₹${n0(-MOD.pat[ix('FY25')])} cr in FY25 and −₹${n0(-MOD.pat[ix('FY26')])} cr in FY26, the last after a ₹1,466 cr non-cash charge when the CCPS were converted into shares before the IPO; the company's adjusted PAT for FY26 was ₹668 cr.` },
    { pair: [
      { type: 'column', title: 'EBITDA (Screener basis): ₹600-850 cr for six years, ₹1,242 cr in FY26; our FY27-29E ₹1,430-2,260 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Profit to owners: losses in FY25-FY26 from CCPS fair-value charges; our forecasts carry none', unit: 'Net profit to owners (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Operating EBITDA per tonne (company): ₹777 → ₹877 → ₹684 → ₹888', unit: '₹ per tonne sold (cement + GGBS + clinker)', x: ['FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: '₹/t', values: ['FY23', 'FY24', 'FY25', 'FY26'].map(f => sg(f).opEbitdaPerT), fmt: 'num' }], labels: 'all', source: 'Abridged prospectus (FY23-FY25 KPIs); AR FY26 KPI page' },
      { type: 'line', title: 'EBITDA margin (Screener basis): 11-22%, 19% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
    ] },
    { callout: '**Our view:** JSW Cement has been a volume story with a thin margin: ₹684-888 of operating EBITDA per tonne in FY25-FY26, against ~₹1,000-1,200 at the large listed peers, because half its tonnes are GGBS (lower price per tonne) and its cement is sold in the crowded South and East. The North (Nagaur) should lift the mix; we assume ₹870 / 980 / 1,030 per tonne in FY27-29E.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex, IPO & returns', kicker: 'Capital allocation', title: 'Capex has run ahead of cash flow for six years; the IPO and the CCPS conversion reset the balance sheet, and the next ₹7,500 cr starts now',
  blocks: [
    { p: `Over FY21-FY23 JSW Cement generated ₹${n0(cash.cfo1)} cr of operating cash (before interest) and spent ₹${n0(cash.cx1)} cr on capex, plus ₹603 cr to buy companies (FY23, Screener). Over FY24-FY26: ₹${n0(cash.cfo2)} cr and ₹${n0(cash.cx2)} cr. Interest of ₹450 cr a year comes on top, so the gap was filled with debt, the ₹1,600 cr CCPS placement (Jun-2021) and the ₹1,600 cr fresh issue in the Aug-2025 IPO (₹800 cr for Nagaur, ₹520 cr to repay debt, ₹227 cr for general purposes; ₹321 cr unspent at Mar-26). The next leg, 24.1 → 43.5 MTPA by FY30, needs ₹7,500-7,600 cr (₹2,300 cr in FY27, ~₹2,000-2,200 cr in FY28). Returns are low: ROCE ${RR('ROCE %').slice(-5).join('% / ')}% in FY22-FY26 (Screener).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex took 66-311% of operating cash flow', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 15% (FY21), 5-8% in FY23-FY25, 11% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 20, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'How the IPO money was used (₹ crore, to 31-Mar-2026)', head: ['Object of the issue', 'Allocated', 'Used by Mar-26'], rows: [...CO.ipo.objects.map(([o, a, u]) => [o, n0(a), n0(u)]), { hl: true, cells: ['**Fresh issue (gross)**', '**1,600**', `**${n0(1600 - CO.ipo.unutilisedMar26)}**`] }], source: 'AR FY26 directors\' report (Monitoring Agency: Crisil Ratings). ₹304 cr of the unspent ₹321 cr was in fixed deposits. The ₹2,000 cr offer for sale went to the selling shareholders, not the company.' } },
    { callout: '**The capital question:** JSW Cement has never earned its cost of capital on reported numbers (Screener ROCE 5-15% since FY21; company operating ROCE 9.6% in FY26). It is now about to spend ~₹7,500 cr, more than its FY26 net worth, to almost double capacity, most of it in cement where it is a new entrant (the North, Central India). Growth is real; whether it pays depends on reaching the North\'s ₹1,000+ per tonne.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt fell from ₹4,566 cr to ₹3,231 cr with the IPO; it was back at ₹${n0(ND['Jun-26'])} cr (2.95x EBITDA) by Jun-2026 and rises with the capex`,
  blocks: [
    { p: `At Mar-2026 borrowings were ₹4,082 cr plus ₹383 cr of leases, against ₹447 cr of cash and ₹53 cr of other bank balances: net debt ₹3,635 cr on the company's basis (2.72x FY26 EBITDA), ₹3,674 cr on ours (incl. leases, less ₹290 cr of investments at book: JSW Energy shares and the joint ventures). Until Jul-2025 the ₹1,600 cr CCPS sat inside borrowings at fair value (₹1,898 cr at Mar-25), which is why Screener's FY23-FY25 net debt looks higher. The board's ceiling is net debt below 3.0x EBITDA (Q1FY27 call); on our numbers it is ~3.6x at Mar-27E and ~3.4x at Mar-28E, so either capex slows, EBITDA rises faster than we assume, or the ceiling is breached. Off the balance sheet: ₹153 cr of contingent liabilities and ₹172 cr of guarantees for the UAE joint venture. Shiva Cement's minorities have a negative book value (−₹23 cr).` },
    { pair: [
      { type: 'column', title: 'Net debt by quarter (company basis): the IPO cut it by ~₹1,300 cr; it has crept back since', unit: 'Net debt (₹ crore, excl. leases and CCPS)', x: NDQ, series: [{ name: 'Net debt', values: NDQ.map(q => ND[q]), fmt: 'num' }], labels: 'all', source: 'Company presentations (Q1FY26-Q1FY27)' },
      { type: 'line', title: 'Working capital is negative: payables fund inventory and receivables (Screener basis)', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, Screener)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings incl. leases (and CCPS until FY25)', ...bi.map(i => tk('borrowings', i))],
      ['Cash and bank balances', ...bi.map(i => tk('cash', i))],
      ['Investments', ...bi.map(i => tk('investments', i))],
      ['Net fixed assets', ...bi.map(i => tk('fixedAssets', i))],
      ['Capital work in progress', ...bi.map(i => tk('cwip', i))],
    ], source: SRC.co + '. CCPS ₹1,610 / 1,747 / 1,898 cr inside borrowings at Mar-23/24/25 (Screener schedule).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the JSW group 72%, mutual funds ~11%, a free float of only ~28%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter steady at ~72% since listing; domestic institutions rising', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 4.4 lakh shareholders, down from 4.7 lakh after the IPO', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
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
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const vr = require('./JSWCEMENT.val').syncVal();
  if (vr.changed && !fs.existsSync(path.join(RD, 'initiation.json'))) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'JSWCEMENT.research.js')) ? require('./JSWCEMENT.research') : null;
  const report = {
    symbol: 'JSWCEMENT', listing: 'NSE: JSWCEMENT · BSE: 544480', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Cement & Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
