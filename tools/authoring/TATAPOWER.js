// Authoring source for the Tata Power initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; TATAPOWER.patch.js puts profit on
// the owners' basis and restores FY25-26 capex). Part B (TATAPOWER.research.js + part2-6, shared TATAPOWER.ctx.js /
// ctx2.js) adds the research chapters. TATAPOWER.val.js (which runs TATAPOWER.build.js first) writes the derived inputs
// into assumptions.json. Templates: ADANIENSOL (EV/EBITDA SOTP by segment), ADANIPOWER, NTPC (power SOTP), MARUTI.
// Usage: node tools/authoring/TATAPOWER.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'TATAPOWER', 'research');
// As-of guard (as in TCS.js): after a results update moves assumptions.asOf, the 30-Sep-2026 initiation text and the
// valuation inputs TATAPOWER.val.js derives are frozen; tools/publish.js runs this script, so it must do nothing then.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('TATAPOWER: model is past the initiation as-of; initiation.json and valuation inputs left unchanged (frozen).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MODEL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'TATAPOWER.json'), 'utf8')), MOD = MODEL.annual;
const FT = MODEL.forecast.F.treasury.map(t => Math.round(-t));
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && p <= 'Mar 2026');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8)).slice(5);
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]).slice(5);
const SRC = { co: 'Company filings, Screener.in (consolidated; profit to owners), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26') };
const nd = fy => MOD.borrowings[ix(fy)] - MOD.cash[ix(fy)] - MOD.investments[ix(fy)];
const cagr = (k, a, z) => (Math.pow(MOD[k][ix(z)] / MOD[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue 2.1x and operating EBITDA ~2x since FY20; profit to owners from ₹${n0(MOD.pat[ix('FY20')])} cr to ₹${n0(MOD.pat[ix('FY26')])} cr, but flat for three years`,
  blocks: [
    { p: `Revenue rose from ₹${n0(MOD.sales[ix('FY20')])} cr in FY20 to ₹${n0(MOD.sales[ix('FY26')])} cr in FY26. About ₹20,000 cr of that is the Odisha discoms, taken over in FY21-22, whose revenue is mostly power bought and passed on; most of the rest is solar EPC, rooftop and, from FY25, the cell and module plant. Operating EBITDA on Screener's basis (before other income and regulatory income) grew ${cagr('ebitda', 'FY20', 'FY26').toFixed(0)}% a year, from ₹${n0(MOD.ebitda[ix('FY20')])} cr to ₹${n0(MOD.ebitda[ix('FY26')])} cr; it dipped in FY26 only in revenue, because Mundra was shut for nine months. Profit to owners jumped in FY23 (₹${n0(MOD.pat[ix('FY23')])} cr) on Indonesian coal prices and Odisha, then stalled at ₹${n0(MOD.pat[ix('FY24')])}-${n0(MOD.pat[ix('FY25')])} cr: interest and depreciation rose with the RE build-out, Mundra's losses came and went, and the minorities' share rose from ₹299 cr (FY20) to ₹1,370 cr (FY26).` },
    { pair: [
      { type: 'column', title: 'Operating EBITDA (Screener basis): ~12% a year since FY20', unit: 'EBITDA before other income (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co + '. Company EBITDA (incl. other income and regulatory income) was ₹16,090 cr in FY26.' },
      { type: 'column', title: 'Profit to owners: a step up in FY23, then a plateau', unit: 'Net profit, owners (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. After exceptional items (FY25 −₹422 cr, FY26 −₹94 cr).' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: diluted by pass-through discom revenue', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
      { type: 'line', title: 'ROCE ~11%: barely above the cost of capital', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 20, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** Tata Power is four businesses with very different economics under one P&L: regulated wires and plants that earn a fixed return on equity, a renewables arm that grows with capex, a cell and module plant riding protection, and Mundra, which now earns its costs but no return. The consolidated margin and ROCE mean little; we forecast cluster by cluster (Forecasts chapter) and value on the multiple the whole has traded at.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `Capex from ₹${n0(MOD.capex[ix('FY21')])} cr (FY21) to ₹${n0(MOD.capex[ix('FY25')])} cr (FY25) and ₹25,000 cr guided for FY27; free cash flow negative every year since FY22`,
  blocks: [
    { p: `Over FY24-FY26 Tata Power generated ₹${n0(cash.cfo2)} cr of operating cash and spent ₹${n0(cash.cx2)} cr on fixed assets; over FY21-FY23, ₹${n0(cash.cfo1)} cr and ₹${n0(cash.cx1)} cr. On top of the gap came interest paid (₹15,473 cr over FY24-26) and dividends (₹2,965 cr, incl. to minorities); it was met by debt, by ₹5,412 cr of dividends from the JVs (mostly the Indonesian coal mines), and by equity: ₹2,996 cr in FY21 (mainly Tata Sons' ₹2,600 cr preferential issue) and ₹4,008 cr in FY23 (BlackRock and Mubadala's GreenForest into the renewables arm). FY27 guidance is a big step up: ₹25,000 cr (Q1 ₹5,375 cr, a record; Q2 'over ₹6,000-6,500 cr'), about half for renewables and the rest for FGD at the coal plants, transmission and distribution, and pumped storage. FY26 operating cash fell to ₹${n0(MOD.cfo[ix('FY26')])} cr as working capital and regulatory balances rose (Delhi's regulatory assets reached ₹4,940 cr by Jun-2026).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: the gap is widening', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co + '. FY25-26 capex from the company cash flow via MOSL (Screener files it under other investing items).' },
      { type: 'column', title: 'Capex: ₹13,700 cr in FY26 to ~₹24,000 cr a year (GAM)', unit: 'Capex (₹ crore)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Capex', values: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => MOD.capex[ix(f)]), ...MODEL.forecast.F.capex], fmt: 'num' }], labels: 'all', source: 'Screener.in; MOSL (FY25-26); GAM FY27-29E (guidance ₹25,000 cr for FY27)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      { hl: true, cells: ['**Left over before interest, dividends and investments**', `**${n0(cash.cfo1 - cash.cx1)}**`, `**${n0(cash.cfo2 - cash.cx2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2)}**`] },
      ['Dividends received from JVs (mostly the Indonesian coal mines)', '7,012', '5,412', '12,424'],
      ['Memo: borrowings at the end', `${n0(MOD.borrowings[ix('FY23')])} (Mar-23)`, `${n0(MOD.borrowings[ix('FY26')])} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated); MOSL for FY25-26 capex. Borrowings include lease liabilities (₹5,019 cr at Mar-26).' } },
    { callout: '**The capital question:** a solar plant at ₹3-3.5 a unit earns roughly a 10-12% EBITDA yield on its cost; a regulated wire earns 15.5% on the 30% that is equity. Both are fair returns that, funded 70-75% with debt at ~7.5%, leave modest equity returns (consolidated ROE 10-13%). Growth at ₹24,000-25,000 cr a year adds value only if projects come in on time and on budget; it does not compound the way the FY30 aspiration (PAT ₹10,000 cr, 2.7x FY26) implies.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt ₹56,122 cr at Mar-26 and ₹61,238 cr at Jun-26 (3.4x EBITDA, company basis), rising; AA+ rating intact',
  blocks: [
    { p: `At Mar-2026 borrowings (incl. leases) were ₹${n0(MOD.borrowings[ix('FY26')])} cr against ₹${n0(MOD.cash[ix('FY26')])} cr of cash and ₹${n0(MOD.investments[ix('FY26')])} cr of investments (mostly the JVs and associates at book): net debt ₹${n0(nd('FY26'))} cr on Screener's basis, ₹56,122 cr on the company's (gross debt less cash; 3.34x underlying EBITDA, 1.18x equity). It was ₹44,672 cr a year earlier and ₹61,238 cr by Jun-2026 (3.41x). Debt sits where the growth is: ₹31,734 cr in the RE generating companies and ₹4,498 cr in TP Solar, against ₹23,966 cr in the standalone company (Mumbai, Mundra), ₹5,624 cr in Odisha and ₹3,197 cr in the coal holding companies. Debtor days fell from ${RR('Debtor Days')[1]} (FY21) to ${RR('Debtor Days').at(-1)} (FY26); regulatory assets (to be recovered through future tariffs) were ₹10,790 cr at Jun-2026, ₹4,940 cr of them in Delhi.` },
    { pair: [
      { type: 'column', title: `Net debt (Screener basis): ₹${n0(nd('FY24'))} cr (FY24) → ₹${n0(nd('FY26'))} cr (FY26) → ~₹${n0(Math.round(FT[2] / 1000) * 1000)} cr (FY29E)`, unit: 'Net debt (₹ crore)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => Math.round(nd(f))), ...FT], fmt: 'num' }], labels: 'all', source: 'Screener basis (borrowings incl. leases less cash and investments); FY27-29E GAM model' },
      { type: 'line', title: 'Debtor days: roughly halved since FY21', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(MOD.netWorth[ix(f)]))],
      ['Minorities (in other liabilities)', '5,417', '5,977', '6,765', '8,071'],
      ['Borrowings (incl. leases)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(MOD.borrowings[ix(f)]))],
      ['Cash and bank balances', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(MOD.cash[ix(f)]))],
      ['Investments (JVs and associates at book, other)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(MOD.investments[ix(f)]))],
      ['Net fixed assets', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(MOD.fixedAssets[ix(f)]))],
      ['Capital work in progress', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(MOD.cwip[ix(f)]))],
    ], source: SRC.co + '. Ratings: AA+/Stable (CRISIL, ICRA, India Ratings, CARE); S&P BBB/Stable; Moody\'s Ba1/Positive.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Tata Sons and group 46.86%, unchanged; domestic institutions up from 15.5% to 18.1% since Mar-2024; 40 lakh retail holders',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions buying, retail thinning', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
      { type: 'column', title: 'Shareholders: 46.7 lakh (Mar-25) to 40.0 lakh (Jun-26)', unit: 'Number of shareholders', x: MODEL.shareholding.periods, series: [{ name: 'Shareholders', values: MODEL.shareholding.rows['No. of Shareholders'], fmt: 'num' }], labels: 'ends', source: 'Screener.in (quarterly shareholding pattern, to Jun-2026). Promoters flat at 46.86% throughout.' },
    ] },
  ],
};
module.exports = { financials, capital, balance, ownershipBase, RD, SRC, n0, RR, RL, MOD, ix };
if (require.main === module) require('./TATAPOWER.partA2').main(module.exports);
