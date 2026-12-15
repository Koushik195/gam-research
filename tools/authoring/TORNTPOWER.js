// Authoring source for the Torrent Power initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; TORNTPOWER.patch.js puts profit on
// the owners' basis). Part B (TORNTPOWER.research.js + part files, shared TORNTPOWER.ctx.js) adds the research chapters.
// TORNTPOWER.val.js first writes the derived valuation inputs into assumptions.json.
// Templates: ADANIPOWER (EV/EBITDA SOTP less net debt), NTPC/POWERGRID (power peer set, regulated returns), MARUTI (depth).
// Usage: node tools/authoring/TORNTPOWER.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'TORNTPOWER', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MODEL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'TORNTPOWER.json'), 'utf8'));
const MOD = MODEL.annual, FF = MODEL.forecast.F, NDF = FF.treasury.map(t => Math.round(-t)), NDE = NDF.map((x, i) => (x / FF.ebitda[i]).toFixed(1));
const SEG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: sum('dividendsPaid', 'FY21', 'FY23'), dv2: sum('dividendsPaid', 'FY24', 'FY26') };
const sg = fy => SEG.find(a => a.fy === fy);
const sy = ['FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, fy) => MOD[k][ix(fy)];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue doubled in seven years; EBITDA grew ~8% a year; profit swings with gas, impairments and tax one-offs',
  blocks: [
    { p: `Revenue went from ₹${n0(v('sales', 'FY20'))} cr in FY20 to ₹${n0(v('sales', 'FY23'))} cr in FY23 and ₹${n0(v('sales', 'FY26'))} cr in FY26. Two things did most of it: the DNH&DD licence (51%, from Apr-2022), which added ~10,000 MU of industrial load, and the sale of LNG cargoes (RLNG trading ₹3,069 cr in FY23, ₹1,641 cr in FY26). Both are low-margin pass-through revenue, which is why the EBITDA margin fell from ${n0(v('ebitdaMargin', 'FY21'))}% (FY21) to ${n0(v('ebitdaMargin', 'FY26'))}% (FY26) while operating EBITDA (before other income) rose from ₹${n0(v('ebitda', 'FY20'))} cr (FY20) to ₹${n0(v('ebitda', 'FY26'))} cr (FY26), ~7.6% a year. Profit to owners is noisier: FY20 and FY22 carried DGEN impairments (FY22 ₹928 cr after tax), FY25 a one-time ₹637 cr deferred-tax reversal. Before that reversal, FY25 profit was ₹2,351 cr; FY26 was ₹${n0(v('pat', 'FY26'))} cr.` },
    { pair: [
      { type: 'stacked', title: 'Segment PBDIT: distribution carries the group; gas swings', unit: 'Segment result before depreciation and interest (₹ crore)', x: sy, series: [{ name: 'Transmission & distribution', values: sy.map(f => sg(f).tdEb), fmt: 'num' }, { name: 'Generation', values: sy.map(f => sg(f).genEb), fmt: 'num' }, { name: 'Renewables', values: sy.map(f => sg(f).reEb), fmt: 'num' }], labels: 'none', source: 'Annual reports FY24-FY26, segment notes (includes other income allocated to segments)' },
      { type: 'column', title: 'Profit to owners: impairments in FY20/FY22, a tax one-off in FY25', unit: 'Net profit, owners (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY25 includes the ₹637 cr deferred-tax reversal; forecasts carry no one-offs.' },
    ] },
    { pair: [
      { type: 'column', title: 'Operating EBITDA (before other income)', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY27E onwards includes Nabha Power (from 25-Jun-2026).' },
      { type: 'line', title: 'EBITDA margin: diluted by DNH&DD and LNG trading from FY23', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 35, source: SRC.co },
    ] },
    { callout: '**Our view:** the earnings engine is the distribution business: T&D PBDIT rose from ₹2,665 cr (FY23) to ₹3,793 cr (FY26), +12.5% a year, on regulated equity growth and loss cuts. Generation earned ₹1,148-1,654 cr a year depending on gas and LNG prices; renewables ₹860-1,012 cr. The next three years add Nabha (~₹1,000 cr) and ~3.8 GWp of renewables, but also ~₹46,000 cr of spending and debt that earns little until FY30.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capex went from ₹1,296 cr (FY21) to ₹7,705 cr in cash (FY26; ₹8,681 cr segment capex); we model ~₹13,000 cr a year plus Nabha',
  blocks: [
    { p: `Over FY24-FY26 Torrent generated ₹${n0(cash.cfo2)} cr of operating cash, spent ₹${n0(cash.cx2)} cr on capex and paid ₹${n0(cash.dv2)} cr of dividends; the ₹3,440 cr QIP (Dec-2024) filled the gap and prepaid ₹2,625 cr of loans. Over FY21-FY23: ₹${n0(cash.cfo1)} cr of operating cash, ₹${n0(cash.cx1)} cr of capex and ₹${n0(cash.dv1)} cr of dividends. The plan is now of another order: ~₹80,000 cr over FY27-FY32 (Elara) across renewables (₹29,638 cr pipeline), Raigad pumped storage (₹14,000 cr), Anuppur (₹23,000 cr) and distribution, plus Nabha (EV ₹6,889 cr). Returns are regulated-utility returns: ROCE ${RR('ROCE %').slice(-5).join('% / ')}% in FY22-FY26 (Screener).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex overtook cash in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: mid-teens, a regulated-utility return', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over before acquisitions and interest**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: borrowings at the end', `${n0(v('borrowings', 'FY23'))} (Mar-23)`, `${n0(v('borrowings', 'FY26'))} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated). QIP net proceeds ₹3,440 cr in FY25 (AR FY25).' } },
    { callout: '**The capital question:** each part of the plan earns a regulated or contracted return in the low-to-mid teens on equity (GERC RoE up to 15.5%; Anuppur at a fixed ₹5.829/kWh; Raigad at a fixed ~₹1,680 cr a year), but only after it is built. Raigad (SCOD Oct-2028) and Anuppur (66-72 months from the PPA) earn nothing before FY30, and the money is borrowed now.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt ₹11,609 cr at Mar-26 (2.1x EBITDA); after Nabha and the plan we see ~₹${n0(Math.round(NDF[2] / 1000) * 1000)} cr by FY29E`,
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(v('borrowings', 'FY26'))} cr against ₹${n0(v('cash', 'FY26'))} cr of cash and ₹${n0(v('investments', 'FY26'))} cr of investments: net debt ₹${n0(v('netDebt', 'FY26'))} cr on Screener's basis (company: ₹11,417 cr, 2.06x EBITDA; FY25 ₹7,504 cr, 1.41x). Long-term debt ₹13,739 cr at a 7.88% average rate; AA+/Stable from CRISIL and India Ratings. Nabha added ~₹6,500 cr of debt in June 2026, and shareholders were asked to raise the borrowing limit from ₹25,000 cr to ₹35,000 cr (management expects ~₹24,000 cr "over the near term"). On our capex, net debt reaches ₹${NDF.map(n0).join(' / ')} cr at Mar-27E/28E/29E, ${NDE.join('x / ')}x EBITDA (MOSL: 3.8x / 4.4x / 4.4x). We assume no new equity; a QIP is likely before FY29.` },
    { pair: [
      { type: 'column', title: 'Net debt: flat for five years, then a step up', unit: 'Net debt (₹ crore, Screener basis; forecasts = model)', x: ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => Math.round(v('netDebt', f))), ...NDF], fmt: 'num' }], labels: 'all', source: SRC.co + '. FY27E includes Nabha (EV ₹6,889 cr).' },
      { type: 'line', title: 'Debtor days: ~30, a cash-collecting utility', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ...[['Net worth (owners)', 'netWorth'], ['Borrowings (incl. leases)', 'borrowings'], ['Cash and bank balances', 'cash'], ['Investments', 'investments'], ['Net fixed assets', 'fixedAssets'], ['Capital work in progress', 'cwip']].map(([l, k]) => [l, ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(v(k, f)))]),
    ], source: SRC.co + '. Regulatory deferral balances (₹2,348 cr accrued gap at Mar-26) sit in other assets.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Mehta family 51.09%; Indian institutions 22.7%, foreign funds 8.5%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian institutions up, foreign funds flat', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 1.6 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', values: MODEL.shareholding.rows['No. of Shareholders'], fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated; profit and EPS to owners)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before other income)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' }, { key: 'otherIncome', name: 'Other income (FY20/FY22: net of impairment)' }, { name: 'Finance cost', fn: "i < 12 ? g('A.interest')[i] : g('F.interest')[i - 12]" },
      { key: 'pbt', name: 'Profit before tax' }, { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./TORNTPOWER.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'TORNTPOWER.research.js')) ? require('./TORNTPOWER.research') : null;
  const report = {
    symbol: 'TORNTPOWER', listing: 'NSE: TORNTPOWER · BSE: 532779', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Power & Utilities',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
