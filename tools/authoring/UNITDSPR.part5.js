// United Spirits report, part 5: our forecasts vs the street, and the street view. The valuation chapter is in
// UNITDSPR.part5v.js (re-exported here) and its tail (scenarios, DCF, risks) in UNITDSPR.part5b.js.
const X = require('./UNITDSPR.ctx');
const { D, F, n0, n1, pc, rating, ST, withTp, medTp, mosl, nb, jm, kie, price, shortDate, und26, core26, RCB_PS } = X;
const V5 = require('./UNITDSPR.part5v');
const ms = mosl.est, ns = nb.est, dv = (a, b2) => pc((a / b2 - 1) * 100);

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: core EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E, ${Math.abs(Math.round((F.eps[1] / mosl.eps.FY28E - 1) * 100))}-${Math.abs(Math.round((F.eps[1] / ns.pat.FY28E * 72.735 - 1) * 100))}% below the street on FY28E: slower revenue, a normal tax rate and no RCB in our numbers`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM vs the street (₹ crore; brokers standalone, GAM consolidated continuing)', head: ['', 'GAM FY27E', 'MOSL FY27E', 'NBIE FY27E', 'GAM FY28E', 'MOSL FY28E', 'NBIE FY28E', 'GAM FY29E'], rows: [
      ['Net revenue', '{{F.sales.0|num}}', n0(ms.sales.FY27E), n0(ns.sales.FY27E), '{{F.sales.1|num}}', n0(ms.sales.FY28E), n0(ns.sales.FY28E), '{{F.sales.2|num}}'],
      ['  growth', '{{F.salesGrowth.0|chg}}', '+11.4%', '+9.7%', '{{F.salesGrowth.1|chg}}', '+9.2%', '+11.7%', '{{F.salesGrowth.2|chg}}'],
      ['EBITDA', '{{F.ebitda.0|num}}', n0(ms.ebitda.FY27E), n0(ns.ebitda.FY27E), '{{F.ebitda.1|num}}', n0(ms.ebitda.FY28E), n0(ns.ebitda.FY28E), '{{F.ebitda.2|num}}'],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', `${ms.margin.FY27E}%`, `${ns.margin.FY27E}%`, '{{F.ebitdaMargin.1|pct}}', `${ms.margin.FY28E}%`, `${ns.margin.FY28E}%`, '{{F.ebitdaMargin.2|pct}}'],
      ['Net profit', '{{F.pat.0|num}}', n0(ms.pat.FY27E), n0(ns.pat.FY27E), '{{F.pat.1|num}}', n0(ms.pat.FY28E), n0(ns.pat.FY28E), '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', `**${mosl.eps.FY27E}**`, `**${nb.eps.FY27E}**`, '**{{F.eps.1|n1}}**', `**${mosl.eps.FY28E}**`, `**${nb.eps.FY28E}**`, '**{{F.eps.2|n1}}**'] },
      ['GAM vs broker, EPS', '', dv(F.eps[0], mosl.eps.FY27E), dv(F.eps[0], nb.eps.FY27E), '', dv(F.eps[1], mosl.eps.FY28E), dv(F.eps[1], nb.eps.FY28E), ''],
    ], source: 'Motilal Oswal (Morning India, 24-Jul-2026); Nirmal Bang (24-Jul-2026, new estimates); GAM Research' } },
    { bullets: [
      `**Revenue.** We have FY27E growth of {{F.salesGrowth.0|pct}} against 9.7-11.4% at the brokers: P&A +${n1((X.LINES[0].paRev / X.FY26.paNsv - 1) * 100)}% (management: double digit) but Popular −13% and Other −19% after Q1's −17.5% and −60%. Q1 consolidated net sales grew 6.2%; the brokers need ~11-13% in Q2-Q4.`,
      `**Tax and other income.** We use a 25.5% tax rate (FY26: 23.0%, helped by one-off deferred tax credits) and do not forecast interest on tax refunds (₹241 cr in FY26) or the ₹150 cr RCSPL dividend in Q1FY27 standalone (Motilal Oswal normalised it out; others may not have). By our arithmetic Nirmal Bang's FY28E profit implies ~₹400 cr of other income against our ₹${n0(F.otherIncome[1])} cr; we earn interest only on the core's own cash and count RCB once, as cash in the valuation.`,
      `**The base.** Core EPS before exceptional items was ₹${n1(core26)} in FY26, ~₹${n1(und26)} before company-flagged one-offs (tax-refund interest, litigation interest, indirect-tax item, RCB deal fees). Our FY27E (₹${n1(F.eps[0])}) is ~flat on that; FY28-29E +14% and +13%.`,
      '**What would make us wrong (upside):** the FTA saving drops to margins instead of A&P; Karnataka volumes surge; McDowell\'s No.1 relaunch works. **Downside:** Maharashtra-style protection spreads; a price war in Scotch after the FTA; crude and glass stay high.',
    ] },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${withTp.length} targets from ₹${n0(Math.min(...withTp.map(s => s.tp)))} to ₹${n0(Math.max(...withTp.map(s => s.tp)))} (median ₹${n0(medTp)}); every house that discloses a method uses P/E on core EPS plus RCB`,
  blocks: [
    { p: `Coverage is broad but notes standing on ${X.ASOF_TXT} are mostly behind logins. After Q1FY27 (22-Jul-2026): **Nirmal Bang** Buy ₹${n0(nb.tp)} (48x standalone Jun-28E EPS of ₹30.8 + ₹196 for RCB); **JM Financial** Add ₹${n0(jm.tp)} (45x Jun-28E + ₹180 RCB, tax-adjusted); **Motilal Oswal** Neutral ₹${n0(mosl.tp)} (in Jan-2026 it used 45x Dec-27E + ₹250 for RCB and other non-core assets); **Nomura** Buy ₹1,600. Earlier: **Kotak** Add ₹${n0(kie.tp)} (alcobev at 44x Jun-28E; May-2026), **Jefferies** Hold ₹1,560 (29-Jun-2026; prefers Radico and Allied Blenders), **Geojit** Hold ₹1,368 (10-Jun-2026). The median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above ₹${n0(price)}. The debate: does premiumisation plus the FTA restart P&A volume growth, or does state policy keep resetting the market?` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes, call transcripts and press reports to 30-Sep-2026' } },
  ],
};

module.exports = { forecasts, street, valuation: V5.valuation };
