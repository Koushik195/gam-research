// Authoring source for the Nava Ltd initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; NAVA.patch.js puts profit on the
// owners' basis and corrects FY23-FY24 EPS). Part B (NAVA.research.js + part files, shared NAVA.ctx.js) adds the research
// chapters. NAVA.val.js first writes the derived valuation inputs into assumptions.json (forecast builds: NAVA.build.js).
// Templates: TORNTPOWER (segment SOTP, private utility), TATAPOWER (subsidiaries, minorities), ADANIPOWER, MARUTI (depth).
// Usage: node tools/authoring/NAVA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'NAVA', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/NAVA.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('NAVA: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MODEL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'NAVA.json'), 'utf8'));
const MOD = MODEL.annual, FF = MODEL.forecast.F, NDF = FF.treasury.map(t => Math.round(-t));
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; profit to owners), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: sum('dividendsPaid', 'FY21', 'FY23'), dv2: sum('dividendsPaid', 'FY24', 'FY26') };
const v = (k, fy) => MOD[k][ix(fy)];
const debtCut = v('borrowings', 'FY21') - v('borrowings', 'FY24');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Ten years in three acts: Maamba starts (FY18), ZESCO stops paying (FY19-22), the award pays out (FY23-26)',
  blocks: [
    { p: `Revenue jumped 74% in FY18 when the 300 MW Maamba plant started selling to ZESCO, and has grown slowly since: ₹${n0(v('sales', 'FY19'))} cr in FY19, ₹${n0(v('sales', 'FY23'))} cr in FY23, ₹${n0(v('sales', 'FY26'))} cr in FY26. EBITDA (before other income) has sat at ₹1,070-1,835 cr a year since FY19; the swings come from Zambia's credit-loss provisions and their write-backs (₹322 cr charged in FY22; ₹195 cr, ₹145 cr and ₹137 cr written back in FY24-FY26) and from ferro-alloy prices. Profit to owners was held down until FY22 by ~₹320-400 cr a year of interest on Maamba's project debt while ZESCO's arrears grew; after the Dec-2022 award, arrears were collected, the debt was prepaid and interest fell to ₹${n0(v('interest', 'FY25'))} cr (FY25). Profit to owners rose from ₹${n0(v('pat', 'FY22'))} cr (FY22) to ₹${n0(v('pat', 'FY25'))} cr (FY25), then fell to ₹${n0(v('pat', 'FY26'))} cr in FY26 as Maamba's power tax holiday ended and a ₹262 cr deferred-tax charge on the kwacha's rise was booked.` },
    { pair: [
      { type: 'column', title: 'EBITDA before other income: flat for seven years', unit: 'EBITDA (₹ crore; FY27-29E GAM)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co + '. Reported; includes ECL provisions/write-backs (FY22 −₹322 cr; FY24-26 +₹195 / 145 / 137 cr). FY28-29E include Phase II.' },
      { type: 'column', title: 'Profit to owners: the award and debt-free Maamba lifted it; tax and kwacha cut FY26', unit: 'Net profit, owners (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY23-FY24 owners\' profit from the annual reports (Screener shows profit before minorities).' },
    ] },
    { pair: [
      { type: 'column', title: 'Interest cost: from ₹397 cr (FY23) to ₹12 cr (FY26)', unit: 'Finance cost (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Finance cost', ref: 'A.interest', fmt: 'num' }], labels: 'all', source: SRC.co + '. Phase II interest is capitalised until commissioning.' },
      { type: 'line', title: 'EBITDA margin: 40-46% since FY19', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 60, source: SRC.co },
    ] },
    { callout: '**Our view:** the history is a Zambian credit story more than an operating one. Maamba has run at ~90% load factor every year; what changed was whether ZESCO paid. Since the award it has, and that turned a heavily indebted company with ₹4,000+ cr stuck in receivables into one with net cash. The next leg is a build-out (Phase II, solar, sugar) funded again by Zambian debt and again sold mostly to ZESCO.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `Cash went to repaying debt (−₹${n0(debtCut)} cr FY21-24) and to shareholders; now it goes to Zambia again`,
  blocks: [
    { p: `Over FY24-FY26 Nava generated ₹${n0(cash.cfo2)} cr of operating cash (the ZESCO arrears coming in), spent ₹${n0(cash.cx2)} cr on capex and paid ₹${n0(cash.dv2)} cr of dividends (incl. Maamba's dividends to ZCCM-IH); it also bought back ₹360 cr of shares (Mar-2025) and cut borrowings from ₹${n0(v('borrowings', 'FY23'))} cr (Mar-23) to ₹${n0(v('borrowings', 'FY24'))} cr (Mar-24). Over FY21-FY23: ₹${n0(cash.cfo1)} cr of operating cash, ₹${n0(cash.cx1)} cr of capex, ₹${n0(cash.dv1)} cr of dividends and a ₹150 cr open-market buyback (2021). Capex rose to ₹${n0(v('capex', 'FY25'))} cr in FY25 and ₹${n0(v('capex', 'FY26'))} cr in FY26 (Phase II, solar, sugar, avocado); we model ₹${FF.capex.map(n0).join(' / ')} cr in FY27-29E. ROCE (Screener) ${RR('ROCE %').slice(-5).join('% / ')}% in FY22-FY26.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: the award years, then the build-out', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: low-to-mid teens', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid (incl. to ZCCM-IH)', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over for debt, buybacks and cash**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: borrowings at the end', `${n0(v('borrowings', 'FY23'))} (Mar-23)`, `${n0(v('borrowings', 'FY26'))} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated); buybacks from BSE filings (₹150 cr 2021; ₹360 cr Mar-2025).' } },
    { callout: '**The capital question:** Phase II (US$400 m) earns a contracted US$ tariff from the same buyer and adds ~70% to Maamba\'s power output, a sensible use of an existing site. The avocado farm (US$55 m) and sugar complex (US$200 m) are new businesses for Nava in a new country segment; their returns are unproven and they absorb cash that could otherwise reach shareholders.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `From ₹${n0(v('netDebt', 'FY21'))} cr of net debt (FY21) to ₹${n0(-v('netDebt', 'FY26'))} cr of net cash (FY26); back to net debt in FY27-28E`,
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(v('borrowings', 'FY26'))} cr, almost all of it Phase II project debt in Zambia (₹2,032 cr: NAPSA ₹1,507 cr at 9%, Zanaco, Indo Zambia Bank, ZICB, ZCCM-IH) plus ₹127 cr for the solar plant; cash ₹${n0(v('cash', 'FY26'))} cr and investments ₹${n0(v('investments', 'FY26'))} cr (company: liquidity ₹3,446 cr). Net cash ₹${n0(-v('netDebt', 'FY26'))} cr on Screener's basis, but ZCCM-IH's minority interest (₹2,019 cr at book) is a claim on Maamba too. As the remaining Phase II (US$290 m in all), solar (US$63 m) and sugar (US$100 m) loans are drawn and the projects are paid for, we see ${['Mar-27E', 'Mar-28E', 'Mar-29E'].map((d, i) => `${NDF[i] >= 0 ? 'net debt' : 'net cash'} of ₹${n0(Math.abs(NDF[i]))} cr at ${d}`).join(', ')} (Screener basis, before minorities). Nava itself carries CRISIL A/Stable; standalone debt is ₹37 cr.` },
    { pair: [
      { type: 'column', title: 'Net debt (negative = net cash)', unit: '₹ crore, Screener basis; forecasts = model', x: ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => Math.round(v('netDebt', f))), ...NDF], fmt: 'num' }], labels: 'all', source: SRC.co + '. Excludes minorities (₹2,019 cr at Mar-26).' },
      { type: 'line', title: 'Debtor days: from 290 (FY20) to 81 (FY26) as ZESCO paid', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ...[['Net worth (owners)', 'netWorth'], ['Borrowings (incl. leases)', 'borrowings'], ['Cash and bank balances', 'cash'], ['Investments', 'investments'], ['Trade receivables', 'receivables'], ['Net fixed assets', 'fixedAssets'], ['Capital work in progress', 'cwip']].map(([l, k]) => [l, ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(v(k, f)))]),
      ['Minority interest (ZCCM-IH)', '1,082', '1,412', '1,800', '2,019'],
    ], source: SRC.co + '. Receivables include the ZESCO arrears (US$28 m left at Mar-26).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Devineni family 50.03%; foreign funds ~10%; Indian institutions under 1%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters up after the buyback; institutions barely present', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 60,000 shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', values: MODEL.shareholding.rows['No. of Shareholders'], fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated; profit and EPS to owners)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before other income; incl. ECL)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' }, { key: 'otherIncome', name: 'Other income (incl. exceptional items)' }, { name: 'Finance cost', fn: "i < 12 ? g('A.interest')[i] : g('F.interest')[i - 12]" },
      { key: 'pbt', name: 'Profit before tax' }, { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹, split-adjusted)', fmt: 'n2' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./NAVA.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'NAVA.research.js')) ? require('./NAVA.research') : null;
  const report = {
    symbol: 'NAVA', listing: 'NSE: NAVA · BSE: 513023', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Power & Utilities',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
