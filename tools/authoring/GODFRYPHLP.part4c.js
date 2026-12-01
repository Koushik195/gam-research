// Godfrey Phillips report, part 4c: our forecasts (no broker estimates were standing on 30-Sep-2026).
const X = require('./GODFRYPHLP.ctx');
const { F, AS, n0, n1, pc, YRS, BL, build, buildTot, volF, realF, ASSOC, sa, epsCagrFwd, price, peSep28, epsSep, ttmEps, HIST } = X;
const row = (lbl, a26, arr, f = n0) => [lbl, a26, ...arr.map(f)];

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: EPS ~35% lower in FY27E, back to the FY26 level only in FY29E; there are no broker estimates to compare with`,
  blocks: [
    { p: `We forecast revenue net of excise of ₹${F.sales.map(n0).join(' / ')} cr, EBITDA of ₹${F.ebitda.map(n0).join(' / ')} cr and EPS of ₹${F.eps.map(n1).join(' / ')} for FY27-29E (FY26: ₹${n0(sa('FY26').revenue)} cr, ₹${n0(sa('FY26').ebitda)} cr, ₹${sa('FY26').eps}). That is EPS growth of ${n1(epsCagrFwd)}% a year over FY26-29E, against more than 30% a year in FY22-26. No broker estimate for Godfrey dated up to 30-Sep-2026 was found (the last institutional initiation we could read is from Feb-2021), so this chapter compares our numbers with the company's own history rather than with the street. The trailing twelve months to Jun-2026 give EPS of ₹${n1(ttmEps)}, which still includes three quarters of the old tax regime.` },
    { exhibit: { type: 'table', title: 'Forecast drivers', head: ['', 'FY26 (actual)', ...YRS], rows: [
      row('Domestic volume (million sticks a month)', '2,001', volF),
      row('Volume growth', '+20%', BL.volumeGrowth, v => `${v > 0 ? '+' : ''}${v}%`),
      row('Net realisation per stick (₹)', '1.73', realF, v => v.toFixed(2)),
      row('Domestic cigarette revenue (₹ cr)', n0(sa('FY26').domCig), build.domCig),
      row('Leaf and exports (₹ cr)', n0(sa('FY26').leaf), build.leaf),
      row('Confectionery and others (₹ cr)', n0(sa('FY26').other), build.other),
      { hl: true, cells: ['**Revenue net of excise (₹ cr)**', `**${n0(sa('FY26').revenue)}**`, ...F.sales.map(v => `**${n0(v)}**`)] },
      row('Revenue growth', '+14%', F.salesGrowth, v => pc(v)),
      row('EBITDA margin', '24.8%', F.ebitdaMargin, v => `${n1(v)}%`),
      row('EBITDA (₹ cr)', n0(sa('FY26').ebitda), F.ebitda),
      row('Other income excl. associates (₹ cr)', '205', X.oiExAssoc),
      row('Share of associates (₹ cr)', '283', ASSOC),
      row('Tax rate on PBT incl. associates', '21.4%', AS.taxRate, v => `${n1(v)}%`),
      { hl: true, cells: ['**EPS (₹)**', `**${sa('FY26').eps}**`, ...F.eps.map(v => `**${n1(v)}**`)] },
      row('EPS growth', '+42%', F.epsGrowth, v => pc(v)),
      row('DPS (₹; 55% payout)', '50.0', F.dps, n1),
      row('ROE', '26.6%', F.roe, v => `${n1(v)}%`),
    ], source: 'GAM estimates (assumptions.json; business lines checked against model revenue in GODFRYPHLP.ctx.js); FY26 from the AR and Screener' } },
    { pair: [
      { type: 'column', title: 'EPS: history and our forecast', unit: 'EPS (₹, post-bonus)', x: 'fin.labels', from: 'FY21', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', highlight: 'FY27E', source: 'Screener.in; GAM' },
      { type: 'stacked', title: 'Where FY27E profit falls: EBITDA and the associate', unit: 'Profit before tax components (₹ crore)', x: ['FY26', ...YRS], series: [{ name: 'EBITDA − depreciation − interest', values: [sa('FY26').ebitda - 121 - 12, ...YRS.map((_, i) => Math.round(F.ebitda[i] - F.dep[i] - F.interest[i]))], fmt: 'num' }, { name: 'Other income excl. associates', values: [205, ...X.oiExAssoc.map(Math.round)], fmt: 'num' }, { name: 'Associates', values: [283, ...ASSOC], fmt: 'num' }], minLabel: 150, source: 'AR FY26; GAM' },
    ] },
    { callout: `**What the price implies.** At ₹${n0(price)} the stock trades at ${n1(peSep28)}x our Sep-28E EPS of ₹${n1(epsSep.base)}. For today's price to equal our method's value (${X.MULT.base}x), Sep-28E EPS would need to be ~₹${n0(price / X.MULT.base)}, about ${n1(price / X.MULT.base / sa('FY26').eps)}x FY26's ₹98: not plausible. The real debate is the multiple, not the EPS; we address it in the valuation chapter. Our EPS could be too low if Godfrey restores per-stick profit faster than ITC (as its FY22-26 record would suggest) or if leaf exports rebound; it could be too high if volumes fall harder as prices catch up with the tax.` },
    { exhibit: { type: 'table', title: 'Broker notes on record (none standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target', 'Method', 'Standing?'], rows: HIST.map(h => [h.broker, h.date, h.rating || '–', h.tpPreBonus ? `₹${h.tpPreBonus} pre-bonus (₹${Math.round(h.tpPreBonus / 3)} post)` : '–', `${h.method}${h.multiple ? ': ' + h.multiple : ''}`, 'No (stale)']), source: 'HDFC Securities initiation (22-Feb-2021); Business Standard headline (2-Feb-2022). No note dated to 30-Sep-2026 found; see the data gaps in deep.json' } },
  ],
};

module.exports = { forecasts };
