// Colgate-Palmolive (India) report, part 4b: our forecasts (business-line build) vs the street (estimates standing on 30-Sep-2026).
const X = require('./COLPAL.ctx');
const { F, AS, n0, n1, YRS, build, BL, streetEps, CONS, epsCagrFwd, FY26, br } = X;
const vs = (y, i) => { const m = streetEps(y); return m ? `${(F.eps[i] / m - 1) * 100 >= 0 ? '+' : '−'}${n1(Math.abs((F.eps[i] / m - 1) * 100))}%` : '–'; };
const B = ['Motilal Oswal', 'Prabhudas Lilladher', 'Emkay Global', 'Monarch Networth (MNCL)'].map(br);
const cr = v => (v ? n0(v / 10) : '–'); // broker revenue in ₹ mn -> ₹ cr

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: `Our forecasts vs the street: revenue in line, EPS ~4-5% below the July notes because we take management at its word on advertising`,
  blocks: [
    { p: `We forecast revenue of ₹${F.sales.map(n0).join(' / ')} cr (+${F.salesGrowth.map(n1).join('% / +')}%), EBITDA margin of ${F.ebitdaMargin.map(n1).join('% / ')}% and EPS of ₹${F.eps.map(n1).join(' / ')} for FY27-29E (~${n0(epsCagrFwd)}% a year from FY26's ₹48.8 before one-offs). Revenue is built from domestic volume and price/mix plus exports (table below) and lands in line with the brokers (+8-10% for FY27E). The difference is the margin: the four brokers whose numbers we could read (all 29-Jul-2026, before the Investor Day) have FY27E EBITDA margins of 30.8-31.4% and FY28E of 31.1-32.1%; we have ${n1(F.ebitdaMargin[0])}% and ${n1(F.ebitdaMargin[1])}%, because management said on 17-Aug that advertising would rise further from Q1's ~16% of sales and that it is not targeting an EBITDA level. CLSA said it cut its estimates for higher advertising after the meeting (18-Aug). Our FY28E EPS of ₹${n1(F.eps[1])} is ${vs('FY28E', 1)} vs the broker median (₹${n1(streetEps('FY28E'))}).` },
    { exhibit: { type: 'table', title: 'The build: domestic volume × price/mix + exports and services (₹ crore)', head: ['', 'FY26', ...YRS, 'Growth FY27-29E'], rows: [
      ['Domestic volume growth', '−1.5%', ...BL.volume.map(v => `+${v}%`), ''],
      ['Domestic price / mix', '~+1%', ...BL.priceMix.map(v => `+${v}%`), ''],
      ['Domestic sales', n0(BL.base.domestic), ...build.domestic.map(n0), `${BL.growth.domestic.map(n1).join(' / ')}%`],
      ['Exports and services', n0(BL.base.exportSvc), ...build.exportSvc.map(n0), `${BL.growth.exportSvc.join(' / ')}%`],
      { hl: true, cells: ['**Revenue**', `**${n0(FY26.revenue)}**`, ...F.sales.map(v => `**${n0(v)}**`), `**${F.salesGrowth.map(n1).join(' / ')}%**`] },
      ['EBITDA / margin', `${n0(FY26.ebitda)} / 31.0%`, ...YRS.map((_, i) => `${n0(F.ebitda[i])} / ${n1(F.ebitdaMargin[i])}%`), ''],
      ['Other income', '89 (64 net of exceptional)', ...F.otherIncome.map(n0), 'No tax-refund interest'],
      ['Net profit / EPS (₹)', `${n0(FY26.pat)} / ${FY26.eps}`, ...YRS.map((_, i) => `${n0(F.pat[i])} / ${n1(F.eps[i])}`), ''],
    ], source: 'AR FY26 note 25; GAM (COLPAL.ctx.js checks the build against the engine)' } },
    { exhibit: { type: 'table', title: 'GAM vs street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'GAM FY28E', 'MOFSL FY28E', 'PL FY28E', 'Emkay FY28E', 'MNCL FY28E'], rows: [
      ['Revenue (₹ cr)', n0(F.sales[0]), n0(F.sales[1]), ...B.map(b => cr(b.sales?.FY28E))],
      ['EBITDA margin', `${n1(F.ebitdaMargin[0])}%`, `${n1(F.ebitdaMargin[1])}%`, ...B.map(b => `${b.ebitdaMargin.FY28E}%`)],
      ['EPS (₹)', n1(F.eps[0]), n1(F.eps[1]), ...B.map(b => n1(b.eps.FY28E))],
      ['FY27E EPS (₹)', n1(F.eps[0]), '', ...B.map(b => n1(b.eps.FY27E))],
    ], source: 'MOFSL, PL, Emkay and MNCL Q1FY27 notes (29-Jul-2026); Axis, ICICI Securities, DRChoksey and CLSA estimates not available to us' } },
    { exhibit: { type: 'table', title: 'EPS by year: GAM vs street (₹)', head: ['', 'FY27E', 'FY28E', 'FY29E', 'Date'], rows: [
      { hl: true, cells: ['**GAM**', ...F.eps.map(v => `**${n1(v)}**`), '30-Sep-2026'] },
      ...B.map(b => [b.broker, n1(b.eps.FY27E), n1(b.eps.FY28E), b.eps.FY29E ? n1(b.eps.FY29E) : '–', b.date.split('-').reverse().join('-')]),
      ['Broker median', n1(streetEps('FY27E')), n1(streetEps('FY28E')), streetEps('FY29E') ? n1(streetEps('FY29E')) : '–', ''],
      ['GAM vs broker median', vs('FY27E', 0), vs('FY28E', 1), vs('FY29E', 2), ''],
    ], source: 'Broker notes cited in deep.json; GAM' } },
    { pair: [
      { type: 'column', title: 'FY28E EPS: GAM vs the four brokers with numbers', unit: 'EPS (₹)', x: ['GAM', ...B.map(b => b.broker.replace(/ \(.*\)/, '').replace('Prabhudas Lilladher', 'PL'))], series: [{ name: 'FY28E EPS', values: [F.eps[1], ...B.map(b => b.eps.FY28E)], fmt: 'n1' }], labels: 'all', highlight: 'GAM', source: 'Broker notes (29-Jul-2026); GAM' },
      { type: 'column', title: 'FY28E EBITDA margin: GAM vs brokers', unit: '% of revenue', x: ['GAM', ...B.map(b => b.broker.replace(/ \(.*\)/, '').replace('Prabhudas Lilladher', 'PL'))], series: [{ name: 'FY28E EBITDA margin', values: [F.ebitdaMargin[1], ...B.map(b => b.ebitdaMargin.FY28E)], fmt: 'pct' }], labels: 'all', highlight: 'GAM', min: 25, max: 34, source: 'Broker notes (29-Jul-2026); GAM' },
    ] },
    { callout: `**Where we could be wrong:** if gross margin holds at 70% and advertising peaks near Q1's level, FY28E EBITDA margin would be ~31%, EPS ~₹${n1(F.eps[1] + 1.2 * F.sales[1] / 100 * (1 - AS.taxRate[1] / 100) / X.SHARES)} and our target ~₹${n0(Math.round(X.MULT.base * (X.epsSep.base + 1.2 * (F.sales[1] + F.sales[2]) / 200 * (1 - AS.taxRate[1] / 100) / X.SHARES) / 10) * 10)}, still a HOLD. Consensus EPS (median of the four notes) is ₹${CONS.FY27E} / ${CONS.FY28E} for FY27-28E.` },
  ],
};

module.exports = { forecasts };
