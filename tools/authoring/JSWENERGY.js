// Authoring source for the JSW Energy initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; JSWENERGY.patch.js puts profit on
// the owners' basis and FY26 EPS on the 183.35 cr shares of 30-Sep-2026). Part B (JSWENERGY.research.js + part2-6,
// shared JSWENERGY.ctx.js/ctx2.js) adds the research chapters. JSWENERGY.val.js first writes the derived valuation
// inputs into assumptions.json. Templates: ADANIGREEN / ADANIENSOL (EV/EBITDA SOTP less net debt), MARUTI for depth.
// Engine workarounds (wave34-common.md, 15-Dec): finance cost rows use `fn` over A.interest/F.interest (no fin.interest);
// shareholder counts are passed as values; charts with more than four series mark the extras grey.
// Usage: node tools/authoring/JSWENERGY.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JSWENERGY', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('JSWENERGY: model is past the initiation as-of; initiation.json and valuation inputs left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MODEL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'JSWENERGY.json'), 'utf8'));
const MOD = MODEL.annual, QIP = 4000, FT = MODEL.forecast.F.treasury.map(t => Math.round(-t - QIP));
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p) && p >= 'Mar 2019');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26') };
const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], at = (k, f) => MOD[k][ix(f)];
const nd = f => at('borrowings', f) - at('cash', f) - at('investments', f), nd26 = nd('FY26');
const use26 = Math.round((at('interest', 'FY26') + at('dep', 'FY26')) / at('ebitda', 'FY26') * 100);
const SHH = MODEL.shareholding, iSH = SHH.periods.map((p, i) => i).filter(i => SHH.periods[i] >= 'Mar 2021' || /20(2[1-6])/.test(SHH.periods[i]));

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'EBITDA up 3.5x since FY21, mostly bought; interest and depreciation now take ~90% of it',
  blocks: [
    { p: `From FY21 to FY26 revenue went from ₹${n0(at('sales', 'FY21'))} cr to ₹${n0(at('sales', 'FY26'))} cr and operating EBITDA (Screener, before other income) from ₹${n0(at('ebitda', 'FY21'))} cr to ₹${n0(at('ebitda', 'FY26'))} cr. Most of the step-up came in two jumps, both from acquisitions: FY24 (+64%), the first full year of Mytrah's 1,753 MW of wind and solar, and FY26 (+93%), the first full year of KSK Mahanadi (1,800 MW of coal) and O2 Power (1,343 MW of renewables). Organic growth between the jumps was slow: EBITDA fell 3% in FY25. The price of buying growth with debt shows below EBITDA: in FY26 finance cost (₹${n0(at('interest', 'FY26'))} cr) and depreciation (₹${n0(at('dep', 'FY26'))} cr) took ${use26}% of EBITDA. Profit to owners was ₹${n0(at('pat', 'FY26'))} cr, but ₹1,016 cr of that was a one-time deferred-tax credit on past losses of acquired companies (AR FY26); without it, and with ₹523 cr going to minorities, the year's underlying profit to owners was ~₹1,200 cr, below FY22's ₹1,729 cr.` },
    { pair: [
      { type: 'column', title: 'Operating EBITDA: ₹2,913 cr (FY21) → ₹10,068 cr (FY26) → ~₹16,100 cr (FY29E)', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY27-29E GAM estimates.' },
      { type: 'stacked', title: 'Where EBITDA goes: interest and depreciation took 89% in FY26', unit: '₹ crore', x: yrs, series: [{ name: 'Finance cost', values: yrs.map(f => at('interest', f)), fmt: 'num' }, { name: 'Depreciation', values: yrs.map(f => at('dep', f)), fmt: 'num' }, { name: 'Profit before tax', values: yrs.map(f => at('pbt', f)), fmt: 'num' }], labels: 'none', source: 'Screener.in (PBT after other income and exceptional items)' },
    ] },
    { pair: [
      { type: 'column', title: 'Profit to owners: ₹1,500-2,200 cr for five years; lower in FY27E without FY26\'s tax credit', unit: 'Net profit, owners (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY26 includes ₹1,016 cr of deferred-tax credits; FY27-29E carry none.' },
      { type: 'line', title: 'EBITDA margin rises as renewables grow (80% margin vs thermal\'s ~40%)', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 20, max: 70, source: SRC.co + '. FY23 diluted by costly imported coal.' },
    ] },
    { callout: '**Our view:** JSW Energy has become a much bigger company without becoming a more profitable one per share. Acquisitions bought EBITDA at reasonable prices, but they were paid for with debt, so interest and depreciation rose as fast as EBITDA, and the share count rose 12% (QIPs in 2024 and 2026, a preferential issue in 2026). Equity value now depends on the ~14 GW under construction earning its returns once built, and on leverage falling from ~6x to below 5x as management promises.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & funding', kicker: 'Capital allocation', title: '₹32,000 cr of capex and ~₹29,000 cr of acquisitions in six years; FY27 alone ₹20,000 cr of capex',
  blocks: [
    { p: `Over FY24-FY26 JSW Energy generated ₹${n0(cash.cfo2)} cr of operating cash and spent ₹${n0(cash.cx2)} cr on capex (Screener cash flow), plus ₹25,232 cr on acquisitions (KSK Mahanadi, O2 Power, Hetero, Tidong; Screener 'other investing') in FY25-FY26 alone; over FY21-FY23 it generated ₹${n0(cash.cfo1)} cr and spent ₹${n0(cash.cx1)} cr. The gap was filled by borrowings (₹${n0(at('borrowings', 'FY21'))} cr at Mar-21 → ₹${n0(at('borrowings', 'FY26'))} cr at Mar-26) and by equity: a ₹5,000 cr QIP (Apr-2024), the promoters' ₹3,000 cr of shares and warrants (Jan-2026; ₹1,875 cr still due) and a ₹4,000 cr QIP (May-2026), plus ₹3,150 cr from selling a third of its JSW Steel shares. FY27 capex is guided at ₹20,000 cr, twice FY26's ₹10,310 cr. Returns are low while so much is being built or digested: ROCE ${RR('ROCE %').slice(-5).join('% / ')}% in FY22-FY26 (Screener).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex (acquisitions excluded)', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 6-12% for five years', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 15, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Acquisitions and other investing (net)', '−3,378', '−25,717', '−29,095'],
      { hl: true, cells: ['**Gap before financing**', `**${n0(cash.cfo1 - cash.cx1 - 3378)}**`, `**${n0(cash.cfo2 - cash.cx2 - 25717)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - 29095)}**`] },
      ['Equity raised (QIP FY25; preferential shares FY26; the ₹625 cr warrant money sits in other financing)', '–', '5,449', '5,449'],
      ['Memo: borrowings at the end', `${n0(at('borrowings', 'FY23'))} (Mar-23)`, `${n0(at('borrowings', 'FY26'))} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated; other investing incl. acquisitions FY21-23 −871/+522/−3,029 and FY24-26 −485/−16,536/−8,696); AR FY26. After Mar-26: QIP ₹4,000 cr (May-2026) and JSW Steel share sale ₹3,150 cr.' } },
    { callout: '**The capital question:** a megawatt of wind or solar costs ~₹5-5.5 cr and earns ~₹0.6-0.65 cr of EBITDA a year (~12% pre-tax; our FY28E: 2.18 MU per MW at ₹2.80 per kWh); a new coal unit costs ₹8-9 cr/MW; pumped storage ~₹5 cr/MW at "high-teen" equity IRRs (management). JSW Energy\'s best returns came from buying distressed plants cheaply (Mahanadi, Utkal). Growth from here is mostly greenfield at lower returns, ~75-80% debt-funded.' },
  ],
};

module.exports = { financials, capital, RD, MODEL, MOD, FT, nd, nd26, at, n0, SRC, RL, RR, iSH };
if (require.main === module) require('./JSWENERGY.partA2').main();
