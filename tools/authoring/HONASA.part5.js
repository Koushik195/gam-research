// Honasa report, part 5: our forecasts vs the street, and the street view. The valuation chapter is in HONASA.part5v.js
// (re-exported here) and its tail (scenarios, DCF, risks) in HONASA.part5b.js.
const X = require('./HONASA.ctx');
const { D, F, A, AS0, n0, n1, pc, ST, withTp, medTp, kot, hdfc, emk, jm, isec, clsa, jef, jpm, ant, gs, sbi, price, shortDate, BR, FY26, OI, CONS, b } = X;
const V5 = require('./HONASA.part5v');
const H = hdfc, CS = CONS, dv = (a, c) => pc((a / c - 1) * 100), gr = (a, c) => `+${n1((a / c - 1) * 100)}%`, base = A.sales[b];
const hPat = { FY27E: 286, FY28E: 346, FY29E: 423 }, cPat = { FY27E: 284, FY28E: 345, FY29E: 419 }; // HDFC Securities exhibits 2-3 (Rs mn / 10)
const mg = (e, s) => `${n1(e / s * 100)}%`;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E, within 1-3% of the consensus; we differ from the street on the price, not on the numbers`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM vs the street (₹ crore; reported revenue, EBITDA before other income)', head: ['', 'GAM FY27E', 'HDFC FY27E', 'Cons. FY27E', 'GAM FY28E', 'HDFC FY28E', 'Cons. FY28E', 'GAM FY29E', 'Cons. FY29E'], rows: [
      ['Revenue', '{{F.sales.0|num}}', n0(H.sales.FY27E), n0(CS.sales.FY27E), '{{F.sales.1|num}}', n0(H.sales.FY28E), n0(CS.sales.FY28E), '{{F.sales.2|num}}', n0(CS.sales.FY29E)],
      ['  growth', '{{F.salesGrowth.0|chg}}', gr(H.sales.FY27E, base), gr(CS.sales.FY27E, base), '{{F.salesGrowth.1|chg}}', gr(H.sales.FY28E, H.sales.FY27E), gr(CS.sales.FY28E, CS.sales.FY27E), '{{F.salesGrowth.2|chg}}', gr(CS.sales.FY29E, CS.sales.FY28E)],
      ['EBITDA', '{{F.ebitda.0|num}}', n0(H.ebitda.FY27E), n0(CS.ebitda.FY27E), '{{F.ebitda.1|num}}', n0(H.ebitda.FY28E), n0(CS.ebitda.FY28E), '{{F.ebitda.2|num}}', n0(CS.ebitda.FY29E)],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', mg(H.ebitda.FY27E, H.sales.FY27E), mg(CS.ebitda.FY27E, CS.sales.FY27E), '{{F.ebitdaMargin.1|pct}}', mg(H.ebitda.FY28E, H.sales.FY28E), mg(CS.ebitda.FY28E, CS.sales.FY28E), '{{F.ebitdaMargin.2|pct}}', mg(CS.ebitda.FY29E, CS.sales.FY29E)],
      ['Net profit', '{{F.pat.0|num}}', n0(hPat.FY27E), n0(cPat.FY27E), '{{F.pat.1|num}}', n0(hPat.FY28E), n0(cPat.FY28E), '{{F.pat.2|num}}', n0(cPat.FY29E)],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', `**${H.eps.FY27E.toFixed(1)}**`, `**${CS.eps.FY27E.toFixed(1)}**`, '**{{F.eps.1|n1}}**', `**${H.eps.FY28E.toFixed(1)}**`, `**${CS.eps.FY28E.toFixed(1)}**`, '**{{F.eps.2|n1}}**', `**${CS.eps.FY29E.toFixed(1)}**`] },
      ['GAM vs street, EPS', '', dv(F.eps[0], H.eps.FY27E), dv(F.eps[0], CS.eps.FY27E), '', dv(F.eps[1], H.eps.FY28E), dv(F.eps[1], CS.eps.FY28E), '', dv(F.eps[2], CS.eps.FY29E)],
    ], source: 'HDFC Securities (29-Sep-2026; exhibit 3 = Bloomberg consensus); GAM Research. JM Financial (21-May-2026, before Q1): EPS ₹7.6 / 10.1' } },
    { bullets: [
      `**Revenue.** +{{F.salesGrowth.0|pct}} in FY27E from two brand groups: Mamaearth +${AS0.brandBuild.mamaearth.growth[0]}% and younger brands +${AS0.brandBuild.younger.growth[0]}% (incl. ~11pp from Reginald Men's extra quarters), less ~1pp for Q1's settlement netting that is not in the FY26 base. H1 is ahead of that pace (Q1 +27%; HDFC Securities expects Q2 +25%), so the risk to FY27E is upside; FY28-29E +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} sit at management's high-teens plan. Revenue CAGR FY26-29E ${n1(X.revCagr)}%.`,
      `**Margin.** {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} vs consensus ${mg(CS.ebitda.FY27E, CS.sales.FY27E)} / ${mg(CS.ebitda.FY28E, CS.sales.FY28E)} / ${mg(CS.ebitda.FY29E, CS.sales.FY29E)}: the same path, from A&P leverage and channel mix.`,
      `**Other income** is built from treasury, not held flat: ₹${n0(OI[0].total)} cr / ₹${n0(OI[1].total)} cr / ₹${n0(OI[2].total)} cr (FY26 ₹${n0(FY26.otherIncome)} cr; twelve months to Jun-26 ₹${n0(X.oiTtm)} cr) = the engine's ${AS0.treasuryYield[0]}% / ${AS0.treasuryYield[1]}% yield on opening net treasury (₹${n0(OI[0].open)} cr at Mar-26) + the same yield on ₹${X.LEASES} cr of gross treasury the engine nets against leases (₹${n1(OI[0].lease)} cr) + half a year's interest on the year's cash build (₹${n1(OI[0].accrual)} cr in FY27E) + ₹${X.MISC} cr of recurring foreign-exchange and deposit-unwinding income. FY26 treasury income was ${n1(X.yield26)}% of average gross treasury; rates are lower now.`,
      `**Below EBITDA:** depreciation ₹${n0(F.dep[0])}-${n0(F.dep[2])} cr (mostly leased premises), lease interest ₹${F.interest[0]}-${F.interest[2]} cr, tax ${AS0.taxRate[0]}% (FY26 22% with a deferred-tax credit).`,
      `**Growth.** EPS +{{F.epsGrowth.0|pct}} / +{{F.epsGrowth.1|pct}} / +{{F.epsGrowth.2|pct}}: ${n1(X.epsCagr)}% a year from FY26's ₹${A.eps[b]}. Per-share figures use the engine's ${n1(X.SHARES)} cr shares (FY26 weighted average); the 30-Sep count of ${n1(X.SH_ASOF)} cr would lower EPS by 0.25%.`,
      '**What would make us wrong (upside):** quick commerce and offline lift the mix faster, A&P falls below 30% of sales, The Derma Co passes ₹1,500 cr early, a third brand scales. **Downside:** Mamaearth slows again, actives competition (HUL-Minimalist) forces higher spending, another offline correction, or a costly acquisition.',
    ] },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${withTp.length} targets from ₹${n0(Math.min(...withTp.map(s => s.tp)))} to ₹${n0(Math.max(...withTp.map(s => s.tp)))} (median ₹${n0(medTp)}); eight Buys, two Holds/Neutrals, one Underweight; those that disclose a method mostly use P/E at 50x forward EPS`,
  blocks: [
    { p: `Most brokers in our sources are positive. After Q1FY27: **ICICI Securities** Buy ₹${isec.tp} (13-Aug; "House of Brands starts to add up"), **Emkay** Buy ₹${emk.tp} (50x Jun-28E EPS; raised from ₹500), **Jefferies** Buy (retained; its last reported target ₹${jef.tp}) and **CLSA** Hold ₹${clsa.tp} (estimates raised, "cautious on valuations"). In September: **JPMorgan** Underweight ₹${jpm.tp} (16-Sep), **Antique** Buy ₹${ant.tp} (21-Sep), **HDFC Securities** Buy ₹${hdfc.tp} (29-Sep; 5x Sep-27E EV/sales, ~49x implied P/E, cut from 5.25x for the sector de-rating) and **Kotak Institutional Equities**, which upgraded to Buy with ₹${kot.tp} (from ₹455; 50x Sep-28E EPS, up from 40x; one-pager dated 30-Sep). Earlier: **SBI Securities** Buy ₹${sbi.tp} (Jun), **Goldman Sachs** Neutral ₹${gs.tp} (Jun) and **JM Financial** Buy ₹${jm.tp} (DCF; May, before Q1). The median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} against the ₹${n0(price)} close; the Bloomberg consensus target was ₹${n0(X.CONS.tp)}. The street's case is management's plan: high-teens growth, 100-150bp a year of margin, a third brand. Its estimates are the same as ours; the difference is the multiple: brokers pay ~50x forward earnings, our derivation pays ${X.MULT.base}x after the FMCG de-rating.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Call transcripts, broker notes and press reports to 30-Sep-2026; GAM Research' } },
  ],
};

module.exports = { forecasts, street, valuation: V5.valuation };
