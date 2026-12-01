// United Breweries report, part 5: our forecasts vs the street, and the street view. The valuation chapter is in UBL.part5v.js
// (re-exported here) and its tail (scenarios, DCF, risks) in UBL.part5b.js.
const X = require('./UBL.ctx');
const { D, F, n0, n1, pc, ST, withTp, medTp, mosl, eqr, price, shortDate, pre, OI, ASOF_TXT } = X;
const V5 = require('./UBL.part5v');
const ms = mosl.est, es = eqr.est, dv = (a, b2) => pc((a / b2 - 1) * 100);
const lo = Math.min(Math.abs(F.eps[1] / mosl.eps.FY28E - 1), Math.abs(F.eps[1] / eqr.eps.FY28E - 1)) * 100, hi = Math.max(Math.abs(F.eps[1] / mosl.eps.FY28E - 1), Math.abs(F.eps[1] / eqr.eps.FY28E - 1)) * 100;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E; ${Math.round(lo)}-${Math.round(hi)}% below the street on FY28E: similar margins, but less other income and more interest`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM vs the street (₹ crore; brokers standalone, GAM consolidated: the two differ by <0.5%)', head: ['', 'GAM FY27E', 'MOSL FY27E', 'Equirus FY27E', 'GAM FY28E', 'MOSL FY28E', 'Equirus FY28E', 'GAM FY29E', 'Equirus FY29E'], rows: [
      ['Net revenue', '{{F.sales.0|num}}', n0(ms.sales.FY27E), n0(es.sales.FY27E), '{{F.sales.1|num}}', n0(ms.sales.FY28E), n0(es.sales.FY28E), '{{F.sales.2|num}}', n0(es.sales.FY29E)],
      ['  growth', '{{F.salesGrowth.0|chg}}', '+12.8%', '+8.9%', '{{F.salesGrowth.1|chg}}', '+10.7%', '+13.0%', '{{F.salesGrowth.2|chg}}', '+10.8%'],
      ['EBITDA', '{{F.ebitda.0|num}}', n0(ms.ebitda.FY27E), n0(es.ebitda.FY27E), '{{F.ebitda.1|num}}', n0(ms.ebitda.FY28E), n0(es.ebitda.FY28E), '{{F.ebitda.2|num}}', n0(es.ebitda.FY29E)],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', `${ms.margin.FY27E}%`, `${es.margin.FY27E}%`, '{{F.ebitdaMargin.1|pct}}', `${ms.margin.FY28E}%`, `${es.margin.FY28E}%`, '{{F.ebitdaMargin.2|pct}}', `${es.margin.FY29E}%`],
      ['Net profit', '{{F.pat.0|num}}', n0(ms.pat.FY27E), n0(es.pat.FY27E), '{{F.pat.1|num}}', n0(ms.pat.FY28E), n0(es.pat.FY28E), '{{F.pat.2|num}}', n0(es.pat.FY29E)],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', `**${mosl.eps.FY27E}**`, `**${eqr.eps.FY27E}**`, '**{{F.eps.1|n1}}**', `**${mosl.eps.FY28E}**`, `**${eqr.eps.FY28E}**`, '**{{F.eps.2|n1}}**', `**${eqr.eps.FY29E}**`] },
      ['GAM vs broker, EPS', '', dv(F.eps[0], mosl.eps.FY27E), dv(F.eps[0], eqr.eps.FY27E), '', dv(F.eps[1], mosl.eps.FY28E), dv(F.eps[1], eqr.eps.FY28E), '', dv(F.eps[2], eqr.eps.FY29E)],
    ], source: 'Motilal Oswal (5-Aug-2026, INR bn converted); Equirus (5-May-2026, Rs mn converted); GAM Research' } },
    { bullets: [
      `**Revenue and margin: close to the street.** Our FY28E revenue (₹{{F.sales.1|num}} cr) is within 3% of both brokers and our margin ({{F.ebitdaMargin.1|pct}}) is in line with theirs (10.7-10.8%). FY27E sits between Motilal Oswal's 9.3% and Equirus's 7.6% (written before the cost guidance was cut).`,
      `**Below EBITDA: the gap.** Motilal Oswal has ~₹130 cr of other income in FY27E (₹50 cr in Q1 plus ~₹30 cr a quarter); we have ₹${n0(OI[0])} cr (Q1 as reported, then ~₹10 cr a quarter, the FY26 run rate) and ₹${n0(OI[1])} cr in FY28E. Its FY27E interest is ₹85 cr; ours is ₹{{F.interest.0|num}} cr and rising, because the model's net debt grows with working capital and dividends. In FY27E these two items are ~₹${n0(130 - OI[0] + F.interest[0] - 85)} cr of the ~₹${n0(690 - F.pbt[0])} cr pre-tax gap to Motilal Oswal; the rest is EBITDA (₹${n0(ms.ebitda.FY27E - F.ebitda[0])} cr) and depreciation. We expect the same items, plus a slightly lower margin, to explain the FY28E gap (the brokers' FY28E other income and interest are not in our copies).`,
      `**The base.** EPS before exceptional items was ₹${n1(pre[2026])} in FY26 (reported ₹15.63 with the land gain). Our FY27E (₹${n1(F.eps[0])}) is roughly flat on that; FY28-29E +${Math.round(F.epsGrowth[1])}% and +${Math.round(F.epsGrowth[2])}% as margins recover.`,
      '**What would make us wrong (upside):** more states copy Karnataka; glass, can and freight costs fall back; premium margins rise faster; working capital is released. **Downside:** a wet summer; costs stay high; states delay price approvals; rivals spend for share.',
    ] },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${withTp.length} targets from ₹${n0(Math.min(...withTp.map(s => s.tp)))} to ₹${n0(Math.max(...withTp.map(s => s.tp)))} (median ₹${n0(medTp)}), mostly HOLD/SELL; every house that discloses a method uses P/E (48-60x FY28E-Jun-28E EPS)`,
  blocks: [
    { p: `Notes standing on ${ASOF_TXT} are few and mostly behind logins. **Motilal Oswal** Neutral ₹${n0(mosl.tp)} (50x Mar-28E EPS of ₹27.7; 5-Aug-2026): rich valuation, lingering cost headwinds. **Equirus** Reduce ₹${n0(eqr.tp)} (48x Jun-28E EPS of ₹29.7; 5-May-2026): cost headwinds overshadow volume. After Q4FY26 (7-May-2026, via an aggregator): **ICICI Securities** Buy ₹1,500, **JPMorgan** Underweight ₹1,300, **Kotak** Sell ₹1,220. Business Standard (14-Sep-2026) cites an unnamed Buy cut to ₹1,600 from ₹2,100 at 60x FY28E and an unnamed Reduce at ₹1,325 on competitive intensity, with the stock then at ~50x FY28E. The median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above ₹${n0(price)}. The debate: are state reforms the start of a multi-year beer boom that finally lifts margins, or does UBL stay a high-volume, low-margin business whose costs and prices are set by others?` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes, call transcripts and press reports to 30-Sep-2026' } },
  ],
};

module.exports = { forecasts, street, valuation: V5.valuation };
