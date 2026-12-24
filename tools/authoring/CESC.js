// Authoring source for the CESC initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; CESC.patch.js puts profit and EPS on
// the owners' basis and realigns Tax % / payout). Part B (CESC.research.js + part files, shared CESC.ctx.js) adds the
// research chapters. CESC.val.js first runs CESC.build.js and writes the derived valuation inputs into assumptions.json.
// Templates: TORNTPOWER (power SOTP), NHPC (P/B on exact book), TATAPOWER (cluster builds), MARUTI (depth).
// Usage: node tools/authoring/CESC.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CESC', 'research');
// As-of guard (as in TCS.js): after a results update moves assumptions.asOf, the 30-Sep-2026 initiation text and the
// valuation inputs CESC.val.js derives are frozen; tools/publish.js runs this script, so it must do nothing then.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CESC: model is past the initiation as-of; initiation.json and valuation inputs left unchanged (frozen).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MODEL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'CESC.json'), 'utf8'));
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
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue +75% in seven years; profit to owners +30%: a regulated utility that grows book, not margins',
  blocks: [
    { p: `Revenue went from ₹${n0(v('sales', 'FY19'))} cr in FY19 to ₹${n0(v('sales', 'FY26'))} cr in FY26, mostly from distribution: Noida's units grew ~8% a year, the Rajasthan and Malegaon franchises (low-margin, bought power resold) were added in FY17-FY20 and Chandigarh from Feb-2025. Screener's operating EBITDA, which leaves out regulatory income and other income, fell from ₹${n0(v('ebitda', 'FY21'))} cr (FY21) to ₹${n0(v('ebitda', 'FY23'))} cr (FY23) when coal and bought-in power costs ran ahead of Kolkata's tariff, and recovered to ₹${n0(v('ebitda', 'FY26'))} cr (FY26) as fuel surcharges were allowed. The gap was filled by regulatory income: ₹${n0(sg('FY23').reg)} / ${n0(sg('FY24').reg)} / ${n0(sg('FY25').reg)} / ${n0(sg('FY26').reg)} cr in FY23-FY26, the cost the regulator allows but has not yet billed. Company EBITDA including it was steadier: ₹${sy.map(f => n0(sg(f).coEb)).join(' / ')} cr. Profit to owners crept from ₹${n0(v('pat', 'FY19'))} cr to ₹${n0(v('pat', 'FY26'))} cr: return on equity stayed at 12-14% because the regulator caps it.` },
    { pair: [
      { type: 'stacked', title: 'Company EBITDA by cluster: Kolkata is half; the subsidiaries the growth', unit: 'EBITDA incl. other and regulatory income (₹ crore)', x: sy, series: [{ name: 'Kolkata licence', values: sy.map(f => sg(f).kolEb), fmt: 'num' }, { name: 'Thermal subsidiaries', values: sy.map(f => sg(f).genEb), fmt: 'num' }, { name: 'Other distribution', values: sy.map(f => sg(f).distEb), fmt: 'num' }, { name: 'Renewables', values: sy.map(f => sg(f).reEb), fmt: 'num' }], labels: 'none', source: 'Q4FY24 and Q4FY26 presentations (subsidiary tables); renewables FY26 GAM estimate' },
      { type: 'column', title: 'Profit to owners: ₹1,300-1,550 cr a year, slow and steady', unit: 'Net profit, owners (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. Profit after minorities (Noida 27.3%, Crescent, Purvah).' },
    ] },
    { pair: [
      { type: 'column', title: 'Operating EBITDA (Screener basis: before other and regulatory income)', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY27E onwards includes renewables (Purvah and, from Nov-2026, the ReNew SPVs).' },
      { type: 'column', title: 'Regulatory income: the cost the regulator owes but has not billed', unit: 'Regulatory income, consolidated (₹ crore)', x: [...sy, ...FF.years], series: [{ name: 'Regulatory income', values: [...sy.map(f => sg(f).reg), ...JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).oiBuild.regulatory], fmt: 'num' }], labels: 'all', source: 'AR FY24-FY26; FY26 after a ₹576 cr net discounting charge; GAM estimates (oiBuild)' },
    ] },
    { callout: '**Our view:** CESC is a book-value compounder with a cap on returns. Each rupee of regulated equity earns ~15.5-16.5% before the regulator\'s disallowances, so profit grows with the asset base, not with demand. The one-off lever was Kolkata\'s losses (6.11% in FY26 vs an 8% norm): the gap is profit, and it narrows each year the norm is tightened. The new lever is renewables, where returns are contracted, not regulated, and are only as good as the price paid.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `Capex was ₹700-900 cr a year for a decade; ₹3,916 cr in FY26 and, on our numbers, ~₹${n0(Math.round(FF.capex.reduce((a, b) => a + b, 0) / 1000) * 1000)} cr over FY27-29E`,
  blocks: [
    { p: `Over FY21-FY23 CESC generated ₹${n0(cash.cfo1)} cr of operating cash, spent ₹${n0(cash.cx1)} cr on capex and paid ₹${n0(cash.dv1)} cr of dividends; over FY24-FY26, ₹${n0(cash.cfo2)} cr, ₹${n0(cash.cx2)} cr and ₹${n0(cash.dv2)} cr, plus ₹941 cr for Chandigarh (FY25). Until FY24 the business needed little new money: the plants were built, and the Kolkata network grows slowly. That has changed. Management's Vision 2030 plan is ~₹35,000 cr over five years (renewables ₹26,000+ cr, distribution ~₹6,000 cr, the cell plant ~₹3,000 cr), and we model ₹${FF.capex.map(n0).join(' / ')} cr in FY27-29E including the ReNew SPVs (EV ₹4,859 cr). Returns on capital have been low because the plants are old and fully loaded with debt: ROCE ${RR('ROCE %').slice(-4).join('% / ')}% in FY23-FY26 (Screener).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex overtook cash in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 11-13%, a regulated-utility return', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 20, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over before acquisitions and interest**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: borrowings at the end', `${n0(v('borrowings', 'FY23'))} (Mar-23)`, `${n0(v('borrowings', 'FY26'))} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated). Chandigarh ₹941 cr (FY25) paid separately. Interest paid (~₹1,300-1,500 cr a year) comes out of what is left.' } },
    { callout: '**The capital question:** for a century CESC\'s capital sat in Kolkata, where the regulator guarantees a return. The new money goes into contracted renewables (SECI and state tariffs of ₹2.2-4.9/unit for 25 years) and a cell factory, where nobody guarantees anything. At our assumptions the renewables earn ~11% EBITDA on cost when complete, about what they cost to fund: value is created only if they are built cheaper or run better.' },
  ],
};

module.exports = { financials, capital, RD, MODEL, MOD, FF, NDF, NDE, SEG, RL, RR, SRC, n0, ix, v, sg, sy };
if (require.main === module) require('./CESC.parta2').write();
