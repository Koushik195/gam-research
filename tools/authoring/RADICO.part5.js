// Radico Khaitan report, part 5: our forecasts vs the street, and the street view. The valuation chapter is in
// RADICO.part5v.js (re-exported here) and its tail (scenarios, DCF, risks) in RADICO.part5b.js.
const X = require('./RADICO.ctx');
const { D, F, A, n0, n1, pc, ST, withTp, medTp, mosl, isec, jef, ant, cho, price, shortDate, LINES, AS0, b } = X;
const V5 = require('./RADICO.part5v');
const ms = mosl.est, is = isec.est, dv = (a, c) => pc((a / c - 1) * 100), gr = (a, c) => `+${n1((a / c - 1) * 100)}%`;
const base = 6050.4;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E; in line with the street for FY27, ${Math.abs(Math.round((F.eps[1] / mosl.eps.FY28E - 1) * 100))}-${Math.abs(Math.round((F.eps[1] / isec.eps.FY28E - 1) * 100))}% below for FY28 on slower revenue`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM vs the street (₹ crore; brokers on the company\'s ₹6,050 cr FY26 base, GAM on Screener\'s ₹6,037 cr)', head: ['', 'GAM FY27E', 'MOSL FY27E', 'I-Sec FY27E', 'GAM FY28E', 'MOSL FY28E', 'I-Sec FY28E', 'GAM FY29E'], rows: [
      ['Net revenue', '{{F.sales.0|num}}', n0(ms.sales.FY27E), n0(is.sales.FY27E), '{{F.sales.1|num}}', n0(ms.sales.FY28E), n0(is.sales.FY28E), '{{F.sales.2|num}}'],
      ['  growth', '{{F.salesGrowth.0|chg}}', gr(ms.sales.FY27E, base), gr(is.sales.FY27E, base), '{{F.salesGrowth.1|chg}}', gr(ms.sales.FY28E, ms.sales.FY27E), gr(is.sales.FY28E, is.sales.FY27E), '{{F.salesGrowth.2|chg}}'],
      ['EBITDA', '{{F.ebitda.0|num}}', n0(ms.ebitda.FY27E), n0(is.ebitda.FY27E), '{{F.ebitda.1|num}}', n0(ms.ebitda.FY28E), n0(is.ebitda.FY28E), '{{F.ebitda.2|num}}'],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', `${ms.margin.FY27E.toFixed(1)}%`, `${is.margin.FY27E.toFixed(1)}%`, '{{F.ebitdaMargin.1|pct}}', `${ms.margin.FY28E.toFixed(1)}%`, `${is.margin.FY28E.toFixed(1)}%`, '{{F.ebitdaMargin.2|pct}}'],
      ['Net profit', '{{F.pat.0|num}}', n0(ms.pat.FY27E), n0(is.pat.FY27E), '{{F.pat.1|num}}', n0(ms.pat.FY28E), n0(is.pat.FY28E), '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', `**${mosl.eps.FY27E.toFixed(1)}**`, `**${isec.eps.FY27E.toFixed(1)}**`, '**{{F.eps.1|n1}}**', `**${mosl.eps.FY28E.toFixed(1)}**`, `**${isec.eps.FY28E.toFixed(1)}**`, '**{{F.eps.2|n1}}**'] },
      ['GAM vs broker, EPS', '', dv(F.eps[0], mosl.eps.FY27E), dv(F.eps[0], isec.eps.FY27E), '', dv(F.eps[1], mosl.eps.FY28E), dv(F.eps[1], isec.eps.FY28E), ''],
    ], source: 'Motilal Oswal (29-Jul-2026); ICICI Securities (30-Jul-2026); GAM Research' } },
    { bullets: [
      `**Revenue.** We have FY27E growth of {{F.salesGrowth.0|pct}} against ~15-16% at the brokers. P&A is close (we model +${AS0.businessLines.pa.volumeGrowth[0]}% volume vs I-Sec's +25.4%), but we have regular volume ${AS0.businessLines.reg.volumeGrowth[0]}% (I-Sec −7%) and Non-IMFL only +${AS0.businessLines.nonImfl.growth[0]}% after Q1's −3.5% (I-Sec +10%). Q1 revenue grew 11.8%; the brokers need ~16-18% in Q2-Q4.`,
      `**Margins.** Our FY27E margin ({{F.ebitdaMargin.0|pct}}) sits on guidance and in line with the brokers (19.6-19.9%); FY28E {{F.ebitdaMargin.1|pct}} vs 20.6-21.0%. The difference in FY28E EPS is mostly revenue.`,
      `**Below EBITDA.** Interest falls from ₹64 cr to ₹${F.interest[1]} cr (leases and acceptances remain); other income is built from the JV share, the Sitapur grant and recurring interest (₹${F.otherIncome[0]} cr in FY27E), with treasury income only once net cash turns positive (FY29E); tax 25%.`,
      `**Growth.** EPS +{{F.epsGrowth.0|pct}} in FY27E, then +{{F.epsGrowth.1|pct}} and +{{F.epsGrowth.2|pct}}: a ${n1(X.epsCagrFwd)}% CAGR FY26-29E, against ${n1(X.epsCagrHist)}% FY23-26 (from a trough). Jefferies models a 22% EPS CAGR FY26-29E.`,
      '**What would make us wrong (upside):** P&A volume stays above 25% into FY28 (vodka, Karnataka, Tamil Nadu); Non-IMFL margins hold at 11%; luxury doubles. **Downside:** vodka competition and price wars; grain or glass spike; the FTA hurts the luxury range; a state reverses course.',
    ] },
  ],
};

const streetRows = ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n0(s.tp), s.method + (s.methodFlag ? '*' : ''), s.multiple || '–', s.on || '–']);
const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${withTp.length} targets from ₹${n0(Math.min(...withTp.map(s => s.tp)))} to ₹${n0(Math.max(...withTp.map(s => s.tp)))} (median ₹${n0(medTp)}); five of the six houses that disclose a method use P/E at 55-60x`,
  blocks: [
    { p: `Coverage is enthusiastic. After Q1FY27 (28-Jul-2026): **ICICI Securities** Buy ₹${n0(isec.tp)} (60x FY28E EPS of ₹${isec.eps.FY28E}); **Motilal Oswal** Buy ₹${n0(mosl.tp)} (60x FY28E EPS of ₹${mosl.eps.FY28E}; it calls the valuation "rich" but justified by a ~34% EPS CAGR); **Antique** Buy ₹${n0(ant.tp)} (55x H1FY29E); **Systematix** Buy ₹4,912 (P/E; 58x Sep-27E at its Oct-2025 initiation); **Choice** Add ₹${n0(cho.tp)} (DCF, ~63x FY28E implied); **Equirus** Add ₹4,573 (cut from Long: valuations capture much of the upside). Before results, **Jefferies** made Radico its top liquor pick at ₹${n0(jef.tp)} (60x Jun-28E; 18% premium-volume and 22% EPS CAGR FY26-29E). The median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above ₹${n0(price)}. No broker in our sources has a Sell. The debate is not growth but price: how long the market will pay ~55-60x for it.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes, call transcripts and press reports to 30-Sep-2026' } },
  ],
};

module.exports = { forecasts, street, streetRows, valuation: V5.valuation };
