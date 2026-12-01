// Dabur report, part 4b: our forecasts (segment and vertical build) vs the street (estimates standing on 30-Sep-2026).
const X = require('./DABUR.ctx');
const { F, n0, n1, YRS, SK, SEGF, segShare, segMargin, build, intl, BL, streetEps, CONS, epsCagrFwd, fy26s } = X;
const SN = { ccb: 'Consumer Care', food: 'Food', oth: 'Retail & others' };
const vs = (y, i) => { const m = streetEps(y); return m ? `${n1((F.eps[i] / m - 1) * 100)}%` : '–'; };
const vrow = (label, k, base) => [label, n0(base ?? BL.base[k]), ...build[k].map(n0), `${BL.growth[k].join(' / ')}%`];

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: `Our forecasts vs the street: EPS ~${n0(epsCagrFwd)}% a year, in line with the brokers; the debate is the multiple, not the earnings`,
  blocks: [
    { p: `We forecast revenue of ₹${F.sales.map(n0).join(' / ')} cr (+${F.salesGrowth.map(n1).join('% / +')}%), EBITDA margin of ${F.ebitdaMargin.map(n1).join('% / ')}% and EPS of ₹${F.eps.map(n1).join(' / ')} for FY27-29E. Revenue is built bottom-up from the management verticals and mapped onto the reported segments (table below). FY27E growth of ~10% sits at the bottom of management's "double digit" guidance because we expect inflation to cost volume in H2. Against the brokers whose estimates we could read (29-30 Jul-2026), our FY28E EPS of ₹${n1(F.eps[1])} is ${vs('FY28E', 1)} vs their median (₹${n1(streetEps('FY28E'))}); Bloomberg consensus (via BOBCAPS) was ₹${CONS.FY27E} / ${CONS.FY28E} for FY27-28E. Emkay's EPS is "adjusted" for the Badshah brand amortisation (~₹0.4 a share a year), so it is not directly comparable.` },
    { exhibit: { type: 'table', title: 'The build: verticals → reported segments (₹ crore)', head: ['', 'FY26', ...YRS, 'Growth FY27-29E'], rows: [
      vrow('India Home & Personal Care', 'hpc'), vrow('India Healthcare', 'hc'), vrow('India F&B (ex-Badshah)', 'fnb'), vrow('Badshah spices (51%)', 'badshah'),
      ['International (consumer care + foods)', n0(BL.base.intlCcb + BL.base.intlFood), ...intl.map(n0), `${BL.growth.intlCcb.join(' / ')}%`],
      ['Other (retail, guar gum, pharma, other CC)', n0(BL.base.oth + BL.base.ccbOther), ...YRS.map((_, i) => n0(build.oth[i] + build.ccbOther[i])), '5%'],
      { hl: true, cells: ['**Revenue**', `**${n0(fy26s.totRev)}**`, ...F.sales.map(v => `**${n0(v)}**`), ''] },
      ...SK.map(k => [`${SN[k]}: revenue / EBITDA margin`, `${n0(fy26s[`${k}Rev`])} / ${n1(fy26s[`${k}Ebitda`] / fy26s[`${k}Rev`] * 100)}%`, ...YRS.map((_, i) => `${n0(SEGF[k].revenue[i])} / ${n1(segMargin(k, i))}%`), '']),
      ['Unallocated corporate cost', '(585)', ...F.unalloc.map(v => `(${n0(-v)})`), '~4.4% of revenue'],
      { hl: true, cells: ['**EBITDA / margin**', '**2,450 / 18.6%**', ...YRS.map((_, i) => `**${n0(F.ebitda[i])} / ${n1(F.ebitdaMargin[i])}%**`), ''] },
    ], source: 'AR FY26 MD&A and note 51; quarterly decks; GAM (DABUR.ctx.js checks the vertical build against the engine\'s segments)' } },
    { exhibit: { type: 'table', title: 'GAM vs street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'GAM FY28E', 'GAM FY29E', 'PL FY28E', 'BOBCAPS FY28E', 'Emkay FY28E'], rows: [
      ['Revenue (₹ cr)', ...F.sales.map(n0), '16,005', '15,497', '15,625'],
      ['Revenue growth FY27E', `${n1(F.salesGrowth[0])}%`, '', '', '10.4%', '8.8%', '9.1%'],
      ['EBITDA margin', ...F.ebitdaMargin.map(v => `${n1(v)}%`), '18.8%', '19.2%', '19.1%'],
      ['EPS (₹)', ...F.eps.map(n1), '13.3', '12.2', '13.0*'],
    ], source: 'PL (29-Jul-2026), BOBCAPS (29-Jul-2026), Emkay (30-Jul-2026; * adjusted for acquired-brand amortisation). Anand Rathi: FY28E EPS ₹13.2, revenue CAGR 8.5% FY26-28E, EBITDA margin 19.5% by FY28E' } },
    { exhibit: { type: 'table', title: 'EPS by year: GAM vs street (₹)', head: ['', 'FY27E', 'FY28E', 'FY29E', 'Date'], rows: [
      { hl: true, cells: ['**GAM**', ...F.eps.map(v => `**${n1(v)}**`), '30-Sep-2026'] },
      ['Prabhudas Lilladher', '11.9', '13.3', '–', '29-Jul-2026'],
      ['BOB Capital Markets', '11.9', '12.2', '–', '29-Jul-2026'],
      ['Anand Rathi', '–', '13.2', '–', '29-Jul-2026'],
      ['Emkay Global (adjusted)', '11.6', '13.0', '14.5', '30-Jul-2026'],
      ['Bloomberg consensus (via BOBCAPS)', String(CONS.FY27E), String(CONS.FY28E), '–', '29-Jul-2026'],
      ['GAM vs broker median', vs('FY27E', 0), vs('FY28E', 1), vs('FY29E', 2), ''],
    ], source: 'Broker notes cited in deep.json; GAM. MNCL: revenue/EBITDA/PAT CAGR 10.0/12.7/11.8% FY26-28E; other brokers\' estimates not available' } },
    { pair: [
      { type: 'column', title: 'EPS: GAM vs brokers, FY28E', unit: 'EPS (₹)', x: ['GAM', 'BOBCAPS', 'Emkay (adj.)', 'Consensus', 'Anand Rathi', 'PL'], series: [{ name: 'FY28E EPS', values: [F.eps[1], 12.2, 13.0, CONS.FY28E, 13.2, 13.3], fmt: 'n1' }], labels: 'all', highlight: 'GAM', source: 'Broker notes; GAM' },
      { type: 'column', title: 'Revenue share by segment, FY29E: Consumer Care stays ~82%', unit: '% of revenue', x: ['FY26', ...YRS], series: SK.map(k => ({ name: SN[k], values: [fy26s[`${k}Rev`] / fy26s.totRev * 100, ...YRS.map((_, i) => segShare(k, i))].map(v => Math.round(v * 10) / 10), fmt: 'pct' })), labels: 'none', source: 'AR FY26 note 51; GAM' },
    ] },
  ],
};

module.exports = { forecasts };
