// Authoring source for the Adani Energy Solutions initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; ADANIENSOL.patch.js puts profit on
// the owners' basis and EPS on the post-QIP share count). Part B (ADANIENSOL.research.js + part2-6, shared
// ADANIENSOL.ctx.js/ctx2.js) adds the research chapters. ADANIENSOL.val.js (which runs ADANIENSOL.build.js first)
// writes the derived inputs into assumptions.json.
// Templates: ADANIPOWER (EV/EBITDA SOTP less net debt), NTPC (power SOTP), MARUTI for depth.
// Usage: node tools/authoring/ADANIENSOL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ADANIENSOL', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MODEL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'ADANIENSOL.json'), 'utf8')), MOD = MODEL.annual;
const FT = MODEL.forecast.F.treasury.map(t => Math.round(-t));
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8)).slice(5);
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]).slice(5);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26') };
const nd = fy => MOD.borrowings[ix(fy)] - MOD.cash[ix(fy)] - MOD.investments[ix(fy)];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 2.4x and operating EBITDA up 1.9x since FY20; profit to owners stuck at ₹1,060-1,260 cr until FY26',
  blocks: [
    { p: `Revenue rose from ₹${n0(MOD.sales[ix('FY20')])} cr in FY20 to ₹${n0(MOD.sales[ix('FY26')])} cr in FY26, but a growing slice is construction booked under SCA accounting (₹7,636 cr of transmission and smart-meter SCA revenue in FY26) and traded power (₹1,091 cr), which carry thin margins. Operating EBITDA (before other income) rose from ₹${n0(MOD.ebitda[ix('FY20')])} cr to ₹${n0(MOD.ebitda[ix('FY26')])} cr, an 11% a year compound rate, as the operating transmission network grew to 20,023 ckm and the Mumbai regulated asset base reached ₹10,521 cr (+10% in FY26). Profit to owners was ₹${n0(MOD.pat[ix('FY21')])} cr in FY21 and ₹${n0(MOD.pat[ix('FY25')])} cr in FY25 (after a ₹1,506 cr loss on carving out the Dahanu plant), then ₹${n0(MOD.pat[ix('FY26')])} cr in FY26: interest and depreciation absorbed most of the EBITDA growth until FY26.` },
    { pair: [
      { type: 'column', title: 'Operating EBITDA: ~11% a year since FY20; our FY27-29E add the ESP', unit: 'EBITDA before other income (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co + '. Includes SCA construction margins.' },
      { type: 'column', title: 'Profit to owners: flat for five years, then up', unit: 'Net profit, owners (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY25 after the ₹1,506 cr Dahanu loss (owners\' share lower).' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin falls as SCA and traded revenue grow', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 50, source: SRC.co + '. A mix effect, not a loss of profitability: transmission tariffs still earn ~91% operating margins.' },
      { type: 'line', title: 'ROCE ~10%: a utility return', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 20, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** read the P&L by segment, not in total. Transmission tariffs (₹5,214 cr in FY26, ~91% EBITDA margin) and the Mumbai regulated return are the profit engine; SCA construction revenue is capex passing through the P&L at a 5-8% margin; the trading/ESP line was immaterial until Q1FY27, when it earned ₹590 cr in a quarter. Our forecasts and valuation are built segment by segment (Valuation chapter).' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capex from ₹4,700 cr (FY23) to ₹14,432 cr (FY26) and ₹21,000-25,000 cr a year guided; free cash flow negative since FY25',
  blocks: [
    { p: `Over FY24-FY26 AESL generated ₹${n0(cash.cfo2)} cr of operating cash and spent ₹${n0(cash.cx2)} cr on capex, plus ₹2,582 cr on acquisitions in FY25; it raised ₹8,373 cr of equity in the 2024 QIP and paid no dividend. Over FY21-FY23 it generated ₹${n0(cash.cfo1)} cr and spent ₹${n0(cash.cx1)} cr. Guidance is a step up again: FY27 ₹21,000-22,000 cr (transmission ~₹15,500 cr), FY28 ~₹23,000 cr, financed ~70:30 with debt, with net debt held at ~4.5-4.7x EBITDA. Returns are utility-like: ROCE ${RR('ROCE %').slice(-4).join('% / ')}% in FY23-FY26 (Screener), on assets that earn fixed or regulated tariffs for 25-35 years.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: the gap widens', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co + '. Capex = fixed assets purchased (includes SCA construction).' },
      { type: 'column', title: 'Capex by segment, FY26 (₹ crore)', unit: '₹ crore', x: ['Transmission', 'Smart metering', 'Distribution'], series: [{ name: 'Capex', values: [8793, 3556, 1883], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation; AR FY26' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      { hl: true, cells: ['**Left over before interest and acquisitions**', `**${n0(cash.cfo1 - cash.cx1)}**`, `**${n0(cash.cfo2 - cash.cx2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2)}**`] },
      ['Equity raised', '3,850 (IHC, FY23)', '8,373 (QIP, FY25)', '12,223'],
      ['Memo: borrowings at the end', `${n0(MOD.borrowings[ix('FY23')])} (Mar-23)`, `${n0(MOD.borrowings[ix('FY26')])} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated). Interest paid FY24-FY26 ₹10,274 cr.' } },
    { callout: '**The capital question:** a transmission line won at ~13% of its cost in annual tariff, 70% debt-funded, earns a low-teens return on equity for 35 years. That is good, durable business, but it is not high-return business, and every rupee of growth needs 30 paise of new equity. Internal accruals of roughly ₹4,000 cr a year (FY26 profit plus depreciation) cover the equity for ~₹13,000 cr of capex; at ₹21,000-25,000 cr a year the gap was filled by the Jul-2026 QIP (₹3,500 cr) and will need more.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt ₹39,268 cr at Mar-26 (4.5x EBITDA, company basis); we see ~5.5x by FY29E before any further equity',
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(MOD.borrowings[ix('FY26')])} cr against ₹${n0(MOD.cash[ix('FY26')])} cr of cash and ₹${n0(MOD.investments[ix('FY26')])} cr of investments: net debt ₹${n0(nd('FY26'))} cr on Screener's basis, ₹39,268 cr on the company's (which, among other differences, leaves out ₹1,405 cr of QIA shareholder sub-debt). Net debt was ₹30,076 cr a year earlier. Ratings: AA+ (AESL), AAA (AEML), investment grade BBB-/Baa3 for the dollar-bond transmission group. Trade receivables rose to ₹5,734 cr (debtor days ${RR('Debtor Days').slice(-3).join(' / ')} in FY24-FY26), mostly from Mumbai consumers, state utilities and the transmission pool; the 'other asset items' line rose from ₹16,743 cr to ₹29,400 cr, largely SCA financial assets (construction to be recovered through tariffs) and regulatory balances.` },
    { pair: [
      { type: 'column', title: `Net debt (Screener basis): ₹${n0(nd('FY25'))} cr (FY25) → ₹${n0(nd('FY26'))} cr (FY26), rising`, unit: 'Net debt (₹ crore)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => Math.round(nd(f))), ...FT], fmt: 'num' }], labels: 'all', source: 'Screener basis (borrowings less cash and investments); FY27-29E GAM model, before the ₹3,500 cr Jul-2026 QIP cash' },
      { type: 'line', title: 'Debtor days', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(MOD.netWorth[ix(f)]))],
      ['Borrowings', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(MOD.borrowings[ix(f)]))],
      ['Cash and bank balances', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(MOD.cash[ix(f)]))],
      ['Investments', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(MOD.investments[ix(f)]))],
      ['Net fixed assets', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(MOD.fixedAssets[ix(f)]))],
      ['Capital work in progress', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(MOD.cwip[ix(f)]))],
      ['Other assets (incl. cash, receivables, SCA financial assets)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(MOD.otherAssets[ix(f)]))],
    ], source: SRC.co + '. Minorities (QIA in AEML) ₹1,098 cr at Mar-26 sit in other liabilities on Screener.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 74.71% at Jun-2026, foreign funds down from 21% to 10%, Indian institutions up from 4% to 12%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds selling, Indian institutions buying', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Promoter stake', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};
module.exports = { financials, capital, balance, ownershipBase, RD, SRC, n0, RR, RL, MOD, ix };
if (require.main === module) require('./ADANIENSOL.partA2').main(module.exports);
