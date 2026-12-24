// Authoring source for the Indus Towers initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no minorities, no patch needed:
// implied shares 263.85 cr = actual 263.82 cr). Part B (INDUSTOWER.research.js + part2-6, shared INDUSTOWER.ctx.js) adds
// the research chapters. INDUSTOWER.val.js first syncs the dividend payouts and writes the derived EV/EBITDA and P/E
// multiples into assumptions.json.
// Usage: node tools/authoring/INDUSTOWER.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'INDUSTOWER', 'research');
// As-of guard (as in TCS.js): after a results update moves assumptions.asOf, neither re-derive the multiples/payouts nor rewrite the frozen 30-Sep text.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('INDUSTOWER: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MODEL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'INDUSTOWER.json'), 'utf8')), MOD = MODEL.annual, FE = MODEL.forecast.F.ebitda;
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY22', 'FY24'), cfo2: sum('cfo', 'FY25', 'FY26'), cx1: sum('capex', 'FY22', 'FY24'), cx2: sum('capex', 'FY25', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY22', 'FY24')), dv2: Math.abs(sum('dividendsPaid', 'FY25', 'FY26')) };
const bi = ['FY23', 'FY24', 'FY25', 'FY26'].map(ix);
const tk = (k, i) => `{{A.${k}.${i}|num}}`;
const sg = fy => SG.find(a => a.fy === fy), FYS = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Reported EBITDA swung from ₹9,700 cr to ₹20,700 cr on one customer; underneath it grew from ₹14,800 cr to ₹17,600 cr',
  blocks: [
    { p: `FY22 is the first full year of the merged company (Indus merged into Bharti Infratel in Nov-2020). Revenue went from ₹${n0(MOD.sales[ix('FY22')])} cr (FY22) to ₹${n0(MOD.sales[ix('FY26')])} cr (FY26), about 4% a year, with energy pass-through making up roughly a third. Reported EBITDA (Screener basis: after Ind AS 116, so before lease rentals) was ₹${n0(MOD.ebitda[ix('FY22')])} cr, ₹${n0(MOD.ebitda[ix('FY23')])} cr, ₹${n0(MOD.ebitda[ix('FY24')])} cr, ₹${n0(MOD.ebitda[ix('FY25')])} cr and ₹${n0(MOD.ebitda[ix('FY26')])} cr. The swings are Vodafone Idea: a ₹5,308 cr provision for unpaid rent in FY23 and a ₹5,077 cr write-back when Vi paid in FY25. Before them EBITDA was ₹${FYS.map(f => n0(sg(f).ebitdaAdj)).join(' / ')} cr: flat for three years, then +13% in FY26 as Vi resumed rollouts and Airtel moved sites onto Indus.` },
    { pair: [
      { type: 'column', title: 'EBITDA before Vi provisions/write-backs: flat FY22-24, up in FY25-26', unit: 'EBITDA (₹ crore, Screener basis)', x: [...FYS, 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Reported', values: [...FYS.map(f => sg(f).ebitda), null, null, null], fmt: 'num' }, { name: 'Before Vi provisions / write-backs; GAM forecast', values: [...FYS.map(f => sg(f).ebitdaAdj), ...FE].map(Math.round), fmt: 'num' }], labels: 'none', source: SRC.co + '; allowances from the cash-flow statements (AR FY22, FY24, FY26)' },
      { type: 'column', title: 'Net profit: ₹2,040 cr (FY23) to ₹9,932 cr (FY25) — one customer\'s provisions', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: ~53-55% in a normal year', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 80, source: SRC.co },
      { type: 'column', title: 'Revenue: ~4-8% a year since the merger', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** strip out Vodafone Idea\'s provisions and write-backs and Indus is a slow, steady annuity: EBITDA before them grew ~4% a year over FY22-26. We forecast no provisions or write-backs, revenue +5-5.5% a year and a 53.5-54% margin (FY26 54.0% before the write-back; Q1FY27 53.1%). Depreciation grows faster than EBITDA because growth needs new towers and batteries, so EPS grows only ~2-3% a year.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capex tripled after FY23 to build towers for Airtel; cash went to debt, a buyback and, from 2026, dividends',
  blocks: [
    { p: `Over FY22-FY24 Indus generated ₹${n0(cash.cfo1)} cr of operating cash, spent ₹${n0(cash.cx1)} cr on capex and ₹${n0(cash.dv1)} cr on dividends (the last until 2026). Over FY25-FY26: ₹${n0(cash.cfo2)} cr, ₹${n0(cash.cx2)} cr of capex, the ₹2,640 cr buyback (Aug-2024, 5.68 cr shares at ₹465) and ₹1,829 cr for ~10,000 towers bought from Airtel. Lease payments come on top of capex: ₹4,113 cr in FY26 (₹2,513 cr principal, ₹1,600 cr interest). Company capex was ₹${FYS.map(f => n0(sg(f).capexCo)).join(' / ')} cr in FY22-26, of which maintenance ₹${FYS.map(f => n0(sg(f).maintCapex)).join(' / ')} cr: maintenance has nearly tripled as old lead-acid batteries are replaced with lithium-ion. ROCE (Screener) was ${RR('ROCE %').slice(-5).join('% / ')}% in FY22-FY26 (FY23 hit by the provision, FY25 lifted by the write-back).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: ~20-25% in a normal year', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-24', 'FY25-26', 'Five years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over before leases, buyback and acquisitions**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: lease payments (principal + interest), FY25 / FY26', '', '3,605 / 4,113', ''],
      ['Memo: buyback (FY25) and Airtel towers (FY25)', '', '2,640 + 109 costs; 1,829', ''],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 cash-flow statement and note 19 (leases).' } },
    { callout: '**The capital question:** Indus has been building towers faster than it fills them: towers +43% (FY22 to FY26) against co-locations +27%, so the sharing factor fell from 1.81 to 1.62. A new single-tenant tower earns its cost of capital (management says even Africa\'s single-tenant towers will), but it is the second and third tenant that make the money. Returns stay good, not rising.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & leases', kicker: 'Balance sheet', title: 'Net cash ₹4,900 cr before leases; ₹20,200 cr of lease liabilities make it net debt ₹15,300 cr',
  blocks: [
    { p: `At Mar-2026 Indus had ₹${n0(MOD.cash[ix('FY26')])} cr of cash and bank balances and ₹${n0(MOD.investments[ix('FY26')])} cr of investments (mostly liquid mutual funds) against ₹921 cr of borrowings: net cash of ₹4,932 cr before leases (it repaid its NCDs during FY26). But it rents the land under most towers, and Ind AS 116 puts those rents on the balance sheet as lease liabilities: ₹20,206 cr. Screener's borrowings (₹${n0(MOD.borrowings[ix('FY26')])} cr) include them. Net debt including leases was ₹15,274 cr, 0.85x EBITDA (company). Trade receivables were ₹4,939 cr (55 days), down from ₹7,059 cr (Mar-22) when Vi was not paying; Airtel owed ₹3,711 cr of them.` },
    { pair: [
      { type: 'column', title: 'Net debt incl. leases: ₹17,100-20,500 cr in FY22-24, ₹15,300 cr in FY26', unit: 'Net debt (₹ crore)', x: FYS, series: [{ name: 'Incl. leases', values: FYS.map(f => sg(f).netDebtIncl), fmt: 'num' }, { name: 'Excl. leases', values: FYS.map(f => sg(f).netDebtEx), fmt: 'num' }], labels: 'all', source: 'AR FY26 five-year snapshot (company definition)' },
      { type: 'line', title: 'Receivable days: 100 (FY21) when Vi stopped paying, 55 now', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings incl. lease liabilities', ...bi.map(i => tk('borrowings', i))],
      ['of which lease liabilities', '14,472', '16,219', '18,893', '20,206'],
      ['Cash and bank balances', ...bi.map(i => tk('cash', i))],
      ['Investments (liquid funds)', ...bi.map(i => tk('investments', i))],
      ['Net fixed assets incl. right-of-use assets', ...bi.map(i => tk('fixedAssets', i))],
    ], source: SRC.co + '. Screener schedules (lease liabilities); AR FY26 balance sheet and notes 18-19.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Bharti Airtel 51.26%; Indian funds have replaced Vodafone and foreign investors',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter 69% → 50% as Vodafone sold; domestic institutions up from 7% to 21%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 3.4 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis, after Ind AS 116)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation (incl. right-of-use assets)' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (forecast incl. lease additions)' },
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
  const vr = require('./INDUSTOWER.val').syncVal();
  if (vr.changed) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'INDUSTOWER.research.js')) ? require('./INDUSTOWER.research') : null;
  const report = {
    symbol: 'INDUSTOWER', listing: 'NSE: INDUSTOWER · BSE: 534816', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Telecom & Digital Infrastructure',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
